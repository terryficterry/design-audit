# Component Patterns Reference

Read this file to understand the established UI patterns used in Airspace products. When building prototypes, adapt these patterns rather than inventing new ones. All code uses MUI v7 + the `sx` prop. Never use styled-components, makeStyles, or inline `style={}` attributes.

## Theme Values (Quick Reference)

```
Primary green:  #288F00 (main), #61B212 (light), #006808 (dark)
Text:           #22242A (primary), #5D6273 (secondary/body)
Gray scale:     #F8F8FB (bg), #EBECF2 (200), #CFD2DC (borders/300), #A2A6B3 (500), #5D6273 (600), #22242A (800)
Font:           Ubuntu, Montserrat, sans-serif
AppBar height:  68px
Input height:   40px (via theme override on MuiOutlinedInput)
```

---

## 1. ASAP Shipment List (Card-Based)

**Visual structure:** Filter tabs row at top with counts, sort control at right, search bar, then a vertical list of shipment cards. Each card is a horizontal Paper with order ID + status on the left, route info in the middle, and delivery time on the right.

**When to use:** Any list of orders, shipments, or tasks in the ASAP surface. Do NOT use a data table for this — ASAP uses cards.

```tsx
import React, { useState } from 'react';
import {
  Box,
  Paper,
  Stack,
  Typography,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  Divider,
  Link,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

interface Shipment {
  orderId: string;
  trackingId: string;
  reference: string;
  status: string;
  statusColor: string;
  deliveryTime: string;
  deliveryDate: string;
  pickup: string;
  pickupAddress: string;
  delivery: string;
  deliveryAddress: string;
}

const STATUS_COLORS: Record<string, string> = {
  'Available for pickup': '#288F00',
  'En route to pickup': '#1976D2',
  'Arrived at pickup': '#1976D2',
  'In transit': '#1976D2',
  'En route to delivery': '#1976D2',
  'Arrived at delivery': '#ED6C02',
  'Delivered': '#2E7D32',
  'Cancelled': '#D32F2F',
  'Exception': '#D32F2F',
};

const SAMPLE_SHIPMENTS: Shipment[] = [
  {
    orderId: 'AS-2024-001847',
    trackingId: 'TRK-88291-A',
    reference: 'REF: MAYO-2024-003',
    status: 'In transit',
    statusColor: '#1976D2',
    deliveryTime: '14:30 EST',
    deliveryDate: 'Feb 26, 2026',
    pickup: 'Mayo Clinic – Rochester',
    pickupAddress: '200 First St SW, Rochester, MN 55905',
    delivery: 'UCSF Medical Center',
    deliveryAddress: '505 Parnassus Ave, San Francisco, CA 94143',
  },
  {
    orderId: 'AS-2024-001848',
    trackingId: 'TRK-88292-B',
    reference: 'REF: STANFORD-441',
    status: 'Available for pickup',
    statusColor: '#288F00',
    deliveryTime: '16:00 EST',
    deliveryDate: 'Feb 26, 2026',
    pickup: 'Stanford Health Care',
    pickupAddress: '300 Pasteur Dr, Stanford, CA 94305',
    delivery: 'Cedars-Sinai Medical Center',
    deliveryAddress: '8700 Beverly Blvd, Los Angeles, CA 90048',
  },
  {
    orderId: 'AS-2024-001849',
    trackingId: 'TRK-88293-C',
    reference: 'REF: MGH-20240226',
    status: 'Delivered',
    statusColor: '#2E7D32',
    deliveryTime: '11:15 EST',
    deliveryDate: 'Feb 26, 2026',
    pickup: 'Massachusetts General Hospital',
    pickupAddress: '55 Fruit St, Boston, MA 02114',
    delivery: 'Cleveland Clinic',
    deliveryAddress: '9500 Euclid Ave, Cleveland, OH 44195',
  },
];

function ShipmentCard({ shipment }: { shipment: Shipment }) {
  return (
    <Paper
      elevation={0}
      sx={{
        border: '1px solid #CFD2DC',
        borderRadius: 1,
        px: 2,
        py: 1.5,
        '&:hover': { borderColor: '#A2A6B3', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' },
        cursor: 'pointer',
      }}
    >
      <Stack direction="row" alignItems="flex-start" spacing={2}>
        {/* Left: IDs + status */}
        <Box sx={{ minWidth: 200 }}>
          <Typography variant="body2" sx={{ fontWeight: 700, color: '#22242A', fontSize: 13 }}>
            {shipment.orderId}
          </Typography>
          <Typography variant="body2" sx={{ color: '#5D6273', fontSize: 12 }}>
            {shipment.trackingId}
          </Typography>
          <Typography
            variant="body2"
            sx={{ color: STATUS_COLORS[shipment.status] ?? '#5D6273', fontWeight: 600, fontSize: 12, mt: 0.5 }}
          >
            {shipment.status}
          </Typography>
        </Box>

        <Divider orientation="vertical" flexItem />

        {/* Center: Reference + route */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2" sx={{ color: '#5D6273', fontSize: 12, mb: 0.5 }}>
            {shipment.reference}
          </Typography>
          <Stack direction="row" alignItems="center" spacing={0.5}>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: 13, color: '#22242A' }}>
                {shipment.pickup}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: 11, color: '#5D6273' }}>
                {shipment.pickupAddress}
              </Typography>
            </Box>
            <ArrowForwardIcon sx={{ fontSize: 16, color: '#A2A6B3', flexShrink: 0 }} />
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: 13, color: '#22242A' }}>
                {shipment.delivery}
              </Typography>
              <Typography variant="body2" sx={{ fontSize: 11, color: '#5D6273' }}>
                {shipment.deliveryAddress}
              </Typography>
            </Box>
          </Stack>
        </Box>

        {/* Right: Delivery time + edit */}
        <Box sx={{ textAlign: 'right', minWidth: 110 }}>
          <Typography variant="body2" sx={{ fontWeight: 700, fontSize: 13, color: '#22242A' }}>
            {shipment.deliveryTime}
          </Typography>
          <Typography variant="body2" sx={{ fontSize: 11, color: '#5D6273' }}>
            {shipment.deliveryDate}
          </Typography>
          <Link href="#" underline="hover" sx={{ fontSize: 11, color: '#288F00', fontWeight: 600, mt: 0.5, display: 'block' }}>
            EDIT
          </Link>
        </Box>
      </Stack>
    </Paper>
  );
}

export default function ShipmentList() {
  const [tab, setTab] = useState(0);
  const [search, setSearch] = useState('');

  const filtered = SAMPLE_SHIPMENTS.filter(
    (s) =>
      s.orderId.toLowerCase().includes(search.toLowerCase()) ||
      s.pickup.toLowerCase().includes(search.toLowerCase()) ||
      s.delivery.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box>
      {/* Filter tabs */}
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ borderBottom: '1px solid #CFD2DC' }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ '& .MuiTab-root': { fontSize: 13, textTransform: 'none', fontWeight: 500 } }}>
          <Tab label="Active Shipments (85)" />
          <Tab label="Delayed (0)" />
          <Tab label="On Time (85)" />
          <Tab label="Will Call (4)" />
        </Tabs>
        <Typography variant="body2" sx={{ fontSize: 12, color: '#288F00', fontWeight: 600, cursor: 'pointer', pr: 2 }}>
          Smart Sort ▾
        </Typography>
      </Stack>

      {/* Search */}
      <Box sx={{ py: 1.5 }}>
        <TextField
          size="small"
          placeholder="Search shipments..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" sx={{ color: '#A2A6B3' }} /></InputAdornment> }}
          sx={{ width: 320 }}
        />
      </Box>

      {/* Card list */}
      <Stack spacing={1}>
        {filtered.map((s) => (
          <ShipmentCard key={s.orderId} shipment={s} />
        ))}
      </Stack>
    </Box>
  );
}
```

---

## 2. ASAP Order Detail Page

**Visual structure:** Header row with order number + status + action links, full-width map placeholder, two-column location block, Order Digest event timeline.

**When to use:** Drill-down view for a single shipment in ASAP.

