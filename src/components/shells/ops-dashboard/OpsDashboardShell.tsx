'use client';
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import OpsTopNav, { OPS_TOPNAV_HEIGHT } from './OpsTopNav';
import { CHROME_HEIGHT } from '@/components/shells/constants';
import OpsSidebar from './OpsSidebar';

interface OpsDashboardShellProps {
  children: React.ReactNode;
  activeKey?: string;
  visibleKeys?: string[];
  userEmail?: string;
  /** Add padding inside the content area (default false — ops uses full-width tables) */
  contentPadding?: boolean;
}

export default function OpsDashboardShell({
  children,
  activeKey = '',
  visibleKeys,
  userEmail,
  contentPadding = false,
}: OpsDashboardShellProps) {
  // Sidebar starts CLOSED (overlay, does not push content)
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <OpsTopNav
        onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
        userEmail={userEmail}
      />
      <OpsSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeKey={activeKey}
        visibleKeys={visibleKeys}
      />
      <Box
        component="main"
        sx={{
          position: 'absolute',
          top: OPS_TOPNAV_HEIGHT,
          left: 0,
          right: 0,
          bottom: CHROME_HEIGHT,
          minHeight: `calc(100vh - ${OPS_TOPNAV_HEIGHT}px - ${CHROME_HEIGHT}px)`,
          bgcolor: 'background.default',
          overflowY: 'auto',
        }}
      >
        {contentPadding ? (
          <Box sx={{ p: { xs: 2, sm: 3 } }}>{children}</Box>
        ) : (
          children
        )}
      </Box>
    </>
  );
}
