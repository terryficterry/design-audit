'use client';
import { createTheme } from '@mui/material/styles';
import airspaceTheme, { green, gray } from '../airspaceTheme';

// ASAP-specific theme — extends the base Airspace theme with the dark drawer palette
const asapTheme = createTheme(airspaceTheme, {
  palette: {
    asapDrawer: {
      background: gray[900],            // #191A1F
      backgroundSelected: gray[1000],   // #000000
      backgroundHover: gray[1000],      // #000000
      text: gray[0],                    // #FFFFFF
      icon: gray[0],                    // #FFFFFF
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#ffffff',
          color: gray[800],
          height: 68,
        },
      },
    },
    MuiToolbar: {
      styleOverrides: {
        root: {
          height: 68,
          minHeight: 68,
        },
      },
    },
  },
});

export default asapTheme;
export { green, gray };