```tsx
import React from 'react';
import {
  Box,
  Stack,
  Typography,
  Chip,
  Button,
  Divider,
  Link,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Grid,
} from '@mui/material';
import MapIcon from '@mui/icons-material/Map';
import PrintIcon from '@mui/icons-material/Print';
import LocationOnIcon from '@mui/icons-material/LocationOn';

const STATUS_COLOR_MAP: Record<string, { bg: string; color: string }> = {
  'In transit':            { bg: '#E3F2FD', color: '#1565C0' },
  'Available for pickup':  { bg: '#E8F5E9', color: '#2E7D32' },
  'Delivered':             { bg: '#E8F5E9', color: '#2E7D32' },
  'Exception':             { bg: '#FFEBEE', color: '#C62828' },
};

function MapPlaceholder({ height = 240 }: { height?: number }) {
  return (
    <Box
      sx={{
        height,
        bgcolor: '#E8EAE8',
        borderRadius: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#A2A6B3',
        border: '1px solid #CFD2DC',
      }}
    >
      <MapIcon sx={{ fontSize: 48, mb: 1 }} />
      <Typography variant="body2" sx={{ color: '#A2A6B3' }}>Live tracking map</Typography>
    </Box>
  );
}

const DIGEST_EVENTS = [
  { time: '13:42 EST Feb 26, 2026', event: 'PACKAGE PICKED UP — Driver confirmed pickup at origin facility' },
  { time: '12:58 EST Feb 26, 2026', event: 'DRIVER ARRIVED AT PICKUP — Driver checked in at Mayo Clinic' },
  { time: '12:30 EST Feb 26, 2026', event: 'EN ROUTE TO PICKUP — Driver dispatched' },
  { time: '11:15 EST Feb 26, 2026', event: 'AVAILABLE FOR PICKUP — Package ready at origin' },
  { time: '10:00 EST Feb 26, 2026', event: 'ORDER CONFIRMED — Airspace accepted the shipment' },
  { time: '09:47 EST Feb 26, 2026', event: 'ORDER PLACED — Customer submitted order AS-2024-001847' },
];

export default function OrderDetail() {
  const status = 'In transit';
  const statusStyle = STATUS_COLOR_MAP[status] ?? { bg: '#F5F5F5', color: '#5D6273' };

  return (
    <Box>
      {/* Header */}
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
        <Box>
          <Typography variant="h4" sx={{ fontSize: 28, fontWeight: 700, color: '#22242A', lineHeight: 1 }}>
            Order AS-2024-001847
          </Typography>
          <Typography variant="body2" sx={{ color: '#5D6273', fontSize: 12, mt: 0.25 }}>
            TRK-88291-A
          </Typography>
        </Box>
        <Chip
          label={status}
          size="small"
          sx={{ bgcolor: statusStyle.bg, color: statusStyle.color, fontWeight: 700, fontSize: 12 }}
        />
        <Stack direction="row" spacing={2} sx={{ ml: 'auto' }}>
          <Link href="#" underline="hover" sx={{ fontSize: 13, color: '#288F00', fontWeight: 600 }}>Edit</Link>
          <Link href="#" underline="hover" sx={{ fontSize: 13, color: '#288F00', fontWeight: 600 }}>Download CSV</Link>
          <Link href="#" underline="hover" sx={{ fontSize: 13, color: '#288F00', fontWeight: 600 }}>Learn About Shipment</Link>
          <Button variant="outlined" size="small" startIcon={<PrintIcon />} sx={{ fontSize: 12 }}>
            Print Labels
          </Button>
        </Stack>
      </Stack>

      {/* Map */}
      <MapPlaceholder height={280} />

      {/* Location columns */}
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={6}>
          <Paper elevation={0} sx={{ border: '1px solid #CFD2DC', borderRadius: 1, p: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
              <LocationOnIcon sx={{ fontSize: 16, color: '#288F00' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#22242A' }}>Pickup Location</Typography>
            </Stack>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#22242A' }}>Mayo Clinic – Rochester</Typography>
            <Typography variant="body2" sx={{ color: '#5D6273' }}>200 First St SW</Typography>
            <Typography variant="body2" sx={{ color: '#5D6273' }}>Rochester, MN 55905</Typography>
            <Divider sx={{ my: 1 }} />
            <Typography variant="body2" sx={{ color: '#5D6273', fontSize: 12 }}>Pickup Time</Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#22242A' }}>12:30 EST — Feb 26, 2026</Typography>
          </Paper>
        </Grid>
        <Grid item xs={6}>
          <Paper elevation={0} sx={{ border: '1px solid #CFD2DC', borderRadius: 1, p: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
              <LocationOnIcon sx={{ fontSize: 16, color: '#D32F2F' }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#22242A' }}>Delivery Location</Typography>
            </Stack>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#22242A' }}>UCSF Medical Center</Typography>
            <Typography variant="body2" sx={{ color: '#5D6273' }}>505 Parnassus Ave</Typography>
            <Typography variant="body2" sx={{ color: '#5D6273' }}>San Francisco, CA 94143</Typography>
            <Divider sx={{ my: 1 }} />
            <Typography variant="body2" sx={{ color: '#5D6273', fontSize: 12 }}>Estimated Delivery</Typography>
            <Typography variant="body2" sx={{ fontWeight: 600, color: '#22242A' }}>14:30 EST — Feb 26, 2026</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Order Digest */}
      <Box sx={{ mt: 3 }}>
        <Typography variant="h6" sx={{ mb: 1, fontSize: 16, fontWeight: 700, color: '#22242A' }}>Order Digest</Typography>
        <Paper elevation={0} sx={{ border: '1px solid #CFD2DC', borderRadius: 1 }}>
          <Table size="small">
            <TableHead>
              <TableRow sx={{ bgcolor: '#F8F8FB' }}>
                <TableCell sx={{ fontWeight: 700, fontSize: 12, color: '#5D6273', width: 200 }}>Date / Time</TableCell>
                <TableCell sx={{ fontWeight: 700, fontSize: 12, color: '#5D6273' }}>Event</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {DIGEST_EVENTS.map((ev, i) => (
                <TableRow key={i} sx={{ '&:last-child td': { border: 0 } }}>
                  <TableCell sx={{ fontSize: 12, color: '#5D6273', verticalAlign: 'top', whiteSpace: 'nowrap' }}>
                    {ev.time}
                  </TableCell>
                  <TableCell sx={{ fontSize: 13, color: '#22242A' }}>{ev.event}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Box>
    </Box>
  );
}
```

---

## 3. ASAP Control Tower (Three-Panel Dispatch)

**Visual structure:** Three fixed-height columns side-by-side. Left = unassigned orders. Center = routes/driver list. Right = selected driver detail with stop list.

**When to use:** Dispatch workflow, operational oversight, any "assign orders to routes" interaction.

```tsx
import React, { useState } from 'react';
import {
  Box,
  Stack,
  Typography,
  Chip,
  Paper,
  Divider,
  IconButton,
  Collapse,
} from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

interface Stop {
  facility: string;
  type: 'P' | 'D';
  status: string;
  statusColor: string;
  time: string;
}

interface Driver {
  id: string;
  name: string;
  vehicle: string;
  stops: Stop[];
}

const UNASSIGNED_ORDERS = [
  { id: 'AS-001', pickup: 'Mayo Clinic', delivery: 'UCSF', commodity: 'Organ', due: 'Due Feb 26 — 14:30', dotColor: '#ED6C02' },
  { id: 'AS-002', pickup: 'Stanford Health', delivery: 'Cedars-Sinai', commodity: 'Tissue', due: 'Due Feb 26 — 16:00', dotColor: '#288F00' },
  { id: 'AS-003', pickup: 'MGH', delivery: 'Cleveland Clinic', commodity: 'Implant', due: 'Due Feb 27 — 09:00', dotColor: '#288F00' },
];

const SELECTED_DRIVER: Driver = {
  id: 'DRV-4421',
  name: 'Marcus Williams',
  vehicle: 'Toyota Camry — CA 7XRF221',
  stops: [
    { facility: 'UCSF Medical Center', type: 'D', status: 'Completed', statusColor: '#2E7D32', time: '11:15' },
    { facility: 'Stanford Health Care', type: 'P', status: 'In Progress', statusColor: '#ED6C02', time: '13:00' },
    { facility: 'Cedars-Sinai', type: 'D', status: 'Pending', statusColor: '#A2A6B3', time: '16:00' },
  ],
};

export default function ControlTower() {
  const [selectedDriver] = useState<Driver>(SELECTED_DRIVER);

  return (
    <Box sx={{ display: 'flex', height: 'calc(100vh - 68px)', overflow: 'hidden', bgcolor: '#F8F8FB' }}>
      {/* Left panel: Unassigned Orders */}
      <Box sx={{ width: '35%', borderRight: '1px solid #CFD2DC', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ p: 2, borderBottom: '1px solid #CFD2DC', bgcolor: '#fff' }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Typography variant="h6" sx={{ fontSize: 15, fontWeight: 700 }}>Unassigned Orders</Typography>
            <Chip label="3" size="small" sx={{ bgcolor: '#288F00', color: '#fff', fontWeight: 700, height: 20, fontSize: 11 }} />
          </Stack>
        </Box>
        <Box sx={{ flex: 1, overflowY: 'auto', p: 1.5 }}>
          {/* Group header */}
          <Typography variant="body2" sx={{ fontSize: 11, fontWeight: 700, color: '#5D6273', textTransform: 'uppercase', mb: 1, px: 0.5 }}>
            Due Feb 26 — 2 orders
          </Typography>
          <Stack spacing={1}>
            {UNASSIGNED_ORDERS.map((order) => (
              <Paper
                key={order.id}
                elevation={0}
                sx={{ border: '1px solid #CFD2DC', borderRadius: 1, p: 1.5, cursor: 'grab', '&:hover': { borderColor: '#288F00' } }}
              >
                <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 0.5 }}>
                  <FiberManualRecordIcon sx={{ fontSize: 10, color: order.dotColor }} />
                  <Typography variant="body2" sx={{ fontWeight: 700, fontSize: 12 }}>{order.id}</Typography>
                  <Chip label={order.commodity} size="small" sx={{ height: 18, fontSize: 10 }} />
                </Stack>
                <Typography variant="body2" sx={{ fontSize: 12, color: '#22242A' }}>
                  {order.pickup} → {order.delivery}
                </Typography>
                <Typography variant="body2" sx={{ fontSize: 11, color: '#5D6273', mt: 0.25 }}>{order.due}</Typography>
              </Paper>
            ))}
          </Stack>
        </Box>
      </Box>

      {/* Center panel: Routes */}
      <Box sx={{ width: '25%', borderRight: '1px solid #CFD2DC', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ p: 2, borderBottom: '1px solid #CFD2DC', bgcolor: '#fff' }}>
          <Typography variant="h6" sx={{ fontSize: 15, fontWeight: 700 }}>Routes</Typography>
          <Typography variant="body2" sx={{ fontSize: 12, color: '#5D6273' }}>Feb 26, 2026</Typography>
        </Box>
        <Box sx={{ flex: 1, overflowY: 'auto', p: 1 }}>
          {['Marcus Williams (3 stops)', 'Priya Nair (2 stops)', 'James Kim (4 stops)'].map((driver) => (
            <Paper
              key={driver}
              elevation={0}
              sx={{
                border: '1px solid #CFD2DC',
                borderRadius: 1,
                p: 1.5,
                mb: 1,
                cursor: 'pointer',
                bgcolor: driver.startsWith('Marcus') ? '#E8F5E9' : '#fff',
                borderColor: driver.startsWith('Marcus') ? '#288F00' : '#CFD2DC',
              }}
            >
              <Stack direction="row" alignItems="center" spacing={1}>
                <LocalShippingIcon sx={{ fontSize: 16, color: '#5D6273' }} />
                <Typography variant="body2" sx={{ fontSize: 13, fontWeight: driver.startsWith('Marcus') ? 700 : 400 }}>
                  {driver}
                </Typography>
              </Stack>
            </Paper>
          ))}
        </Box>
      </Box>

      {/* Right panel: Driver Detail */}
      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ p: 2, borderBottom: '1px solid #CFD2DC', bgcolor: '#fff' }}>
          <Typography variant="h6" sx={{ fontSize: 15, fontWeight: 700 }}>{selectedDriver.name}</Typography>
          <Typography variant="body2" sx={{ fontSize: 12, color: '#5D6273' }}>
            {selectedDriver.id} · {selectedDriver.vehicle}
          </Typography>
        </Box>
        <Box sx={{ flex: 1, overflowY: 'auto', p: 2 }}>
          <Typography variant="body2" sx={{ fontSize: 12, fontWeight: 700, color: '#5D6273', textTransform: 'uppercase', mb: 1.5 }}>
            Stops ({selectedDriver.stops.length})
          </Typography>
          <Stack spacing={0}>
            {selectedDriver.stops.map((stop, idx) => (
              <Box key={idx}>
                <Stack direction="row" alignItems="center" spacing={1.5} sx={{ py: 1.5 }}>
                  {/* P/D badge */}
                  <Box
                    sx={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      bgcolor: stop.type === 'P' ? '#288F00' : '#1976D2',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 11,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}
                  >
                    {stop.type}
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, fontSize: 13, color: '#22242A' }}>
                      {stop.facility}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{ fontSize: 11, fontWeight: 700, color: stop.statusColor, mt: 0.25 }}
                    >
                      {stop.status}
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ fontSize: 12, color: '#5D6273' }}>{stop.time}</Typography>
                </Stack>
                {idx < selectedDriver.stops.length - 1 && <Divider />}
              </Box>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
```

