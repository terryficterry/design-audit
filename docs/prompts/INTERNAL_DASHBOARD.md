# Internal Dashboard (Ops Dashboard) Surface — Prototype Instructions

Read these files in order before writing code:
1. `docs/prompts/COMMON.md` — shared rules
2. `docs/prompts/COMPONENT_PATTERNS.md` — reusable MUI code snippets
3. `docs/prompts/DATA_MODELS.md` — entity shapes for mock data
4. **This file** — Ops Dashboard-specific instructions
5. `docs/prompts/references/OPS_DASHBOARD_VISUAL_REFERENCE.md` — annotated descriptions of production Ops Dashboard pages

These instructions extend and override COMMON.md for the Internal Dashboard surface.

---

## Default Starting View: The Order Board

The Order Board is the most critical view for Airspace operators — it is where they spend 90% of their time. **Unless the idea specifically calls for a different starting view, every Ops Dashboard prototype should open on an order board as its primary screen.**

The order board is a dense, full-width tabular list showing:
- Order numbers (bold, linked) with status labels and route codes (e.g., "STL > CDU")
- Horizontal status filter tabs across the top (All Orders, Starred, Active Orders, Escalated, Need HCPOD, etc.)
- Driver names, company names, SLA times, and action links inline
- A search/filter bar above the table
- No card layouts — this is a high-density data table optimized for scanning dozens of orders quickly

Even when prototyping a new feature (e.g., customer profiles, AI tools, analytics), embed it within or alongside the order board context. Operators don't leave the board — new features should surface within their existing workflow, not replace it.

---

## Shell Setup

Use the pre-built Ops Dashboard shell. It provides a dark top navigation bar and a toggleable white sidebar matching the production ops dashboard.

```tsx
'use client'

import AirspaceThemeRegistry from '@/components/shells/AirspaceThemeRegistry'
import OpsDashboardShell from '@/components/shells/ops-dashboard/OpsDashboardShell'
import opsDashboardTheme from '@/components/shells/ops-dashboard/opsDashboardTheme'

export default function PrototypePage() {
  return (
    <AirspaceThemeRegistry theme={opsDashboardTheme}>
      <OpsDashboardShell activeKey="dashboard" userEmail="ops@airspace.com">
        {/* Your content here */}
      </OpsDashboardShell>
    </AirspaceThemeRegistry>
  )
}
```

To add content padding (for non-table views), use the `contentPadding` prop:
```tsx
<OpsDashboardShell activeKey="dashboard" contentPadding userEmail="ops@airspace.com">
```

---

## Navigation — activeKey Values

| Key | Label | Use When |
|---|---|---|
| `dashboard` | Dashboard | Main order board, overview, KPI dashboards |
| `will_call` | Will Call | Will-call order management |
| `bulk_edit` | Bulk Edit Orders | Bulk operations on orders |
| `order_builder` | Order Builder | Order creation workflows |
| `quote_builder` | Quote Builder | Quote creation |
| `order_history` | Order History | Past/completed orders |
| `companies` | Companies | Company management |
| `drivers` | Drivers | Driver management |
| `partners` | Partners | Partner/agent management |
| `warehouses` | Warehouses | Warehouse management |
| `reports` | Reports | Reporting and analytics |
| `driver_map` | Driver Map | Map-based driver views |

---

## Layout Architecture

The Ops Dashboard has a fundamentally different layout from ASAP:

```
┌──────────────────────────────────────────────────────┐
│  Dark Top Nav (48px, near-black, hamburger + logo)   │
├──────────────────────────────────────────────────────┤
│                                                      │
│         Main Content Area (full viewport width)      │
│         No default padding — tables go edge-to-edge  │
│                                                      │
│  ┌────────────┐                                      │
│  │  Sidebar   │ (overlay, toggled by hamburger,      │
│  │  (280px)   │  white bg, starts CLOSED)            │
│  │            │                                      │
│  └────────────┘                                      │
└──────────────────────────────────────────────────────┘
```

