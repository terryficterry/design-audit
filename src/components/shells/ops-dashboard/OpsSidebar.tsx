'use client';
import React, { useState } from 'react';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import Divider from '@mui/material/Divider';
import { SvgIconComponent } from '@mui/icons-material';

// Icons
import DashboardIcon from '@mui/icons-material/Dashboard';
import PhoneCallbackIcon from '@mui/icons-material/PhoneCallback';
import EditNoteIcon from '@mui/icons-material/EditNote';
import TuneIcon from '@mui/icons-material/Tune';
import AddBoxIcon from '@mui/icons-material/AddBox';
import RequestQuoteIcon from '@mui/icons-material/RequestQuote';
import RepeatIcon from '@mui/icons-material/Repeat';
import HistoryIcon from '@mui/icons-material/History';
import BusinessIcon from '@mui/icons-material/Business';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import HandshakeIcon from '@mui/icons-material/Handshake';
import WarehouseIcon from '@mui/icons-material/Warehouse';
import CategoryIcon from '@mui/icons-material/Category';
import InventoryIcon from '@mui/icons-material/Inventory';
import CodeIcon from '@mui/icons-material/Code';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import PriceChangeIcon from '@mui/icons-material/PriceChange';
import MiscellaneousServicesIcon from '@mui/icons-material/MiscellaneousServices';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import AssessmentIcon from '@mui/icons-material/Assessment';
import MonitorIcon from '@mui/icons-material/Monitor';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import PrintIcon from '@mui/icons-material/Print';
import MapIcon from '@mui/icons-material/Map';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

export const SIDEBAR_WIDTH = 280;

const OPS_GREEN = '#288F00';
const TEXT_DARK = '#22242A';
const TEXT_MUTED = '#5D6273';
const HOVER_BG = '#F8F8FB';
const ACTIVE_TEXT = OPS_GREEN;

interface NavItemDef {
  key: string;
  label: string;
  icon: SvgIconComponent;
  expandable?: boolean;
  dividerBefore?: boolean;
}

export const ALL_NAV_ITEMS: NavItemDef[] = [
  { key: 'dashboard',          label: 'Dashboard',         icon: DashboardIcon },
  { key: 'will_call',          label: 'Will Call',         icon: PhoneCallbackIcon },
  { key: 'bulk_edit',          label: 'Bulk Edit Orders',  icon: EditNoteIcon },
  { key: 'dashboard_settings', label: 'Dashboard Settings', icon: TuneIcon,          dividerBefore: true },
  { key: 'order_builder',      label: 'Order Builder',     icon: AddBoxIcon },
  { key: 'quote_builder',      label: 'Quote Builder',     icon: RequestQuoteIcon },
  { key: 'repeating_orders',   label: 'Repeating Orders',  icon: RepeatIcon },
  { key: 'order_history',      label: 'Order History',     icon: HistoryIcon },
  { key: 'companies',          label: 'Companies',         icon: BusinessIcon },
  { key: 'drivers',            label: 'Drivers',           icon: LocalShippingIcon },
  { key: 'partners',           label: 'Partners',          icon: HandshakeIcon },
  { key: 'warehouses',         label: 'Warehouses',        icon: WarehouseIcon },
  { key: 'verticals',          label: 'Verticals',         icon: CategoryIcon },
  { key: 'commodities',        label: 'Commodities',       icon: InventoryIcon },
  { key: 'developers',         label: 'Developers',        icon: CodeIcon,           expandable: true },
  { key: 'finance',            label: 'Finance',           icon: AccountBalanceIcon, expandable: true },
  { key: 'rates',              label: 'Rates 2.0',         icon: PriceChangeIcon,    expandable: true },
  { key: 'services',           label: 'Services',          icon: MiscellaneousServicesIcon },
  { key: 'workflows',          label: 'Workflows',         icon: AccountTreeIcon },
  { key: 'reports',            label: 'Reports',           icon: AssessmentIcon,     dividerBefore: true },
  { key: 'vulture_ui',         label: 'Vulture UI',        icon: MonitorIcon },
  { key: 'pdf_templates',      label: 'Pdf Templates',     icon: PictureAsPdfIcon },
  { key: 'print_bol',          label: 'Print BOL',         icon: PrintIcon },
  { key: 'driver_map',         label: 'Driver Map',        icon: MapIcon },
];

