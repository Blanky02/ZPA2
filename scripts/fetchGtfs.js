const fs = require('fs');
const path = require('path');
const https = require('https');
const { pipeline } = require('stream');
const { promisify } = require('util');
const streamPipeline = promisify(pipeline);
const unzipper = require('unzipper');
const csv = require('csv-parser');

const GTFS_URL = 'https://files.girlc.at/gtfs/zyrardow.zip';
const OUTPUT_DIR = path.join(__dirname, '../src/data');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'gtfsData.ts');
const TEMP_DIR = path.join(__dirname, '../temp_gtfs');
const FALLBACK_FILE = path.join(OUTPUT_DIR, 'gtfsData.fallback.ts');

// Upewnij się, że katalogi istnieją
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

// Jeśli istnieje plik fallback i nie chcemy ponownie pobierać (np. w CI), możemy go użyć
// Ale na potrzeby tej wersji zawsze próbujemy pobrać nowe dane.

async function downloadFile(url, dest) {
  console.log(`⬇️  Pobieranie GTFS z ${url}...`);
  const file = fs.createWriteStream(dest);
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Błąd pobierania: kod ${response.statusCode}`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`✅ Pobrano: ${dest}`);
        resolve();
      });
      file.on('error', reject);
    }).on('error', reject);
  });
}

async function extractZip(zipPath, destDir) {
  console.log(`📦 Rozpakowywanie ${zipPath}...`);
  return new Promise((resolve, reject) => {
    fs.createReadStream(zipPath)
      .pipe(unzipper.Extract({ path: destDir }))
      .on('close', () => {
        console.log(`✅ Rozpakowano do ${destDir}`);
        resolve();
      })
      .on('error', reject);
  });
}

function readCsv(filePath) {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(csv({ separator: ',' }))
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', reject);
  });
}

function getDayOfWeek(day) {
  const map = {
    'monday': 'monday',
    'tuesday': 'tuesday',
    'wednesday': 'wednesday',
    'thursday': 'thursday',
    'friday': 'friday',
    'saturday': 'saturday',
    'sunday': 'sunday'
  };
  return map[day] || null;
}

async function main() {
  let tempDirCreated = false;
  try {
    // Sprawdź, czy mamy już wygenerowany plik i czy nie jest pusty
    if (fs.existsSync(OUTPUT_FILE)) {
      const stats = fs.statSync(OUTPUT_FILE);
      if (stats.size > 1000) {
        console.log(`ℹ️  Plik ${OUTPUT_FILE} już istnieje (${stats.size} bajtów). Pomijam pobieranie.`);
        console.log('Aby wymusić odświeżenie, usuń ten plik.');
        return 0;
      }
    }

    // Utwórz katalog tymczasowy
    if (!fs.existsSync(TEMP_DIR)) {
      fs.mkdirSync(TEMP_DIR, { recursive: true });
      tempDirCreated = true;
    }

    const zipPath = path.join(TEMP_DIR, 'zyrardow.zip');
    
    // 1. Pobierz plik
    await downloadFile(GTFS_URL, zipPath);
    
    // 2. Rozpakuj
    await extractZip(zipPath, TEMP_DIR);
    
    // 3. Wczytaj pliki CSV
    console.log('📊 Przetwarzanie danych GTFS...');
    const routes = await readCsv(path.join(TEMP_DIR, 'routes.txt'));
    const trips = await readCsv(path.join(TEMP_DIR, 'trips.txt'));
    const stops = await readCsv(path.join(TEMP_DIR, 'stops.txt'));
    const stopTimes = await readCsv(path.join(TEMP_DIR, 'stop_times.txt'));
    const calendar = await readCsv(path.join(TEMP_DIR, 'calendar.txt'));
    
    // 4. Przygotuj mapy dla szybkiego dostępu
    const stopsMap = {};
    stops.forEach(s => { stopsMap[s.stop_id] = s; });
    
    const tripsMap = {};
    trips.forEach(t => { tripsMap[t.trip_id] = t; });
    
    const calendarMap = {};
    calendar.forEach(c => { calendarMap[c.service_id] = c; });
    
    // 5. Grupuj stop_times według trip_id
    const stopTimesByTrip = {};
    stopTimes.forEach(st => {
      if (!stopTimesByTrip[st.trip_id]) stopTimesByTrip[st.trip_id] = [];
      stopTimesByTrip[st.trip_id].push(st);
    });
    
    // 6. Grupuj tripy według route_id
    const tripsByRoute = {};
    trips.forEach(t => {
      if (!tripsByRoute[t.route_id]) tripsByRoute[t.route_id] = [];
      tripsByRoute[t.route_id].push(t);
    });
    
    // 7. Buduj strukturę danych
    const lines = [];
    const stopCoordinates = {};
    
    // Zbierz wszystkie przystanki z ich współrzędnymi
    stops.forEach(s => {
      if (s.stop_lat && s.stop_lon) {
        stopCoordinates[s.stop_name] = [parseFloat(s.stop_lat), parseFloat(s.stop_lon)];
      }
    });
    
    // Dla każdej trasy (linii)
    routes.forEach(route => {
      const routeTrips = tripsByRoute[route.route_id] || [];
      if (routeTrips.length === 0) return;
      
      // Grupuj tripy według kierunku – wykorzystując trip_headsign lub direction_id
      const directionMap = {};
      routeTrips.forEach(trip => {
        const key = trip.trip_headsign || trip.direction_id || 'default';
        if (!directionMap[key]) directionMap[key] = [];
        directionMap[key].push(trip);
      });
      
      const directions = [];
      
      Object.keys(directionMap).forEach((dirName, idx) => {
        const tripsInDir = directionMap[dirName];
        // Weź pierwszy trip dla tego kierunku (można by wybrać najwcześniejszy)
        const sampleTrip = tripsInDir[0];
        const tripStopTimes = stopTimesByTrip[sampleTrip.trip_id] || [];
        
        // Posortuj stop_times według stop_sequence
        tripStopTimes.sort((a, b) => parseInt(a.stop_sequence) - parseInt(b.stop_sequence));
        
        const stopsList = tripStopTimes.map(st => {
          const stopInfo = stopsMap[st.stop_id];
          return {
            id: st.stop_id,
            name: stopInfo ? stopInfo.stop_name : st.stop_id,
            coordinates: stopInfo && stopInfo.stop_lat && stopInfo.stop_lon ? 
              [parseFloat(stopInfo.stop_lat), parseFloat(stopInfo.stop_lon)] : undefined,
            times: [] // wypełnimy później dla tego konkretnego tripa
          };
        });
        
        // Dla każdego przystanku w tym kierunku zbierz czasy z różnych tripów
        const stopTimesByStop = {};
        tripsInDir.forEach(trip => {
          const times = stopTimesByTrip[trip.trip_id] || [];
          times.sort((a, b) => parseInt(a.stop_sequence) - parseInt(b.stop_sequence));
          times.forEach((st, idx) => {
            if (!stopTimesByStop[st.stop_id]) stopTimesByStop[st.stop_id] = [];
            // Dodaj czas, ale sprawdź, czy nie jest już dodany (unikaj duplikatów)
            const timeStr = st.departure_time || st.arrival_time;
            if (timeStr && !stopTimesByStop[st.stop_id].includes(timeStr)) {
              stopTimesByStop[st.stop_id].push(timeStr);
            }
          });
        });
        
        // Posortuj czasy dla każdego przystanku
        Object.keys(stopTimesByStop).forEach(stopId => {
          stopTimesByStop[stopId].sort((a, b) => a.localeCompare(b));
        });
        
        // Zaktualizuj czasy w stopsList
        stopsList.forEach(stop => {
          if (stopTimesByStop[stop.id]) {
            // Konwertuj na format { time: string, dayTypes: [...] }
            // Na podstawie calendar – które dni obowiązuje ten kierunek
            const dayTypes = [];
            const serviceId = sampleTrip.service_id;
            const cal = calendarMap[serviceId];
            if (cal) {
              if (cal.monday === '1' || cal.tuesday === '1' || cal.wednesday === '1' || cal.thursday === '1' || cal.friday === '1') {
                dayTypes.push('weekday');
              }
              if (cal.saturday === '1' || cal.sunday === '1') {
                dayTypes.push('weekend');
              }
            }
            stop.times = stopTimesByStop[stop.id].map(time => ({
              time: time.substring(0, 5), // HH:MM
              dayTypes: dayTypes.length > 0 ? dayTypes : ['weekday', 'weekend']
            }));
          }
        });
        
        directions.push({
          id: `${route.route_id}-${idx}`,
          name: dirName !== 'default' ? dirName : `Kierunek ${idx + 1}`,
          stops: stopsList
        });
      });
      
      if (directions.length > 0) {
        lines.push({
          id: route.route_id,
          name: route.route_short_name || route.route_long_name || `Linia ${route.route_id}`,
          operator: route.route_desc || 'MZK Żyrardów',
          color: route.route_color ? `#${route.route_color}` : '#2e7d32',
          directions: directions
        });
      }
    });
    
    // 8. Generuj plik TypeScript
    const outputContent = `// Automatycznie wygenerowane dane GTFS z ${GTFS_URL}
// Data generowania: ${new Date().toISOString()}
// Liczba linii: ${lines.length}

import { AppData } from '../types';

export const gtfsData: AppData = {
  version: 3,
  lastUpdated: '${new Date().toISOString().split('T')[0]}',
  lines: ${JSON.stringify(lines, null, 2)}
};

// Eksport współrzędnych przystanków
export const stopCoordinates = ${JSON.stringify(stopCoordinates, null, 2)};
`;
    
    fs.writeFileSync(OUTPUT_FILE, outputContent, 'utf8');
    console.log(`✅ Wygenerowano ${OUTPUT_FILE} (${lines.length} linii)`);
    
    // 9. Wyczyść katalog tymczasowy
    if (tempDirCreated) {
      fs.rmSync(TEMP_DIR, { recursive: true, force: true });
      console.log('🧹 Katalog tymczasowy usunięty.');
    }
    
    return 0;
    
  } catch (error) {
    console.error('❌ Błąd podczas przetwarzania GTFS:', error.message);
    console.log('⚠️  Używam danych zastępczych (fallback).');
    
    // Jeśli nie udało się pobrać, utwórz plik z pustymi danymi lub skopiuj fallback
    // Jeśli istnieje plik fallback, skopiuj go
    if (fs.existsSync(FALLBACK_FILE)) {
      fs.copyFileSync(FALLBACK_FILE, OUTPUT_FILE);
      console.log(`✅ Skopiowano dane zastępcze z ${FALLBACK_FILE}`);
    } else {
      // Utwórz minimalny plik z pustymi danymi
      const fallbackContent = `// Dane zastępcze – GTFS niedostępne
import { AppData } from '../types';
export const gtfsData: AppData = {
  version: 3,
  lastUpdated: '${new Date().toISOString().split('T')[0]}',
  lines: []
};
export const stopCoordinates = {};
`;
      fs.writeFileSync(OUTPUT_FILE, fallbackContent, 'utf8');
      console.log(`✅ Utworzono plik zastępczy ${OUTPUT_FILE}`);
    }
    
    // Zwracamy 0, aby nie przerywać builda
    return 0;
  }
}

// Jeśli plik jest wykonywany bezpośrednio
if (require.main === module) {
  main().then(code => process.exit(code));
}
