import React from 'react';
import { BottomNavigation, BottomNavigationAction, Paper } from '@mui/material';
import { Home, Map, Info } from '@mui/icons-material';

interface BottomNavProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, onViewChange }) => {
  return (
    <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, maxWidth: '480px', margin: '0 auto', zIndex: 1000 }} elevation={3}>
      <BottomNavigation
        value={currentView}
        onChange={(_, newValue) => onViewChange(newValue)}
        sx={{ bgcolor: 'background.paper' }}
      >
        <BottomNavigationAction label="Główna" value="home" icon={<Home />} />
        <BottomNavigationAction label="Mapa" value="map" icon={<Map />} />
        <BottomNavigationAction label="Informacje" value="about" icon={<Info />} />
      </BottomNavigation>
    </Paper>
  );
};
