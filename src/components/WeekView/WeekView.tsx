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
  const { getStopsForDay } = useDataContext();
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('monday');

  const handleDayChange = (_: React.MouseEvent<HTMLElement>, newDay: DayOfWeek | null) => {
    if (newDay) setSelectedDay(newDay);
  };

  const stops =
