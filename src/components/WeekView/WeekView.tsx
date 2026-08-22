import React, { useState } from 'react';
import { Box, ToggleButton, ToggleButtonGroup, Typography, Paper } from '@mui/material';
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
  const { getDirection, getStopsForDay } = useDataContext();
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('monday');

  const handleDayChange = (_: React.MouseEvent<HTMLElement>, newDay: DayOfWeek | null) => {
    if (newDay) setSelectedDay(newDay);
  };

  const stops = getStopsForDay(lineId, directionId, 'all', selectedDay);

  // Mapowanie dnia tygodnia na typ dnia (weekday/weekend)
  const dayType: DayType = (selectedDay === 'saturday' || selectedDay === 'sunday') ? 'weekend' : 'weekday';

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 1, mb: 2 }}>
        <Typography variant="subtitle2" gutterBottom>
          Wybierz dzień tygodnia:
        </Typography>
        <ToggleButtonGroup
          value={selectedDay}
          exclusive
          onChange={handleDayChange}
          size="small"
          sx={{ flexWrap: 'wrap', gap: 0.5 }}
        >
          {DAYS.map(day => (
            <ToggleButton key={day.value} value={day.value} sx={{ px: 1.5, py: 0.5 }}>
              {day.label}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Paper>

      <Paper variant="outlined" sx={{ p: 1 }}>
        {stops.length > 0 ? (
          stops.map((stop, idx) => (
            <StopItem key={idx} stop={stop} dayType={dayType} />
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
