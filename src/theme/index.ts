import { createTheme, ThemeOptions } from '@mui/material/styles';

export const paletteTokens = {
  bgPrimary: '#FDF7F0',      // Warm Alabaster / Soft Cream
  bgSecondary: '#F6E3D5',    // Warm Sand / Soft Peach
  coral: '#F2542D',          // Vibrant Tangerine / Vermilion Coral
  pink: '#F68CB4',           // Bubblegum / Retro Pink
  apricot: '#F6B882',        // Warm Apricot / Soft Amber
  textPrimary: '#2C221E',    // Deep Espresso Charcoal
  textMuted: '#6B5B53',      // Warm Taupe
  textLight: '#FFFDFB',      // Off-White
  borderDivider: '#E8D5C8',  // Thin warm divider
};

const getThemeOptions = (mode: 'light' | 'dark'): ThemeOptions => ({
  palette: {
    mode,
    primary: {
      main: '#F2542D',
      light: '#F67A5A',
      dark: '#C83B17',
      contrastText: '#FFFDFB',
    },
    secondary: {
      main: '#F68CB4',
      light: '#F9AFC9',
      dark: '#D8638F',
      contrastText: '#2C221E',
    },
    background: {
      default: mode === 'light' ? '#FDF7F0' : '#1C1512',
      paper: mode === 'light' ? '#FFFDFB' : '#2A201B',
    },
    text: {
      primary: mode === 'light' ? '#2C221E' : '#FFFDFB',
      secondary: mode === 'light' ? '#6B5B53' : '#D4C4BC',
    },
    divider: mode === 'light' ? '#E8D5C8' : 'rgba(232, 213, 200, 0.16)',
  },
  typography: {
    fontFamily: [
      '"Plus Jakarta Sans"',
      '"Noto Sans Devanagari"',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      'sans-serif',
    ].join(','),
    h1: {
      fontWeight: 900,
      letterSpacing: '-0.03em',
      textTransform: 'uppercase',
    },
    h2: {
      fontWeight: 900,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontWeight: 800,
    },
    h4: {
      fontWeight: 800,
    },
    h5: {
      fontWeight: 700,
    },
    h6: {
      fontWeight: 700,
    },
    button: {
      textTransform: 'uppercase',
      fontWeight: 800,
      letterSpacing: '0.04em',
      borderRadius: 9999,
    },
  },
  shape: {
    borderRadius: 22, // 20px to 24px container blocks
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          padding: '10px 24px',
          boxShadow: 'none',
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0 6px 18px rgba(242, 84, 45, 0.25)',
            transform: 'translateY(-2px)',
          },
        },
        containedPrimary: {
          backgroundColor: '#F2542D',
          color: '#FFFDFB',
          '&:hover': {
            backgroundColor: '#D9431E',
          },
        },
        containedSecondary: {
          backgroundColor: '#F68CB4',
          color: '#2C221E',
          '&:hover': {
            backgroundColor: '#ED72A0',
          },
        },
        outlinedPrimary: {
          borderColor: '#F2542D',
          color: '#F2542D',
          '&:hover': {
            borderColor: '#D9431E',
            backgroundColor: 'rgba(242, 84, 45, 0.06)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          boxShadow: mode === 'light'
            ? '0 6px 20px rgba(44, 34, 30, 0.05)'
            : '0 8px 24px rgba(0, 0, 0, 0.35)',
          border: mode === 'light' ? '1px solid #E8D5C8' : '1px solid rgba(232, 213, 200, 0.12)',
          backgroundImage: 'none',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 24,
          backgroundImage: 'none',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 800,
          borderRadius: 9999,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 16,
            '& fieldset': {
              borderColor: mode === 'light' ? '#E8D5C8' : 'rgba(232, 213, 200, 0.2)',
            },
            '&:hover fieldset': {
              borderColor: '#F2542D',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#F2542D',
            },
          },
        },
      },
    },
  },
});

export const lightTheme = createTheme(getThemeOptions('light'));
export const darkTheme = createTheme(getThemeOptions('dark'));
