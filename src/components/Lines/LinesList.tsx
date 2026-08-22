import React, { useState, useMemo } from 'react';
import { Box, TextField, InputAdornment, Typography } from '@mui/material';
import { Search } from '@mui/icons-material';
import { useDataContext } from '../../context/DataContext';
import { LineCard } from './LineCard';

interface LinesListProps {
  onLineSelect: (lineId: string) => void;
}

export const LinesList: React.FC<LinesListProps> = ({ onLineSelect }) => {
  const { data } = useDataContext();
  const [search, setSearch] = useState('');

  const filteredLines = useMemo(() => {
    const query = search.toLowerCase().trim();
    if (!query) return data.lines;
    return data.lines.filter(line =>
      line.name.toLowerCase().includes(query) ||
      line.id.toLowerCase().includes(query) ||
      line.directions.some(dir => dir.stops.some(stop => stop.name.toLowerCase().includes(query)))
    );
  }, [data.lines, search]);

  return (
    <Box>
      <TextField
        fullWidth
        placeholder="🔍 Szukaj linii lub przystanku..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        variant="outlined"
        size="small"
        sx={{ mb: 2 }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
        }}
      />
      {filteredLines.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
          Brak wyników
        </Typography>
      ) : (
        filteredLines.map(line => (
          <LineCard key={line.id} line={line} onClick={() => onLineSelect(line.id)} />
        ))
      )}
    </Box>
  );
};
