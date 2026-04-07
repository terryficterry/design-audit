'use client';
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import AsapAppBar, { APPBAR_HEIGHT } from './AsapAppBar';
import AsapDrawer, { DRAWER_WIDTH_PX, DRAWER_WIDTH_SMALL_PX } from './AsapDrawer';
import { CHROME_HEIGHT } from '@/components/shells/constants';

interface AsapShellProps {
  children: React.ReactNode;
  activeKey?: string;
  visibleKeys?: string[];
  userEmail?: string;
  noPadding?: boolean;
}

export default function AsapShell({
  children,
  activeKey = '',
  visibleKeys,
  userEmail,
  noPadding = false,
}: AsapShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isSmDown = useMediaQuery(theme.breakpoints.down('sm'));
  const isMdDown = useMediaQuery(theme.breakpoints.down('md'));

  const collapsed = !isSmDown && isMdDown;
  const drawerWidth = isSmDown ? 0 : collapsed ? DRAWER_WIDTH_SMALL_PX : DRAWER_WIDTH_PX;

  return (
    <>
      <AsapAppBar
        onMenuToggle={() => setMobileOpen(!mobileOpen)}
        userEmail={userEmail}
      />
      <AsapDrawer
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        collapsed={collapsed}
        activeKey={activeKey}
        visibleKeys={visibleKeys}
      />
      <Box
        component="main"
        sx={{
          position: 'absolute',
          top: APPBAR_HEIGHT,
          left: drawerWidth,
          right: 0,
          bottom: CHROME_HEIGHT,
          minHeight: `calc(100vh - ${APPBAR_HEIGHT}px - ${CHROME_HEIGHT}px)`,
          bgcolor: 'background.default',
          overflowY: 'auto',
          transition: 'left 0.2s ease',
        }}
      >
        {noPadding ? (
          children
        ) : (
          <Box sx={{ p: { xs: 2, sm: 3 } }}>
            {children}
          </Box>
        )}
      </Box>
    </>
  );
}
