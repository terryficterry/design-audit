'use client';
import { createTheme } from '@mui/material/styles';
import airspaceTheme, { green, gray } from '../airspaceTheme';

// Ops Dashboard theme — extends base Airspace theme with dark top nav and white sidebar
const opsDashboardTheme = createTheme(airspaceTheme, {
  palette: {
    opsNav: {
      background: '#1A1A1A',
      border: '#2E2E2E',
      searchBg: '#2A2A2A',
      searchBorder: '#3A3A3A',
      text: '#FFFFFF',
      icon: '#FFFFFF',
      iconMuted: '#AAAAAA',
    },
    opsSidebar: {
      background: '#FFFFFF',
      text: gray[800],          // #22242A
      textActive: green[600],   // #288F00
      iconActive: green[600],   // #288F00
      icon: gray[600],          // #5D6273
      hover: gray[100],         // #F8F8FB
      divider: gray[200],       // #EBECF2
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1A1A1A',
          color: '#FFFFFF',
          height: 48,
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          height: 48,
          minHeight: '48px !important',
        },
      },
    },
  },
});

export default opsDashboardTheme;
export { green, gray };