---

## 4. ASAP Map View

**Visual structure:** Full-height layout with a left sidebar (driver list) and a map filling the rest. Use the `noPadding` prop on `AsapShell` so the map reaches the edges.

**When to use:** Real-time driver tracking, live dispatch overview.

```tsx
import React, { useState } from 'react';
import {
  Box,
  Stack,
  Typography,
  TextField,
  InputAdornment,
  Chip,
  Divider,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import MapIcon from '@mui/icons-material/Map';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

// Usage: <AsapShell activeKey="map_view" noPadding userEmail="demo@airspace.com">
//          <MapView />
//        </AsapShell>

interface DriverRow {
  name: string;
  status: string;
  statusColor: string;
  routes: number;
}

const DRIVERS: DriverRow[] = [
  { name: 'Marcus Williams', status: 'En route', statusColor: '#1976D2', routes: 2 },
  { name: 'Priya Nair', status: 'At pickup', statusColor: '#ED6C02', routes: 1 },
  { name: 'James Kim', status: 'Not started', statusColor: '#A2A6B3', routes: 3 },
  { name: 'Sofia Torres', status: 'Delivered', statusColor: '#2E7D32', routes: 0 },
];

export default function MapView() {
  const [search, setSearch] = useState('');

  const filtered = DRIVERS.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ display: 'flex', height: '100%', overflow: 'hidden' }}>
      {/* Left sidebar */}
      <Box sx={{ width: 300, borderRight: '1px solid #CFD2DC', display: 'flex', flexDirection: 'column', bgcolor: '#fff' }}>
        <Box sx={{ p: 1.5, borderBottom: '1px solid #CFD2DC' }}>
          <TextField
            size="small"
            fullWidth
            placeholder="Search drivers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" sx={{ color: '#A2A6B3' }} /></InputAdornment> }}
          />
        </Box>
        <Box sx={{ px: 2, py: 1, borderBottom: '1px solid #CFD2DC' }}>
          <Typography variant="body2" sx={{ fontWeight: 700, fontSize: 13, color: '#22242A' }}>
            Drivers ({filtered.length})
          </Typography>
        </Box>
        <Box sx={{ flex: 1, overflowY: 'auto' }}>
          {filtered.map((driver, idx) => (
            <Box key={driver.name}>
              <Stack
                direction="row"
                alignItems="center"
                spacing={1.5}
                sx={{ px: 2, py: 1.5, cursor: 'pointer', '&:hover': { bgcolor: '#F8F8FB' } }}
              >
                <FiberManualRecordIcon sx={{ fontSize: 10, color: driver.statusColor, flexShrink: 0 }} />
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600, fontSize: 13, color: '#22242A' }}>
                    {driver.name}
                  </Typography>
                  <Stack direction="row" spacing={0.75} alignItems="center" sx={{ mt: 0.25 }}>
                    <Chip
                      label={driver.status}
                      size="small"
                      sx={{ height: 18, fontSize: 10, color: driver.statusColor, bgcolor: 'transparent', border: `1px solid ${driver.statusColor}`, fontWeight: 600 }}
                    />
                    {driver.routes > 0 && (
                      <Typography variant="body2" sx={{ fontSize: 11, color: '#5D6273' }}>
                        {driver.routes} route{driver.routes !== 1 ? 's' : ''}
                      </Typography>
                    )}
                  </Stack>
                </Box>
              </Stack>
              {idx < filtered.length - 1 && <Divider />}
            </Box>
          ))}
        </Box>
      </Box>

      {/* Map area */}
      <Box sx={{ flex: 1, position: 'relative', bgcolor: '#E8EAE8' }}>
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#A2A6B3',
          }}
        >
          <MapIcon sx={{ fontSize: 64, mb: 1 }} />
          <Typography variant="body2" sx={{ color: '#A2A6B3' }}>Live driver map</Typography>
        </Box>

        {/* Driver marker overlay (decorative) */}
        <Box sx={{ position: 'absolute', top: '40%', left: '55%' }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              borderRadius: '50%',
              bgcolor: '#1976D2',
              border: '3px solid #fff',
              boxShadow: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Typography sx={{ color: '#fff', fontSize: 10, fontWeight: 700 }}>MW</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
```

---

## 5. ASAP New Shipment Form

**Visual structure:** Stacked sections — company selector, page title, pickup time tabs, service type, then a two-column address form (pickup left, delivery right). All inputs use `size="small"` (40px height via theme).

**When to use:** Order creation flow in ASAP.

```tsx
import React, { useState } from 'react';
import {
  Box,
  Grid,
  Stack,
  Typography,
  TextField,
  MenuItem,
  Tabs,
  Tab,
  Checkbox,
  FormControlLabel,
  Button,
  Divider,
  InputAdornment,
} from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';

function AddressSection({ label }: { label: 'Pickup' | 'Delivery' }) {
  const color = label === 'Pickup' ? '#288F00' : '#1976D2';
  return (
    <Box>
      <Typography
        variant="subtitle2"
        sx={{ fontWeight: 700, fontSize: 13, color, textTransform: 'uppercase', mb: 1.5, letterSpacing: '0.05em' }}
      >
        {label} Address
      </Typography>
      <Stack spacing={1.5}>
        <TextField select size="small" label="Address Book" fullWidth defaultValue="">
          <MenuItem value="">Select saved address...</MenuItem>
          <MenuItem value="mayo">Mayo Clinic – Rochester</MenuItem>
          <MenuItem value="ucsf">UCSF Medical Center</MenuItem>
        </TextField>
        <TextField size="small" label="Street Address" fullWidth placeholder="123 Main St" />
        <Grid container spacing={1}>
          <Grid item xs={6}><TextField size="small" label="City" fullWidth /></Grid>
          <Grid item xs={3}><TextField size="small" label="State" fullWidth /></Grid>
          <Grid item xs={3}><TextField size="small" label="ZIP" fullWidth /></Grid>
        </Grid>
        <Divider sx={{ my: 0.5 }} />
        <Typography variant="body2" sx={{ fontSize: 12, fontWeight: 600, color: '#5D6273' }}>Point of Contact</Typography>
        <TextField size="small" label="Contact Name" fullWidth />
        <Grid container spacing={1}>
          <Grid item xs={3}>
            <TextField select size="small" label="Code" fullWidth defaultValue="+1">
              <MenuItem value="+1">+1</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={7}><TextField size="small" label="Phone" fullWidth /></Grid>
          <Grid item xs={2}><TextField size="small" label="Ext" fullWidth /></Grid>
        </Grid>
        <TextField size="small" label="Special Instructions" fullWidth multiline rows={2} />
        <FormControlLabel
          control={<Checkbox size="small" />}
          label={<Typography sx={{ fontSize: 12 }}>Save to Address Books</Typography>}
        />
      </Stack>
    </Box>
  );
}

export default function NewShipmentForm() {
  const [pickupTab, setPickupTab] = useState(0);

  return (
    <Box sx={{ maxWidth: 960, mx: 'auto' }}>
      {/* Company selector */}
      <TextField select size="small" label="Company" sx={{ mb: 2.5, width: 320 }} defaultValue="airspace">
        <MenuItem value="airspace">Airspace Technologies</MenuItem>
        <MenuItem value="mayo">Mayo Clinic</MenuItem>
      </TextField>

      <Typography variant="h4" sx={{ fontSize: 22, fontWeight: 400, color: '#288F00', mb: 2.5 }}>
        New Shipment Setup
      </Typography>

      {/* Frequent Shipments */}
      <TextField select size="small" label="Frequent Shipments (optional prefill)" sx={{ mb: 3, width: 380 }} defaultValue="">
        <MenuItem value="">None</MenuItem>
        <MenuItem value="mayo_ucsf">Mayo → UCSF (Organ transport)</MenuItem>
      </TextField>

      {/* Pickup Time */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="body2" sx={{ fontWeight: 700, fontSize: 13, color: '#22242A', mb: 1 }}>Pickup Time</Typography>
        <Tabs
          value={pickupTab}
          onChange={(_, v) => setPickupTab(v)}
          sx={{
            borderBottom: '1px solid #CFD2DC',
            '& .MuiTab-root': { fontSize: 13, textTransform: 'none', fontWeight: 500 },
          }}
        >
          <Tab label="Immediately" />
          <Tab label="Future Pickup" />
          <Tab label="Will Call" />
        </Tabs>
        {pickupTab === 1 && (
          <Box sx={{ pt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={4}><TextField size="small" label="Date" type="date" fullWidth InputLabelProps={{ shrink: true }} /></Grid>
              <Grid item xs={4}><TextField size="small" label="Time" type="time" fullWidth InputLabelProps={{ shrink: true }} /></Grid>
            </Grid>
          </Box>
        )}
      </Box>

      {/* Service Type */}
      <Box sx={{ mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={4}>
            <TextField select size="small" label="Service Type" fullWidth defaultValue="recommended">
              <MenuItem value="recommended">Recommended</MenuItem>
              <MenuItem value="ground">Ground</MenuItem>
              <MenuItem value="air">Air</MenuItem>
              <MenuItem value="next_flight">Next Flight Out</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={8}>
            <FormControlLabel
              control={<Checkbox size="small" />}
              label={<Typography sx={{ fontSize: 13 }}>Hold at Airlines</Typography>}
            />
          </Grid>
        </Grid>
      </Box>

      {/* Two-column address form */}
      <Grid container spacing={4}>
        <Grid item xs={6}><AddressSection label="Pickup" /></Grid>
        <Grid item xs={6}><AddressSection label="Delivery" /></Grid>
      </Grid>

      {/* Actions */}
      <Stack direction="row" spacing={2} sx={{ mt: 4, pt: 2, borderTop: '1px solid #CFD2DC' }}>
        <Button variant="contained" color="primary">Get Quote</Button>
        <Button variant="outlined">Save Draft</Button>
      </Stack>
    </Box>
  );
}
```

---

## 6. Status Indicators

### Status Text (ASAP style — colored text, no chip)

ASAP renders status as bold colored text inline — no Chip background.

