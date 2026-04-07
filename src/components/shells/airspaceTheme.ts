'use client';
import { createTheme } from '@mui/material/styles';

// Production color scales from PackageTracker ds/assets/colors.js
export const green = {
  100: '#E8F5E9',
  300: '#B9E89B',
  500: '#61B212',
  600: '#288F00',
  700: '#006808',
  900: '#103900',
};

export const gray = {
  0: '#FFFFFF',
  100: '#F8F8FB',
  200: '#EBECF2',
  250: '#DFE1EB',
  300: '#CFD2DC',
  500: '#A2A6B3',
  600: '#5D6273',
  700: '#3E424D',
  800: '#22242A',
  900: '#191A1F',
  1000: '#000000',
};

// Base Airspace theme shared by ALL product surfaces
const airspaceTheme = createTheme({
  palette: {
    primary: {
      main: green[600],       // #288F00
      light: green[500],      // #61B212
      dark: green[700],       // #006808
      contrastText: '#fff',
    },
    text: {
      primary: gray[800],     // #22242A
      secondary: gray[600],   // #5D6273
    },
    background: {
      default: '#ffffff',
      paper: '#ffffff',
    },
    divider: gray[300],       // #CFD2DC
  },
  typography: {
    fontFamily: 'Ubuntu, Montserrat, sans-serif',
    h4: {
      fontSize: '34px',
      fontWeight: 400,
      color: green[600],
    },
    h6: {
      fontSize: '20px',
      fontWeight: 500,
      letterSpacing: '0.22px',
      color: gray[800],
    },
    subtitle1: {
      fontSize: '16px',
      fontWeight: 500,
      letterSpacing: '0.015px',
      color: gray[800],
    },
    subtitle2: {
      fontSize: '14px',
      fontWeight: 500,
      letterSpacing: '0.1px',
      color: gray[600],
    },
    body1: {
      fontSize: '1rem',
      letterSpacing: '0.03125rem',
      lineHeight: '1.25rem',
    },
    body2: {
      fontSize: '12px',
      color: gray[600],
    },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 4,
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '0px 16px 24px',
          '&:last-child': {
            paddingBottom: 24,
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          height: 40,
          borderRadius: 4,
          fontSize: 16,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        contained: {
          textTransform: 'uppercase' as const,
          fontWeight: 700,
          fontSize: 14,
          borderRadius: 4,
        },
        outlined: {
          textTransform: 'uppercase' as const,
          fontWeight: 700,
          fontSize: 14,
          borderColor: gray[300],
          color: green[600],
        },
      },
    },
  },
});

export default airspaceTheme;
