# ASAP Visual Reference

Annotated descriptions of production ASAP pages. Use these to match layout, spacing, density, and component placement when generating ASAP prototypes.

---

## Shipments List Page (activeKey: `active_shipments`)

**Overall layout:**
- White background, full content area width
- Page title: "Shipments (89)" — large text with count in parentheses
- "New Shipment" green button at top-right with `+` icon

**Filter bar:**
- Row of tab-style filter buttons: "Active Shipments (85)" | "Delayed (0)" | "On Time (85)" | "Will Call (4)"
- Active tab has dark background; inactive tabs have light background
- Below tabs: "Filter by account name:" toggle with expand arrow
- Sort control at far right: "Smart Sort" toggle button with info icon
- Search bar: full-width text input with magnifying glass icon

**Shipment cards (NOT a data table):**
- Each shipment is a full-width horizontal card/row, no elevation — just separated by whitespace
- Card header row: "Healthcare Platform Demo" (company name, bold)
- Card body is a 5-column layout:
  - Column 1: "Order ID" label (small gray text above) + value "35742" (bold)
  - Column 2: "Tracking ID" label + value "AT2D92J39X"
  - Column 3: "References" label + "Custom Ref: n/a"
  - Column 4: "Status" label + "Available for pickup" (green text) + Delivery time below ("13:30 EST / Feb 04, 2026")
  - Column 5: "EDIT" link at far right
- Below header row: two-column address layout
  - "Pickup Location" with facility name bold + full address below
  - "Delivery Location" with facility name bold + full address below
- Light green tint on the delivery time area of each card

**Key measurements:**
- Card vertical spacing: ~16px between cards
- Label text: ~11px, gray (`#666`), uppercase
- Value text: ~14px, dark (`#333`)
- Card internal padding: ~16px horizontal, ~12px vertical

---

## Order Detail Page

**Header section:**
- "Order #:" label with large order number (e.g., "35742") in bold
- Tracking ID on same line
- "Order References" link + status badge ("SMART ROUTE")
- Action links row: "Edit Shareable Link" | "Learn About Shipment"
- "PRINT LABELS" button at far right (outlined style)

**Map section:**
- Full-width embedded map (~300px height)
- Shows pickup and delivery markers
- Road map style (not satellite)

**Location section (below map):**
- Two-column layout, equal width
- Left: "Pickup Location" — facility name bold, full address below
- Right: "Delivery Location" — facility name bold, full address below
- Far right: "Delivery Time:" label with time and date
- Divider line below this section

**Order Digest section:**
- Section title: "Order Digest" with subtitle "Please refer to your order form, including shipment and updates."
- Sort toggle: "Oldest First" dropdown
- Table with two columns: event description (left), timestamp (right)
- Events listed newest-first, examples:
  - "MANUALLY YOUR ORDER CREATED BY OPERATIONS SPECIALIST" — Feb 4, 2026
  - "ORDER SUBMITTED" — Feb 3, 2026
  - "ORDER CONFIRMED" — Feb 3, 2026
  - "AVAILABLE FOR PICKUP" — Feb 3, 2026
  - "QUOTED PICKUP TIME CHANGED TO FEB 04, 14:30 EST BY..." — Feb 3, 2026

**Right panel:**
- "Pickup Time" section: date + time display
- "Pickup:" section: facility name + address link
- "Special Instructions" section (may be empty)

---

## Control Tower / Dispatch (activeKey: `driver_management`)

**Overall layout:** Three-panel horizontal split filling full content area.

**Left panel — Unassigned Orders (~35% width):**
- Header: green counter badge "8 Unassigned Orders" with "FILTERS" button
- Date grouping: "Due Feb 25 — 8 orders"
- Each order card (~60px height):
  - Left side: colored indicator dots (green/amber/red for priority)
  - Pickup location → Delivery location
  - Commodity type as small chip/badge (e.g., "Organ - Medical Services")
  - Origin info: "From: selected warehouse"
  - Status text and time indicators
  - Small icons for package info
- Cards are dense — minimal spacing between them
- Each card is interactable (selectable)

**Center panel — Routes (~25% width):**
- "Routes" header with count
- Date picker: "Feb 25" with calendar navigation arrows
- Filter dropdowns: "Show unmatched stops", "Displayed relevance", "Context NPI" selectors
- Driver route cards when drivers have assigned routes

**Right panel — Driver Detail (~40% width):**
- Driver header card: "Driver: 5132132 Neil San Fran..." with arrow icon
- Vehicle info: "J VHL - Organ - Medical Services"
- "Selected Warehouse" with pin icon
- Stops list — each stop is a row:
  - Facility name (e.g., "Paradise Valley Hospital")
  - Status indicator: colored dot + text (P = Pickup, D = Delivery) + time
  - Stop type chips: "P/As" (pickup/assigned), "OJF" (on job), etc.
  - Color coding: green = completed, amber = in progress, gray = pending
  - "Need stop fuller" link at top
- Stops are ordered by route sequence

**Key patterns:**
- Very dense information — small text (11-13px)
- Dark sidebar-style left panel background for the order list
- Liberal use of status color coding (dots, text, borders)
- Three-panel layout uses CSS flexbox, not CSS Grid

---