```tsx
import React from 'react';
import { Typography } from '@mui/material';

const STATUS_COLORS: Record<string, string> = {
  'Available for pickup':  '#288F00',
  'En route to pickup':    '#1976D2',
  'Arrived at pickup':     '#1976D2',
  'In transit':            '#1976D2',
  'En route to delivery':  '#1976D2',
  'Arrived at delivery':   '#ED6C02',
  'Delivered':             '#2E7D32',
  'Cancelled':             '#D32F2F',
  'Exception':             '#D32F2F',
};

function StatusText({ status }: { status: string }) {
  const color = STATUS_COLORS[status] ?? '#5D6273';
  return (
    <Typography
      component="span"
      sx={{ fontSize: 12, fontWeight: 700, color, letterSpacing: '0.02em' }}
    >
      {status}
    </Typography>
  );
}

// Usage:
// <StatusText status="In transit" />
// <StatusText status="Delivered" />
```

### Status Chip (Ops Dashboard style — small colored chip)

```tsx
import React from 'react';
import { Chip } from '@mui/material';

const STATUS_CHIP_STYLES: Record<string, { bg: string; color: string }> = {
  'In transit':            { bg: '#E3F2FD', color: '#1565C0' },
  'Available for pickup':  { bg: '#E8F5E9', color: '#2E7D32' },
  'Delivered':             { bg: '#E8F5E9', color: '#2E7D32' },
  'En route':              { bg: '#E3F2FD', color: '#1565C0' },
  'Arrived':               { bg: '#FFF8E1', color: '#F57F17' },
  'Exception':             { bg: '#FFEBEE', color: '#C62828' },
  'Cancelled':             { bg: '#FFEBEE', color: '#C62828' },
  'Pending':               { bg: '#F5F5F5', color: '#616161' },
};

function StatusChip({ status }: { status: string }) {
  const style = STATUS_CHIP_STYLES[status] ?? { bg: '#F5F5F5', color: '#616161' };
  return (
    <Chip
      label={status.toUpperCase()}
      size="small"
      sx={{
        bgcolor: style.bg,
        color: style.color,
        fontWeight: 700,
        fontSize: 10,
        height: 20,
        borderRadius: 0.5,
        letterSpacing: '0.05em',
      }}
    />
  );
}

// Usage:
// <StatusChip status="In transit" />
// <StatusChip status="Delivered" />
```

---

## 7. KPI Metric Cards

**Visual structure:** Row of 4 Paper cards across the top of any dashboard. Each has a gray label, a large metric, and an optional trend indicator.

**When to use:** Any executive dashboard, analytics page, or summary view.

```tsx
import React from 'react';
import { Box, Grid, Paper, Stack, Typography } from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';

interface KpiCardProps {
  label: string;
  value: string;
  trend?: number;       // positive = green up, negative = red down
  trendLabel?: string;  // e.g. "vs last week"
}

function KpiCard({ label, value, trend, trendLabel }: KpiCardProps) {
  const trendColor = trend === undefined ? undefined : trend >= 0 ? '#2E7D32' : '#C62828';
  const TrendIcon = trend !== undefined && trend >= 0 ? TrendingUpIcon : TrendingDownIcon;

  return (
    <Paper elevation={2} sx={{ p: 2.5, borderRadius: 2, height: '100%' }}>
      <Typography variant="body2" sx={{ fontSize: 12, color: '#5D6273', fontWeight: 500, mb: 0.5, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}
      </Typography>
      <Typography variant="h4" sx={{ fontSize: 32, fontWeight: 700, color: '#22242A', lineHeight: 1, mb: 0.5 }}>
        {value}
      </Typography>
      {trend !== undefined && (
        <Stack direction="row" spacing={0.5} alignItems="center">
          <TrendIcon sx={{ fontSize: 14, color: trendColor }} />
          <Typography sx={{ fontSize: 12, color: trendColor, fontWeight: 600 }}>
            {Math.abs(trend)}%{trendLabel ? ` ${trendLabel}` : ''}
          </Typography>
        </Stack>
      )}
    </Paper>
  );
}

// Usage — row of 4 KPI cards:
function KpiRow() {
  return (
    <Grid container spacing={2} sx={{ mb: 3 }}>
      <Grid item xs={3}>
        <KpiCard label="Active Shipments" value="85" trend={12} trendLabel="vs last week" />
      </Grid>
      <Grid item xs={3}>
        <KpiCard label="On-Time Delivery" value="97.6%" trend={2.1} trendLabel="vs last month" />
      </Grid>
      <Grid item xs={3}>
        <KpiCard label="Exceptions" value="3" trend={-40} trendLabel="vs last week" />
      </Grid>
      <Grid item xs={3}>
        <KpiCard label="Avg. Transit Time" value="4.2h" trend={-8} trendLabel="improvement" />
      </Grid>
    </Grid>
  );
}
```

---

## 8. Filter Tab Bar

**Visual structure:** Horizontal MUI Tabs row with counts in the label. Use `variant="scrollable"` when there are many tabs.

**When to use:** Filtering any list — shipments, orders, drivers, routes.

```tsx
import React, { useState } from 'react';
import { Box, Tabs, Tab, Badge } from '@mui/material';

// Simple labeled tabs with count
function FilterTabBar() {
  const [tab, setTab] = useState(0);

  const tabs = [
    { label: 'All Orders', count: 92 },
    { label: 'Active', count: 85 },
    { label: 'Delayed', count: 0 },
    { label: 'On Time', count: 85 },
    { label: 'Will Call', count: 4 },
    { label: 'Delivered', count: 7 },
  ];

  return (
    <Box sx={{ borderBottom: '1px solid #CFD2DC', mb: 2 }}>
      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        variant="scrollable"
        scrollButtons="auto"
        sx={{
          '& .MuiTab-root': {
            fontSize: 13,
            textTransform: 'none',
            fontWeight: 500,
            minWidth: 'auto',
            px: 2,
          },
          '& .Mui-selected': { fontWeight: 700 },
        }}
      >
        {tabs.map((t) => (
          <Tab
            key={t.label}
            label={`${t.label} (${t.count})`}
          />
        ))}
      </Tabs>
    </Box>
  );
}

// Ops Dashboard style — many tabs, compact
function OpsFilterTabs() {
  const [tab, setTab] = useState(0);
  const tabs = ['All', 'Unassigned', 'Assigned', 'In Transit', 'At Pickup', 'At Delivery', 'Completed', 'Exception', 'Cancelled'];

  return (
    <Tabs
      value={tab}
      onChange={(_, v) => setTab(v)}
      variant="scrollable"
      scrollButtons="auto"
      sx={{
        bgcolor: '#F8F8FB',
        borderBottom: '1px solid #CFD2DC',
        '& .MuiTab-root': {
          fontSize: 12,
          textTransform: 'none',
          fontWeight: 500,
          py: 1,
          minWidth: 'auto',
          px: 1.5,
        },
      }}
    >
      {tabs.map((t) => <Tab key={t} label={t} />)}
    </Tabs>
  );
}
```

---

## 9. Data Table (Ops Dashboard Dense Style)

**Visual structure:** Full-width MUI Table with compact row height (~40px), sticky header with gray background, colored order ID links, bold uppercase status text, and "ORIG → DEST" route abbreviations.

**When to use:** High-density operational views, admin tables, reporting. NOT for ASAP shipment lists (use cards instead).

```tsx
import React, { useState } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Chip,
  Link,
  TableSortLabel,
} from '@mui/material';

interface Order {
  id: string;
  company: string;
  route: string;
  status: string;
  driver: string;
  eta: string;
  commodity: string;
}

const ORDERS: Order[] = [
  { id: 'AS-001847', company: 'Mayo Clinic', route: 'MSP → SFO', status: 'IN TRANSIT', driver: 'Marcus W.', eta: '14:30', commodity: 'Organ' },
  { id: 'AS-001848', company: 'Stanford Health', route: 'SFO → LAX', status: 'AT PICKUP', driver: 'Priya N.', eta: '16:00', commodity: 'Tissue' },
  { id: 'AS-001849', company: 'MGH', route: 'BOS → CLE', status: 'DELIVERED', driver: 'James K.', eta: '11:15', commodity: 'Implant' },
  { id: 'AS-001850', company: 'Cleveland Clinic', route: 'CLE → ATL', status: 'EXCEPTION', driver: 'Sofia T.', eta: '09:00', commodity: 'Device' },
];

const STATUS_STYLE: Record<string, { color: string }> = {
  'IN TRANSIT': { color: '#1565C0' },
  'AT PICKUP':  { color: '#E65100' },
  'DELIVERED':  { color: '#2E7D32' },
  'EXCEPTION':  { color: '#C62828' },
  'UNASSIGNED': { color: '#616161' },
};

export default function OpsDataTable() {
  return (
    <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #CFD2DC', borderRadius: 1 }}>
      <Table size="small" stickyHeader>
        <TableHead>
          <TableRow>
            {['Order ID', 'Company', 'Route', 'Status', 'Driver', 'ETA', 'Commodity'].map((col) => (
              <TableCell
                key={col}
                sx={{
                  bgcolor: '#F8F8FB',
                  fontWeight: 700,
                  fontSize: 11,
                  color: '#5D6273',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  py: 1,
                  borderBottom: '2px solid #CFD2DC',
                }}
              >
                {col}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {ORDERS.map((order, idx) => {
            const statusStyle = STATUS_STYLE[order.status] ?? { color: '#616161' };
            return (
              <TableRow
                key={order.id}
                sx={{
                  bgcolor: idx % 2 === 0 ? '#fff' : '#F8F8FB',
                  '&:hover': { bgcolor: '#E8F5E9' },
                  '& td': { py: 0.75, borderBottom: '1px solid #EBECF2' },
                }}
              >
                <TableCell>
                  <Link href="#" underline="hover" sx={{ fontSize: 13, fontWeight: 700, color: '#288F00' }}>
                    {order.id}
                  </Link>
                </TableCell>
                <TableCell sx={{ fontSize: 13 }}>{order.company}</TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: 12, fontFamily: 'monospace', color: '#22242A' }}>
                    {order.route}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography sx={{ fontSize: 11, fontWeight: 700, color: statusStyle.color, letterSpacing: '0.05em' }}>
                    {order.status}
                  </Typography>
                </TableCell>
                <TableCell sx={{ fontSize: 13, color: '#5D6273' }}>{order.driver}</TableCell>
                <TableCell sx={{ fontSize: 13, fontWeight: 600, color: '#22242A' }}>{order.eta}</TableCell>
                <TableCell>
                  <Chip label={order.commodity} size="small" sx={{ fontSize: 10, height: 20 }} />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
```

---

## 10. Modal / Dialog

**Visual structure:** Clean white dialog, rounded corners, max-width 480px (simple) or 720px (forms). Loading/progress dialogs show a step-by-step list with green check icons for completed steps and a spinner for the current step.

**When to use:** Confirmations, form dialogs, multi-step progress flows.

