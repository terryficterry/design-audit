'use client';
import { createTheme } from '@mui/material/styles';
import airspaceTheme, { green, gray } from '../airspaceTheme';

const mobileTheme = createTheme(airspaceTheme, {
  components: {
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          minWidth: 60,
          '&.Mui-selected': {
            color: green[600], // #288F00
          },
        },
      },
    },
  },
});

export default mobileTheme;
export { green, gray };