Key differences from ASAP:
- Top nav is DARK (#1A1A1A), not white
- Sidebar is WHITE and TEMPORARY (overlay), not dark and permanent
- Sidebar starts CLOSED — users toggle it with the hamburger
- Content area uses FULL viewport width — no max-width container
- Default: NO content padding (dense tables go edge-to-edge)

---

## Design Principles

- **Information density first**: ops users monitor high volumes — pack in data without sacrificing clarity
- **Wide-screen optimized**: design for 1440px+ with fluid layouts that use the full width
- **Scannable**: use clear visual hierarchy so operators can triage at a glance
- **Action-oriented**: every row/card should have a clear action (Assign, Escalate, View, Resolve)

---

## Design System Standards

| Element | Spec |
|---|---|
| Page title | `<Typography variant="h5" sx={{ color: '#22242A', fontWeight: 600 }}>` |
| Section heading | `<Typography variant="subtitle1" sx={{ color: '#5D6273', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>` |
| Cards / panels | `<Paper variant="outlined" sx={{ borderRadius: 1.5, overflow: 'hidden' }}>` |
| Table header | `bgcolor: '#F8F9FA'`, bold text, sortable columns where appropriate |
| Status text | Bold, colored text (NOT chips) — see Ops status pattern in COMPONENT_PATTERNS.md |
| Real-time indicators | Blinking dot: `<Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#288F00', animation: 'pulse 2s infinite' }}>` |
| Row actions | Icon buttons (`EditIcon`, `VisibilityIcon`, `MoreVertIcon`) in the last column |
| Order ID links | Bold, dark-red colored (`#8B0000`), clickable |
| Table row height | 36-40px (very compact — this is the densest surface) |
| Table text size | 12-13px |

---

## Common Patterns

See `COMPONENT_PATTERNS.md` for complete MUI code snippets and `references/OPS_DASHBOARD_VISUAL_REFERENCE.md` for detailed layout descriptions from production screenshots.

**Order Board (activeKey: `dashboard`)**
- Dense full-width table with MANY filter tabs (20+ in production)
- Two rows of tabs: primary filters (All Orders, Active, Escalated, etc.) + sub-filters by service type
- Columns: Star (favorite), Order ID (bold colored link), Status (uppercase bold), Route (origin → dest abbreviations), Company, Task Status, Action icon
- Row height: 36-40px, minimal padding
- "Filter orders" search input + "Exact match" toggle

**Order Detail — Internal View**
- Very dense, section-based layout
- Header: large order #, tracking ID, company breadcrumb, route summary, commodity, status bar
- Sections stacked vertically: PICKUP (dispatch controls, address, instructions, times), FLIGHT (smart flights), DELIVERY
- Right sidebar (~320px): TASKS tab (with timer + complete button), NOTES tab (activity feed with avatars), DIGESTS, TIMELINE
- Inline action buttons throughout each section (dispatch, copy link, update time, stop auto-dispatch)

**Exception Queue**
- Flagged orders requiring human intervention
- Columns: Order ID, Issue Type, Customer, Age (time since flag), Assigned To, Actions
- Color-code by severity: red (critical), amber (warning), blue (info)

**Operator Metrics Header**
- Horizontal strip of KPI cards at the top: Orders Active, Exceptions Open, On-Time %, Avg SLA Remaining
- Each card: large number, label, delta vs. yesterday

**Driver Management Table**
- Columns: Driver, Status (Available/On Route/Off Duty), Current Order, Location, Last Ping, Actions
- Inline status toggle

**Alert Feed**
- Right-side panel or full page
- Grouped by severity, dismissible items
- Filter by type: Delay, SLA Breach, Driver Issue, Weather, Flight Alert

---

## Persona Notes

- **Operator**: Build the order board (dense table) + exception queue. Use many filter tabs.
- **Dispatcher**: Build the order detail view with dispatch controls + driver assignment.
- **Executive**: Build the metrics header + trend charts (use MUI `Box` with simple SVG or placeholder chart area).
- **All**: Default to the order board (dense table with filter tabs) + KPI header pattern.
