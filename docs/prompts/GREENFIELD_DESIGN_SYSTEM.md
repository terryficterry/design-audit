# Quiet Command — Greenfield Design System

> This design system is COMPLETELY DIFFERENT from the standard Airspace brand used in ASAP, Ops Dashboard, Fleet Manager, and mobile surfaces. It is a dark-mode, data-dense command center aesthetic. Do NOT use `#288F00` green, Ubuntu font, or white backgrounds.

Read this file when building `new_surface` prototypes. It replaces the standard Airspace design tokens from COMMON.md.

---

## Quick Setup

Do NOT use `AirspaceThemeRegistry` or any existing Airspace theme. Use the pre-built Quiet Command theme:

```tsx
'use client'

import { ThemeProvider, CssBaseline } from '@mui/material'
import quietCommandTheme, { qc } from '@/components/shells/greenfield/quietCommandTheme'

export default function PrototypePage() {
  return (
    <ThemeProvider theme={quietCommandTheme}>
      <CssBaseline />
      {/* Your complete layout here — dark background is automatic */}
      {/* Google Fonts (Sora, Figtree, Source Code Pro) are loaded in the prototype layout */}
    </ThemeProvider>
  )
}
```

The `qc` export provides all color tokens for use in `sx` props:

```tsx
import { qc } from '@/components/shells/greenfield/quietCommandTheme'

// Usage: sx={{ color: qc.green, bgcolor: qc.surfaceAlpha, border: `1px solid ${qc.surfaceBorder}` }}
```

---

## Color Palette

### Foundation

| Name | Hex | Usage |
|---|---|---|
| Background | `#0B1A12` | Page background — deepest layer |
| Surface | `#1E2A24` | Cards, panels, elevated surfaces |
| Surface Alpha | `rgba(30,42,36,0.3)` | Glassmorphism cards with `backdropFilter: 'blur(12px)'` |
| Surface Border | `rgba(77,197,117,0.08)` | All borders and dividers |
| Text Primary | `#F7FAF8` | Headings, primary body text |
| Titanium | `#7A8A80` | Secondary text, labels, metadata, disabled |
| Green | `#4DC575` | Brand primary — success, active, nominal, CTAs |

### Semantic States

| State | Color | Dim (12%) | Usage |
|---|---|---|---|
| Success / Nominal | `#4DC575` | `rgba(77,197,117,0.12)` | On-time, delivered, healthy, active |
| Active / In-Transit | `#22D3EE` | `rgba(34,211,238,0.12)` | Moving, syncing, real-time data |
| Warning / Exception | `#E8A225` | `rgba(232,162,37,0.12)` | Delay, rerouting, below SLA |
| Critical / Error | `#F87171` | `rgba(248,113,113,0.12)` | Failed, critical exception |
| Predicted / ML | `#A78BFA` | `rgba(167,139,250,0.12)` | AI inference — **always dashed, never solid** |

### Status Chip Colors

Use `<Chip>` with `sx` for each semantic state:

```tsx
// Success
<Chip label="ON TIME" sx={{ bgcolor: qc.greenDim, color: qc.green, fontFamily: qc.fontMono, fontWeight: 700, fontSize: 10, letterSpacing: '0.08em' }} size="small" />

// Active
<Chip label="IN TRANSIT" sx={{ bgcolor: qc.cyanDim, color: qc.cyan }} size="small" />

// Warning
<Chip label="DELAYED" sx={{ bgcolor: qc.amberDim, color: qc.amber }} size="small" />

// Critical
<Chip label="FAILED" sx={{ bgcolor: qc.roseDim, color: qc.rose }} size="small" />
```

---

## Typography — Three-Font System

Each font has a specific role. Never mix roles.

| Font | Role | MUI Variants | Usage |
|---|---|---|---|
| **Sora** | Authority / Context | `h1`–`h4` | Page titles, section headings, card titles, modal headings |
| **Figtree** | Clarity / UI | `body1`, `body2`, `subtitle1`, `subtitle2`, `button` | Body text, button labels, nav links, form fields, tooltips |
| **Source Code Pro** | Data / Precision | `caption`, `overline`, `h5`, `h6` | Metrics, timestamps, IDs, status badges, chart labels, table cells |

### Type Scale

