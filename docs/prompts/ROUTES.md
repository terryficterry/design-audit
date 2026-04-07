# Routes (Commander / Driver App) Surface — Prototype Instructions

Read these files in order before writing code:
1. `docs/prompts/COMMON.md` — shared rules
2. `docs/prompts/COMPONENT_PATTERNS.md` — reusable MUI code snippets
3. `docs/prompts/DATA_MODELS.md` — entity shapes for mock data
4. **This file** — Routes/Commander-specific instructions
5. `docs/prompts/references/ROUTES_VISUAL_REFERENCE.md` — annotated descriptions of the Commander driver app

These instructions extend and override COMMON.md for the Routes/Commander surface.

---

## Shell Setup

Use the `MobileShell` component to wrap your prototype. It handles the phone frame, header, and bottom navigation automatically.

```tsx
'use client'

import AirspaceThemeRegistry from '@/components/shells/AirspaceThemeRegistry'
import { MobileShell } from '@/components/shells/mobile'
import mobileTheme from '@/components/shells/mobile/mobileTheme'
import HomeIcon from '@mui/icons-material/Home'
import RouteIcon from '@mui/icons-material/Route'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PersonIcon from '@mui/icons-material/Person'

export default function PrototypePage() {
  return (
    <AirspaceThemeRegistry theme={mobileTheme}>
      <MobileShell
        headerVariant="dark"
        headerTitle="JOBS LIST"
        activeTab="routes"
        bottomNavItems={[
          { label: 'Home', value: 'home', icon: <HomeIcon /> },
          { label: 'Routes', value: 'routes', icon: <RouteIcon /> },
          { label: 'Complete', value: 'complete', icon: <CheckCircleIcon /> },
          { label: 'Profile', value: 'profile', icon: <PersonIcon /> },
        ]}
      >
        {/* Your content here */}
      </MobileShell>
    </AirspaceThemeRegistry>
  )
}
```

---

## Header Bar

Dark header at top of device frame (matches production Commander app):

```tsx
<Box sx={{ bgcolor: '#1A1A1A', px: 2, py: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
  <IconButton size="small" sx={{ color: '#fff' }}><MenuIcon /></IconButton>
  <Typography sx={{ color: '#ffffff', fontWeight: 700, fontSize: 16, textTransform: 'uppercase', letterSpacing: 1 }}>Jobs List</Typography>
  <IconButton size="small" sx={{ color: '#fff' }}><PlaceIcon /></IconButton>
</Box>
```

The header title changes based on the current view ("JOBS LIST", "Route R26_35848", etc.). A small green badge may appear in the top-left corner showing app version info.

---

## Bottom Navigation

> **Note:** `MobileShell` handles bottom navigation automatically via the `bottomNavItems` prop. The code below is for reference or for customizing navigation outside the shell.

Use MUI `BottomNavigation` pinned to the bottom of the device frame:

```tsx
import BottomNavigation from '@mui/material/BottomNavigation'
import BottomNavigationAction from '@mui/material/BottomNavigationAction'
import HomeIcon from '@mui/icons-material/Home'
import RouteIcon from '@mui/icons-material/Route'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import PersonIcon from '@mui/icons-material/Person'

<BottomNavigation
  value={activeTab}
  onChange={(_, v) => setActiveTab(v)}
  sx={{ borderTop: '1px solid #CFD2DC', flexShrink: 0 }}
>
  <BottomNavigationAction label="Home" value="home" icon={<HomeIcon />} />
  <BottomNavigationAction label="Routes" value="routes" icon={<RouteIcon />} />
  <BottomNavigationAction label="Complete" value="complete" icon={<CheckCircleIcon />} />
  <BottomNavigationAction label="Profile" value="profile" icon={<PersonIcon />} />
</BottomNavigation>
```

---

## Touch Optimization

- Minimum tap target size: **44px** height for all interactive elements
- Use `size="large"` on MUI buttons
- Generous vertical padding: `py: 1.5` minimum on list items
- Full-width buttons: `fullWidth` prop on primary CTAs
- Avoid hover-only interactions — all actions must be tap-accessible

---

## Design System Standards

| Element | Spec |
|---|---|
| Section heading | `<Typography variant="subtitle2" sx={{ color: '#5D6273', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, px: 2, py: 1 }}>` |
| Route cards | `<Paper variant="outlined" sx={{ mx: 2, mb: 1.5, borderRadius: 2, overflow: 'hidden' }}>` |
| Status pill (large) | `<Chip label="ON TIME" sx={{ bgcolor: '#288F00', color: '#fff', fontWeight: 700, fontSize: 13 }}>` |
| Dividers | `<Divider sx={{ mx: 2 }}>` |
| Primary CTA | Full-width, 52px height, green background |
| Secondary action | Full-width outlined button |

---

## Common Patterns

**Active Route Card**
```
┌─────────────────────────────────┐
│  [ON TIME] ASP-10042            │
│  Scripps Memorial               │
│  ──── 2.4 mi ────               │
│  Sharp HealthCare               │
│                                 │
│  Pickup by 2:30 PM              │
│  [Navigate]  [View Details]     │
└─────────────────────────────────┘
```

**Step-by-Step Delivery Flow**
Steps: Heading to Pickup → Arrived at Pickup → Package Collected → In Transit → Arrived at Dropoff → Delivered
- Show current step highlighted in green
- Completed steps with checkmark
- "Mark Complete" button advances to next step
- Confirmation dialog before each state change

**Route List**
- Card per route: pickup location, dropoff location, SLA time, distance, status badge
- Tap to expand into step flow

**Map View**
When a map view is appropriate, use a real Mapbox map. See `COMPONENT_PATTERNS.md` pattern #11 for the full MapView component. The token is in `process.env.NEXT_PUBLIC_MAPBOX_TOKEN`.
```tsx
// Compact map for mobile route view
<MapView
  height={220}
  center={[-117.16, 32.72]}
  zoom={13}
  markers={[
    { lng: -117.16, lat: 32.72, label: 'Pickup', color: '#3B82F6' },
    { lng: -117.20, lat: 32.75, label: 'Dropoff', color: '#288F00' },
  ]}
/>
```

**Status Indicators**
Use large, clear chips:
- `ON TIME` → green `#288F00`
- `AT RISK` → amber `#F59E0B`
- `DELAYED` → red `#EF4444`
- `COMPLETED` → grey `#5D6273`

---

## Swipeable Views

For multi-step or multi-route flows, implement swipe navigation using tab index state (not actual touch events — just prev/next buttons styled as swipe indicators):

```tsx
<Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1 }}>
  <IconButton onClick={handlePrev} disabled={index === 0}><ChevronLeftIcon /></IconButton>
  <Typography variant="caption">{index + 1} of {items.length}</Typography>
  <IconButton onClick={handleNext} disabled={index === items.length - 1}><ChevronRightIcon /></IconButton>
</Box>
```

---

## Persona Notes

- **Driver**: Build the active route card + step-by-step delivery flow as the primary view. Home tab shows today's route summary with total stops, miles, and earnings.
- **All**: Default to the driver persona for this surface.