```tsx
import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Stack,
  Typography,
  CircularProgress,
  Box,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// --- Simple confirmation dialog ---
function ConfirmDialog({ open, onClose, onConfirm, title, message }: {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ fontWeight: 700, fontSize: 18, color: '#22242A' }}>{title}</DialogTitle>
      <DialogContent>
        <Typography variant="body2" sx={{ color: '#5D6273' }}>{message}</Typography>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <Button variant="outlined" onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={onConfirm}>Confirm</Button>
      </DialogActions>
    </Dialog>
  );
}

// --- Multi-step progress dialog (e.g. "Optimizing routes") ---
interface Step {
  label: string;
  state: 'done' | 'in_progress' | 'pending';
}

function ProgressDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [steps, setSteps] = useState<Step[]>([
    { label: 'Analyzing available drivers', state: 'done' },
    { label: 'Calculating optimal routes', state: 'in_progress' },
    { label: 'Assigning stops to routes', state: 'pending' },
    { label: 'Generating dispatch instructions', state: 'pending' },
  ]);

  // Simulate step progression
  useEffect(() => {
    if (!open) return;
    const timer = setInterval(() => {
      setSteps((prev) => {
        const inProgressIdx = prev.findIndex((s) => s.state === 'in_progress');
        if (inProgressIdx === -1) return prev;
        const next = [...prev];
        next[inProgressIdx] = { ...next[inProgressIdx], state: 'done' };
        if (inProgressIdx + 1 < next.length) {
          next[inProgressIdx + 1] = { ...next[inProgressIdx + 1], state: 'in_progress' };
        }
        return next;
      });
    }, 1200);
    return () => clearInterval(timer);
  }, [open]);

  const allDone = steps.every((s) => s.state === 'done');

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ fontWeight: 700, fontSize: 18, color: '#22242A' }}>Optimizing Routes</DialogTitle>
      <DialogContent>
        <Stack spacing={2} sx={{ py: 1 }}>
          {steps.map((step, idx) => (
            <Stack key={idx} direction="row" spacing={1.5} alignItems="center">
              {step.state === 'done' && <CheckCircleIcon sx={{ color: '#288F00', fontSize: 22, flexShrink: 0 }} />}
              {step.state === 'in_progress' && <CircularProgress size={20} sx={{ color: '#288F00', flexShrink: 0 }} />}
              {step.state === 'pending' && <Box sx={{ width: 22, height: 22, borderRadius: '50%', border: '2px solid #CFD2DC', flexShrink: 0 }} />}
              <Typography
                variant="body2"
                sx={{
                  fontSize: 13,
                  color: step.state === 'pending' ? '#A2A6B3' : '#22242A',
                  fontWeight: step.state === 'in_progress' ? 600 : 400,
                }}
              >
                {step.label}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2.5 }}>
        {allDone ? (
          <Button variant="contained" onClick={onClose} fullWidth>Done</Button>
        ) : (
          <Button variant="outlined" onClick={onClose} fullWidth>Cancel</Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
```

---

## 11. Live Mapbox Map

**Visual structure:** A real interactive Mapbox GL map. Use this everywhere a map view is needed — route visualization, driver tracking, fleet views, etc.

**When to use:** Any prototype view that shows a map. Always use real Mapbox maps, never gray placeholder boxes.

**IMPORTANT:** The Mapbox token is available via `process.env.NEXT_PUBLIC_MAPBOX_TOKEN`. Always use this env var — never hardcode a token.

```tsx
'use client'

import React, { useRef, useEffect, useState } from 'react';
import { Box } from '@mui/material';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || '';

interface MapViewProps {
  height?: number | string;
  center?: [number, number];       // [lng, lat] — default San Diego
  zoom?: number;
  markers?: Array<{
    lng: number;
    lat: number;
    color?: string;               // default '#288F00'
    label?: string;
  }>;
  routeCoordinates?: [number, number][];  // array of [lng, lat] for route line
  style?: string;                 // mapbox style — default 'mapbox://styles/mapbox/light-v11'
}

function MapView({
  height = 400,
  center = [-117.16, 32.72],
  zoom = 11,
  markers = [],
  routeCoordinates,
  style = 'mapbox://styles/mapbox/light-v11',
}: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current || !MAPBOX_TOKEN) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style,
      center,
      zoom,
      accessToken: MAPBOX_TOKEN,
    });

    const m = map.current;

    // Add navigation controls
    m.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Add markers
    markers.forEach((marker) => {
      new mapboxgl.Marker({ color: marker.color || '#288F00' })
        .setLngLat([marker.lng, marker.lat])
        .setPopup(marker.label ? new mapboxgl.Popup().setText(marker.label) : undefined)
        .addTo(m);
    });

    // Add route line if coordinates provided
    if (routeCoordinates && routeCoordinates.length >= 2) {
      m.on('load', () => {
        m.addSource('route', {
          type: 'geojson',
          data: {
            type: 'Feature',
            properties: {},
            geometry: { type: 'LineString', coordinates: routeCoordinates },
          },
        });
        m.addLayer({
          id: 'route',
          type: 'line',
          source: 'route',
          layout: { 'line-join': 'round', 'line-cap': 'round' },
          paint: { 'line-color': '#288F00', 'line-width': 4 },
        });
      });
    }

    return () => { m.remove(); };
  }, []);

  return (
    <Box
      ref={mapContainer}
      sx={{
        height,
        width: '100%',
        borderRadius: 1,
        overflow: 'hidden',
        border: '1px solid #CFD2DC',
      }}
    />
  );
}

// Usage examples:
// <MapView />                                                    — default San Diego map
// <MapView height={480} center={[-118.24, 34.05]} zoom={12} />  — LA map, taller
// <MapView height="100%" markers={[{ lng: -117.16, lat: 32.72, label: 'Pickup', color: '#3B82F6' }]} />
// <MapView routeCoordinates={[[-117.16, 32.72], [-117.20, 32.85], [-117.25, 32.90]]} />
//
// For full-height map views (e.g., ASAP Map View), set height="100%" and wrap in a
// parent Box with a defined height.
//
// Common map centers:
//   San Diego:    [-117.16, 32.72]
//   Los Angeles:  [-118.24, 34.05]
//   Carlsbad:     [-117.35, 33.16]
//   Phoenix:      [-112.07, 33.45]
//   Dallas:       [-96.80, 32.78]
//   Chicago:      [-87.63, 41.88]
```

---

## 12. Timeline / Activity Feed (Order Digest)

**Visual structure:** A table with two columns — timestamp on the left (fixed width, gray), event description on the right — sorted newest first. Used in order detail for the full event history.

**When to use:** Order activity logs, audit trails, event histories.

```tsx
import React from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

interface DigestEvent {
  timestamp: string;
  event: string;
  category?: 'milestone' | 'update' | 'exception';
}

const EVENTS: DigestEvent[] = [
  { timestamp: '14:22 EST Feb 26, 2026', event: 'PACKAGE DELIVERED — Recipient signature obtained', category: 'milestone' },
  { timestamp: '13:58 EST Feb 26, 2026', event: 'EN ROUTE TO DELIVERY — Driver heading to UCSF Medical Center', category: 'update' },
  { timestamp: '13:42 EST Feb 26, 2026', event: 'PACKAGE PICKED UP — Driver confirmed pickup at origin', category: 'milestone' },
  { timestamp: '13:01 EST Feb 26, 2026', event: 'DRIVER ARRIVED AT PICKUP — Checked in at Mayo Clinic', category: 'update' },
  { timestamp: '12:30 EST Feb 26, 2026', event: 'EN ROUTE TO PICKUP — Driver dispatched', category: 'update' },
  { timestamp: '11:15 EST Feb 26, 2026', event: 'QUOTED PICKUP TIME CHANGED TO 12:30 EST (was 11:00 EST)', category: 'update' },
  { timestamp: '11:00 EST Feb 26, 2026', event: 'AVAILABLE FOR PICKUP — Package ready at origin facility', category: 'milestone' },
  { timestamp: '10:00 EST Feb 26, 2026', event: 'ORDER CONFIRMED — Airspace accepted the shipment', category: 'milestone' },
  { timestamp: '09:47 EST Feb 26, 2026', event: 'ORDER PLACED — Customer submitted order AS-2024-001847', category: 'milestone' },
];

const CATEGORY_COLOR: Record<string, string> = {
  milestone: '#22242A',
  update: '#22242A',
  exception: '#C62828',
};

function OrderDigest({ events = EVENTS }: { events?: DigestEvent[] }) {
  return (
    <Box>
      <Typography variant="h6" sx={{ fontSize: 16, fontWeight: 700, color: '#22242A', mb: 1.5 }}>
        Order Digest
      </Typography>
      <Paper elevation={0} sx={{ border: '1px solid #CFD2DC', borderRadius: 1 }}>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: '#F8F8FB' }}>
              <TableCell sx={{ fontWeight: 700, fontSize: 11, color: '#5D6273', textTransform: 'uppercase', letterSpacing: '0.05em', width: 210 }}>
                Date / Time
              </TableCell>
              <TableCell sx={{ fontWeight: 700, fontSize: 11, color: '#5D6273', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Event
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {events.map((ev, i) => (
              <TableRow
                key={i}
                sx={{
                  bgcolor: i % 2 === 0 ? '#fff' : '#F8F8FB',
                  '&:last-child td': { border: 0 },
                }}
              >
                <TableCell sx={{ fontSize: 12, color: '#5D6273', verticalAlign: 'top', whiteSpace: 'nowrap', py: 1 }}>
                  {ev.timestamp}
                </TableCell>
                <TableCell sx={{ fontSize: 13, color: CATEGORY_COLOR[ev.category ?? 'update'], py: 1 }}>
                  {ev.event}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Box>
  );
}
```

---

## Notes for Prototype Builders

1. **Always import from `@mui/material`** — never import from `@mui/material/Button` (named subpath imports).
2. **Use `sx` prop for all styling** — never use `style={}`, `makeStyles`, `styled()`, or CSS modules.
3. **Stick to theme colors** — `#288F00` (green primary), `#22242A` (dark text), `#5D6273` (body/secondary), `#CFD2DC` (borders).
4. **Input size** — all form inputs use `size="small"` which maps to the 40px height in the theme.
5. **Cards not tables for ASAP** — the ASAP shipment list is always card-based. Data tables belong in the Ops Dashboard.
6. **Map views** — always use real Mapbox GL maps via `react-map-gl` or `mapbox-gl`. The token is in `process.env.NEXT_PUBLIC_MAPBOX_TOKEN`. See pattern #11 above.
7. **Font** — Ubuntu is loaded via the shell components. No need to import it yourself.
8. **Shell components** — wrap pages in `<AsapShell>` (ASAP), `<OpsDashboardShell>` (Ops), or `<MobileShell>` (Routes/Customer Mobile). Use `noPadding`/`hideBottomNav` for full-bleed layouts.

---

# Mobile Component Patterns

