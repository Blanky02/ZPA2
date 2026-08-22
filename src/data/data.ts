import { AppData, DayOfWeek } from '../types';

// Przykładowe dane z rozszerzoną strukturą – dni tygodnia i przewoźnicy
export const initialData: AppData = {
  version: 2,
  lastUpdated: '2026-08-22',
  lines: [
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
            { 
              name: 'Dworzec PKP', 
              coordinates: [52.048, 20.446],
              times: [
                { time: '05:30', dayTypes: ['weekday'] },
                { time: '06:10', dayTypes: ['weekday', 'weekend'] },
                { time: '07:00', dayTypes: ['weekday'] },
                { time: '08:00', dayTypes: ['weekday', 'weekend'] },
                { time: '09:00', dayTypes: ['weekday'] },
                { time: '10:00', dayTypes: ['weekday', 'weekend'] },
                { time: '11:00', dayTypes: ['weekday'] },
                { time: '12:00', dayTypes: ['weekday', 'weekend'] },
                { time: '13:00', dayTypes: ['weekday'] },
                { time: '14:00', dayTypes: ['weekday', 'weekend'] },
                { time: '15:00', dayTypes: ['weekday'] },
                { time: '16:00', dayTypes: ['weekday', 'weekend'] },
                { time: '17:00', dayTypes: ['weekday'] },
                { time: '18:00', dayTypes: ['weekday', 'weekend'] },
                { time: '19:00', dayTypes: ['weekday'] },
                { time: '20:00', dayTypes: ['weekday', 'weekend'] }
              ]
            },
            { 
              name: 'Plac Jana Pawła II', 
              coordinates: [52.053, 20.442],
              times: [
                { time: '05:35', dayTypes: ['weekday'] },
                { time: '06:15', dayTypes: ['weekday', 'weekend'] },
                { time: '07:05', dayTypes: ['weekday'] },
                { time: '08:05', dayTypes: ['weekday', 'weekend'] },
                { time: '09:05', dayTypes: ['weekday'] },
                { time: '10:05', dayTypes: ['weekday', 'weekend'] },
                { time: '11:05', dayTypes: ['weekday'] },
                { time: '12:05', dayTypes: ['weekday', 'weekend'] },
                { time: '13:05', dayTypes: ['weekday'] },
                { time: '14:05', dayTypes: ['weekday', 'weekend'] },
                { time: '15:05', dayTypes: ['weekday'] },
                { time: '16:05', dayTypes: ['weekday', 'weekend'] },
                { time: '17:05', dayTypes: ['weekday'] },
                { time: '18:05', dayTypes: ['weekday', 'weekend'] },
                { time: '19:05', dayTypes: ['weekday'] },
                { time: '20:05', dayTypes: ['weekday', 'weekend'] }
              ]
            },
            { 
              name: 'Urząd Miasta', 
              coordinates: [52.055, 20.438],
              times: [
                { time: '05:38', dayTypes: ['weekday'] },
                { time: '06:18', dayTypes: ['weekday', 'weekend'] },
                { time: '07:08', dayTypes: ['weekday'] },
                { time: '08:08', dayTypes: ['weekday', 'weekend'] },
                { time: '09:08', dayTypes: ['weekday'] },
                { time: '10:08', dayTypes: ['weekday', 'weekend'] },
                { time: '11:08', dayTypes: ['weekday'] },
                { time: '12:08', dayTypes: ['weekday', 'weekend'] },
                { time: '13:08', dayTypes: ['weekday'] },
                { time: '14:08', dayTypes: ['weekday', 'weekend'] },
                { time: '15:08', dayTypes: ['weekday'] },
                { time: '16:08', dayTypes: ['weekday', 'weekend'] },
                { time: '17:08', dayTypes: ['weekday'] },
                { time: '18:08', dayTypes: ['weekday', 'weekend'] },
                { time: '19:08', dayTypes: ['weekday'] },
                { time: '20:08', dayTypes: ['weekday', 'weekend'] }
              ]
            },
            { 
              name: 'Modła', 
              coordinates: [52.060, 20.430],
              times: [
                { time: '05:45', dayTypes: ['weekday'] },
                { time: '06:25', dayTypes: ['weekday', 'weekend'] },
                { time: '07:15', dayTypes: ['weekday'] },
                { time: '08:15', dayTypes: ['weekday', 'weekend'] },
                { time: '09:15', dayTypes: ['weekday'] },
                { time: '10:15', dayTypes: ['weekday', 'weekend'] },
                { time: '11:15', dayTypes: ['weekday'] },
                { time: '12:15', dayTypes: ['weekday', 'weekend'] },
                { time: '13:15', dayTypes: ['weekday'] },
                { time: '14:15', dayTypes: ['weekday', 'weekend'] },
                { time: '15:15', dayTypes: ['weekday'] },
                { time: '16:15', dayTypes: ['weekday', 'weekend'] },
                { time: '17:15', dayTypes: ['weekday'] },
                { time: '18:15', dayTypes: ['weekday', 'weekend'] },
                { time: '19:15', dayTypes: ['weekday'] },
                { time: '20:15', dayTypes: ['weekday', 'weekend'] }
              ]
            }
          ]
        },
        {
          id: '1b',
          name: 'Modła → Dworzec PKP',
          stops: [
            { 
              name: 'Modła', 
              coordinates: [52.060, 20.430],
              times: [
                { time: '05:50', dayTypes: ['weekday'] },
                { time: '06:30', dayTypes: ['weekday', 'weekend'] },
                { time: '07:20', dayTypes: ['weekday'] },
                { time: '08:20', dayTypes: ['weekday', 'weekend'] },
                { time: '09:20', dayTypes: ['weekday'] },
                { time: '10:20', dayTypes: ['weekday', 'weekend'] },
                { time: '11:20', dayTypes: ['weekday'] },
                { time: '12:20', dayTypes: ['weekday', 'weekend'] },
                { time: '13:20', dayTypes: ['weekday'] },
                { time: '14:20', dayTypes: ['weekday', 'weekend'] },
                { time: '15:20', dayTypes: ['weekday'] },
                { time: '16:20', dayTypes: ['weekday', 'weekend'] },
                { time: '17:20', dayTypes: ['weekday'] },
                { time: '18:20', dayTypes: ['weekday', 'weekend'] },
                { time: '19:20', dayTypes: ['weekday'] }
              ]
            },
            { 
              name: 'Urząd Miasta', 
              coordinates: [52.055, 20.438],
              times: [
                { time: '05:55', dayTypes: ['weekday'] },
                { time: '06:35', dayTypes: ['weekday', 'weekend'] },
                { time: '07:25', dayTypes: ['weekday'] },
                { time: '08:25', dayTypes: ['weekday', 'weekend'] },
                { time: '09:25', dayTypes: ['weekday'] },
                { time: '10:25', dayTypes: ['weekday', 'weekend'] },
                { time: '11:25', dayTypes: ['weekday'] },
                { time: '12:25', dayTypes: ['weekday', 'weekend'] },
                { time: '13:25', dayTypes: ['weekday'] },
                { time: '14:25', dayTypes: ['weekday', 'weekend'] },
                { time: '15:25', dayTypes: ['weekday'] },
                { time: '16:25', dayTypes: ['weekday', 'weekend'] },
                { time: '17:25', dayTypes: ['weekday'] },
                { time: '18:25', dayTypes: ['weekday', 'weekend'] },
                { time: '19:25', dayTypes: ['weekday'] }
              ]
            },
            { 
              name: 'Plac Jana Pawła II', 
              coordinates: [52.053, 20.442],
              times: [
                { time: '05:58', dayTypes: ['weekday'] },
                { time: '06:38', dayTypes: ['weekday', 'weekend'] },
                { time: '07:28', dayTypes: ['weekday'] },
                { time: '08:28', dayTypes: ['weekday', 'weekend'] },
                { time: '09:28', dayTypes: ['weekday'] },
                { time: '10:28', dayTypes: ['weekday', 'weekend'] },
                { time: '11:28', dayTypes: ['weekday'] },
                { time: '12:28', dayTypes: ['weekday', 'weekend'] },
                { time: '13:28', dayTypes: ['weekday'] },
                { time: '14:28', dayTypes: ['weekday', 'weekend'] },
                { time: '15:28', dayTypes: ['weekday'] },
                { time: '16:28', dayTypes: ['weekday', 'weekend'] },
                { time: '17:28', dayTypes: ['weekday'] },
                { time: '18:28', dayTypes: ['weekday', 'weekend'] },
                { time: '19:28', dayTypes: ['weekday'] }
              ]
            },
            { 
              name: 'Dworzec PKP', 
              coordinates: [52.048, 20.446],
              times: [
                { time: '06:05', dayTypes: ['weekday'] },
                { time: '06:45', dayTypes: ['weekday', 'weekend'] },
                { time: '07:35', dayTypes: ['weekday'] },
                { time: '08:35', dayTypes: ['weekday', 'weekend'] },
                { time: '09:35', dayTypes: ['weekday'] },
                { time: '10:35', dayTypes: ['weekday', 'weekend'] },
                { time: '11:35', dayTypes: ['weekday'] },
                { time: '12:35', dayTypes: ['weekday', 'weekend'] },
                { time: '13:35', dayTypes: ['weekday'] },
                { time: '14:35', dayTypes: ['weekday', 'weekend'] },
                { time: '15:35', dayTypes: ['weekday'] },
                { time: '16:35', dayTypes: ['weekday', 'weekend'] },
                { time: '17:35', dayTypes: ['weekday'] },
                { time: '18:35', dayTypes: ['weekday', 'weekend'] },
                { time: '19:35', dayTypes: ['weekday'] }
              ]
            }
          ]
        }
      ]
    },
    // Linie 2 i 3 podobnie – dla zwięzłości użyję uproszczonej wersji z tymi samymi przystankami, ale różnymi czasami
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
            { name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: [{ time: '05:45', dayTypes: ['weekday'] }, { time: '06:30', dayTypes: ['weekday','weekend'] }, { time: '07:20', dayTypes: ['weekday'] }, { time: '08:20', dayTypes: ['weekday','weekend'] }, { time: '09:20', dayTypes: ['weekday'] }, { time: '10:20', dayTypes: ['weekday','weekend'] }, { time: '11:20', dayTypes: ['weekday'] }, { time: '12:20', dayTypes: ['weekday','weekend'] }, { time: '13:20', dayTypes: ['weekday'] }, { time: '14:20', dayTypes: ['weekday','weekend'] }, { time: '15:20', dayTypes: ['weekday'] }, { time: '16:20', dayTypes: ['weekday','weekend'] }, { time: '17:20', dayTypes: ['weekday'] }, { time: '18:20', dayTypes: ['weekday','weekend'] }, { time: '19:20', dayTypes: ['weekday'] }] },
            { name: 'Mestwin', coordinates: [52.045, 20.450], times: [{ time: '05:50', dayTypes: ['weekday'] }, { time: '06:35', dayTypes: ['weekday','weekend'] }, { time: '07:25', dayTypes: ['weekday'] }, { time: '08:25', dayTypes: ['weekday','weekend'] }, { time: '09:25', dayTypes: ['weekday'] }, { time: '10:25', dayTypes: ['weekday','weekend'] }, { time: '11:25', dayTypes: ['weekday'] }, { time: '12:25', dayTypes: ['weekday','weekend'] }, { time: '13:25', dayTypes: ['weekday'] }, { time: '14:25', dayTypes: ['weekday','weekend'] }, { time: '15:25', dayTypes: ['weekday'] }, { time: '16:25', dayTypes: ['weekday','weekend'] }, { time: '17:25', dayTypes: ['weekday'] }, { time: '18:25', dayTypes: ['weekday','weekend'] }, { time: '19:25', dayTypes: ['weekday'] }] },
            { name: 'Korfantego', coordinates: [52.042, 20.455], times: [{ time: '05:54', dayTypes: ['weekday'] }, { time: '06:39', dayTypes: ['weekday','weekend'] }, { time: '07:29', dayTypes: ['weekday'] }, { time: '08:29', dayTypes: ['weekday','weekend'] }, { time: '09:29', dayTypes: ['weekday'] }, { time: '10:29', dayTypes: ['weekday','weekend'] }, { time: '11:29', dayTypes: ['weekday'] }, { time: '12:29', dayTypes: ['weekday','weekend'] }, { time: '13:29', dayTypes: ['weekday'] }, { time: '14:29', dayTypes: ['weekday','weekend'] }, { time: '15:29', dayTypes: ['weekday'] }, { time: '16:29', dayTypes: ['weekday','weekend'] }, { time: '17:29', dayTypes: ['weekday'] }, { time: '18:29', dayTypes: ['weekday','weekend'] }, { time: '19:29', dayTypes: ['weekday'] }] },
            { name: 'Szpital', coordinates: [52.038, 20.458], times: [{ time: '06:00', dayTypes: ['weekday'] }, { time: '06:45', dayTypes: ['weekday','weekend'] }, { time: '07:35', dayTypes: ['weekday'] }, { time: '08:35', dayTypes: ['weekday','weekend'] }, { time: '09:35', dayTypes: ['weekday'] }, { time: '10:35', dayTypes: ['weekday','weekend'] }, { time: '11:35', dayTypes: ['weekday'] }, { time: '12:35', dayTypes: ['weekday','weekend'] }, { time: '13:35', dayTypes: ['weekday'] }, { time: '14:35', dayTypes: ['weekday','weekend'] }, { time: '15:35', dayTypes: ['weekday'] }, { time: '16:35', dayTypes: ['weekday','weekend'] }, { time: '17:35', dayTypes: ['weekday'] }, { time: '18:35', dayTypes: ['weekday','weekend'] }, { time: '19:35', dayTypes: ['weekday'] }] }
          ]
        },
        {
          id: '2b',
          name: 'Szpital → Dworzec PKP',
          stops: [
            { name: 'Szpital', coordinates: [52.038, 20.458], times: [{ time: '06:05', dayTypes: ['weekday'] }, { time: '06:50', dayTypes: ['weekday','weekend'] }, { time: '07:40', dayTypes: ['weekday'] }, { time: '08:40', dayTypes: ['weekday','weekend'] }, { time: '09:40', dayTypes: ['weekday'] }, { time: '10:40', dayTypes: ['weekday','weekend'] }, { time: '11:40', dayTypes: ['weekday'] }, { time: '12:40', dayTypes: ['weekday','weekend'] }, { time: '13:40', dayTypes: ['weekday'] }, { time: '14:40', dayTypes: ['weekday','weekend'] }, { time: '15:40', dayTypes: ['weekday'] }, { time: '16:40', dayTypes: ['weekday','weekend'] }, { time: '17:40', dayTypes: ['weekday'] }, { time: '18:40', dayTypes: ['weekday','weekend'] }, { time: '19:40', dayTypes: ['weekday'] }] },
            { name: 'Korfantego', coordinates: [52.042, 20.455], times: [{ time: '06:08', dayTypes: ['weekday'] }, { time: '06:53', dayTypes: ['weekday','weekend'] }, { time: '07:43', dayTypes: ['weekday'] }, { time: '08:43', dayTypes: ['weekday','weekend'] }, { time: '09:43', dayTypes: ['weekday'] }, { time: '10:43', dayTypes: ['weekday','weekend'] }, { time: '11:43', dayTypes: ['weekday'] }, { time: '12:43', dayTypes: ['weekday','weekend'] }, { time: '13:43', dayTypes: ['weekday'] }, { time: '14:43', dayTypes: ['weekday','weekend'] }, { time: '15:43', dayTypes: ['weekday'] }, { time: '16:43', dayTypes: ['weekday','weekend'] }, { time: '17:43', dayTypes: ['weekday'] }, { time: '18:43', dayTypes: ['weekday','weekend'] }, { time: '19:43', dayTypes: ['weekday'] }] },
            { name: 'Mestwin', coordinates: [52.045, 20.450], times: [{ time: '06:12', dayTypes: ['weekday'] }, { time: '06:57', dayTypes: ['weekday','weekend'] }, { time: '07:47', dayTypes: ['weekday'] }, { time: '08:47', dayTypes: ['weekday','weekend'] }, { time: '09:47', dayTypes: ['weekday'] }, { time: '10:47', dayTypes: ['weekday','weekend'] }, { time: '11:47', dayTypes: ['weekday'] }, { time: '12:47', dayTypes: ['weekday','weekend'] }, { time: '13:47', dayTypes: ['weekday'] }, { time: '14:47', dayTypes: ['weekday','weekend'] }, { time: '15:47', dayTypes: ['weekday'] }, { time: '16:47', dayTypes: ['weekday','weekend'] }, { time: '17:47', dayTypes: ['weekday'] }, { time: '18:47', dayTypes: ['weekday','weekend'] }, { time: '19:47', dayTypes: ['weekday'] }] },
            { name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: [{ time: '06:18', dayTypes: ['weekday'] }, { time: '07:03', dayTypes: ['weekday','weekend'] }, { time: '07:53', dayTypes: ['weekday'] }, { time: '08:53', dayTypes: ['weekday','weekend'] }, { time: '09:53', dayTypes: ['weekday'] }, { time: '10:53', dayTypes: ['weekday','weekend'] }, { time: '11:53', dayTypes: ['weekday'] }, { time: '12:53', dayTypes: ['weekday','weekend'] }, { time: '13:53', dayTypes: ['weekday'] }, { time: '14:53', dayTypes: ['weekday','weekend'] }, { time: '15:53', dayTypes: ['weekday'] }, { time: '16:53', dayTypes: ['weekday','weekend'] }, { time: '17:53', dayTypes: ['weekday'] }, { time: '18:53', dayTypes: ['weekday','weekend'] }, { time: '19:53', dayTypes: ['weekday'] }] }
          ]
        }
      ]
    },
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
            { name: 'Radziejów', coordinates: [52.065, 20.420], times: [{ time: '06:00', dayTypes: ['weekday'] }, { time: '07:00', dayTypes: ['weekday','weekend'] }, { time: '08:00', dayTypes: ['weekday'] }, { time: '09:00', dayTypes: ['weekday','weekend'] }, { time: '10:00', dayTypes: ['weekday'] }, { time: '11:00', dayTypes: ['weekday','weekend'] }, { time: '12:00', dayTypes: ['weekday'] }, { time: '13:00', dayTypes: ['weekday','weekend'] }, { time: '14:00', dayTypes: ['weekday'] }, { time: '15:00', dayTypes: ['weekday','weekend'] }, { time: '16:00', dayTypes: ['weekday'] }, { time: '17:00', dayTypes: ['weekday','weekend'] }, { time: '18:00', dayTypes: ['weekday'] }, { time: '19:00', dayTypes: ['weekday','weekend'] }] },
            { name: 'Plac Jana Pawła II', coordinates: [52.053, 20.442], times: [{ time: '06:10', dayTypes: ['weekday'] }, { time: '07:10', dayTypes: ['weekday','weekend'] }, { time: '08:10', dayTypes: ['weekday'] }, { time: '09:10', dayTypes: ['weekday','weekend'] }, { time: '10:10', dayTypes: ['weekday'] }, { time: '11:10', dayTypes: ['weekday','weekend'] }, { time: '12:10', dayTypes: ['weekday'] }, { time: '13:10', dayTypes: ['weekday','weekend'] }, { time: '14:10', dayTypes: ['weekday'] }, { time: '15:10', dayTypes: ['weekday','weekend'] }, { time: '16:10', dayTypes: ['weekday'] }, { time: '17:10', dayTypes: ['weekday','weekend'] }, { time: '18:10', dayTypes: ['weekday'] }, { time: '19:10', dayTypes: ['weekday','weekend'] }] },
            { name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: [{ time: '06:18', dayTypes: ['weekday'] }, { time: '07:18', dayTypes: ['weekday','weekend'] }, { time: '08:18', dayTypes: ['weekday'] }, { time: '09:18', dayTypes: ['weekday','weekend'] }, { time: '10:18', dayTypes: ['weekday'] }, { time: '11:18', dayTypes: ['weekday','weekend'] }, { time: '12:18', dayTypes: ['weekday'] }, { time: '13:18', dayTypes: ['weekday','weekend'] }, { time: '14:18', dayTypes: ['weekday'] }, { time: '15:18', dayTypes: ['weekday','weekend'] }, { time: '16:18', dayTypes: ['weekday'] }, { time: '17:18', dayTypes: ['weekday','weekend'] }, { time: '18:18', dayTypes: ['weekday'] }, { time: '19:18', dayTypes: ['weekday','weekend'] }] },
            { name: 'Jaktorów', coordinates: [52.070, 20.410], times: [{ time: '06:30', dayTypes: ['weekday'] }, { time: '07:30', dayTypes: ['weekday','weekend'] }, { time: '08:30', dayTypes: ['weekday'] }, { time: '09:30', dayTypes: ['weekday','weekend'] }, { time: '10:30', dayTypes: ['weekday'] }, { time: '11:30', dayTypes: ['weekday','weekend'] }, { time: '12:30', dayTypes: ['weekday'] }, { time: '13:30', dayTypes: ['weekday','weekend'] }, { time: '14:30', dayTypes: ['weekday'] }, { time: '15:30', dayTypes: ['weekday','weekend'] }, { time: '16:30', dayTypes: ['weekday'] }, { time: '17:30', dayTypes: ['weekday','weekend'] }, { time: '18:30', dayTypes: ['weekday'] }, { time: '19:30', dayTypes: ['weekday','weekend'] }] }
          ]
        },
        {
          id: '3b',
          name: 'Jaktorów → Radziejów',
          stops: [
            { name: 'Jaktorów', coordinates: [52.070, 20.410], times: [{ time: '06:40', dayTypes: ['weekday'] }, { time: '07:40', dayTypes: ['weekday','weekend'] }, { time: '08:40', dayTypes: ['weekday'] }, { time: '09:40', dayTypes: ['weekday','weekend'] }, { time: '10:40', dayTypes: ['weekday'] }, { time: '11:40', dayTypes: ['weekday','weekend'] }, { time: '12:40', dayTypes: ['weekday'] }, { time: '13:40', dayTypes: ['weekday','weekend'] }, { time: '14:40', dayTypes: ['weekday'] }, { time: '15:40', dayTypes: ['weekday','weekend'] }, { time: '16:40', dayTypes: ['weekday'] }, { time: '17:40', dayTypes: ['weekday','weekend'] }, { time: '18:40', dayTypes: ['weekday'] }, { time: '19:40', dayTypes: ['weekday','weekend'] }] },
            { name: 'Dworzec PKP', coordinates: [52.048, 20.446], times: [{ time: '06:50', dayTypes: ['weekday'] }, { time: '07:50', dayTypes: ['weekday','weekend'] }, { time: '08:50', dayTypes: ['weekday'] }, { time: '09:50', dayTypes: ['weekday','weekend'] }, { time: '10:50', dayTypes: ['weekday'] }, { time: '11:50', dayTypes: ['weekday','weekend'] }, { time: '12:50', dayTypes: ['weekday'] }, { time: '13:50', dayTypes: ['weekday','weekend'] }, { time: '14:50', dayTypes: ['weekday'] }, { time: '15:50', dayTypes: ['weekday','weekend'] }, { time: '16:50', dayTypes: ['weekday'] }, { time: '17:50', dayTypes: ['weekday','weekend'] }, { time: '18:50', dayTypes: ['weekday'] }, { time: '19:50', dayTypes: ['weekday','weekend'] }] },
            { name: 'Plac Jana Pawła II', coordinates: [52.053, 20.442], times: [{ time: '06:58', dayTypes: ['weekday'] }, { time: '07:58', dayTypes: ['weekday','weekend'] }, { time: '08:58', dayTypes: ['weekday'] }, { time: '09:58', dayTypes: ['weekday','weekend'] }, { time: '10:58', dayTypes: ['weekday'] }, { time: '11:58', dayTypes: ['weekday','weekend'] }, { time: '12:58', dayTypes: ['weekday'] }, { time: '13:58', dayTypes: ['weekday','weekend'] }, { time: '14:58', dayTypes: ['weekday'] }, { time: '15:58', dayTypes: ['weekday','weekend'] }, { time: '16:58', dayTypes: ['weekday'] }, { time: '17:58', dayTypes: ['weekday','weekend'] }, { time: '18:58', dayTypes: ['weekday'] }, { time: '19:58', dayTypes: ['weekday','weekend'] }] },
            { name: 'Radziejów', coordinates: [52.065, 20.420], times: [{ time: '07:10', dayTypes: ['weekday'] }, { time: '08:10', dayTypes: ['weekday','weekend'] }, { time: '09:10', dayTypes: ['weekday'] }, { time: '10:10', dayTypes: ['weekday','weekend'] }, { time: '11:10', dayTypes: ['weekday'] }, { time: '12:10', dayTypes: ['weekday','weekend'] }, { time: '13:10', dayTypes: ['weekday'] }, { time: '14:10', dayTypes: ['weekday','weekend'] }, { time: '15:10', dayTypes: ['weekday'] }, { time: '16:10', dayTypes: ['weekday','weekend'] }, { time: '17:10', dayTypes: ['weekday'] }, { time: '18:10', dayTypes: ['weekday','weekend'] }, { time: '19:10', dayTypes: ['weekday'] }, { time: '20:10', dayTypes: ['weekday','weekend'] }] }
          ]
        }
      ]
    }
  ]
};
