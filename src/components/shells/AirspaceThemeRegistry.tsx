'use client';
import { ThemeProvider, Theme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import airspaceTheme from './airspaceTheme';

interface Props {
  children: React.ReactNode;
  theme?: Theme;
}

export default function AirspaceThemeRegistry({ children, theme = airspaceTheme }: Props) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