The patterns below are for **Routes (Commander)** and **Customer Mobile** surfaces. They use the `MobileShell` component from `@/components/shells/mobile`. All mobile prototypes are rendered in a 428px phone frame.

---

## 13. Mobile Jobs List with Route Cards (Commander/Driver)

**Visual structure:** Dark header with "JOBS LIST" title, ALL/ACTIVE/FUTURE tab bar with green underline on active tab, "Show Completed Routes" toggle, then route group cards. Each route group has a black header bar (route ID + time) with white order cards underneath.

**When to use:** The home/routes view for any Commander/driver-facing prototype. This is the primary list view drivers see.

```tsx
import React, { useState } from 'react';
import { Box, Typography, Paper, Switch, Chip, Divider, IconButton } from '@mui/material';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import NavigationIcon from '@mui/icons-material/Navigation';

interface Stop {
  orderId: string;
  type: 'pickup' | 'dropoff';
  time: string;
  facility: string;
  address: string;
  cityStateZip: string;
  status?: string;
}

interface RouteGroup {
  routeId: string;
  time: string;
  status: string;
  stops: Stop[];
}

function RouteGroupCard({ route }: { route: RouteGroup }) {
  return (
    <Paper elevation={2} sx={{ borderRadius: 2, overflow: 'hidden', mb: 2 }}>
      {/* Route header — black bar */}
      <Box sx={{ bgcolor: '#000', px: 2, py: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>{route.routeId}</Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {route.status && (
            <Chip label={route.status} size="small" sx={{ bgcolor: '#288F00', color: '#fff', fontWeight: 700, fontSize: 11, height: 24, borderRadius: 1 }} />
          )}
          <Typography sx={{ color: '#fff', fontSize: 13 }}>{route.time}</Typography>
        </Box>
      </Box>
      {/* Stop cards */}
      {route.stops.map((stop, i) => (
        <Box key={i}>
          {i > 0 && <Divider />}
          <Box sx={{ px: 2, py: 1.5, display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
            {/* Pickup/dropoff icon */}
            <Box sx={{
              width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 0.5,
              ...(stop.type === 'pickup'
                ? { border: '2px solid #9EA0AC' }
                : { bgcolor: '#1A1A1A' }),
            }}>
              {stop.type === 'pickup'
                ? <ArrowUpwardIcon sx={{ fontSize: 16, color: '#9EA0AC' }} />
                : <ArrowDownwardIcon sx={{ fontSize: 16, color: '#fff' }} />}
            </Box>
            {/* Order info */}
            <Box sx={{ flex: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                <Typography sx={{ fontWeight: 600, fontSize: 14, color: '#22242A' }}>Order {stop.orderId}</Typography>
                {stop.status && <Chip label={stop.status} size="small" sx={{ bgcolor: '#288F00', color: '#fff', fontWeight: 700, fontSize: 11, height: 22 }} />}
              </Box>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box>
                  <Typography sx={{ fontSize: 11, color: '#9EA0AC' }}>{stop.type === 'pickup' ? 'Pickup by:' : 'Drop Off by:'}</Typography>
                  <Typography sx={{ fontSize: 22, fontWeight: 700, color: '#22242A' }}>{stop.time}</Typography>
                </Box>
                <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />
                <Box>
                  <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#22242A' }}>{stop.facility}</Typography>
                  <Typography sx={{ fontSize: 12, color: '#5D6273' }}>{stop.address}</Typography>
                  <Typography sx={{ fontSize: 12, color: '#5D6273' }}>{stop.cityStateZip}</Typography>
                </Box>
              </Box>
            </Box>
            {/* Navigate button */}
            <IconButton sx={{ bgcolor: '#288F00', color: '#fff', width: 40, height: 40, mt: 2, '&:hover': { bgcolor: '#006808' } }}>
              <NavigationIcon sx={{ fontSize: 20 }} />
            </IconButton>
          </Box>
        </Box>
      ))}
    </Paper>
  );
}

// Tab bar component
function JobsTabs({ active, onChange }: { active: string; onChange: (v: string) => void }) {
  const tabs = ['ALL', 'ACTIVE', 'FUTURE'];
  return (
    <Box sx={{ display: 'flex', bgcolor: '#1A1A1A' }}>
      {tabs.map((t) => (
        <Box
          key={t}
          onClick={() => onChange(t)}
          sx={{
            flex: 1, textAlign: 'center', py: 1.5, cursor: 'pointer',
            borderBottom: active === t ? '3px solid #288F00' : '3px solid transparent',
          }}
        >
          <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: 13, textTransform: 'uppercase' }}>{t}</Typography>
        </Box>
      ))}
    </Box>
  );
}
```

---

## 14. Route Offer Card (Commander/Driver)

**Visual structure:** Map placeholder at top (~40%), then a white content panel with pickup details, earnings in large green text, package specs, and DECLINE/CONFIRM button pair at bottom.

**When to use:** When the prototype shows a driver receiving a new route offer or job assignment.

```tsx
import React from 'react';
import { Box, Typography, Button, Chip, Divider } from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import MapIcon from '@mui/icons-material/Map';

interface RouteOfferProps {
  distance: string;
  earnings: string;
  deliveryDeadline: string;
  pieces: number;
  weight: string;
  vehicleType: string;
  location: string;
  onDecline: () => void;
  onConfirm: () => void;
}

function RouteOfferCard({ distance, earnings, deliveryDeadline, pieces, weight, vehicleType, location, onDecline, onConfirm }: RouteOfferProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Map placeholder */}
      <Box sx={{ height: '38%', bgcolor: '#E8F0E8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <MapIcon sx={{ fontSize: 48, color: '#288F00', opacity: 0.4 }} />
      </Box>
      {/* Content */}
      <Box sx={{ flex: 1, p: 2, display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Box>
            <Typography sx={{ fontWeight: 700, fontSize: 18, color: '#22242A' }}>Pick Up Now!</Typography>
            <Typography sx={{ fontSize: 13, color: '#5D6273' }}>{distance} mile job</Typography>
          </Box>
          <Box sx={{ textAlign: 'right' }}>
            <Typography sx={{ fontSize: 11, color: '#5D6273' }}>Earnings</Typography>
            <Typography sx={{ fontSize: 28, fontWeight: 700, color: '#288F00' }}>${earnings}</Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
          <LocalShippingIcon sx={{ fontSize: 18, color: '#5D6273' }} />
          <Typography sx={{ fontSize: 13, color: '#22242A' }}>{deliveryDeadline}</Typography>
        </Box>
        <Typography sx={{ fontSize: 11, color: '#9EA0AC', mb: 1.5, fontStyle: 'italic' }}>YOU WILL STILL RECEIVE ELIGIBLE OFFERS</Typography>
        <Box sx={{ display: 'flex', gap: 1, mb: 1.5, flexWrap: 'wrap' }}>
          <Chip label={`${pieces} pcs`} size="small" variant="outlined" sx={{ fontSize: 11 }} />
          <Chip label={weight} size="small" variant="outlined" sx={{ fontSize: 11 }} />
          <Chip label={vehicleType} size="small" variant="outlined" sx={{ fontSize: 11 }} />
        </Box>
        <Typography sx={{ fontSize: 12, color: '#5D6273', mb: 0.5 }}>{location}</Typography>
        <Typography sx={{ fontSize: 12, color: '#288F00', cursor: 'pointer' }}>More Details</Typography>
        <Box sx={{ mt: 'auto', pt: 2, display: 'flex', gap: 1 }}>
          <Button variant="outlined" fullWidth sx={{ height: 48, fontWeight: 700, fontSize: 14, borderColor: '#22242A', color: '#22242A', textTransform: 'uppercase' }} onClick={onDecline}>
            Decline
          </Button>
          <Button variant="contained" fullWidth sx={{ height: 48, fontWeight: 700, fontSize: 14, bgcolor: '#288F00', textTransform: 'uppercase', '&:hover': { bgcolor: '#006808' } }} onClick={onConfirm}>
            Confirm
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
```

---

## 15. Active Stop Flow (Commander/Driver)

**Visual structure:** Full dark background screen. Order info at top, then stop card with time + address + green navigate button, special instructions in a dark card, Call Ops / Call PoC / Upload Photos action rows, and a full-width green "GO HERE NOW" CTA pinned to the bottom.

**When to use:** When showing the driver's active delivery/pickup execution screen — the primary "doing the job" view.

```tsx
import React from 'react';
import { Box, Typography, Button, IconButton, Divider } from '@mui/material';
import NavigationIcon from '@mui/icons-material/Navigation';
import PhoneIcon from '@mui/icons-material/Phone';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

interface ActiveStopProps {
  orderId: string;
  stopType: 'pickup' | 'dropoff';
  time: string;
  facility: string;
  address: string;
  specialInstructions?: string;
  contactName?: string;
  photoCount?: number;
  onNavigate: () => void;
  onGoHereNow: () => void;
}

function ActiveStopScreen({ orderId, stopType, time, facility, address, specialInstructions, contactName, photoCount = 0, onNavigate, onGoHereNow }: ActiveStopProps) {
  const label = stopType === 'pickup' ? 'Pickup by:' : 'Drop Off by:';
  return (
    <Box sx={{ bgcolor: '#1A1A1A', minHeight: '100%', display: 'flex', flexDirection: 'column', pb: 10 }}>
      {/* Order info */}
      <Box sx={{ px: 2, pt: 2, pb: 1 }}>
        <Typography sx={{ color: '#fff', fontSize: 14 }}>Order {orderId}</Typography>
        <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: 20, mt: 0.5 }}>Go to next stop now</Typography>
      </Box>
      {/* Stop card */}
      <Box sx={{ mx: 2, p: 2, bgcolor: '#2A2A2A', borderRadius: 2, display: 'flex', alignItems: 'flex-start', gap: 2, mb: 2 }}>
        <Box>
          <Typography sx={{ fontSize: 11, color: '#9EA0AC' }}>{label}</Typography>
          <Typography sx={{ fontSize: 22, fontWeight: 700, color: '#fff' }}>{time}</Typography>
        </Box>
        <Divider orientation="vertical" flexItem sx={{ borderColor: '#444' }} />
        <Box sx={{ flex: 1 }}>
          <Typography sx={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{facility}</Typography>
          <Typography sx={{ fontSize: 12, color: '#9EA0AC' }}>{address}</Typography>
        </Box>
        <IconButton onClick={onNavigate} sx={{ bgcolor: '#288F00', color: '#fff', width: 44, height: 44, '&:hover': { bgcolor: '#006808' } }}>
          <NavigationIcon />
        </IconButton>
      </Box>
      {/* Special Instructions */}
      {specialInstructions && (
        <Box sx={{ mx: 2, p: 2, bgcolor: '#2A2A2A', borderRadius: 2, mb: 2 }}>
          <Typography sx={{ color: '#288F00', fontWeight: 700, fontSize: 13, mb: 0.5 }}>Special Instructions</Typography>
          <Typography sx={{ color: '#fff', fontSize: 13 }}>{specialInstructions}</Typography>
        </Box>
      )}
      {/* Action rows */}
      <ActionRow label="Need Help?" sublabel="Call if you have problems with the order." buttonLabel="Call Ops" icon={<PhoneIcon sx={{ fontSize: 16 }} />} />
      {contactName && (
        <ActionRow label="Pickup Contact" sublabel={contactName} buttonLabel="Call PoC" icon={<PhoneIcon sx={{ fontSize: 16 }} />} />
      )}
      <ActionRow label="Upload Photos" sublabel={`${photoCount} photo(s) taken`} buttonLabel="Photo" icon={<CameraAltIcon sx={{ fontSize: 16 }} />} />
      {/* GO HERE NOW CTA */}
      <Box sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, p: 2, display: 'flex', justifyContent: 'center' }}>
        <Button
          onClick={onGoHereNow}
          variant="contained"
          sx={{
            width: '100%', maxWidth: 396, height: 56, borderRadius: 28,
            bgcolor: '#288F00', color: '#fff', fontWeight: 700, fontSize: 16,
            textTransform: 'uppercase', '&:hover': { bgcolor: '#006808' },
          }}
          endIcon={<ChevronRightIcon />}
        >
          GO HERE NOW
        </Button>
      </Box>
    </Box>
  );
}

function ActionRow({ label, sublabel, buttonLabel, icon }: { label: string; sublabel: string; buttonLabel: string; icon: React.ReactNode }) {
  return (
    <Box sx={{ mx: 2, mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Box>
        <Typography sx={{ color: '#fff', fontWeight: 600, fontSize: 14 }}>{label}</Typography>
        <Typography sx={{ color: '#9EA0AC', fontSize: 12 }}>{sublabel}</Typography>
      </Box>
      <Button variant="contained" startIcon={icon} sx={{ bgcolor: '#288F00', color: '#fff', fontWeight: 600, fontSize: 12, borderRadius: 2, height: 36, textTransform: 'none', '&:hover': { bgcolor: '#006808' } }}>
        {buttonLabel}
      </Button>
    </Box>
  );
}
```

