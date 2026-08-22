import React, { useEffect, useRef } from 'react';
import { Box, Paper, Typography } from '@mui/material';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useDataContext } from '../../context/DataContext';

// Naprawa ikon Leaflet w Webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export const MapView: React.FC = () => {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { data } = useDataContext();

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current).setView([52.052, 20.442], 14);
    mapRef.current = map;

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map);

<<<<<<< HEAD
    // Zbieranie współrzędnych z przystanków
=======
>>>>>>> 5223e19 (dodano dane z PDF-ów dla lini 0-10)
    const markers: L.Marker[] = [];
    data.lines.forEach(line => {
      line.directions.forEach(dir => {
        dir.stops.forEach(stop => {
          if (stop.coordinates) {
            const marker = L.marker(stop.coordinates)
              .addTo(map)
              .bindPopup(`<b>${stop.name}</b><br>Linia: ${line.id}`);
            markers.push(marker);
          }
        });
      });
    });

    if (markers.length > 0) {
      const group = L.featureGroup(markers);
      map.fitBounds(group.getBounds().pad(0.2));
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [data]);

  return (
    <Box>
      <Paper variant="outlined" sx={{ p: 1, mb: 1 }}>
        <Typography variant="body2" color="text.secondary">
          📍 Kliknij na znacznik, aby zobaczyć nazwę przystanku.
        </Typography>
      </Paper>
      <Box
        ref={containerRef}
        sx={{
          height: '60vh',
          borderRadius: 3,
          overflow: 'hidden',
          border: 1,
          borderColor: 'divider',
        }}
      />
    </Box>
  );
};
