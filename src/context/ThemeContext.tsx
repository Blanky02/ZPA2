import React, { createContext, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { ThemeProvider as MuiThemeProvider, createTheme, PaletteMode } from '@mui/material';
import { green } from '@mui/material/colors';

type ThemeContextType = {
  mode: PaletteMode;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useThemeContext must be used within ThemeProvider');
  return context;
};

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const storedMode = localStorage.getItem('themeMode') as PaletteMode | null;
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialMode = storedMode || (systemPrefersDark ? 'dark' : 'light');

  const [mode, setMode] = useState<PaletteMode>(initialMode);

  const toggleTheme = () => {
    const newMode = mode === 'light' ? 'dark' : 'light';
    setMode(newMode);
    localStorage.setItem('themeMode', newMode);
  };

<<<<<<< HEAD
  // Nasłuchiwanie zmian systemowego motywu – tylko jeśli użytkownik nie wybrał ręcznie
=======
>>>>>>> 5223e19 (dodano dane z PDF-ów dla lini 0-10)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('themeMode')) {
        setMode(e.matches ? 'dark' : 'light');
      }
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const theme = useMemo(() => {
    return createTheme({
      palette: {
        mode,
        primary: {
          main: green[700],
          light: green[300],
          dark: green[900],
        },
        secondary: {
          main: '#1976d2',
        },
        background: {
          default: mode === 'light' ? '#f5f9f5' : '#121812',
          paper: mode === 'light' ? '#ffffff' : '#1e2a1e',
        },
        text: {
          primary: mode === 'light' ? '#0d0d0d' : '#e8f0e8',
          secondary: mode === 'light' ? '#555' : '#9aaa9a',
        },
      },
      shape: {
        borderRadius: 14,
      },
      typography: {
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
        h6: {
          fontWeight: 600,
        },
        button: {
          textTransform: 'none',
          fontWeight: 500,
        },
      },
      components: {
        MuiCard: {
          styleOverrides: {
            root: {
              border: `1px solid ${mode === 'light' ? '#d0e0d0' : '#2a3a2a'}`,
              boxShadow: mode === 'light' ? '0 4px 12px rgba(0,0,0,0.06)' : '0 4px 12px rgba(0,0,0,0.4)',
            },
          },
        },
        MuiButton: {
          styleOverrides: {
            root: {
              borderRadius: 40,
            },
          },
        },
        MuiTextField: {
          styleOverrides: {
            root: {
              '& .MuiOutlinedInput-root': {
                borderRadius: 40,
              },
            },
          },
        },
        MuiBottomNavigation: {
          styleOverrides: {
            root: {
              backgroundColor: mode === 'light' ? 'rgba(255,255,255,0.9)' : 'rgba(30,42,30,0.9)',
              backdropFilter: 'blur(12px)',
              borderTop: `1px solid ${mode === 'light' ? '#e5e5e5' : '#2a3a2a'}`,
            },
          },
        },
      },
    });
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme }}>
      <MuiThemeProvider theme={theme}>
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};
