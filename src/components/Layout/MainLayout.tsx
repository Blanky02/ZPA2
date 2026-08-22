import React, { ReactNode } from 'react';
import { Box, Container, Paper } from '@mui/material';
import { Header } from './Header';
import { BottomNav } from './BottomNav';

interface MainLayoutProps {
  children: ReactNode;
  currentView: string;
  onViewChange: (view: string) => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children, currentView, onViewChange }) => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Header />
      <Container maxWidth="sm" sx={{ flex: 1, py: 2, px: { xs: 2, sm: 3 } }}>
        <Paper elevation={0} sx={{ p: 2, bgcolor: 'background.paper', borderRadius: 3 }}>
          {children}
        </Paper>
      </Container>
      <BottomNav currentView={currentView} onViewChange={onViewChange} />
    </Box>
  );
};
