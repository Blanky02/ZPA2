import React from 'react';
import { Box, Typography, Card, CardContent, IconButton, Chip } from '@mui/material';
import { Delete } from '@mui/icons-material';
import { useDataContext } from '../../context/DataContext';
import { isFavoriteStop } from '../../types';

export const FavoriteStops: React.FC = () => {
  const { favorites, toggleFavoriteStop, getLine } = useDataContext();
  const stopFavorites = favorites.filter(f => isFavoriteStop(f));

  if (stopFavorites.length === 0) {
    return (
      <Box sx={{ mb: 2 }}>
        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
          📍 Ulubione przystanki
        </Typography>
        <Card variant="outlined" sx={{ p: 2, bgcolor: 'action.hover', textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Dodaj przystanek do ulubionych, klikając w gwiazdkę przy nazwie przystanku.
          </Typography>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
        📍 Ulubione przystanki
      </Typography>
      {stopFavorites.map((fav) => {
        const line = getLine(fav.lineId);
        return (
          <Card key={fav.stopId} variant="outlined" sx={{ mb: 1, bgcolor: 'action.hover' }}>
            <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1, px: 2 }}>
              <Box>
                <Typography variant="body2" fontWeight={500}>
                  {fav.stopName}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {line?.name || fav.lineId} – {fav.directionId}
                </Typography>
                <Chip label={fav.lineId} size="small" sx={{ ml: 1, height: 20, fontSize: '0.65rem' }} />
              </Box>
              <IconButton size="small" onClick={() => toggleFavoriteStop(fav.stopId, fav.stopName, fav.lineId, fav.directionId)}>
                <Delete fontSize="small" />
              </IconButton>
            </CardContent>
          </Card>
        );
      })}
    </Box>
  );
};