## Map View (activeKey: `map_view`)

**Overall layout:** Full-height, no content padding. Use `noPadding` prop on AsapShell.

**Left sidebar (~300px width):**
- Search input at top with magnifying glass icon
- "Drivers (9)" count header
- Driver list — each driver entry:
  - Driver name (bold, e.g., "Brandy guzelas")
  - "DRIVING" status label
  - Expandable: click to show individual stops
  - Each stop: "LH: Not started" with status label (green/amber/gray), stop ID
  - "PRO-1095" reference numbers
- Divider between each driver
- Scrollable list
- Bottom: "Time Display Settings" with timezone info

**Map area (fills remaining width):**
- Full Mapbox map
- Driver markers as pins/dots on the map
- When a driver is selected: popup card showing "Driver name and id"
- "SAVE VIEW AS DEFAULT" button in top-right of map (green pill)
- Map controls: zoom buttons
- Bottom center: "Stops" / "Locations" toggle tabs

---

## New Shipment Form (activeKey: `new_shipment`)

**Overall layout:** Full-width form, vertically stacked sections.

**Company selector:**
- Full-width dropdown: "Select what company to build an order for:"
- Selected value: "Healthcare Platform Demo (871)"

**Page title:** "New Shipment Setup" — large heading

**Frequent Shipments:**
- "Frequent Shipments (Optional)" label
- Dropdown: "Choose a Frequent Shipment"

**Pickup Time section:**
- Three tab buttons: "Immediately" (active, filled) | "Future Pickup" (outline) | "Will Call" (outline)
- Active tab has dark background

**Service Type section:**
- Dropdown: "Recommended" selected
- Helper text: "Recommended is selected based on your unique preferences and history."
- "Hold at Airlines" checkbox at far right

**Address section — two-column layout:**
- Left column: "Pickup Address"
  - "Address Book: (Optional)" dropdown
  - "Search address" input with magnifying glass icon
  - "Point of Contact" subsection:
    - "Contact Name:" text field
    - Phone row: "Country Code:" | "Phone Number:" | "Ext:" — three fields inline
  - "Special Instructions (Optional)" textarea with placeholder
  - "Save To Address Books" checkbox
- Right column: "Delivery Address" — mirror layout of pickup

**Key form patterns:**
- All inputs use `size="small"` (40px height)
- Labels are above fields (not floating labels)
- Sections separated by ~24px vertical spacing
- Two-column form uses equal widths with ~24px gap

---

## Insights / Dashboard (activeKey: `dashboard`)

**Overall layout:** Embedded Looker dashboards within the ASAP shell.

**Top section:**
- Tab row: "CLIENT DASHBOARD" | "GPS REPORT" | "BILLING REPORT" | "EXPLORE"
- Company/location filter: "J+J Atlanta, GA" dropdown
- "My Folder" panel at right showing saved dashboards

**Dashboard content:**
- Looker-embedded charts and tables
- Bar charts with Airspace green/blue coloring
- Time-series labels across x-axis
- Legend: "Cycle Count" + "Expected for Month/Day" indicators

**Note for prototypes:** The insights page uses embedded Looker iframes in production. For prototypes, create static Chart.js or SVG charts that mimic the visual style. Use green (#288F00) for primary data series and blue (#1976D2) for secondary.

---

## Modal / Dialog Pattern

**Appearance:**
- White background, rounded corners (~12px border-radius)
- Gray semi-transparent overlay behind
- No visible close X button
- Centered on screen, ~400-480px wide

**"Optimizing routes" loading modal example:**
- Top: green circle icon with star
- Title: "Optimizing routes" (bold, ~20px)
- Subtitle: "Processing..." (gray, ~14px)
- Step list below:
  - Each step: icon (left) + text (right)
  - Completed step: green filled CheckCircle icon + green text
  - In-progress step: green CircularProgress spinner + dark text
  - Steps shown: "Analyzing traffic data" (done), "Calculating vehicle capacity" (in progress), "Evaluating driver performance history" (pending), "Checking commodity requirements" (pending)

---

## Common Spacing & Density Notes

| Element | Value |
|---|---|
| Page title to first content | 16-24px |
| Between filter bar and content | 16px |
| Between cards in a list | 12-16px |
| Card internal padding | 16-20px |
| Form label to field | 4-8px |
| Between form fields | 16px |
| Between form sections | 24-32px |
| Table row height (ASAP) | ~56-64px (card-style) |
| Content area max-width | None (full width of shell content area) |
| Content area padding | 16px (xs), 24px (sm+) — provided by AsapShell |

## Color Usage in ASAP

| Context | Color | Hex |
|---|---|---|
| Page title | Airspace Green | `#288F00` |
| Section heading | Dark text | `#22242A` |
| Body text | Medium gray | `#5D6273` |
| Label/caption text | Light gray | `#9EA0AC` |
| Borders and dividers | Very light gray | `#CFD2DC` |
| Card background | White | `#FFFFFF` |
| Zebra row tint | Near-white | `#F8F9FA` |
| Active tab background | Dark | `#22242A` |
| Inactive tab background | Light | `#F0F0F0` |
| Primary button | Green | `#288F00` |
| Delivery time highlight | Light green tint | `rgba(40, 143, 0, 0.05)` |
