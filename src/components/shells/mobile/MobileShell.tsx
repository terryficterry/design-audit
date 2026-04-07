'use client';
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import MobileHeader from './MobileHeader';

export const MOBILE_MAX_WIDTH = 428;
export const HEADER_HEIGHT = 56;
export const BOTTOM_NAV_HEIGHT = 56;

export interface BottomNavItem {
  label: string;
  value: string;
  icon: React.ReactNode;
}

export interface MobileShellProps {
  children: React.ReactNode;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  headerVariant?: 'green' | 'dark' | 'white';
  headerTitle?: string;
  bottomNavItems?: BottomNavItem[];
  hideBottomNav?: boolean;
  userLabel?: string;
}

export default function MobileShell({
  children,
  activeTab: activeTabProp,
  onTabChange,
  headerVariant = 'green',
  headerTitle,
  bottomNavItems = [],
  hideBottomNav = false,
}: MobileShellProps) {
  const [internalTab, setInternalTab] = useState(
    activeTabProp ?? (bottomNavItems[0]?.value ?? '')
  );

  const activeTab = activeTabProp ?? internalTab;

  function handleTabChange(_: React.SyntheticEvent, value: string) {
    setInternalTab(value);
    onTabChange?.(value);
  }

  const showNav = !hideBottomNav && bottomNavItems.length > 0;

  return (
    <Box
      sx={{
        bgcolor: '#F0F0F0',
        minHeight: '100vh',
        display: 'flex',
        alignItems: { xs: 'flex-start', sm: 'center' },
        justifyContent: 'center',
        p: { xs: 0, sm: 4 },
      }}
    >
      <Box
        sx={{
          width: '100%',
          maxWidth: MOBILE_MAX_WIDTH,
          minHeight: '100vh',
          bgcolor: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: { sm: '0 0 40px rgba(0,0,0,0.15)' },
          borderRadius: { sm: 3 },
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Header */}
        <MobileHeader
          variant={headerVariant}
          title={headerTitle}
        />

        {/* Scrollable content */}
        <Box
          sx={{
            flex: 1,
            overflowY: 'auto',
            pb: showNav ? `${BOTTOM_NAV_HEIGHT}px` : 0,
          }}
        >
          {children}
        </Box>

        {/* Bottom Navigation */}
        {showNav && (
          <BottomNavigation
            value={activeTab}
            onChange={handleTabChange}
            showLabels
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: BOTTOM_NAV_HEIGHT,
              borderTop: '1px solid #CFD2DC',
              flexShrink: 0,
            }}
          >
            {bottomNavItems.map((item) => (
              <BottomNavigationAction
                key={item.value}
                label={item.label}
                value={item.value}
                icon={item.icon}
              />
            ))}
          </BottomNavigation>
        )}
      </Box>
    </Box>
  );
}
