# ASAP Surface — Prototype Instructions

Read these files in order before writing code:
1. `docs/prompts/COMMON.md` — shared rules
2. `docs/prompts/COMPONENT_PATTERNS.md` — reusable MUI code snippets
3. `docs/prompts/DATA_MODELS.md` — entity shapes for mock data
4. **This file** — ASAP-specific instructions
5. `docs/prompts/references/ASAP_VISUAL_REFERENCE.md` — annotated descriptions of production ASAP pages

These instructions extend and override COMMON.md for the ASAP surface.

---

## Shell Setup

Every ASAP prototype page must wrap its content in the ASAP shell:

```tsx
'use client'

import AirspaceThemeRegistry from '@/components/shells/AirspaceThemeRegistry'
import AsapShell from '@/components/shells/asap/AsapShell'
import asapTheme from '@/components/shells/asap/asapTheme'

export default function PrototypePage() {
  return (
    <AirspaceThemeRegistry theme={asapTheme}>
      <AsapShell activeKey="dashboard" userEmail="demo@airspace.com">
        {/* Your content here */}
      </AsapShell>
    </AirspaceThemeRegistry>
  )
}
```

---

## Navigation — activeKey Values

Choose the single most relevant key based on the idea's focus.
These are the **actual keys** from the production AsapDrawer component — using any other value will result in no nav item being highlighted.

| Key | Label | Use When |
|---|---|---|
| `active_shipments` | Shipments | Order/shipment list, order management, order status |
| `map_view` | Map View | Real-time shipment tracking, driver map, map-based views |
| `new_shipment` | New Shipment | Order creation, placement flows |
| `multistop` | New Multistop Shipment | Multi-stop route creation, route optimization |
| `quick_quotes` | Quotes | Quote list, quote management |
| `new_quick_quote` | New Quote | Quote creation flows |
| `driver_management` | Control Tower | Dispatch console, driver assignment, driver management |
| `frequent_shipments` | Frequent Shipments | Recurring shipment templates |
| `address_books` | Address Book | Address management, contact lookup |
| `piece_libraries` | Piece Library | Piece/package templates |
| `dashboard` | Insights | Analytics, KPIs, reports, charts, trends |
| `order_history` | Order History | Past orders, completed deliveries |
| `clients` | Clients | Client/customer management |
| `report` | Report | Detailed reports, data export |
| `users` | Users | User management, permissions |
| `assigned_companies` | Assigned Companies | Company management |

**Default visible nav items** (what a typical ASAP customer sees):
`active_shipments`, `map_view`, `new_shipment`, `driver_management`, `frequent_shipments`, `address_books`, `piece_libraries`, `dashboard`, `order_history`, `users`

To show a custom subset, pass `visibleKeys` to `AsapShell`:
```tsx
<AsapShell activeKey="driver_management" visibleKeys={['active_shipments', 'map_view', 'driver_management', 'dashboard']} userEmail="demo@airspace.com">
```

---

## Layout Rules

- The sidebar layout is **LOCKED** — do not attempt to modify it or recreate it
- Build content only inside the shell's content area (children of `<AsapShell>`)
- Desktop-first: design for 1280px+ viewport
- Content area is full-width with standard MUI container padding
- Do not add a second top navigation bar — the shell already provides one

---

## Design System Standards

| Element | Spec |
|---|---|
| Page title | `<Typography variant="h4" sx={{ color: '#288F00', fontWeight: 600 }}>` |
| Section heading | `<Typography variant="h6" sx={{ color: '#22242A', fontWeight: 600 }}>` |
| Cards | `<Paper elevation={2} sx={{ p: 3, borderRadius: 2 }}>` |
| Form fields | Height 40px, use `size="small"` on MUI inputs |
| Primary button | `variant="contained"` with `sx={{ bgcolor: '#288F00', '&:hover': { bgcolor: '#006808' } }}` |
| Secondary button | `variant="outlined"` with `sx={{ borderColor: '#288F00', color: '#288F00' }}` |
| Table rows | Alternating white / `#F8F9FA` for zebra striping |
| Spacing unit | MUI default (8px) — use multiples: `p: 2` = 16px, `p: 3` = 24px |

---

## Common ASAP Patterns

Use these established patterns where applicable. See `COMPONENT_PATTERNS.md` for complete MUI code snippets and `references/ASAP_VISUAL_REFERENCE.md` for detailed layout descriptions from production screenshots.

**Shipment List (activeKey: `active_shipments`)**
- CARD-BASED layout — NOT a dense data table. Each shipment is a horizontal card.
- Filter tabs: "Active Shipments (85)" | "Delayed (0)" | "On Time (85)" | "Will Call (4)"
- "Smart Sort" toggle at top-right, search bar below filters
- Each card shows: Order ID, Tracking ID, References, Status text (colored), Delivery Time, Pickup/Delivery locations with full addresses, EDIT link
- "New Shipment" green button at top-right

**Order Detail (click-through from shipment list)**
- Map section at top (~300px height, use real Mapbox map — see COMPONENT_PATTERNS.md pattern #11)
- Two-column layout below map: Pickup Location | Delivery Location with full addresses
- "Order Digest" section: timeline table of events (newest-first) with timestamps
- Right panel: Pickup Time, Special Instructions

**Insights / Dashboard (activeKey: `dashboard`)**
- Top row: 4 KPI metric cards (Orders Today, On-Time Rate, Active Drivers, Avg Delivery Time)
- Middle: charts (bar charts, line charts in Airspace green/blue)
- Tab navigation: Client Dashboard | GPS Report | Billing Report | Explore

**Control Tower / Dispatch (activeKey: `driver_management`)**
- Three-panel horizontal layout: Unassigned Orders (~35%) | Routes (~25%) | Driver Detail (~40%)
- Left: order cards grouped by due date with priority color coding
- Center: date picker, filter controls
- Right: selected driver with stops list showing status progression

**Map View (activeKey: `map_view`)**
- Full-height layout — use `noPadding` prop on AsapShell
- Left sidebar (~300px): driver search + scrollable driver list with status indicators
- Main area: real Mapbox map filling remaining width (see COMPONENT_PATTERNS.md pattern #11)

**New Shipment Form (activeKey: `new_shipment`)**
- Two-column address form: Pickup Address | Delivery Address
- Pickup Time tabs: Immediately | Future Pickup | Will Call
- Service Type dropdown, Hold at Airlines checkbox
- All inputs `size="small"` (40px height)

---

## Persona Notes for ASAP

- **Dispatcher**: Focus on the dispatch console pattern. Show order queue, driver grid, assignment workflow.
- **Operator**: Focus on dashboard + exception management. Real-time status, alert cards, escalation actions.
- **Executive**: Focus on analytics view. Period selector (Today / Week / Month), trend charts, KPI scorecards.
- **All**: Default to the orders list + order detail drill-down pattern.
