const fs = require('fs');
const path = require('path');
const pdfParse = require('pdf-parse');

const PDF_DIR = path.join(__dirname, '../pdfs');
const OUTPUT_DIR = path.join(__dirname, '../src/data');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'gtfsData.ts');

if (!fs.existsSync(PDF_DIR)) {
  console.error(`❌ Katalog ${PDF_DIR} nie istnieje. Utwórz go i wrzuć pliki PDF.`);
  process.exit(1);
}
if (!fs.existsSync(OUTPUT_DIR)) fs.mkdirSync(OUTPUT_DIR, { recursive: true });

const DAY_MAP = {
  'D': ['weekday'],
  'C': ['weekend'],
  '6': ['weekend'],
  '7+': ['weekend'],
  'D C': ['weekday', 'weekend'],
  'D C 6': ['weekday', 'weekend'],
  'D C 7+': ['weekday', 'weekend'],
  'C 7+': ['weekend'],
  'D 7+': ['weekday', 'weekend'],
};

function cleanName(name) {
  return name.replace(/^\d+\.?\s*/, '').trim();
}

function extractLineInfo(text) {
  const nameMatch = text.match(/Nazwa linii\s*:\s*(.+?)(?:\n|$)/i);
  const idMatch = text.match(/Oznaczenie linii komunikacyjnej\s*:\s*([A-Z0-9]+)/i);
  return {
    name: nameMatch ? nameMatch[1].trim() : 'Linia nieznana',
    id: idMatch ? idMatch[1].trim() : '?'
  };
}

function parseTable(text, direction = 'tam') {
  const lines = text.split('\n');
  const result = {
    directionName: direction === 'tam' ? 'Kierunek A' : 'Kierunek B',
    stops: []
  };

  let tableStart = false;
  let headers = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.includes('Lp') && line.includes('Dworce') && line.includes('NrPOW')) {
      tableStart = true;
      headers = line.split(/\s{2,}/).filter(h => h.trim() !== '');
      headers = headers.slice(4);
      continue;
    }
    if (tableStart && line.includes('Prędkość techniczna')) {
      break;
    }
    if (tableStart) {
      const parts = line.split(/\s{2,}/).filter(p => p.trim() !== '');
      if (parts.length >= 5) {
        const lp = parts[0];
        const stopName = parts[1] || '';
        const times = parts.slice(4);
        if (stopName.trim() !== '') {
          const stopTimes = [];
          for (let j = 0; j < times.length; j++) {
            const time = times[j];
            if (time.match(/^\d{2}:\d{2}$/)) {
              const dayType = headers[j] ? DAY_MAP[headers[j]] || ['weekday', 'weekend'] : ['weekday', 'weekend'];
              stopTimes.push({
                time: time,
                dayTypes: dayType
              });
            }
          }
          if (stopTimes.length > 0) {
            result.stops.push({
              id: `${direction}-${lp}`,
              name: cleanName(stopName),
              times: stopTimes,
              coordinates: undefined
            });
          }
        }
      }
    }
  }
  return result;
}

async function processPdf(filePath) {
  console.log(`📄 Przetwarzanie: ${path.basename(filePath)}`);
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  const text = data.text; // pdf-parse zwraca obiekt z właściwością text
  
  const sections = text.split(/z powrotem/i);
  const mainText = sections[0] || text;
  const returnText = sections[1] || '';

  const lineInfo = extractLineInfo(mainText);
  
  const directionA = parseTable(mainText, 'tam');
  const directionB = returnText ? parseTable(returnText, 'z powrotem') : null;

  const line = {
    id: lineInfo.id,
    name: lineInfo.name,
    operator: 'PKS Gostynin',
    color: '#2e7d32',
    directions: [directionA]
  };
  if (directionB && directionB.stops.length > 0) {
    line.directions.push(directionB);
  }

  console.log(`✅ Przetworzono: ${line.name} (${line.directions.length} kierunki)`);
  return line;
}

async function main() {
  const files = fs.readdirSync(PDF_DIR).filter(f => f.endsWith('.pdf') && f.startsWith('Linia-'));
  if (files.length === 0) {
    console.error('❌ Nie znaleziono plików PDF w katalogu pdfs/.');
    console.log('   Umieść pliki o nazwach: Linia-0-Spółdzielcza.pdf, Linia-1.pdf, itp.');
    process.exit(1);
  }

  console.log(`🔍 Znaleziono ${files.length} plików PDF.`);

  const lines = [];
  for (const file of files) {
    const filePath = path.join(PDF_DIR, file);
    try {
      const line = await processPdf(filePath);
      lines.push(line);
    } catch (err) {
      console.error(`❌ Błąd przetwarzania ${file}:`, err.message);
    }
  }

  const outputContent = `// Automatycznie wygenerowane dane z PDF-ów
// Data generowania: ${new Date().toISOString()}
// Liczba linii: ${lines.length}

import { AppData } from '../types';

export const gtfsData: AppData = {
  version: 3,
  lastUpdated: '${new Date().toISOString().split('T')[0]}',
  lines: ${JSON.stringify(lines, null, 2)}
};

export const stopCoordinates = {};
`;

  fs.writeFileSync(OUTPUT_FILE, outputContent, 'utf8');
  console.log(`✅ Wygenerowano ${OUTPUT_FILE} (${lines.length} linii)`);
  console.log('🎉 Gotowe! Uruchom npm start, aby zobaczyć dane w aplikacji.');
}

main().catch(err => {
  console.error('❌ Błąd:', err);
  process.exit(1);
});
