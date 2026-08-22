import React, { useState } from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import { useDataContext } from '../../context/DataContext';
import { DayOfWeek, DayType } from '../../types';
import { StopItem } from '../Schedule/StopItem';

const DAYS: { label: string; value: DayOfWeek }[] = [
  { label: 'Pon', value: 'monday' },
  { label: 'Wt', value: 'tuesday' },
  { label: 'Śr', value: 'wednesday' },
  { label: 'Czw', value: 'thursday' },
  { label: 'Pt', value: 'friday' },
  { label: 'Sob', value: 'saturday' },
  { label: 'Ndz', value: 'sunday' },
];

interface WeekViewProps {
  lineId: string;
  directionId: string;
}

export const WeekView: React.FC<WeekViewProps> = ({ lineId, directionId }) => {
  const { getStopsForDay } = useDataContext();
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('monday');

  const handleDayChange = (day: DayOfWeek) => {
    setSelectedDay(day);
  };

  const stops = getStopsForDay(lineId, directionId, 'all', selectedDay);
  const dayType: DayType = (selectedDay === 'saturday' || selectedDay === 'sunday') ? 'weekend' : 'weekday';

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 1, mb: 2 }}>
        <Typography variant="subtitle2" gutterBottom>
          Wybierz dzień tygodnia:
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
          {DAYS.map(day => (
            <Button
              key={day.value}
              variant={selectedDay === day.value ? 'contained' : 'outlined'}
              size="small"
              onClick={() => handleDayChange(day.value)}
              sx={{ minWidth: 36, px: 1, py: 0.5, fontSize: '0.75rem' }}
            >
              {day.label}
            </Button>
          ))}
        </Box>
      </Paper>

      <Paper variant="outlined" sx={{ p: 1 }}>
        {stops.length > 0 ? (
          stops.map((stop, idx) => (
            <StopItem key={idx} stop={stop} dayType={dayType} lineId={lineId} directionId={directionId} />
          ))
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
            Brak rozkładu dla wybranego dnia.
          </Typography>
        )}
      </Paper>
    </Box>
  );
};
