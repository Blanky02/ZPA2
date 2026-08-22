import React, { useState, useEffect } from 'react';
import { Box, Typography, FormControl, Select, MenuItem, Button, Paper, Tab, Tabs } from '@mui/material';
import { Refresh, ViewWeek } from '@mui/icons-material';
import { useDataContext } from '../../context/DataContext';
import { StopItem } from './StopItem';
import { WeekView } from '../WeekView/WeekView';
import { FavoriteStops } from '../Favorites/FavoriteStops';

interface ScheduleViewProps {
  lineId: string;
  onBack: () => void;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({ lineId, onBack }) => {
  const { getLine, filter, setFilter, getStopsForDay } = useDataContext();
  const line = getLine(lineId);
  const [selectedDirectionId, setSelectedDirectionId] = useState<string>('');
  const [dayType, setDayType] = useState<'weekday' | 'weekend' | 'holiday' | 'all'>('all');
  const [viewMode, setViewMode] = useState<'daily' | 'weekly'>('daily');

  useEffect(() => {
    if (line && line.directions.length > 0) {
      setSelectedDirectionId(line.directions[0].id);
    }
  }, [line]);

  if (!line) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <Typography variant="body1">Linia nie została znaleziona.</Typography>
        <Button onClick={onBack} variant="outlined" sx={{ mt: 2 }}>Powrót</Button>
      </Box>
    );
  }

  const currentDirection = line.directions.find(d => d.id === selectedDirectionId);
  const stops = currentDirection ? getStopsForDay(lineId, selectedDirectionId, dayType) : [];

  const handleDirectionChange = (id: string) => {
    setSelectedDirectionId(id);
    setFilter({ ...filter, lineId, directionId: id });
  };

  const handleRefresh = () => {
    setDayType(dayType === 'all' ? 'weekday' : 'all');
    setFilter({ ...filter, lineId, directionId: selectedDirectionId });
  };

  return (
    <Box>
      <Button onClick={onBack} variant="outlined" size="small" sx={{ mb: 2 }}>
        ← Powrót
      </Button>

      <Typography variant="h6" gutterBottom>
        {line.name} – {currentDirection?.name || ''}
      </Typography>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        <FormControl size="small" sx={{ minWidth: 160, flex: 1 }}>
          <Select
            value={selectedDirectionId}
            onChange={(e) => handleDirectionChange(e.target.value)}
            displayEmpty
          >
            {line.directions.map(dir => (
              <MenuItem key={dir.id} value={dir.id}>{dir.name}</MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl size="small" sx={{ minWidth: 120 }}>
          <Select
            value={dayType}
            onChange={(e) => setDayType(e.target.value as typeof dayType)}
          >
            <MenuItem value="all">Wszystkie</MenuItem>
            <MenuItem value="weekday">Dni powszednie</MenuItem>
            <MenuItem value="weekend">Weekend</MenuItem>
          </Select>
        </FormControl>
        <Button variant="contained" size="small" onClick={handleRefresh} startIcon={<Refresh />}>
          Odśwież
        </Button>
        <Button
          variant={viewMode === 'weekly' ? 'contained' : 'outlined'}
          size="small"
          onClick={() => setViewMode(viewMode === 'daily' ? 'weekly' : 'daily')}
          startIcon={<ViewWeek />}
        >
          {viewMode === 'daily' ? 'Tydzień' : 'Dzień'}
        </Button>
      </Box>

      {/* Ulubione przystanki – widoczne zawsze */}
      <FavoriteStops />

      {/* Widok dzienny lub tygodniowy */}
      {viewMode === 'daily' ? (
        <Paper variant="outlined" sx={{ p: 1 }}>
          {stops.length > 0 ? (
            stops.map((stop, idx) => (
              <StopItem key={idx} stop={stop} dayType={dayType} lineId={lineId} directionId={selectedDirectionId} />
            ))
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 2 }}>
              Brak rozkładu dla wybranego filtru.
            </Typography>
          )}
        </Paper>
      ) : (
        <WeekView lineId={lineId} directionId={selectedDirectionId} />
      )}
    </Box>
  );
};
