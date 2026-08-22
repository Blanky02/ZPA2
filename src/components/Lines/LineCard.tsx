import React from 'react';
import { Card, CardContent, Typography, Box, Chip, IconButton } from '@mui/material';
import { Star, StarBorder } from '@mui/icons-material';
import { Line } from '../../types';
import { useDataContext } from '../../context/DataContext';

interface LineCardProps {
  line: Line;
  onClick: () => void;
}

export const LineCard: React.FC<LineCardProps> = ({ line, onClick }) => {
  const { isFavoriteLine, toggleFavoriteLine } = useDataContext();
  const fav = isFavoriteLine(line.id);

  const stopsPreview = line.directions[0]?.stops.map(s => s.name).join(' → ') || '';

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavoriteLine(line.id);
  };

  return (
    <Card
      sx={{
        mb: 1.5,
        cursor: 'pointer',
        transition: '0.15s',
        '&:hover': { borderColor: 'primary.main' },
        border: 1,
        borderColor: fav ? 'primary.main' : 'divider',
        bgcolor: fav ? 'action.hover' : 'background.paper',
      }}
      onClick={onClick}
    >
      <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1.5, px: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flex: 1 }}>
          <Chip
            label={line.id}
            size="medium"
            sx={{
              bgcolor: line.color || 'primary.main',
              color: 'white',
              fontWeight: 700,
              minWidth: 38,
            }}
          />
          <Box sx={{ overflow: 'hidden' }}>
            <Typography variant="body1" fontWeight={600} noWrap>
              {line.name}
            </Typography>
            <Typography variant="caption" color="text.secondary" noWrap display="block">
              {stopsPreview}
            </Typography>
          </Box>
        </Box>
        <IconButton size="small" onClick={handleFavoriteClick} color={fav ? 'primary' : 'default'}>
          {fav ? <Star /> : <StarBorder />}
        </IconButton>
      </CardContent>
    </Card>
  );
};