export const DEFAULT_VISIBLE_KEYS = ALL_NAV_ITEMS.map((item) => item.key);

interface NavItemProps {
  item: NavItemDef;
  isActive: boolean;
  expanded?: boolean;
  onToggleExpand?: () => void;
}

function NavItem({ item, isActive, expanded, onToggleExpand }: NavItemProps) {
  const Icon = item.icon;

  return (
    <ListItemButton
      onClick={item.expandable ? onToggleExpand : undefined}
      sx={{
        py: 1,
        px: 2,
        minHeight: 40,
        borderLeft: isActive
          ? `3px solid ${OPS_GREEN}`
          : '3px solid transparent',
        bgcolor: 'transparent',
        '&:hover': {
          bgcolor: HOVER_BG,
        },
      }}
    >
      <ListItemIcon sx={{ minWidth: 36, color: isActive ? ACTIVE_TEXT : TEXT_MUTED }}>
        <Icon sx={{ fontSize: 20 }} />
      </ListItemIcon>
      <ListItemText
        primary={item.label}
        primaryTypographyProps={{
          sx: {
            fontSize: 13,
            fontWeight: isActive ? 600 : 400,
            color: isActive ? ACTIVE_TEXT : TEXT_DARK,
            lineHeight: '1.3',
          },
        }}
      />
      {item.expandable && (
        expanded
          ? <ExpandLessIcon sx={{ fontSize: 16, color: TEXT_MUTED }} />
          : <ExpandMoreIcon sx={{ fontSize: 16, color: TEXT_MUTED }} />
      )}
    </ListItemButton>
  );
}

interface OpsSidebarProps {
  open: boolean;
  onClose: () => void;
  activeKey?: string;
  visibleKeys?: string[];
}

export default function OpsSidebar({
  open,
  onClose,
  activeKey = '',
  visibleKeys = DEFAULT_VISIBLE_KEYS,
}: OpsSidebarProps) {
  const [expandedKeys, setExpandedKeys] = useState<Set<string>>(new Set());

  const toggleExpand = (key: string) => {
    setExpandedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const navItems = ALL_NAV_ITEMS.filter((item) => visibleKeys.includes(item.key));

  const drawerContent = (
    <Box sx={{ height: '100%', bgcolor: '#FFFFFF', overflowY: 'auto', overflowX: 'hidden' }}>
      {/* Sidebar logo */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          px: 2,
          py: 1.5,
          borderBottom: '1px solid #EBECF2',
          minHeight: 56,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/airspace-logo.svg"
          alt="Airspace"
          style={{ height: 28, width: 'auto' }}
        />
      </Box>

      {/* Nav list */}
      <List disablePadding sx={{ pt: 1 }}>
        {navItems.map((item) => (
          <React.Fragment key={item.key}>
            {item.dividerBefore && (
              <Divider sx={{ my: 0.5, borderColor: '#EBECF2' }} />
            )}
            <NavItem
              item={item}
              isActive={item.key === activeKey}
              expanded={expandedKeys.has(item.key)}
              onToggleExpand={() => toggleExpand(item.key)}
            />
            {item.expandable && (
              <Collapse in={expandedKeys.has(item.key)} timeout="auto" unmountOnExit>
                {/* Placeholder sub-items — prototypes can inject real children */}
                <List disablePadding>
                  <ListItemButton sx={{ pl: 7, py: 0.75 }}>
                    <ListItemText
                      primary="Overview"
                      primaryTypographyProps={{ sx: { fontSize: 12, color: TEXT_MUTED } }}
                    />
                  </ListItemButton>
                </List>
              </Collapse>
            )}
          </React.Fragment>
        ))}
      </List>
    </Box>
  );

  return (
    <Drawer
      variant="temporary"
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        '& .MuiDrawer-paper': {
          width: SIDEBAR_WIDTH,
          border: 'none',
          boxShadow: 8,
          bgcolor: '#FFFFFF',
          // Offset below the top nav
          top: 48,
          height: 'calc(100% - 48px)',
        },
        '& .MuiBackdrop-root': {
          top: 48,
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
}

export { ALL_NAV_ITEMS as OPS_ALL_NAV_ITEMS };
