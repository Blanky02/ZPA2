export type DayOfWeek = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
export type DayType = 'weekday' | 'weekend' | 'holiday' | 'all';

export interface StopTime {
  time: string; // HH:MM
  dayTypes?: DayType[];
  daysOfWeek?: DayOfWeek[]; // opcjonalnie precyzyjne dni
}

export interface Stop {
  id: string; // unikalny identyfikator przystanku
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
  dayType: DayType;
  dayOfWeek?: DayOfWeek; // dla widoku tygodniowego
}

export interface FavoriteLine {
  lineId: string;
  directionId?: string;
}

export interface FavoriteStop {
  stopId: string;
  stopName: string;
  lineId: string;
  directionId: string;
}

export type Favorite = FavoriteLine | FavoriteStop;

export function isFavoriteLine(fav: Favorite): fav is FavoriteLine {
  return 'lineId' in fav && !('stopId' in fav);
}

export function isFavoriteStop(fav: Favorite): fav is FavoriteStop {
  return 'stopId' in fav;
}
