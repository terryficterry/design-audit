'use client';
import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';

export const HEADER_HEIGHT = 56;

interface MobileHeaderProps {
  variant: 'green' | 'dark' | 'white';
  title?: string;
  onMenuClick?: () => void;
}

export default function MobileHeader({ variant, title, onMenuClick }: MobileHeaderProps) {
  if (variant === 'green') {
    return (
      <Box
        sx={{
          bgcolor: '#288F00',
          height: HEADER_HEIGHT,
          px: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <IconButton size="small" sx={{ color: '#fff' }} onClick={onMenuClick}>
          <MenuIcon />
        </IconButton>
        <Typography sx={{ color: '#ffffff', fontWeight: 700, fontSize: 18, letterSpacing: 1 }}>
          Airspace
        </Typography>
        <Box sx={{ width: 40 }} />
      </Box>
    );
  }

  if (variant === 'dark') {
    return (
      <Box
        sx={{
          bgcolor: '#1A1A1A',
          height: HEADER_HEIGHT,
          px: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <IconButton size="small" sx={{ color: '#fff' }} onClick={onMenuClick}>
          <MenuIcon />
        </IconButton>
        <Typography
          sx={{
            color: '#ffffff',
            fontWeight: 700,
            fontSize: 16,
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}
        >
          {title ?? ''}
        </Typography>
        <Box sx={{ width: 40 }} />
      </Box>
    );
  }

  // variant === 'white'
  return (
    <Box
      sx={{
        bgcolor: '#ffffff',
        height: HEADER_HEIGHT,
        px: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid #CFD2DC',
        flexShrink: 0,
      }}
    >
      <Typography sx={{ color: '#288F00', fontWeight: 700, fontSize: 18, letterSpacing: 1 }}>
        AIRSPACE
      </Typography>
      <IconButton size="small" sx={{ color: '#5D6273' }} onClick={onMenuClick}>
        <MenuIcon />
      </IconButton>
    </Box>
  );
}
