'use client';
import React from 'react';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Tooltip from '@mui/material/Tooltip';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';

// Icons matching production getIconForRoute.jsx
import DriveEtaIcon from '@mui/icons-material/DriveEta';
import MapIcon from '@mui/icons-material/Map';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import AltRouteIcon from '@mui/icons-material/AltRoute';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import RepeatIcon from '@mui/icons-material/Repeat';
import PermContactCalendarRoundedIcon from '@mui/icons-material/PermContactCalendarRounded';
import LibraryBooksRoundedIcon from '@mui/icons-material/LibraryBooksRounded';
import AssessmentRoundedIcon from '@mui/icons-material/AssessmentRounded';
import HistoryIcon from '@mui/icons-material/History';
import GroupIcon from '@mui/icons-material/Group';
import BarChartIcon from '@mui/icons-material/BarChart';
import PersonIcon from '@mui/icons-material/Person';
import BusinessRoundedIcon from '@mui/icons-material/BusinessRounded';
import { SvgIconComponent } from '@mui/icons-material';
import { CHROME_HEIGHT } from '@/components/shells/constants';

// Production dimensions
export const DRAWER_WIDTH_PX = 309;
export const DRAWER_WIDTH_SMALL_PX = 80;

// Production layout constants from LinkList.jsx
const LIST_PADDING_TOP_PX = 100;
const LIST_ITEM_PADDING_X = 25;
const LIST_ITEM_HIGHLIGHT_WIDTH = 3;
const LIST_ITEM_PADDING_Y = 12.5;
const ICON_SIZE_PX = 25;
const ICON_CONTAINER_MIN_WIDTH_PX = 45;

interface NavItemDef {
  key: string;
  label: string;
  icon: SvgIconComponent;
}

// Full production nav items (server-filtered by permission in production).
const ALL_NAV_ITEMS: NavItemDef[] = [
  { key: 'active_shipments', label: 'Shipments', icon: DriveEtaIcon },
  { key: 'map_view', label: 'Map View', icon: MapIcon },
  { key: 'new_shipment', label: 'New Shipment', icon: AddCircleIcon },
  { key: 'multistop', label: 'New Multistop Shipment', icon: AltRouteIcon },
  { key: 'quick_quotes', label: 'Quotes', icon: RequestQuoteIcon },
  { key: 'new_quick_quote', label: 'New Quote', icon: RequestQuoteIcon },
  { key: 'driver_management', label: 'Control Tower', icon: AccountBoxIcon },
  { key: 'frequent_shipments', label: 'Frequent Shipments', icon: RepeatIcon },
  { key: 'address_books', label: 'Address Book', icon: PermContactCalendarRoundedIcon },
  { key: 'piece_libraries', label: 'Piece Library', icon: LibraryBooksRoundedIcon },
  { key: 'dashboard', label: 'Insights', icon: AssessmentRoundedIcon },
  { key: 'order_history', label: 'Order History', icon: HistoryIcon },
  { key: 'clients', label: 'Clients', icon: GroupIcon },
  { key: 'report', label: 'Report', icon: BarChartIcon },
  { key: 'users', label: 'Users', icon: PersonIcon },
  { key: 'assigned_companies', label: 'Assigned Companies', icon: BusinessRoundedIcon },
];

// Default visible set — typical ASAP customer view
export const DEFAULT_VISIBLE_KEYS = [
  'active_shipments',
  'map_view',
  'new_shipment',
  'driver_management',
  'frequent_shipments',
  'address_books',
  'piece_libraries',
  'dashboard',
  'order_history',
  'users',
];

function NavItem({ item, isActive, collapsed }: { item: NavItemDef; isActive: boolean; collapsed: boolean }) {
  const Icon = item.icon;

  const button = (
    <ListItemButton
      sx={{
        py: `${LIST_ITEM_PADDING_Y}px`,
        px: `${isActive ? LIST_ITEM_PADDING_X - LIST_ITEM_HIGHLIGHT_WIDTH : LIST_ITEM_PADDING_X}px`,
        borderLeft: isActive
          ? `${LIST_ITEM_HIGHLIGHT_WIDTH}px solid`
          : `${LIST_ITEM_HIGHLIGHT_WIDTH}px solid transparent`,
        borderColor: isActive ? 'primary.light' : 'transparent',
        bgcolor: isActive ? 'asapDrawer.backgroundSelected' : 'transparent',
        '&:hover': {
          bgcolor: 'asapDrawer.backgroundHover',
          '& .MuiListItemIcon-root': {
            color: 'primary.light',
          },
          '& .MuiListItemText-primary': {
            color: 'primary.light',
            fontWeight: 500,
            letterSpacing: '0.00938rem',
          },
        },
        justifyContent: collapsed ? 'center' : 'flex-start',
      }}
    >
      <ListItemIcon
        sx={{
          minWidth: collapsed ? 0 : ICON_CONTAINER_MIN_WIDTH_PX,
          color: isActive ? 'primary.light' : 'asapDrawer.icon',
          justifyContent: 'center',
        }}
      >
        <Icon sx={{ fontSize: ICON_SIZE_PX }} />
      </ListItemIcon>
      {!collapsed && (
        <ListItemText
          primary={item.label}
          primaryTypographyProps={{
            variant: isActive ? 'subtitle1' : 'body1',
            sx: {
              color: isActive ? 'primary.light' : 'asapDrawer.text',
            },
          }}
        />
      )}
    </ListItemButton>
  );

  if (collapsed) {
    return (
      <Tooltip title={item.label} placement="right" arrow>
        {button}
      </Tooltip>
    );
  }

  return button;
}

interface AsapDrawerProps {
  mobileOpen: boolean;
  onClose: () => void;
  collapsed: boolean;
  activeKey?: string;
  visibleKeys?: string[];
}

export default function AsapDrawer({
  mobileOpen,
  onClose,
  collapsed,
  activeKey = '',
  visibleKeys = DEFAULT_VISIBLE_KEYS,
}: AsapDrawerProps) {
  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'));
  const width = collapsed ? DRAWER_WIDTH_SMALL_PX : DRAWER_WIDTH_PX;

  const navItems = ALL_NAV_ITEMS.filter((item) => visibleKeys.includes(item.key));

  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        bgcolor: 'asapDrawer.background',
        overflowX: 'hidden',
        overflowY: 'auto',
      }}
    >
      <List sx={{ pt: `${LIST_PADDING_TOP_PX}px` }}>
        {navItems.map((item) => (
          <NavItem
            key={item.key}
            item={item}
            isActive={item.key === activeKey}
            collapsed={collapsed}
          />
        ))}
      </List>
    </Box>
  );

  return (
    <>
      {/* Mobile drawer (temporary) */}
      {!isSmUp && (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={onClose}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: DRAWER_WIDTH_PX,
              border: 'none',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}

      {/* Desktop drawer (permanent) */}
      {isSmUp && (
        <Drawer
          variant="permanent"
          sx={{
            '& .MuiDrawer-paper': {
              width,
              height: `calc(100vh - ${CHROME_HEIGHT}px)`,
              border: 'none',
              transition: 'width 0.2s ease',
              overflowX: 'hidden',
              boxShadow: 11,
              bgcolor: 'asapDrawer.background',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      )}
    </>
  );
}

export { ALL_NAV_ITEMS };
