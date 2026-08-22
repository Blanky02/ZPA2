import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import { MainLayout } from './components/Layout/MainLayout';
import { LinesList } from './components/Lines/LinesList';
import { FavoritesSection } from './components/Lines/FavoritesSection';
import { ScheduleView } from './components/Schedule/ScheduleView';
import { MapView } from './components/Map/MapView';
import { AboutView } from './components/About/AboutView';
import { Box } from '@mui/material';

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'schedule' | 'map' | 'about'>('home');
  const [selectedLineId, setSelectedLineId] = useState<string | null>(null);

  const handleLineSelect = (lineId: string) => {
    setSelectedLineId(lineId);
    setCurrentView('schedule');
  };

  const handleBackFromSchedule = () => {
    setCurrentView('home');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <Box>
            <FavoritesSection onLineSelect={handleLineSelect} />
            <LinesList onLineSelect={handleLineSelect} />
          </Box>
        );
      case 'schedule':
        return selectedLineId ? (
          <ScheduleView lineId={selectedLineId} onBack={handleBackFromSchedule} />
        ) : null;
      case 'map':
        return <MapView />;
      case 'about':
        return <AboutView />;
      default:
        return null;
    }
  };

  return (
    <ThemeProvider>
      <DataProvider>
        <MainLayout currentView={currentView} onViewChange={(view) => setCurrentView(view as any)}>
          {renderContent()}
        </MainLayout>
      </DataProvider>
    </ThemeProvider>
  );
}

export default App;
