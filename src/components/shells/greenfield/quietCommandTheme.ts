'use client';
import { createTheme } from '@mui/material/styles';

// Quiet Command design tokens — standalone theme, intentionally separate from airspaceTheme
export const qc = {
  // Foundation
  bg: '#0B1A12',
  surface: '#1E2A24',
  surfaceAlpha: 'rgba(30, 42, 36, 0.3)',
  surfaceAlphaMid: 'rgba(30, 42, 36, 0.4)',
  surfaceAlphaHover: 'rgba(30, 42, 36, 0.5)',
  surfaceBorder: 'rgba(77, 197, 117, 0.08)',
  surfaceBorderStrong: 'rgba(77, 197, 117, 0.15)',

  // Brand green
  green: '#4DC575',
  greenDim: 'rgba(77, 197, 117, 0.12)',
  greenGlow: 'rgba(77, 197, 117, 0.25)',
  greenTint: 'rgba(77, 197, 117, 0.08)',

  // Semantic
  cyan: '#22D3EE',
  cyanDim: 'rgba(34, 211, 238, 0.12)',
  amber: '#E8A225',
  amberDim: 'rgba(232, 162, 37, 0.12)',
  rose: '#F87171',
  roseDim: 'rgba(248, 113, 113, 0.12)',
  violet: '#A78BFA',
  violetDim: 'rgba(167, 139, 250, 0.12)',

  // Text
  textPrimary: '#F7FAF8',
  textSecondary: '#7A8A80',
  titanium: '#7A8A80',

  // Fonts
  fontHeading: "'Sora', sans-serif",
  fontBody: "'Figtree', sans-serif",
  fontMono: "'Source Code Pro', monospace",
};

const quietCommandTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: qc.green,
      light: '#6FD98A',
      dark: '#3AA85E',
      contrastText: qc.bg,
    },
    secondary: {
      main: qc.cyan,
      contrastText: qc.bg,
    },
    error: {
      main: qc.rose,
    },
    warning: {
      main: qc.amber,
    },
    info: {
      main: qc.cyan,
    },
    success: {
      main: qc.green,
    },
    text: {
      primary: qc.textPrimary,
      secondary: qc.textSecondary,
    },
    background: {
      default: qc.bg,
      paper: qc.surface,
    },
    divider: qc.surfaceBorder,
  },
  typography: {
    fontFamily: qc.fontBody,
    h1: {
      fontFamily: qc.fontHeading,
      fontSize: '56px',
      fontWeight: 700,
      lineHeight: 1.15,
      letterSpacing: '-0.02em',
      color: qc.textPrimary,
    },
    h2: {
      fontFamily: qc.fontHeading,
      fontSize: '40px',
      fontWeight: 600,
      lineHeight: 1.15,
      letterSpacing: '-0.02em',
      color: qc.textPrimary,
    },
    h3: {
      fontFamily: qc.fontHeading,
      fontSize: '24px',
      fontWeight: 600,
      lineHeight: 1.15,
      letterSpacing: '-0.02em',
      color: qc.textPrimary,
    },
    h4: {
      fontFamily: qc.fontHeading,
      fontSize: '18px',
      fontWeight: 500,
      lineHeight: 1.15,
      letterSpacing: '-0.01em',
      color: qc.textPrimary,
    },
    h5: {
      // Column headers, section labels — Source Code Pro
      fontFamily: qc.fontMono,
      fontSize: '11px',
      fontWeight: 600,
      letterSpacing: '0.10em',
      textTransform: 'uppercase' as const,
      color: qc.titanium,
    },
    h6: {
      // Eyebrow text — Source Code Pro in green
      fontFamily: qc.fontMono,
      fontSize: '11px',
      fontWeight: 600,
      letterSpacing: '0.12em',
      textTransform: 'uppercase' as const,
      color: qc.green,
    },
    subtitle1: {
      fontFamily: qc.fontBody,
      fontSize: '15px',
      fontWeight: 500,
      lineHeight: 1.4,
      color: qc.textPrimary,
    },
    subtitle2: {
      fontFamily: qc.fontBody,
      fontSize: '13px',
      fontWeight: 500,
      lineHeight: 1.4,
      color: qc.textSecondary,
    },
    body1: {
      fontFamily: qc.fontBody,
      fontSize: '16px',
      fontWeight: 400,
      lineHeight: 1.6,
      color: qc.textPrimary,
    },
    body2: {
      fontFamily: qc.fontBody,
      fontSize: '14px',
      fontWeight: 400,
      lineHeight: 1.55,
      color: qc.textSecondary,
    },
    caption: {
      // Data / monospace — for metrics, timestamps, IDs
      fontFamily: qc.fontMono,
      fontSize: '13px',
      fontWeight: 400,
      letterSpacing: '0.02em',
      color: qc.textPrimary,
    },
    overline: {
      // Micro — pills, badges, chart labels
      fontFamily: qc.fontMono,
      fontSize: '10px',
      fontWeight: 600,
      letterSpacing: '0.08em',
      textTransform: 'uppercase' as const,
      color: qc.titanium,
    },
    button: {
      fontFamily: qc.fontBody,
      fontSize: '15px',
      fontWeight: 600,
      textTransform: 'none' as const,
    },
  },
  shape: {
    borderRadius: 2,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: qc.bg,
          color: qc.textPrimary,
          WebkitFontSmoothing: 'antialiased',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: qc.surfaceAlpha,
          border: `1px solid ${qc.surfaceBorder}`,
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRadius: 2,
          backgroundImage: 'none',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: qc.surfaceAlpha,
          border: `1px solid ${qc.surfaceBorder}`,
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderRadius: 2,
          backgroundImage: 'none',
          transition: 'background 80ms cubic-bezier(0, 0, 0.2, 1)',
          '&:hover': {
            backgroundColor: qc.surfaceAlphaHover,
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        contained: {
          background: 'linear-gradient(135deg, #4DC575, #3AA85E)',
          color: qc.bg,
          fontWeight: 600,
          fontSize: '15px',
          borderRadius: 2,
          textTransform: 'none' as const,
          boxShadow: 'none',
          transition: 'box-shadow 80ms cubic-bezier(0, 0, 0.2, 1), background 80ms cubic-bezier(0, 0, 0.2, 1)',
          '&:hover': {
            boxShadow: '0 0 24px rgba(77, 197, 117, 0.4)',
          },
        },
        outlined: {
          color: qc.textPrimary,
          borderColor: 'rgba(247, 250, 248, 0.2)',
          borderRadius: 2,
          fontWeight: 500,
          textTransform: 'none' as const,
          transition: 'background 80ms cubic-bezier(0, 0, 0.2, 1), border-color 80ms cubic-bezier(0, 0, 0.2, 1)',
          '&:hover': {
            backgroundColor: 'rgba(247, 250, 248, 0.04)',
            borderColor: 'rgba(247, 250, 248, 0.35)',
          },
        },
        text: {
          color: qc.green,
          fontWeight: 500,
          fontSize: '13px',
          textTransform: 'none' as const,
          '&:hover': {
            color: '#6FD98A',
            backgroundColor: 'transparent',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: qc.fontMono,
          fontSize: '10px',
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase' as const,
          borderRadius: 2,
          height: 24,
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            fontFamily: qc.fontMono,
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase' as const,
            color: qc.titanium,
            borderBottom: `1px solid ${qc.surfaceBorder}`,
            padding: '10px 14px',
          },
        },
      },
    },
    MuiTableBody: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-body': {
            fontFamily: qc.fontMono,
            fontSize: '11px',
            color: qc.textPrimary,
            borderBottom: `1px solid ${qc.surfaceAlpha}`,
            padding: '11px 14px',
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 2,
          fontSize: '14px',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: qc.surfaceBorder,
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: qc.surfaceBorderStrong,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: qc.green,
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: qc.bg,
          borderBottom: `1px solid ${qc.surfaceBorder}`,
          backgroundImage: 'none',
          boxShadow: 'none',
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: {
          borderColor: qc.surfaceBorder,
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontFamily: qc.fontBody,
          fontSize: '13px',
          backgroundColor: qc.surface,
          border: `1px solid ${qc.surfaceBorder}`,
        },
      },
    },
  },
});

export default quietCommandTheme;
