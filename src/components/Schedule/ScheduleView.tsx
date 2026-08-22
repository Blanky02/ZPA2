import React, { useState, useEffect } from 'react';
import { Box, Typography, Chip, FormControl, Select, MenuItem, Button, Paper } from '@mui/material';
import { Refresh } from '@mui/icons-material';
import { useDataContext } from '../../context/DataContext';
import { StopItem } from './StopItem';
import { Direction } from '../../types';

interface ScheduleViewProps {
  lineId: string;
  onBack: () => void;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({ lineId, onBack }) => {
  const { getLine, filter, setFilter } = useDataContext();
  const line = getLine(lineId);
  const [selectedDirectionId, setSelectedDirectionId] = useState<string>('');
  const [dayType, setDayType] = useState<'weekday' | 'weekend' | 'holiday' | 'all'>('all');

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

  const handleDirectionChange = (id: string) => {
    setSelectedDirectionId(id);
    setFilter({ ...filter, lineId, directionId: id });
  };

  const handleRefresh = () => {
    // Forced re-render by changing state (simulate refresh)
    setDayType(dayType === 'all' ? 'weekday' : 'all');
    // Actually we just reset the filter to trigger re-evaluation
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
      </Box>

      {currentDirection && (
        <Paper variant="outlined" sx={{ p: 1 }}>
          {currentDirection.stops.map((stop, idx) => (
            <StopItem key={idx} stop={stop} dayType={dayType} />
          ))}
        </Paper>
      )}
    </Box>
  );
};
