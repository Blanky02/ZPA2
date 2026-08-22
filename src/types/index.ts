export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

export interface StopTime {
  time: string; // HH:MM
  dayTypes?: ('weekday' | 'weekend' | 'holiday')[];
}

export interface Stop {
  name: string;
  times: StopTime[];
  coordinates?: [number, number];
}

export interface Direction {
  id: string;
  name: string;
  stops: Stop[];
}

export interface Line {
  id: string;
  name: string;
  operator: string;
  directions: Direction[];
  color?: string;
}

export interface AppData {
  lines: Line[];
  version: number;
  lastUpdated: string;
}

export interface ScheduleFilter {
  lineId: string;
  directionId: string;
  dayType: 'weekday' | 'weekend' | 'holiday' | 'all';
}

export interface Favorite {
  lineId: string;
  directionId?: string;
}
