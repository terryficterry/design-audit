'use client';
import React from 'react';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import InputBase from '@mui/material/InputBase';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

export const OPS_TOPNAV_HEIGHT = 48;

interface OpsTopNavProps {
  onToggleSidebar: () => void;
  userEmail?: string;
}

export default function OpsTopNav({
  onToggleSidebar,
  userEmail = 'demo@airspace.com',
}: OpsTopNavProps) {
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        height: OPS_TOPNAV_HEIGHT,
        bgcolor: '#1A1A1A',
        color: '#FFFFFF',
        zIndex: (theme) => theme.zIndex.drawer + 1,
        borderBottom: '1px solid #2E2E2E',
      }}
    >
      <Toolbar
        sx={{
          height: OPS_TOPNAV_HEIGHT,
          minHeight: `${OPS_TOPNAV_HEIGHT}px !important`,
          px: 1.5,
          gap: 1,
        }}
      >
        {/* Hamburger menu */}
        <IconButton
          onClick={onToggleSidebar}
          size="small"
          sx={{ color: '#FFFFFF', p: 0.75 }}
        >
          <MenuIcon sx={{ fontSize: 22 }} />
        </IconButton>

        {/* AIRSPACE logo — white filter applied to the SVG */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            ml: 0.5,
            mr: 1,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/airspace-logo.svg"
            alt="Airspace"
            style={{
              height: 22,
              width: 'auto',
              filter: 'brightness(0) invert(1)',
            }}
          />
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        {/* Jump-to search bar */}
        <Box
          sx={{
            display: { xs: 'none', sm: 'flex' },
            alignItems: 'center',
            bgcolor: '#2A2A2A',
            border: '1px solid #3A3A3A',
            borderRadius: '20px',
            px: 1.5,
            py: 0.25,
            gap: 0.75,
            minWidth: 180,
            mr: 2,
          }}
        >
          <SearchIcon sx={{ fontSize: 15, color: '#AAAAAA' }} />
          <InputBase
            placeholder="Jump to...  CMD+K"
            readOnly
            sx={{
              color: '#AAAAAA',
              fontSize: 12,
              '& input': { p: 0, cursor: 'default' },
            }}
          />
        </Box>

        {/* User email */}
        <Box
          sx={{
            display: { xs: 'none', md: 'flex' },
            alignItems: 'center',
            gap: 1,
          }}
        >
          <AccountCircleIcon sx={{ color: '#AAAAAA', fontSize: 20 }} />
          <Typography sx={{ color: '#AAAAAA', fontSize: 12 }}>
            {userEmail}
          </Typography>
          <Button
            variant="text"
            size="small"
            sx={{
              color: '#AAAAAA',
              fontSize: 11,
              minWidth: 0,
              textTransform: 'none',
              '&:hover': { color: '#FFFFFF' },
            }}
          >
            Sign Out
          </Button>
        </Box>

        {/* Mobile user icon */}
        <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
          <IconButton size="small" sx={{ color: '#AAAAAA', p: 0.5 }}>
            <AccountCircleIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
