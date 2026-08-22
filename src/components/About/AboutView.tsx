import React from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';

export const AboutView: React.FC = () => {
  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="h6" gutterBottom>
          O aplikacji
        </Typography>
        <Typography variant="body2" paragraph>
          PWA dla pasażerów komunikacji miejskiej w Żyrardowie. Działa offline, zapisuje dane w pamięci podręcznej.
        </Typography>
        <Typography variant="body2" paragraph>
          <strong>Linie:</strong> 1, 2, 3 (przykładowe trasy).
        </Typography>
        <Typography variant="body2" paragraph>
          <strong>Cel:</strong> Szybki podgląd rozkładów bez konieczności łączenia z internetem.
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Typography variant="caption" color="text.secondary">
          Autor: Better DeepSeek | Żyrardów 2026
        </Typography>
      </Paper>
    </Box>
  );
};
