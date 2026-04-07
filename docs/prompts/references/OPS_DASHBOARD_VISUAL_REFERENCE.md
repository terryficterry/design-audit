# Ops Dashboard Visual Reference

Annotated descriptions of production Operator Dashboard pages. Use these to match layout, spacing, density, and component placement when generating internal-facing prototypes.

---

## Overall Application Chrome

The Ops Dashboard has a fundamentally different layout from ASAP:

**Top Navigation Bar (always visible):**
- Height: ~48px
- Background: near-black (`#1A1A1A`)
- Left side: hamburger menu icon (white, toggles sidebar) + "AIRSPACE" logo (white text, uppercase, spaced)
- Center-right: "Jump to... CMD+K" search input (pill-shaped, dark bg with subtle border)
- Right side: row of 8-10 small icon buttons (quick actions — notes, bookmarks, assignments, history, etc.)
- User info at far right

**Sidebar (toggleable overlay, NOT always visible):**
- Width: ~280px
- Background: white (`#FFFFFF`)
- Toggles via hamburger — starts CLOSED by default
- Overlays content (doesn't push it aside)
- At top: Airspace logo (green + dark version)
- Navigation list with icons for each item:
  - Dashboard (green text when active)
  - Will Call
  - Bulk Edit Orders
  - (divider)
  - Dashboard Settings, Order Builder, Quote Builder, Repeating Orders, Order History
  - Companies, Drivers, Partners, Warehouses, Verticals, Commodities
  - Developers (expandable ▾), Finance (expandable ▾), Rates 2.0 (expandable ▾)
  - Services, Workflows
  - (divider)
  - Reports, Vulture UI, Pdf Templates, Print BOL, Driver Map

---

## Order Board / Main View (activeKey: `dashboard`)

**Overall layout:** Full-viewport-width dense table view. No sidebar visible — sidebar is closed by default.

**Filter tabs — two rows:**
- Row 1 (primary): "All Orders" | "Starred" | "ID Check Pending" | "Need HCPOO" | "Active Orders" | "Escalated" | "Medic" | "AOG" | "KAM" | "New Orders" | "Downloads" | "Track & Trace" | "Freight" | "Import/Export" | "INTL/Charter" | "MCP" | "Cold Chain" | "FOX" | "ShiftSmart" | "Will Call" | "Training" | "LIN" | "Intel"
  - Each tab shows count: "Active Orders (91)"
  - Active tab has dark underline/background
  - MANY tabs — this is scrollable or wraps
- Row 2 (sub-filter by service type): "Aero (Direct)" | "MedDevice (Preferred)" | "MedDevice (Saved)" | "MedDevice (Special)" | etc.
  - These filter by company/service combination
  - Active sub-filter is highlighted

**Below filters:**
- "Med On Demand" service type label (left)
- Small icon buttons (grid/list view toggle)
- Search: "Filter orders" input with magnifying glass
- "Exact match" toggle dropdown (right)
- View mode icons (right)

**Order table — very dense:**
- Columns (left to right):
  1. Star icon (favorites toggle)
  2. Order ID — bold, red/brown colored link (e.g., "#31223"), with route abbreviation below (e.g., "~ ORD")
  3. Status — uppercase bold text (e.g., "CANCELLED", "NEW QUOTE", "ACCEPTED"), with route below (e.g., "~ MDW > ORD", "LAX > HKG")
  4. Company name — full text (e.g., "JACK FRONTIER DEMO", "RYAN'S DEMO ACCOUNT")
  5. Task status — "NO ACTIVE TASK" in muted red, or active task name
  6. Action button — small icon at far right (circular, for quick actions)
- Row height: ~36-40px (very compact)
- No alternating row colors — all white
- Thin borders between rows
- Order IDs are clickable links (colored)

**Key density observations:**
- This is one of the densest views in the product
- Text size: ~12-13px for table data
- Minimal padding: ~8px vertical, ~12px horizontal per cell
- The filter tab area alone takes ~80px of vertical space
- Information priority: Order ID > Status > Company > Task

---

## Order Detail — Internal View

**Layout:** Full-width, section-based. Much denser than the ASAP order detail.

**Header bar:**
- Order number large and prominent: "#3452605" with tracking ID below ("ATAHA3943N")
- Company breadcrumb: "MedDevice (US), Active Orders (US), MedDevice Gr..."
- Route summary: green dot + "STL > CDU" with piece info ("1 Piece Total | AW: 3.00 lbs | DW: 2.71 lbs")
- Commodity: "Medical Devices" with reference "B"
- Status bar: "Order status: Available for pickup"

**Right side tabs:**
- "TASKS" | "SOPS" | "ERROR CODES" tabs
- Time indicators: "26m AGO" | "+15" | "+30" | "Custom"
- Task section: "NEW ORDER" with "COMPLETE" green button
- "+ NEW TASK" button
- Filters: "All" | flag icon

**Notes panel (right sidebar):**
- "NOTES" | "DIGESTS" | "TIMELINE" tabs
- "Add note" input
- Activity feed with avatars:
  - "called Chelda Bellis — Commander to seek coverage, reach Vm." with timestamp
  - "Task auto-completed: Acknowledge Order" with timestamp

**PICKUP section:**
- "PICKUP" header with: "No assessorials yet — 123 mi — 124 min — Est. lead time: 5m — Nearest airport: STL"
- Manual dispatch panel:
  - "Manual dispatch needed" amber alert
  - "DISPATCH" green dropdown button
  - "COPY MAGIC LINK" button
- Auto dispatch section:
  - "STOP AUTO DISPATCH" red button
  - Assigned dispatcher: "1B: ADEBANJO O POPOOLA"
- Pickup address: full address with checkmark
- Pickup instructions: text with checkmark
- Pickup contact: name + phone
- "QPT: Feb 26, 21:05 CST" (Quoted Pickup Time) prominent
- "PPT: Feb 26, 21:35 CST" below
- "UPDATE PICKUP TIME" link
- "Delay notification preferences" link

**FLIGHT section:**
- "FLIGHT" header
- "SMART FLIGHTS" button + dropdown
- "CONSOLIDATE FLIGHT" button

**DELIVERY section:**
- Same structure as pickup: address, instructions, contact, QDT (Quoted Delivery Time)

**Key patterns:**
- Very information-dense — every section packed with data
- Checkmarks (✓) appear next to verified/confirmed fields
- Time fields are prominent (large, bold)
- Action buttons interspersed throughout (not just in a toolbar)
- Color coding: green for dispatch actions, amber for warnings, red for stops
- Timestamps shown as relative ("26m AGO") and absolute ("Feb 26, 2026 at 18:24:52 PST")

---

## Order Charges View

**Layout:** Sub-section of order detail showing pricing/charges.

- Line items with: description, quantity, rate, total
- Grouped by charge type (base, fuel surcharge, accessorials)
- Summary totals at bottom
- Edit capabilities inline

---

## Company Settings / Preferences

**Layout:** Settings page with left nav + main content.

- Company name header
- Tabbed sections for different preference categories
- Form fields with toggle switches and dropdowns
- Save/cancel buttons at bottom

---

## Common Spacing & Density Notes (Ops Dashboard)

| Element | Value |
|---|---|
| Top nav height | 48px |
| Filter tab row height | ~36px per row |
| Table row height | 36-40px (very compact) |
| Table cell padding | 8px vertical, 12px horizontal |
| Content padding | None by default (full-width tables) |
| Section padding (detail view) | 16-20px |
| Text size (table data) | 12-13px |
| Text size (section headers) | 14-16px, bold, uppercase |
| Text size (order number) | 18-24px, bold |
| Between sections (detail) | 8-12px |
| Detail panel width (right sidebar) | ~320-360px |

---

## Color Usage in Ops Dashboard

| Context | Color | Hex |
|---|---|---|
| Top nav background | Near-black | `#1A1A1A` |
| Top nav text/icons | White | `#FFFFFF` |
| Sidebar background | White | `#FFFFFF` |
| Active nav item | Green text | `#288F00` |
| Inactive nav item | Dark text | `#333333` |
| Order ID link | Dark red/brown | `#8B0000` or similar |
| Table header text | Dark gray, uppercase | `#555555` |
| Table body text | Dark text | `#333333` |
| "NO ACTIVE TASK" text | Muted red | `#CC6666` |
| Status text (active) | Dark bold | `#333333` |
| Dispatch button | Green | `#288F00` |
| Stop dispatch button | Red | `#D32F2F` |
| Warning indicators | Amber | `#ED6C02` |
| Quoted time display | Dark, bold | `#22242A` |
| Section dividers | Light gray | `#E0E0E0` |
| Background | White | `#FFFFFF` |

---

## Ops vs ASAP — Key Differences

| Aspect | ASAP | Ops Dashboard |
|---|---|---|
| Audience | External customers | Internal operators |
| Information density | Moderate — card-based | Very high — table-based |
| Navigation | Permanent dark sidebar | Dark top nav + toggleable white sidebar |
| Content width | Padded content area | Full viewport width |
| Table style | Card-based rows | Dense data table rows |
| Typical row height | 56-64px | 36-40px |
| Filter complexity | 3-5 tabs | 20+ tabs in two rows |
| Order detail depth | Summary + map + digest | Full operational detail (dispatch, flights, charges, tasks, notes) |
| Action density | Few primary actions | Many inline actions per section |
| Color coding | Minimal, green-focused | Heavy — red, amber, green throughout |
| Typography | Clean, spacious | Dense, compact, more uppercase |