---

## 16. Stop Task Verification (Commander/Driver)

**Visual structure:** White panel with "X of Y Tasks Completed" counter, task cards with "Required" amber badge, checkbox items showing piece details, and a dark "I'M DONE, GO TO NEXT STOP" CTA.

**When to use:** When showing the driver's task completion/verification step at a stop (e.g., verify pieces, scan items).

```tsx
import React, { useState } from 'react';
import { Box, Typography, Paper, Checkbox, Chip, IconButton } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import WarningIcon from '@mui/icons-material/Warning';
import Button from '@mui/material/Button';

interface TaskItem {
  id: string;
  label: string;
  detail: string;
  required: boolean;
}

interface StopTaskProps {
  completedCount: number;
  totalCount: number;
  tasks: TaskItem[];
  onDone: () => void;
}

function StopTaskVerification({ completedCount, totalCount, tasks, onDone }: StopTaskProps) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const doneCount = Object.values(checked).filter(Boolean).length + completedCount;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Paper elevation={1} sx={{ mx: 0, borderRadius: '12px 12px 0 0', flex: 1, p: 0 }}>
        {/* Counter header */}
        <Box sx={{ textAlign: 'center', py: 2, borderBottom: '1px solid #E0E0E0' }}>
          <Typography sx={{ fontWeight: 700, fontSize: 16, color: '#22242A' }}>
            {doneCount} of {totalCount} Tasks Completed
          </Typography>
        </Box>
        {/* Tasks */}
        {tasks.map((task) => (
          <Box key={task.id}>
            <Box sx={{ px: 2, py: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <Typography sx={{ fontWeight: 600, fontSize: 14, color: '#22242A' }}>{task.label}</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                {task.required && (
                  <Chip
                    icon={<WarningIcon sx={{ fontSize: 14, color: '#F59E0B !important' }} />}
                    label="Required"
                    size="small"
                    sx={{ bgcolor: 'rgba(245, 158, 11, 0.12)', color: '#F59E0B', fontWeight: 600, fontSize: 11 }}
                  />
                )}
                <ExpandMoreIcon sx={{ color: '#5D6273' }} />
              </Box>
            </Box>
            {/* Task detail row */}
            <Box sx={{ px: 2, pb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
              <Checkbox
                checked={!!checked[task.id]}
                onChange={(e) => setChecked({ ...checked, [task.id]: e.target.checked })}
                sx={{ p: 0.5 }}
              />
              <Box sx={{ flex: 1 }}>
                <Typography sx={{ fontSize: 13, color: '#22242A' }}>{task.detail}</Typography>
              </Box>
              <ChevronRightIcon sx={{ color: '#CFD2DC' }} />
            </Box>
          </Box>
        ))}
      </Paper>
      {/* Bottom CTA */}
      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
          variant="contained"
          onClick={onDone}
          sx={{ height: 52, bgcolor: '#333', color: '#fff', fontWeight: 700, fontSize: 14, textTransform: 'uppercase', borderRadius: 1, '&:hover': { bgcolor: '#222' } }}
        >
          I&apos;M DONE, GO TO NEXT STOP
        </Button>
      </Box>
    </Box>
  );
}
```

---

## 17. Photo Review Screen (Commander/Driver)

**Visual structure:** Dark header with "Pictures (N)" title, grid of photo thumbnails with delete buttons, and "Add Another" + "Submit" button pair at bottom.

**When to use:** After a driver takes photos at a stop — the review/submit screen before completing the photo task.

```tsx
import React from 'react';
import { Box, Typography, Button, IconButton, Grid } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CameraAltIcon from '@mui/icons-material/CameraAlt';
import CheckIcon from '@mui/icons-material/Check';

interface PhotoReviewProps {
  photos: string[];
  onDelete: (index: number) => void;
  onAddAnother: () => void;
  onSubmit: () => void;
}

function PhotoReviewScreen({ photos, onDelete, onAddAnother, onSubmit }: PhotoReviewProps) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Thumbnail grid */}
      <Box sx={{ flex: 1, p: 2 }}>
        <Grid container spacing={1.5}>
          {photos.map((photo, i) => (
            <Grid key={i} size={{ xs: 4 }}>
              <Box sx={{ position: 'relative', paddingTop: '100%', bgcolor: '#F0F0F0', borderRadius: 1, overflow: 'hidden' }}>
                <Box sx={{ position: 'absolute', inset: 0, bgcolor: '#E0E0E0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CameraAltIcon sx={{ color: '#999', fontSize: 32 }} />
                </Box>
                {/* Delete badge */}
                <IconButton
                  onClick={() => onDelete(i)}
                  sx={{
                    position: 'absolute', top: 4, right: 4,
                    width: 24, height: 24, bgcolor: '#EF4444', color: '#fff',
                    '&:hover': { bgcolor: '#DC2626' },
                  }}
                >
                  <CloseIcon sx={{ fontSize: 14 }} />
                </IconButton>
                {/* Number badge */}
                <Box sx={{
                  position: 'absolute', bottom: 4, left: 4,
                  width: 20, height: 20, borderRadius: '50%', bgcolor: '#000',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Typography sx={{ color: '#fff', fontSize: 10, fontWeight: 700 }}>{i + 1}</Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
      {/* Bottom buttons */}
      <Box sx={{ p: 2, display: 'flex', gap: 1 }}>
        <Button
          variant="outlined"
          fullWidth
          startIcon={<CameraAltIcon />}
          onClick={onAddAnother}
          sx={{ height: 48, fontWeight: 700, fontSize: 13, borderColor: '#288F00', color: '#288F00', textTransform: 'none' }}
        >
          Add Another
        </Button>
        <Button
          variant="contained"
          fullWidth
          startIcon={<CheckIcon />}
          onClick={onSubmit}
          sx={{ height: 48, fontWeight: 700, fontSize: 13, bgcolor: '#288F00', textTransform: 'none', '&:hover': { bgcolor: '#006808' } }}
        >
          Submit
        </Button>
      </Box>
    </Box>
  );
}
```

---

## 18. Customer Order List with Status Cards

**Visual structure:** Dark search bar below header, three filter tabs (Will Call / Active / Complete), then order cards with status pills, order IDs, delivery times, and international route info with city + country codes.

**When to use:** The main order list for any Customer Mobile prototype. This is the primary screen customers see.

```tsx
import React, { useState } from 'react';
import { Box, Typography, Paper, TextField, InputAdornment, Chip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

interface CustomerOrder {
  id: string;
  status: string;
  statusColor: string;
  deliveryTime: string;
  deliveryDate: string;
  originCity: string;
  originCountry: string;
  destCity: string;
  destCountry: string;
  pickupCompany: string;
  deliveryCompany: string;
}

const STATUS_COLORS: Record<string, string> = {
  'AVAILABLE FOR PICKUP': '#288F00',
  'EN ROUTE TO PICKUP': '#1976D2',
  'IN TRANSIT': '#1976D2',
  'DELIVERED': '#288F00',
  'CANCELLED': '#EF4444',
};

function CustomerOrderList({ orders }: { orders: CustomerOrder[] }) {
  const [filter, setFilter] = useState('Active');
  const tabs = ['Will Call', 'Active', 'Complete'];

  return (
    <Box>
      {/* Search bar */}
      <Box sx={{ px: 2, py: 1 }}>
        <TextField
          fullWidth
          placeholder="Search Order"
          size="small"
          InputProps={{
            startAdornment: <InputAdornment position="start"><SearchIcon sx={{ color: '#666' }} /></InputAdornment>,
            sx: { bgcolor: '#2A2A2A', borderRadius: 22, color: '#fff', height: 44, '& .MuiOutlinedInput-notchedOutline': { border: 'none' }, '& input::placeholder': { color: '#888' } },
          }}
        />
      </Box>
      {/* Filter tabs */}
      <Box sx={{ px: 2, pb: 1.5, display: 'flex', gap: 0 }}>
        {tabs.map((tab) => (
          <Box
            key={tab}
            onClick={() => setFilter(tab)}
            sx={{
              flex: 1, textAlign: 'center', py: 1, cursor: 'pointer', borderRadius: 2,
              bgcolor: filter === tab ? '#1A1A1A' : '#fff',
              color: filter === tab ? '#fff' : '#333',
              fontWeight: 600, fontSize: 13,
              border: filter === tab ? 'none' : '1px solid #E0E0E0',
            }}
          >
            <Typography sx={{ fontWeight: 600, fontSize: 13, color: 'inherit' }}>{tab}</Typography>
          </Box>
        ))}
      </Box>
      {/* Order cards */}
      <Box sx={{ px: 2 }}>
        {orders.map((order) => (
          <Paper key={order.id} elevation={1} sx={{ borderRadius: 3, mb: 1.5, p: 2 }}>
            {/* Status + Edit row */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Chip
                label={order.status}
                size="small"
                sx={{ bgcolor: STATUS_COLORS[order.status] || '#5D6273', color: '#fff', fontWeight: 700, fontSize: 10, textTransform: 'uppercase', height: 22, borderRadius: 0.5 }}
              />
              <Typography sx={{ color: '#288F00', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>EDIT</Typography>
            </Box>
            {/* Order ID + delivery time */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
              <Typography sx={{ fontSize: 22, fontWeight: 700, color: '#111' }}>{order.id}</Typography>
              <Box sx={{ textAlign: 'right' }}>
                <Typography sx={{ fontSize: 10, color: '#888' }}>Delivery Time</Typography>
                <Typography sx={{ fontSize: 15, fontWeight: 700, color: '#111' }}>{order.deliveryTime}</Typography>
                <Typography sx={{ fontSize: 12, color: '#333' }}>{order.deliveryDate}</Typography>
              </Box>
            </Box>
            {/* Route */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mb: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid #999' }} />
                <Typography sx={{ fontSize: 13, color: '#333' }}>{order.originCity}, {order.originCountry}</Typography>
              </Box>
              <Box sx={{ ml: '4px', borderLeft: '1px dashed #CCC', height: 8 }} />
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid #999' }} />
                <Typography sx={{ fontSize: 13, color: '#333' }}>{order.destCity}, {order.destCountry}</Typography>
              </Box>
            </Box>
            {/* Companies */}
            <Typography sx={{ fontSize: 11, color: '#888' }} noWrap>{order.pickupCompany}</Typography>
            <Typography sx={{ fontSize: 11, color: '#888' }} noWrap>{order.deliveryCompany}</Typography>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}
```

