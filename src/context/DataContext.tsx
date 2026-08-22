import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppData, Line, Direction, Favorite, ScheduleFilter } from '../types';
import { initialData } from '../data/data';

type DataContextType = {
  data: AppData;
  favorites: Favorite[];
  toggleFavorite: (lineId: string, directionId?: string) => void;
  isFavorite: (lineId: string, directionId?: string) => boolean;
  getLine: (id: string) => Line | undefined;
  getDirection: (lineId: string, directionId: string) => Direction | undefined;
  filter: ScheduleFilter;
  setFilter: (filter: ScheduleFilter) => void;
};

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useDataContext = () => {
  const context = useContext(DataContext);
  if (!context) throw new Error('useDataContext must be used within DataProvider');
  return context;
};

const loadFavorites = (): Favorite[] => {
  try {
    const stored = localStorage.getItem('bus_favorites_mui');
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [data] = useState<AppData>(initialData);
  const [favorites, setFavorites] = useState<Favorite[]>(loadFavorites);
  const [filter, setFilter] = useState<ScheduleFilter>({
    lineId: '',
    directionId: '',
    dayType: 'all',
  });

  const toggleFavorite = (lineId: string, directionId?: string) => {
    setFavorites((prev) => {
      const exists = prev.some(f => f.lineId === lineId && f.directionId === directionId);
      let newFavs: Favorite[];
      if (exists) {
        newFavs = prev.filter(f => !(f.lineId === lineId && f.directionId === directionId));
      } else {
        newFavs = [...prev, { lineId, directionId }];
      }
      localStorage.setItem('bus_favorites_mui', JSON.stringify(newFavs));
      return newFavs;
    });
  };

  const isFavorite = (lineId: string, directionId?: string) => {
    return favorites.some(f => f.lineId === lineId && f.directionId === directionId);
  };

  const getLine = (id: string) => data.lines.find(l => l.id === id);

  const getDirection = (lineId: string, directionId: string) => {
    const line = getLine(lineId);
    return line?.directions.find(d => d.id === directionId);
  };

  return (
    <DataContext.Provider value={{
      data,
      favorites,
      toggleFavorite,
      isFavorite,
      getLine,
      getDirection,
      filter,
      setFilter,
    }}>
      {children}
    </DataContext.Provider>
  );
};
