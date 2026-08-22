import React, { useMemo } from 'react';
import { Box, Typography, Chip, IconButton } from '@mui/material';
import { Star, StarBorder } from '@mui/icons-material';
import { Stop, DayType } from '../../types';
import { useDataContext } from '../../context/DataContext';

interface StopItemProps {
  stop: Stop;
  dayType: DayType;
  lineId?: string;
  directionId?: string;
}

export const StopItem: React.FC<StopItemProps> = ({ stop, dayType, lineId, directionId }) => {
  const { isFavoriteStop, toggleFavoriteStop } = useDataContext();
  const fav = isFavoriteStop(stop.id);

  const filteredTimes = useMemo(() => {
    if (dayType === 'all') return stop.times;
    return stop.times.filter(t => t.dayTypes?.includes(dayType));
  }, [stop.times, dayType]);

  const nextDeparture = useMemo(() => {
    if (filteredTimes.length === 0) return null;
    const now = new Date();
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    for (const t of filteredTimes) {
      const [h, m] = t.time.split(':').map(Number);
      const depMinutes = h * 60 + m;
      if (depMinutes >= nowMinutes) return t.time;
    }
    return filteredTimes[0]?.time || null;
  }, [filteredTimes]);

  const handleToggleFavorite = () => {
    if (lineId && directionId) {
      toggleFavoriteStop(stop.id, stop.name, lineId, directionId);
    }
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1, borderBottom: 1, borderColor: 'divider', '&:last-child': { borderBottom: 'none' } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <Typography variant="body2" fontWeight={500}>
          {stop.name}
        </Typography>
        {lineId && directionId && (
          <IconButton size="small" onClick={handleToggleFavorite} color={fav ? 'primary' : 'default'}>
            {fav ? <Star fontSize="small" /> : <StarBorder fontSize="small" />}
          </IconButton>
        )}
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, justifyContent: 'flex-end' }}>
        {filteredTimes.slice(0, 8).map((t, idx) => {
          const isNext = t.time === nextDeparture;
          return (
            <Chip
              key={idx}
              label={t.time}
              size="small"
              color={isNext ? 'primary' : 'default'}
              variant={isNext ? 'filled' : 'outlined'}
              sx={{ fontSize: '0.7rem', height: 24 }}
            />
          );
        })}
        {filteredTimes.length > 8 && (
          <Chip label={`+${filteredTimes.length - 8}`} size="small" variant="outlined" sx={{ fontSize: '0.7rem', height: 24 }} />
        )}
      </Box>
    </Box>
  );
};
