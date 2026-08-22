import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppData, Line, Direction, Favorite, FavoriteLine, FavoriteStop, ScheduleFilter, DayType, DayOfWeek, Stop, isFavoriteLine as isFavoriteLineGuard, isFavoriteStop as isFavoriteStopGuard } from '../types';
import { getGtfsData } from '../data/useGtfsData';

type DataContextType = {
  data: AppData;
  favorites: Favorite[];
  toggleFavoriteLine: (lineId: string, directionId?: string) => void;
  toggleFavoriteStop: (stopId: string, stopName: string, lineId: string, directionId: string) => void;
  isFavoriteLine: (lineId: string, directionId?: string) => boolean;
  isFavoriteStop: (stopId: string) => boolean;
  getLine: (id: string) => Line | undefined;
  getDirection: (lineId: string, directionId: string) => Direction | undefined;
  filter: ScheduleFilter;
  setFilter: (filter: ScheduleFilter) => void;
  getStopsForDay: (lineId: string, directionId: string, dayType: DayType, dayOfWeek?: DayOfWeek) => Stop[];
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useDataContext = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useDataContext must be used within DataProvider');
  return context;
};

const loadFavorites = (): Favorite[] => {
  try {
    const stored = localStorage.getItem('bus_favorites_mui_v2');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data] = useState<AppData>(() => getGtfsData());
  const [favorites, setFavorites] = useState<Favorite[]>(loadFavorites);
  const [filter, setFilter] = useState<ScheduleFilter>({
    lineId: '',
    directionId: '',
    dayType: 'all',
  });

  const toggleFavoriteLine = (lineId: string, directionId?: string) => {
    setFavorites((prev) => {
      const exists = prev.some(f => isFavoriteLineGuard(f) && f.lineId === lineId && f.directionId === directionId);
      let newFavs: Favorite[];
      if (exists) {
        newFavs = prev.filter(f => !(isFavoriteLineGuard(f) && f.lineId === lineId && f.directionId === directionId));
      } else {
        newFavs = [...prev, { lineId, directionId } as FavoriteLine];
      }
      localStorage.setItem('bus_favorites_mui_v2', JSON.stringify(newFavs));
      return newFavs;
    });
  };

  const toggleFavoriteStop = (stopId: string, stopName: string, lineId: string, directionId: string) => {
    setFavorites((prev) => {
      const exists = prev.some(f => isFavoriteStopGuard(f) && f.stopId === stopId);
      let newFavs: Favorite[];
      if (exists) {
        newFavs = prev.filter(f => !(isFavoriteStopGuard(f) && f.stopId === stopId));
      } else {
        newFavs = [...prev, { stopId, stopName, lineId, directionId } as FavoriteStop];
      }
      localStorage.setItem('bus_favorites_mui_v2', JSON.stringify(newFavs));
      return newFavs;
    });
  };

  const isFavoriteLine = (lineId: string, directionId?: string) => {
    return favorites.some(f => isFavoriteLineGuard(f) && f.lineId === lineId && f.directionId === directionId);
  };

  const isFavoriteStop = (stopId: string) => {
    return favorites.some(f => isFavoriteStopGuard(f) && f.stopId === stopId);
  };

  const getLine = (id: string) => data.lines.find(l => l.id === id);
  const getDirection = (lineId: string, directionId: string) => {
    const line = getLine(lineId);
    return line?.directions.find(d => d.id === directionId);
  };

  const getStopsForDay = (lineId: string, directionId: string, dayType: DayType, dayOfWeek?: DayOfWeek) => {
    const dir = getDirection(lineId, directionId);
    if (!dir) return [];
    return dir.stops.map(stop => {
      const filteredTimes = stop.times.filter(t => {
        if (dayType === 'all') return true;
        if (dayType === 'weekday') return t.dayTypes?.includes('weekday') ?? false;
        if (dayType === 'weekend') return t.dayTypes?.includes('weekend') ?? false;
        if (dayType === 'holiday') return t.dayTypes?.includes('holiday') ?? false;
        return false;
      });
      return { ...stop, times: filteredTimes };
    });
  };

  return (
    <DataContext.Provider value={{
      data,
      favorites,
      toggleFavoriteLine,
      toggleFavoriteStop,
      isFavoriteLine,
      isFavoriteStop,
      getLine,
      getDirection,
      filter,
      setFilter,
      getStopsForDay,
    }}>
      {children}
    </DataContext.Provider>
  );
};