---

## 19. Customer Tracking Detail with Progress Timeline

**Visual structure:** Extended dark header area with delivery time and route summary, white status card with centered status text + timestamp, horizontal stepped progress bar (green filled dots → gray outlined dots), and accordion sections below (Order Digest, Pickup, Delivery, Order Details).

**When to use:** The order tracking detail screen for Customer Mobile prototypes. This is the primary detail view customers navigate to from the order list.

```tsx
import React, { useState } from 'react';
import { Box, Typography, Paper, Collapse } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

interface TrackingEvent {
  description: string;
  timestamp: string;
}

interface TrackingDetailProps {
  orderId: string;
  deliveryTime: string;
  deliveryDate: string;
  originCity: string;
  destCity: string;
  status: string;
  statusTimestamp: string;
  completedSteps: number;
  totalSteps: number;
  events: TrackingEvent[];
}

function ProgressBar({ completed, total }: { completed: number; total: number }) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', px: 2, py: 1.5 }}>
      {Array.from({ length: total }).map((_, i) => (
        <React.Fragment key={i}>
          {/* Node */}
          <Box sx={{
            width: 14, height: 14, borderRadius: '50%', flexShrink: 0,
            ...(i < completed
              ? { bgcolor: '#288F00' }
              : { bgcolor: '#fff', border: '2px solid #CCC' }),
          }} />
          {/* Connector */}
          {i < total - 1 && (
            <Box sx={{ flex: 1, height: 4, bgcolor: i < completed - 1 ? '#288F00' : '#E0E0E0' }} />
          )}
        </React.Fragment>
      ))}
    </Box>
  );
}

function TrackingDetailScreen({ orderId, deliveryTime, deliveryDate, originCity, destCity, status, statusTimestamp, completedSteps, totalSteps, events }: TrackingDetailProps) {
  const [expanded, setExpanded] = useState<string | null>('digest');
  const sections = [
    { key: 'digest', label: 'Order Digest' },
    { key: 'pickup', label: 'Pickup' },
    { key: 'delivery', label: 'Delivery' },
    { key: 'details', label: 'Order Details' },
  ];

  return (
    <Box>
      {/* Dark header area */}
      <Box sx={{ bgcolor: '#1A1A1A', px: 2, pt: 1, pb: 3 }}>
        <Typography sx={{ fontSize: 10, color: '#888', textTransform: 'uppercase', letterSpacing: 1, mb: 0.5 }}>Delivery Time</Typography>
        <Typography sx={{ fontSize: 24, fontWeight: 700, color: '#fff', mb: 1 }}>{deliveryTime}</Typography>
        <Typography sx={{ fontSize: 14, color: '#fff', mb: 0.25 }}>{deliveryDate}</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, mt: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid #888' }} />
            <Typography sx={{ fontSize: 13, color: '#fff' }}>{originCity}</Typography>
          </Box>
          <Box sx={{ ml: '4px', borderLeft: '1px dashed #666', height: 6 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid #888' }} />
            <Typography sx={{ fontSize: 13, color: '#fff' }}>{destCity}</Typography>
          </Box>
        </Box>
      </Box>
      {/* Status card */}
      <Paper elevation={2} sx={{ mx: 2, mt: -2, borderRadius: 4, p: 3, textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <Typography sx={{ fontSize: 22, fontWeight: 700, color: '#22242A', mb: 0.5 }}>{status}</Typography>
        <Typography sx={{ fontSize: 12, color: '#888', mb: 1 }}>{statusTimestamp}</Typography>
        <ProgressBar completed={completedSteps} total={totalSteps} />
      </Paper>
      {/* Accordion sections */}
      <Paper elevation={1} sx={{ mx: 2, mt: 2, borderRadius: 3, overflow: 'hidden' }}>
        {sections.map((section, i) => (
          <Box key={section.key}>
            {i > 0 && <Box sx={{ borderTop: '1px solid #E0E0E0' }} />}
            <Box
              onClick={() => setExpanded(expanded === section.key ? null : section.key)}
              sx={{ px: 2, py: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
            >
              <Typography sx={{ fontSize: 15, fontWeight: 500, color: expanded === section.key ? '#288F00' : '#22242A' }}>
                {section.label}
              </Typography>
              {expanded === section.key
                ? <ExpandLessIcon sx={{ color: '#288F00' }} />
                : <ExpandMoreIcon sx={{ color: '#288F00' }} />}
            </Box>
            <Collapse in={expanded === section.key}>
              {section.key === 'digest' && (
                <Box sx={{ px: 2, pb: 2 }}>
                  {events.map((ev, j) => (
                    <Box key={j} sx={{ mb: 1.5 }}>
                      <Typography sx={{ fontSize: 13, color: '#22242A' }}>{ev.description}</Typography>
                      <Typography sx={{ fontSize: 11, color: '#888' }}>{ev.timestamp}</Typography>
                    </Box>
                  ))}
                </Box>
              )}
              {section.key !== 'digest' && (
                <Box sx={{ px: 2, pb: 2 }}>
                  <Typography sx={{ fontSize: 13, color: '#5D6273' }}>Details would appear here</Typography>
                </Box>
              )}
            </Collapse>
          </Box>
        ))}
      </Paper>
    </Box>
  );
}
```

---

## 20. Proof of Delivery Screen (Customer)

**Visual structure:** Same header pattern as tracking detail, "Delivered" status with all-green progress bar, expanded Order Digest showing flight event list with timestamps. This is the final state of a completed delivery.

**When to use:** When showing a completed order's proof of delivery view in a Customer Mobile prototype.

```tsx
import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';

interface DeliveryEvent {
  description: string;
  timestamp: string;
}

interface ProofOfDeliveryProps {
  orderId: string;
  deliveryTime: string;
  deliveryDate: string;
  originCity: string;
  destCity: string;
  deliveredTimestamp: string;
  events: DeliveryEvent[];
}

function ProofOfDeliveryScreen({ orderId, deliveryTime, deliveryDate, originCity, destCity, deliveredTimestamp, events }: ProofOfDeliveryProps) {
  const totalSteps = 5;
  return (
    <Box>
      {/* Dark header area */}
      <Box sx={{ bgcolor: '#1A1A1A', px: 2, pt: 1, pb: 3 }}>
        <Typography sx={{ fontSize: 10, color: '#888', textTransform: 'uppercase', letterSpacing: 1, mb: 0.5 }}>Delivery Time</Typography>
        <Typography sx={{ fontSize: 24, fontWeight: 700, color: '#fff', mb: 0.5 }}>{deliveryTime}</Typography>
        <Typography sx={{ fontSize: 14, color: '#fff', mb: 1 }}>{deliveryDate}</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid #888' }} />
            <Typography sx={{ fontSize: 13, color: '#fff' }}>{originCity}</Typography>
          </Box>
          <Box sx={{ ml: '4px', borderLeft: '1px dashed #666', height: 6 }} />
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ width: 10, height: 10, borderRadius: '50%', border: '2px solid #888' }} />
            <Typography sx={{ fontSize: 13, color: '#fff' }}>{destCity}</Typography>
          </Box>
        </Box>
      </Box>
      {/* Delivered status card */}
      <Paper elevation={2} sx={{ mx: 2, mt: -2, borderRadius: 4, p: 3, textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <Typography sx={{ fontSize: 22, fontWeight: 700, color: '#22242A', mb: 0.5 }}>Delivered</Typography>
        <Typography sx={{ fontSize: 12, color: '#888', mb: 1.5 }}>{deliveredTimestamp}</Typography>
        {/* All-green progress bar */}
        <Box sx={{ display: 'flex', alignItems: 'center', px: 2 }}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <React.Fragment key={i}>
              <Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: '#288F00', flexShrink: 0 }} />
              {i < totalSteps - 1 && <Box sx={{ flex: 1, height: 4, bgcolor: '#288F00' }} />}
            </React.Fragment>
          ))}
        </Box>
      </Paper>
      {/* Order Digest (expanded) */}
      <Paper elevation={1} sx={{ mx: 2, mt: 2, borderRadius: 3, overflow: 'hidden' }}>
        <Box sx={{ px: 2, py: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography sx={{ fontSize: 15, fontWeight: 500, color: '#288F00' }}>Order Digest</Typography>
          <ExpandLessIcon sx={{ color: '#288F00' }} />
        </Box>
        <Box sx={{ px: 2, pb: 2 }}>
          {events.map((ev, i) => (
            <Box key={i} sx={{ mb: 1.5 }}>
              <Typography sx={{ fontSize: 13, color: '#22242A' }}>{ev.description}</Typography>
              <Typography sx={{ fontSize: 11, color: '#888' }}>{ev.timestamp}</Typography>
            </Box>
          ))}
        </Box>
      </Paper>
    </Box>
  );
}
```
