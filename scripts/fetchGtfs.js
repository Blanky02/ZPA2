const fs = require('fs');
const path = require('path');
const https = require('https');
const { pipeline } = require('stream');
const { promisify } = require('util');
const streamPipeline = promisify(pipeline);
const AdmZip = require('adm-zip');
const csv = require('csv-parser');

const GTFS_URL = 'https://files.girlc.at/gtfs/zyrardow.zip';
const OUTPUT_DIR = path.join(__dirname, '../src/data');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'gtfsData.ts');
const TEMP_DIR = path.join(__dirname, '../temp_gtfs');
const ZIP_PATH = path.join(TEMP_DIR, 'zyrardow.zip');

if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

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

function readCsvFromZip(zip, entryName) {
  return new Promise((resolve, reject) => {
    const entry = zip.getEntry(entryName);
    if (!entry) return resolve([]);
    const results = [];
    const content = entry.getData().toString('utf8');
    const parser = csv({ separator: ',' });
    const lines = content.split('\n');
    // pierwsza linia to nagłówek
    const headers = lines[0].split(',').map(h => h.trim());
    for (let i = 1; i < lines.length; i++) {
      if (!lines[i].trim()) continue;
      const values = lines[i].split(',').map(v => v.trim());
      const obj = {};
      headers.forEach((h, idx) => { obj[h] = values[idx] || ''; });
      results.push(obj);
    }
    resolve(results);
  });
}

async function main() {
  try {
    // Jeśli plik już istnieje i nie jest pusty – pomiń
    if (fs.existsSync(OUTPUT_FILE)) {
      const stats = fs.statSync(OUTPUT_FILE);
      if (stats.size > 1000) {
        console.log(`ℹ️  Plik ${OUTPUT_FILE} już istnieje (${stats.size} bajtów). Pomijam pobieranie.`);
        return 0;
      }
    }

    if (!fs.existsSync(TEMP_DIR)) fs.mkdirSync(TEMP_DIR, { recursive: true });

    await downloadFile(GTFS_URL, ZIP_PATH);

    console.log('📦 Rozpakowywanie ZIP...');
    const zip = new AdmZip(ZIP_PATH);
    const entries = zip.getEntries();

    // Wczytaj pliki CSV z ZIP do pamięci
    console.log('📊 Przetwarzanie danych GTFS...');
    const routes = await readCsvFromZip(zip, 'routes.txt');
    const trips = await readCsvFromZip(zip, 'trips.txt');
    const stops = await readCsvFromZip(zip, 'stops.txt');
    const stopTimes = await readCsvFromZip(zip, 'stop_times.txt');
    const calendar = await readCsvFromZip(zip, 'calendar.txt');

    // Mapy dla szybkiego dostępu
    const stopsMap = {};
    stops.forEach(s => { stopsMap[s.stop_id] = s; });

    const calendarMap = {};
    calendar.forEach(c => { calendarMap[c.service_id] = c; });

    // Grupowanie stop_times według trip_id
    const stopTimesByTrip = {};
    stopTimes.forEach(st => {
      if (!stopTimesByTrip[st.trip_id]) stopTimesByTrip[st.trip_id] = [];
      stopTimesByTrip[st.trip_id].push(st);
    });

    // Grupowanie tripów według route_id
    const tripsByRoute = {};
    trips.forEach(t => {
      if (!tripsByRoute[t.route_id]) tripsByRoute[t.route_id] = [];
      tripsByRoute[t.route_id].push(t);
    });

    const lines = [];
    const stopCoordinates = {};

    stops.forEach(s => {
      if (s.stop_lat && s.stop_lon) {
        stopCoordinates[s.stop_name] = [parseFloat(s.stop_lat), parseFloat(s.stop_lon)];
      }
    });

    routes.forEach(route => {
      const routeTrips = tripsByRoute[route.route_id] || [];
      if (routeTrips.length === 0) return;

      const directionMap = {};
      routeTrips.forEach(trip => {
        const key = trip.trip_headsign || trip.direction_id || 'default';
        if (!directionMap[key]) directionMap[key] = [];
        directionMap[key].push(trip);
      });

      const directions = [];

      Object.keys(directionMap).forEach((dirName, idx) => {
        const tripsInDir = directionMap[dirName];
        const sampleTrip = tripsInDir[0];
        const tripStopTimes = stopTimesByTrip[sampleTrip.trip_id] || [];
        tripStopTimes.sort((a, b) => parseInt(a.stop_sequence) - parseInt(b.stop_sequence));

        const stopsList = tripStopTimes.map(st => {
          const stopInfo = stopsMap[st.stop_id];
          return {
            id: st.stop_id,
            name: stopInfo ? stopInfo.stop_name : st.stop_id,
            coordinates: stopInfo && stopInfo.stop_lat && stopInfo.stop_lon ?
              [parseFloat(stopInfo.stop_lat), parseFloat(stopInfo.stop_lon)] : undefined,
            times: []
          };
        });

        const stopTimesByStop = {};
        tripsInDir.forEach(trip => {
          const times = stopTimesByTrip[trip.trip_id] || [];
          times.sort((a, b) => parseInt(a.stop_sequence) - parseInt(b.stop_sequence));
          times.forEach(st => {
            if (!stopTimesByStop[st.stop_id]) stopTimesByStop[st.stop_id] = [];
            const timeStr = st.departure_time || st.arrival_time;
            if (timeStr && !stopTimesByStop[st.stop_id].includes(timeStr)) {
              stopTimesByStop[st.stop_id].push(timeStr);
            }
          });
        });

        Object.keys(stopTimesByStop).forEach(stopId => {
          stopTimesByStop[stopId].sort((a, b) => a.localeCompare(b));
        });

        stopsList.forEach(stop => {
          if (stopTimesByStop[stop.id]) {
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
              time: time.substring(0, 5),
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

    const outputContent = `// Automatycznie wygenerowane dane GTFS z ${GTFS_URL}
// Data generowania: ${new Date().toISOString()}
// Liczba linii: ${lines.length}

import { AppData } from '../types';

export const gtfsData: AppData = {
  version: 3,
  lastUpdated: '${new Date().toISOString().split('T')[0]}',
  lines: ${JSON.stringify(lines, null, 2)}
};

export const stopCoordinates = ${JSON.stringify(stopCoordinates, null, 2)};
`;

    fs.writeFileSync(OUTPUT_FILE, outputContent, 'utf8');
    console.log(`✅ Wygenerowano ${OUTPUT_FILE} (${lines.length} linii)`);

    // Wyczyść katalog tymczasowy
    fs.rmSync(TEMP_DIR, { recursive: true, force: true });
    console.log('🧹 Katalog tymczasowy usunięty.');
    return 0;

  } catch (error) {
    console.error('❌ Błąd podczas przetwarzania GTFS:', error.message);
    console.log('⚠️  Używam danych zastępczych (fallback).');

    // Utwórz pusty plik, aby aplikacja mogła użyć fallback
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
    return 0;
  }
}

if (require.main === module) {
  main().then(code => process.exit(code));
}