| Level | Font | Size | Weight | Usage |
|---|---|---|---|---|
| H1 | Sora | 56px | 700 | Hero headings, page titles |
| H2 | Sora | 40px | 600 | Section headings, feature titles |
| H3 | Sora | 24px | 600 | Card titles, modal headings |
| H4 | Sora | 18px | 500 | Panel subheadings, group headers |
| H5 (Label) | Source Code Pro | 11px | 600 | Column headers, section labels (uppercase, titanium) |
| H6 (Eyebrow) | Source Code Pro | 11px | 600 | Category tags (uppercase, green) |
| Body | Figtree | 16px | 400 | Descriptions, help text |
| Body Small | Figtree | 14px | 400 | Supporting copy, tooltips |
| UI Text | Figtree | 15px | 500-600 | Buttons, nav links, tab labels |
| Data | Source Code Pro | 13px | 400-700 | Metrics, timestamps, IDs, table data |
| Micro | Source Code Pro | 10px | 600 | Pill text, chart labels, badges (uppercase) |

### Large Metric Display

For KPI hero values, use Source Code Pro at large size:

```tsx
<Typography sx={{ fontFamily: qc.fontMono, fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', color: qc.textPrimary }}>
  98.4%
</Typography>
<Typography variant="h5">ON-TIME RATE</Typography>
```

---

## Component Patterns

### Glassmorphism Card

```tsx
<Paper sx={{ p: 3, position: 'relative' }}>
  {/* Content renders on top of the frosted glass surface */}
</Paper>
```

The theme automatically applies `backdropFilter: 'blur(12px)'`, translucent background, and green-tinted border. Hover brightens the surface.

### Panel with Header

```tsx
<Box sx={{ bgcolor: 'rgba(11, 26, 18, 0.8)', border: `1px solid ${qc.surfaceBorder}`, borderRadius: '2px' }}>
  <Box sx={{ bgcolor: qc.surfaceAlphaMid, borderBottom: `1px solid ${qc.surfaceBorder}`, px: 2, py: 1.5 }}>
    <Typography variant="h5" sx={{ color: qc.green }}>{/* PANEL TITLE */}</Typography>
  </Box>
  <Box sx={{ p: 2 }}>
    {/* Panel content */}
  </Box>
</Box>
```

### Status Dots (Animated)

```tsx
// Operational — 2s pulse
<Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: qc.green,
  animation: 'pulse-green 2s ease-in-out infinite',
  '@keyframes pulse-green': {
    '0%, 100%': { opacity: 1, boxShadow: '0 0 0 0 rgba(77,197,117,0.4)' },
    '50%': { opacity: 0.5, boxShadow: '0 0 6px 2px rgba(77,197,117,0.15)' },
  }
}} />

// Warning — 1.2s (faster = more urgent)
<Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: qc.amber,
  animation: 'pulse-warning 1.2s ease-in-out infinite',
  '@keyframes pulse-warning': {
    '0%, 100%': { opacity: 1 },
    '50%': { opacity: 0.5 },
  }
}} />

// Critical — 1s hard blink
<Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: qc.rose,
  animation: 'blink 1s steps(1) infinite',
  '@keyframes blink': {
    '0%, 100%': { opacity: 1 },
    '50%': { opacity: 0 },
  }
}} />

// Idle — static
<Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: qc.titanium, opacity: 0.4 }} />
```

### Data Table

Tables use Source Code Pro throughout. No alternating row colors. No hover highlights.

```tsx
<Table>
  <TableHead>
    <TableRow>
      <TableCell>ORDER</TableCell>
      <TableCell>STATUS</TableCell>
      <TableCell align="right">ETA</TableCell>
    </TableRow>
  </TableHead>
  <TableBody>
    <TableRow>
      <TableCell sx={{ fontWeight: 600 }}>ASP-10042</TableCell>
      <TableCell><Chip label="IN TRANSIT" sx={{ bgcolor: qc.cyanDim, color: qc.cyan }} size="small" /></TableCell>
      <TableCell align="right">14:32</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

### Gradient Mesh Background

For hero sections or page backgrounds, add atmospheric depth:

```tsx
<Box sx={{ position: 'relative', overflow: 'hidden', minHeight: '100vh', bgcolor: qc.bg }}>
  {/* Green glow — top right */}
  <Box sx={{ position: 'absolute', width: 600, height: 600, background: qc.green, opacity: 0.08,
    filter: 'blur(120px)', top: -200, right: -100, borderRadius: '50%', pointerEvents: 'none' }} />
  {/* Cyan glow — bottom left */}
  <Box sx={{ position: 'absolute', width: 400, height: 400, background: qc.cyan, opacity: 0.04,
    filter: 'blur(100px)', bottom: -100, left: -50, borderRadius: '50%', pointerEvents: 'none' }} />
  {/* Content on top */}
  <Box sx={{ position: 'relative', zIndex: 1 }}>
    {/* Your layout here */}
  </Box>
