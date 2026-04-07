'use client';
import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import MenuIcon from '@mui/icons-material/Menu';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

// Production: 68px app bar height
export const APPBAR_HEIGHT = 68;

interface AsapAppBarProps {
  onMenuToggle: () => void;
  userEmail?: string;
}

export default function AsapAppBar({ onMenuToggle, userEmail = 'demo@airspace.com' }: AsapAppBarProps) {
  return (
    <AppBar
      position="fixed"
      elevation={4}
      sx={{
        height: APPBAR_HEIGHT,
        bgcolor: 'white',
        color: 'text.primary',
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar
        sx={{
          height: APPBAR_HEIGHT,
          minHeight: `${APPBAR_HEIGHT}px !important`,
          px: { xs: 2, md: 0 },
        }}
      >
        {/* Mobile hamburger */}
        <Box sx={{ display: { xs: 'flex', sm: 'none' } }}>
          <IconButton
            onClick={onMenuToggle}
            sx={{ mr: 1, color: 'text.primary' }}
          >
            <MenuIcon />
          </IconButton>
        </Box>

        {/* Desktop left section: logo */}
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            height: '100%',
            pl: 3,
            pr: 4,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/airspace-logo.svg"
            alt="Airspace"
            style={{ height: 32, width: 'auto' }}
          />
        </Box>

        {/* Mobile logo */}
        <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/airspace-logo.svg"
            alt="Airspace"
            style={{ height: 28, width: 'auto' }}
          />
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* Desktop right section */}
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            height: '100%',
            bgcolor: '#f5f5f5',
            px: 3,
            gap: 2,
          }}
        >
          <AccountCircleIcon sx={{ color: '#636363', fontSize: 28 }} />
          <Box>
            <Typography
              sx={{
                color: '#636363',
                fontWeight: 'normal',
                lineHeight: '20px',
                fontSize: 14,
              }}
            >
              {userEmail}
            </Typography>
          </Box>
          <Button
            variant="text"
            size="small"
            sx={{
              color: 'primary.main',
              fontWeight: 500,
              fontSize: 13,
              ml: 1,
            }}
          >
            Sign Out
          </Button>
        </Box>

        {/* Mobile user icon */}
        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
          <IconButton sx={{ color: '#636363' }}>
            <AccountCircleIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
