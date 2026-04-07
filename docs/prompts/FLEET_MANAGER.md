# Fleet Manager Surface — Prototype Instructions

Read these files in order before writing code:
1. `docs/prompts/COMMON.md` — shared rules
2. `docs/prompts/COMPONENT_PATTERNS.md` — reusable MUI code snippets
3. `docs/prompts/DATA_MODELS.md` — entity shapes for mock data
4. **This file** — Fleet Manager-specific instructions
5. `docs/prompts/references/ASAP_VISUAL_REFERENCE.md` — Fleet Manager uses the same shell as ASAP; the Control Tower and Map View sections are most relevant

These instructions extend and override COMMON.md for the Fleet Manager surface.

---

## What is Fleet Manager?

Fleet Manager is built into the ASAP surface. It uses the same ASAP shell — Fleet Manager is the Control Tower and Map View pages within ASAP, exposed to customers who manage their own driver fleets (dedicated drivers, W2 drivers, preferred agents).

The key pages are:
- **Control Tower** (`activeKey: "driver_management"`) — where customer operators assign orders to drivers, manage routes, and monitor real-time status
- **Map View** (`activeKey: "map_view"`) — where customer operators see driver locations, shipment positions, and fleet activity on a map

Fleet Manager prototypes should limit the visible nav to the pages relevant to fleet customers. Use `visibleKeys` to show only what they need.

---

## Shell Setup

```tsx
'use client'

import AirspaceThemeRegistry from '@/components/shells/AirspaceThemeRegistry'
import AsapShell from '@/components/shells/asap/AsapShell'
import asapTheme from '@/components/shells/asap/asapTheme'

export default function PrototypePage() {
  return (
    <AirspaceThemeRegistry theme={asapTheme}>
      <AsapShell
        activeKey="driver_management"
        visibleKeys={['driver_management', 'map_view', 'active_shipments', 'dashboard']}
        userEmail="ops@customer.com"
      >
        {/* Your Fleet Manager content here */}
      </AsapShell>
    </AirspaceThemeRegistry>
  )
}
```

For Map View prototypes, use `activeKey="map_view"` and `noPadding` for full-height maps:

```tsx
<AsapShell activeKey="map_view" visibleKeys={['driver_management', 'map_view', 'active_shipments', 'dashboard']} noPadding userEmail="ops@customer.com">
```

---

## Navigation — activeKey Values

Fleet Manager uses a subset of the ASAP nav. Typical visible keys for fleet customers:

| Key | Label | Use When |
|---|---|---|
| `driver_management` | Control Tower | Dispatch console, driver assignment, route management — **primary Fleet Manager view** |
| `map_view` | Map View | Real-time driver/shipment map — **primary Fleet Manager view** |
| `active_shipments` | Shipments | Order list, shipment tracking |
| `dashboard` | Insights | Fleet KPIs, utilization metrics, performance charts |

See `docs/prompts/ASAP.md` for the full list of available nav keys.

---

## Design System Standards

Fleet Manager uses the same design system as ASAP. See `docs/prompts/ASAP.md` for the full spec. Key elements:

| Element | Spec |
|---|---|
| Page title | `<Typography variant="h4" sx={{ color: '#288F00', fontWeight: 600 }}>` |
| KPI card | `<Paper elevation={0} sx={{ p: 2.5, border: '1px solid #CFD2DC', borderRadius: 2 }}>` |
| Data table | MUI `Table` with `stickyHeader`, alternating row colors |
| Status badge | `<Chip size="small">` using brand status colors |
| Map view | Real Mapbox map — see COMPONENT_PATTERNS.md pattern #11 |

---

## Common Patterns

**Control Tower / Dispatch (activeKey: `driver_management`)**
- Three-panel horizontal layout: Unassigned Orders (~35%) | Routes (~25%) | Driver Detail (~40%)
- Left: order cards grouped by due date with priority color coding
- Center: date picker, filter controls
- Right: selected driver with stops list showing status progression
- Customer operators use this to assign orders to their dedicated/W2 drivers

**Map View (activeKey: `map_view`)**
- Full-height layout — use `noPadding` prop on AsapShell
- Left sidebar (~300px): driver search + scrollable driver list with status indicators
- Main area: real Mapbox map filling remaining width (see COMPONENT_PATTERNS.md pattern #11)
- Shows dedicated and W2 driver positions, active shipments, and route lines

**Driver Availability Board**

Grid of driver cards showing real-time status:

```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│ Marcus Chen  │  │ Sarah R.     │  │ James T.     │
│ ● Available  │  │ ● On Route   │  │ ○ Off Duty   │
│ San Diego    │  │ ASP-10042    │  │              │
│ Last: 2m ago │  │ ETA 3:45 PM  │  │              │
└──────────────┘  └──────────────┘  └──────────────┘
```

Filter by status: All / Available / On Route / Off Duty / Inactive

**Fleet Utilization Dashboard (activeKey: `dashboard`)**

- KPI row: Total Drivers, Active Now, Utilization %, Avg Routes/Driver Today
- Chart area: utilization over time (bar or line)
- Table: driver performance — Routes Completed, On-Time %, Avg Rating

---

## Map Integration

Use real Mapbox GL maps for fleet views. See `COMPONENT_PATTERNS.md` pattern #11 for the full MapView component. The Mapbox token is available via `process.env.NEXT_PUBLIC_MAPBOX_TOKEN`.

```tsx
import MapView from './MapView'; // Copy pattern #11 from COMPONENT_PATTERNS.md

// Fleet map with driver markers
<MapView
  height={400}
  center={[-117.16, 32.72]}
  zoom={10}
  markers={drivers.map(d => ({
    lng: d.longitude,
    lat: d.latitude,
    color: d.status === 'available' ? '#288F00' : '#3B82F6',
    label: d.name,
  }))}
/>
```

---

## Persona Notes

- **Customer Operator**: Build the Control Tower dispatch view + Map View. They want to assign orders to their drivers, see who's available, and monitor active routes. This is the primary Fleet Manager persona.
- **Customer Admin**: Focus on fleet setup — adding drivers, managing teams, viewing utilization metrics.
- **Executive (customer)**: Build the dashboard/insights view with KPI cards and trend summaries.
- **All**: Default to Control Tower (dispatch) + Map View.