</Box>
```

### Chart Metadata Footer

Every chart panel should include a metadata footer:

```tsx
<Box sx={{ borderTop: `1px solid ${qc.surfaceBorder}`, px: 2, py: 1, display: 'flex', gap: 3 }}>
  <Typography variant="overline">LAST UPDATED: 14:32:08</Typography>
  <Typography variant="overline">SOURCE: ROUTING ENGINE</Typography>
  <Typography variant="overline">REFRESH: 30S</Typography>
</Box>
```

---

## Data Visualization Rules

- **Line charts:** 1.5px stroke, `square` linecap, `miter` linejoin. Primary: `#4DC575`, secondary: `#22D3EE`. Area fill: gradient from 15% opacity to transparent. Grid: `rgba(77,197,117,0.06)` at 0.5px.
- **Bar charts:** 6px height tracks on `rgba(30,42,36,0.6)` background. No border-radius (sharp ends). Below 95% threshold → amber fill.
- **Predicted/ML data:** MUST use dashed strokes (`strokeDasharray="3,2"`) or hatched fill. Never render predicted data as solid lines.
- **Labels:** All chart labels, axis labels, and data values in Source Code Pro. Axis labels: 10px uppercase titanium. Data labels: 10-11px primary text.
- **Every data point visible at rest** — never hide primary data behind tooltips.

---

## Anti-Patterns (Critical — Never Do These)

- No light/white backgrounds — the system is dark-only
- No `border-radius` > 2px on data surfaces (cards, panels, tables)
- No filled icons — outlined only, 1.5px stroke, square caps
- No spring/bounce animation physics
- No slide-in transforms (translateY/translateX)
- No scale animations
- No transition duration > 200ms for UI feedback
- No animated gradients or color cycling
- No 3D charts, pie charts, or donut charts
- No data hidden behind hover-only tooltips
- No alternating row colors in tables
- No rounded caps on bar charts
- No violet (`#A78BFA`) as solid fill — always dashed/hatched

---

## Voice & Tone: Calm Authority

Write as a chief medical officer delivering patient status updates. Clear, measured, calm.

| Rule | Example |
|---|---|
| Complete sentences, never fragments | "Resolution in progress." not "Working on it!" |
| Same calm for good and bad news | "Disruption resolved." and "Disruption detected." at same register |
| Numbers over adjectives | "4.8 minutes" not "resolved quickly" |
| Occasional passive voice for system actions | "The shipment has been rerouted" not "We rerouted it" |
| No exclamation marks — ever | Period. Never "!" |
| Technical terms without explanation | "Cold chain", "SLA", "ETA" need no glossary |
| Sentence case for UI copy | Title case only for product names (Fleet Manager, Commander) |

### Vocabulary

| Avoid | Use Instead |
|---|---|
| We've spotted an issue! | Weather disruption on route |
| We're on it! | Resolution in progress |
| Something went wrong | Route temporarily unavailable |
| Get started | Begin tracking |
| Looks like there's nothing here yet | No shipments to display |

---

## Layout Starter Templates

Use the Quiet Command design system with any of these layouts. The dark background, glassmorphism cards, and gradient mesh work with all structures.

**Option A — Command Center (sidebar + content)**
```
┌──────────────────────────────────────────────────┐
│  Header (48px, bg: #0B1A12, green border-bottom)  │
├─────────────┬────────────────────────────────────┤
│  Sidebar    │  Content area                       │
│  (220px)    │  (gradient mesh background)         │
│  bg: #0B1A12│                                     │
└─────────────┴────────────────────────────────────┘
```

**Option B — Dashboard (top nav + grid)**
```
┌──────────────────────────────────────────────────┐
│  Header with gradient mesh background             │
│  Sub-nav / filter bar (panel header style)        │
├──────────────────────────────────────────────────┤
│  Full-width content grid (glassmorphism cards)    │
└──────────────────────────────────────────────────┘
```

**Option C — Mobile Dark**
```
┌──────────────────────────────────────────────────┐
│  428px centered container, dark bg                │
│  Dark header (48px, bg: #0B1A12)                  │
│  Content (glassmorphism cards on dark bg)          │
│  Bottom nav (border-top: surfaceBorder)           │
└──────────────────────────────────────────────────┘
```

**Option D — Wizard / Multi-Step**
```
┌──────────────────────────────────────────────────┐
│  Header with step indicator (Source Code Pro)      │
├──────────────────────────────────────────────────┤
│  Centered glassmorphism card (max-width 640px)    │
│  [Ghost Button: Back]        [Primary: Continue]  │
└──────────────────────────────────────────────────┘
```

**Option E — Map-Centric**
```
┌──────────────────────────────────────────────────┐
│  Header                                           │
├──────────────────────┬───────────────────────────┤
│  Panel (glassmorphism)│  Map area (dark bg)        │
│  (list / filters)    │  (green-tinted placeholder) │
└──────────────────────┴───────────────────────────┘
```
