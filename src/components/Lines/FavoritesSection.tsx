import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { useDataContext } from '../../context/DataContext';
import { LineCard } from './LineCard';

interface FavoritesSectionProps {
  onLineSelect: (lineId: string) => void;
}

export const FavoritesSection: React.FC<FavoritesSectionProps> = ({ onLineSelect }) => {
  const { data, favorites } = useDataContext();

  const favLines = data.lines.filter(line => favorites.some(f => f.lineId === line.id));

  if (favLines.length === 0) {
    return (
      <Paper variant="outlined" sx={{ p: 2, textAlign: 'center', bgcolor: 'action.hover', mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          ⭐ Dodaj ulubione, klikając gwiazdkę przy linii.
        </Typography>
      </Paper>
    );
  }

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 1 }}>
        ⭐ Ulubione
      </Typography>
      {favLines.map(line => (
        <LineCard key={line.id} line={line} onClick={() => onLineSelect(line.id)} />
      ))}
    </Box>
  );
};
