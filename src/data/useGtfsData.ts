import { AppData } from '../types';
import { initialData } from './data';
import { gtfsData } from './gtfsData';

let loadedData: AppData | null = null;

export function getGtfsData(): AppData {
  if (loadedData) return loadedData;
  
  try {
    if (gtfsData && gtfsData.lines && gtfsData.lines.length > 0) {
      loadedData = gtfsData;
      console.log(`✅ Używam danych GTFS (${gtfsData.lines.length} linii)`);
      return loadedData;
    }
  } catch (e) {
    console.warn('⚠️ Nie udało się załadować danych GTFS, używam przykładowych danych.', e);
  }
  
  loadedData = initialData;
  return loadedData;
}
