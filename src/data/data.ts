import { AppData } from '../types';

// Pełna baza danych – linie 1-5, więcej przystanków i szczegółowe czasy
export const initialData: AppData = {
  version: 3,
  lastUpdated: '2026-08-22',
  lines: [
<<<<<<< HEAD
    // Linia 1 (istniejąca, rozszerzona o dni tygodnia)
=======
>>>>>>> 5223e19 (dodano dane z PDF-ów dla lini 0-10)
    {
      id: '1',
      name: 'Linia 1',
      operator: 'MZK Żyrardów',
      color: '#2e7d32',
      directions: [
        {
          id: '1a',
          name: 'Dworzec PKP → Modła',
          stops: [
            { id: '1a-1', name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: generateTimes('05:30', '20:00', 30, { weekday: true, weekend: true }) },
            { id: '1a-2', name: 'Plac Jana Pawła II', coordinates: [52.053, 20.442], times: generateTimes('05:35', '20:05', 30, { weekday: true, weekend: true }) },
            { id: '1a-3', name: 'Urząd Miasta', coordinates: [52.055, 20.438], times: generateTimes('05:38', '20:08', 30, { weekday: true, weekend: true }) },
            { id: '1a-4', name: 'Modła', coordinates: [52.060, 20.430], times: generateTimes('05:45', '20:15', 30, { weekday: true, weekend: true }) },
            { id: '1a-5', name: 'Osiedle Modła', coordinates: [52.063, 20.425], times: generateTimes('05:50', '20:20', 30, { weekday: true, weekend: false }) }
          ]
        },
        {
          id: '1b',
          name: 'Modła → Dworzec PKP',
          stops: [
            { id: '1b-1', name: 'Modła', coordinates: [52.060, 20.430], times: generateTimes('05:50', '19:20', 30, { weekday: true, weekend: true }) },
            { id: '1b-2', name: 'Urząd Miasta', coordinates: [52.055, 20.438], times: generateTimes('05:55', '19:25', 30, { weekday: true, weekend: true }) },
            { id: '1b-3', name: 'Plac Jana Pawła II', coordinates: [52.053, 20.442], times: generateTimes('05:58', '19:28', 30, { weekday: true, weekend: true }) },
            { id: '1b-4', name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: generateTimes('06:05', '19:35', 30, { weekday: true, weekend: true }) }
          ]
        }
      ]
    },
    // Linia 2 (istniejąca, rozszerzona)
    {
      id: '2',
      name: 'Linia 2',
      operator: 'MZK Żyrardów',
      color: '#1976d2',
      directions: [
        {
          id: '2a',
          name: 'Dworzec PKP → Szpital',
          stops: [
            { id: '2a-1', name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: generateTimes('05:45', '19:20', 30, { weekday: true, weekend: true }) },
            { id: '2a-2', name: 'Mestwin', coordinates: [52.045, 20.450], times: generateTimes('05:50', '19:25', 30, { weekday: true, weekend: true }) },
            { id: '2a-3', name: 'Korfantego', coordinates: [52.042, 20.455], times: generateTimes('05:54', '19:29', 30, { weekday: true, weekend: true }) },
            { id: '2a-4', name: 'Szpital', coordinates: [52.038, 20.458], times: generateTimes('06:00', '19:35', 30, { weekday: true, weekend: true }) }
          ]
        },
        {
          id: '2b',
          name: 'Szpital → Dworzec PKP',
          stops: [
            { id: '2b-1', name: 'Szpital', coordinates: [52.038, 20.458], times: generateTimes('06:05', '19:40', 30, { weekday: true, weekend: true }) },
            { id: '2b-2', name: 'Korfantego', coordinates: [52.042, 20.455], times: generateTimes('06:08', '19:43', 30, { weekday: true, weekend: true }) },
            { id: '2b-3', name: 'Mestwin', coordinates: [52.045, 20.450], times: generateTimes('06:12', '19:47', 30, { weekday: true, weekend: true }) },
            { id: '2b-4', name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: generateTimes('06:18', '19:53', 30, { weekday: true, weekend: true }) }
          ]
        }
      ]
    },
    // Linia 3 (istniejąca, rozszerzona)
    {
      id: '3',
      name: 'Linia 3',
      operator: 'MZK Żyrardów',
      color: '#ed6c02',
      directions: [
        {
          id: '3a',
          name: 'Radziejów → Jaktorów',
          stops: [
            { id: '3a-1', name: 'Radziejów', coordinates: [52.065, 20.420], times: generateTimes('06:00', '19:00', 30, { weekday: true, weekend: true }) },
            { id: '3a-2', name: 'Plac Jana Pawła II', coordinates: [52.053, 20.442], times: generateTimes('06:10', '19:10', 30, { weekday: true, weekend: true }) },
            { id: '3a-3', name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: generateTimes('06:18', '19:18', 30, { weekday: true, weekend: true }) },
            { id: '3a-4', name: 'Jaktorów', coordinates: [52.070, 20.410], times: generateTimes('06:30', '19:30', 30, { weekday: true, weekend: true }) }
          ]
        },
        {
          id: '3b',
          name: 'Jaktorów → Radziejów',
          stops: [
            { id: '3b-1', name: 'Jaktorów', coordinates: [52.070, 20.410], times: generateTimes('06:40', '19:40', 30, { weekday: true, weekend: true }) },
            { id: '3b-2', name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: generateTimes('06:50', '19:50', 30, { weekday: true, weekend: true }) },
            { id: '3b-3', name: 'Plac Jana Pawła II', coordinates: [52.053, 20.442], times: generateTimes('06:58', '19:58', 30, { weekday: true, weekend: true }) },
            { id: '3b-4', name: 'Radziejów', coordinates: [52.065, 20.420], times: generateTimes('07:10', '20:10', 30, { weekday: true, weekend: true }) }
          ]
        }
      ]
    },
    // Nowa linia 4
    {
      id: '4',
      name: 'Linia 4',
      operator: 'MZK Żyrardów',
      color: '#9c27b0',
      directions: [
        {
          id: '4a',
          name: 'Dworzec PKP → Osiedle Zachód',
          stops: [
            { id: '4a-1', name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: generateTimes('05:30', '21:00', 30, { weekday: true, weekend: true }) },
            { id: '4a-2', name: 'Centrum', coordinates: [52.050, 20.448], times: generateTimes('05:35', '21:05', 30, { weekday: true, weekend: true }) },
            { id: '4a-3', name: 'Szkoła nr 1', coordinates: [52.052, 20.452], times: generateTimes('05:40', '21:10', 30, { weekday: true, weekend: false }) },
            { id: '4a-4', name: 'Osiedle Zachód', coordinates: [52.055, 20.458], times: generateTimes('05:48', '21:18', 30, { weekday: true, weekend: true }) }
          ]
        },
        {
          id: '4b',
          name: 'Osiedle Zachód → Dworzec PKP',
          stops: [
            { id: '4b-1', name: 'Osiedle Zachód', coordinates: [52.055, 20.458], times: generateTimes('05:50', '21:20', 30, { weekday: true, weekend: true }) },
            { id: '4b-2', name: 'Szkoła nr 1', coordinates: [52.052, 20.452], times: generateTimes('05:55', '21:25', 30, { weekday: true, weekend: false }) },
            { id: '4b-3', name: 'Centrum', coordinates: [52.050, 20.448], times: generateTimes('05:58', '21:28', 30, { weekday: true, weekend: true }) },
            { id: '4b-4', name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: generateTimes('06:03', '21:33', 30, { weekday: true, weekend: true }) }
          ]
        }
      ]
    },
    // Nowa linia 5 – wariant z rzadszym kursowaniem w weekendy
    {
      id: '5',
      name: 'Linia 5',
      operator: 'MZK Żyrardów',
      color: '#d32f2f',
      directions: [
        {
          id: '5a',
          name: 'Dworzec PKP → Cmentarz',
          stops: [
            { id: '5a-1', name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: generateTimes('06:00', '20:00', 60, { weekday: true, weekend: true }) },
            { id: '5a-2', name: 'Kościół', coordinates: [52.050, 20.440], times: generateTimes('06:05', '20:05', 60, { weekday: true, weekend: true }) },
            { id: '5a-3', name: 'Szkoła nr 2', coordinates: [52.052, 20.435], times: generateTimes('06:10', '20:10', 60, { weekday: true, weekend: false }) },
            { id: '5a-4', name: 'Cmentarz', coordinates: [52.058, 20.428], times: generateTimes('06:18', '20:18', 60, { weekday: true, weekend: true }) }
          ]
        },
        {
          id: '5b',
          name: 'Cmentarz → Dworzec PKP',
          stops: [
            { id: '5b-1', name: 'Cmentarz', coordinates: [52.058, 20.428], times: generateTimes('06:20', '20:20', 60, { weekday: true, weekend: true }) },
            { id: '5b-2', name: 'Szkoła nr 2', coordinates: [52.052, 20.435], times: generateTimes('06:25', '20:25', 60, { weekday: true, weekend: false }) },
            { id: '5b-3', name: 'Kościół', coordinates: [52.050, 20.440], times: generateTimes('06:28', '20:28', 60, { weekday: true, weekend: true }) },
            { id: '5b-4', name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: generateTimes('06:33', '20:33', 60, { weekday: true, weekend: true }) }
          ]
        }
      ]
    }
  ]
};

// Helper do generowania czasów w interwałach
function generateTimes(start: string, end: string, intervalMinutes: number, options: { weekday: boolean, weekend: boolean }): { time: string, dayTypes?: ('weekday' | 'weekend')[] }[] {
  const times: { time: string, dayTypes?: ('weekday' | 'weekend')[] }[] = [];
  const [startH, startM] = start.split(':').map(Number);
  const [endH, endM] = end.split(':').map(Number);
  let current = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;
  while (current <= endMinutes) {
    const h = Math.floor(current / 60);
    const m = current % 60;
    const timeStr = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    const dayTypes: ('weekday' | 'weekend')[] = [];
    if (options.weekday) dayTypes.push('weekday');
    if (options.weekend) dayTypes.push('weekend');
    times.push({ time: timeStr, dayTypes });
    current += intervalMinutes;
  }
  return times;
}
