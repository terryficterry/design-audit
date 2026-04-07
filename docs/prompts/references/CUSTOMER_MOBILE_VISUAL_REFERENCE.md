# Customer Mobile App Visual Reference

Annotated descriptions of production Customer Mobile app screens. Use these to match layout, spacing, density, and component placement when generating Customer Mobile prototypes.

---

## Overall Application Chrome

**Status bar:**
- Native iOS status bar (time left, signal/WiFi/battery right)
- Sits above the app header; dark background bleeds up through the status bar area (dark-on-dark pattern)

**App header (persistent on all screens except login):**
- Background: near-black `#1A1A1A`
- Height: ~56px
- Left: hamburger menu icon (three horizontal lines, white, ~24px)
- Center: "AIRSPACE" wordmark — custom spaced-letter font, all-caps, white. The "A" uses the Airspace chevron/arrow logo in green (`#288F00`) as its letterform. The rest of the letters are white. Total wordmark width ~160px.
- Right: settings/cube icon (white, ~24px) — appears to be a 3D box or settings glyph

**Navigation pattern:**
- No persistent bottom navigation bar (this is the key differentiator from Commander)
- Navigation is drawer-based via the hamburger menu
- Back navigation on detail screens uses a left chevron (`<`) in the header, left of the wordmark

**Detail screen header additions:**
- Back chevron (`<`) replaces hamburger (left)
- "Order XXXXXXX" text replaces wordmark (center) — white, ~16px, regular weight
- Share icon (upload/share glyph, white) and pencil/edit icon (white) appear at right

---

## Order List View

**Layout:** Single-column scrollable list on white background (`#F5F5F5` or very light gray page background).

**Search bar:**
- Full-width, below header, slight vertical margin (~8px top)
- Dark pill/rounded-rect background (`#2A2A2A` or `#333`) matching header
- Left: magnifying glass icon (gray)
- Placeholder text: "Search Order" (gray)
- Height: ~44px, border-radius: ~22px (fully rounded)

**Filter tabs:**
- Three equal-width tabs below search bar: "Will Call" | "Active" | "Complete"
- Active tab ("Active" in screenshot): dark filled background (`#1A1A1A`), white text, rounded corners (~8px)
- Inactive tabs: white or transparent background, dark gray text (`#333`), same rounded corners
- Tab row sits on a white card/pill with subtle shadow or border
- ~8px margin above and below tab row

**Order cards:**
- White background, rounded corners (~12px), drop shadow (soft, `rgba(0,0,0,0.08)`)
- ~12px vertical gap between cards
- ~16px horizontal + ~14px vertical internal padding
- Full-width within content area

Card layout (top to bottom):

1. **Status pill row** (top of card):
   - Left: status pill — rounded rectangle, all-caps text, ~12px font, bold
     - "AVAILABLE FOR PICKUP" — green background (`#288F00`), white text
     - "EN ROUTE TO PICKUP" — blue background (`#1976D2`), white text
   - Right: "EDIT" — green text link (`#288F00`), ~14px

2. **Order ID + Delivery Time row:**
   - Left: order number (e.g., "3452364") — large bold, ~22-24px, dark (`#111`)
   - Right: two-line stack, right-aligned:
     - Line 1: "Delivery Time" — small gray label (~11px, `#888`)
     - Line 2: time with timezone (e.g., "10:30 PM +08") — bold, ~16px, dark
     - Line 3: date (e.g., "Feb 28, 2026") — ~13px, dark

3. **Route row:**
   - Two rows, each with a pin/circle icon on the left:
     - Origin row: hollow circle icon (white fill, thin border) + city and country code (e.g., "Hamburg, DE") — ~14px, dark
     - Dotted vertical connector between the two circles (~8px gap)
     - Destination row: hollow circle icon + city and country code (e.g., "SINGAPORE, SG") — ~14px, dark, all-caps
   - The origin city is mixed-case; the destination city appears all-caps in some cards

4. **Company names row:**
   - Two lines of gray text (~12px, `#888`), below the route:
     - Pickup company (e.g., "Airbus Material, Logistics and Suppliers")
     - Delivery company (e.g., "SATAIR PTE LTD C/O SINGAPORE AIRLINE/AIRBUS ...") — truncated with ellipsis

**Key measurements for order cards:**
- Card border-radius: ~12px
- Status pill border-radius: ~4px (slightly rounded rectangle, not a full pill)
- Status pill padding: ~4px 8px
- Order ID font size: ~22px
- Route icon size: ~10px circle
- Vertical spacing between route rows: ~6px

---

## Tracking Detail View

**Header area (dark, extends down ~140-160px from top of screen):**
- Same dark `#1A1A1A` background as app header, no visual break between nav bar and content header
- Back chevron (`<`) top left
- "Order 3451888" centered, white, ~16px regular weight
- Share icon + pencil icon top right (white)
- Below nav row, still on dark background:
  - "DELIVERY TIME" — small all-caps label, gray (`#888`), ~11px, letter-spaced
  - Large delivery time: "12:00 PM CET" — white, bold, ~26-28px
  - Date: "Feb 27, 2026" — white, ~26-28px, same line or immediately below
  - Route summary (two rows with icons):
    - Origin pin icon (hollow circle) + "Saint-Priest, FR" — white, ~14px
    - Dotted connector
    - Destination circle icon + "Caen, FR" — white, ~14px

**Status card (white card, centered below the dark header, overlapping or immediately below):**
- White background, rounded corners (~16px), drop shadow
- ~32px internal padding
- Centered content:
  - Status text: "En route to pickup" — dark, bold, ~22-24px
  - Timestamp below: "01:48 AM CET Feb 27, 2026" — gray, ~13px
- **Progress bar** below timestamp:
  - Horizontal track, ~6px height, full card width with ~16px padding each side
  - 5 nodes (dots) connected by a line
  - Completed nodes: filled green circles (`#288F00`), ~14px diameter
  - Line between completed nodes: solid green
  - Upcoming nodes: gray outlined circles (white fill, gray border), ~14px diameter
  - Line between upcoming nodes: gray
  - In the "En route to pickup" state: first 2 nodes filled green, remaining 3 gray

**Accordion sections (white card, below status card):**
- Single white card with rounded corners, drop shadow
- Four rows separated by horizontal dividers (`#E0E0E0`):
  - "Order Digest"
  - "Pickup"
  - "Delivery"
  - "Order Details"
- Each row: label text left (~15px, dark `#222`) + green chevron right (`#288F00`, ~18px)
- Collapsed state shows chevron pointing down; expanded shows chevron pointing up
- Row height: ~56px, ~16px horizontal padding
- No left icons on accordion rows — label only

---

## Proof of Delivery View

**Header area:** Same dark pattern as Tracking Detail View.
- "Order 3446726" centered
- Share icon top right (no edit icon visible — order is complete)
- "DELIVERY TIME" label + "11:55 PM EET Feb 26, 2026"
- Route: "Hamburg, DE" → "TALLINN, EE"

**Status card:**
- "Delivered" — dark bold, ~24px, centered
- Timestamp: "12:58 AM CET Feb 27, 2026" — gray, ~13px
- Progress bar: all 5 nodes filled green, full green track — indicates 100% completion

**Order Digest section (expanded):**
- The accordion section is expanded (chevron pointing up, green)
- "Order Digest" label in green (`#288F00`) — matches the chevron color when expanded
- Event list (no icons, text only, separated by whitespace):
  - Each event: two lines
    - Line 1: event description — dark, ~14px, regular weight (e.g., "Reached destination airport")
    - Line 2: timestamp — gray, ~12px (e.g., "Feb 26, 2026 11:57 PM EET")
  - ~12px vertical gap between events
  - No dividers between events (whitespace only)
- Events shown (newest first):
  1. "Reached destination airport" — Feb 26, 2026 11:57 PM EET
  2. "Flight GEC 884 arrived at TLL – Tallinn" — Feb 26, 2026 10:57 PM CET
  3. "Package accepted" — Feb 26, 2026 11:50 PM EET
  4. "Verified onboard" — Feb 26, 2026 08:46 PM CET
  5. "Flight GEC 884 departed from FRA – Frankfurt Main" — Feb 26, 2026 08:42 PM CET

**Key pattern:** Event descriptions reference real flight data (flight numbers, IATA airport codes, full airport names). Use realistic aviation event language.

---

## New Shipment Form

**Header:** Dark `#1A1A1A` with back chevron left, "AIRSPACE" wordmark centered (with green A).

**Company selector (above form):**
- Small gray label: "Select what company to build an order for:" (~12px, `#666`)
- Full-width dropdown field: white background, border (`#E0E0E0`), ~44px height
- Selected value: "IBERIA AIRLINES – AOG (1677)" — dark text, ~14px
- Dropdown arrow at right

**Form section: "New Shipment Setup"**
- Section heading: "New Shipment Setup" — green (`#288F00`), bold, ~22-24px
- ~16px gap below company selector

**Frequent Shipments:**
- Label: "Frequent Shipments (Optional)" — gray, ~12px
- Dropdown: dark background (`#1A1A1A`), white text "Choose a Frequent Shipment", ~44px height, white arrow icon
- This is the only dark-styled dropdown — visually distinct

**Pickup Time toggle:**
- Label: "Pickup Time" — dark, ~14px, regular
- Three segmented buttons inline:
  - "Immediately" (active): dark filled background (`#1A1A1A`), white text, rounded left end
  - "Future Pickup" (inactive): white background, dark border, dark text
  - "Will Call" (inactive): white background, dark border, dark text, rounded right end
- Button height: ~40px; total row is full-width

**Service Type:**
- Label: "Service Type" — dark, ~14px
- Dropdown: white background, "Recommended" selected, ~44px height
- Helper text below: "Recommended is selected based on your unique preferences..." — gray italic, ~12px

**Pickup Address section:**
- Section label: "Pickup Address" — dark bold, ~16px
- Sub-fields:
  - "Address Book: (Optional)" — gray label, white input field (~44px)
  - Search field with magnifying glass icon left: "Search address" placeholder
  - "Point of Contact" sub-heading — dark, ~14px
  - "Contact Name:" — gray label, white input
  - Two-column row: "Country Code:" (narrow) | "Phone Number:" (wide)
- All inputs: white background, thin gray border (`#E0E0E0`), ~44px height, ~4px border-radius

**Spacing pattern (form):**
- Section label to first field: ~8px
- Between fields: ~12px
- Between major sections: ~20-24px
- Form content has ~16px horizontal padding

---

## Login Screen

**Background:**
- Full-screen light gray map image of the western United States (California coast, Nevada, Oregon visible as labeled regions)
- Map is a flat/muted cartographic style — light gray land, slightly lighter water, dark state/region labels
- No interactive map — static image used as visual background only

**Logo:**
- "AIRSPACE" wordmark centered horizontally, positioned in upper-center of screen (~35-40% from top)
- Dark text on the light map background (black/near-black wordmark)
- Same custom spaced-letter font; the green "A" chevron letterform is present
- Wordmark is larger than in-app (~200px wide or roughly 60% of screen width)

**Form fields:**
- Two full-width input fields, centered, each ~80-85% of screen width, stacked vertically
- White background, subtle border or drop shadow, ~48px height, ~8px border-radius
- Field 1 placeholder: "Email address" — gray placeholder text
- Field 2 placeholder: "Password" — gray placeholder text
- ~12px vertical gap between fields

**Login button:**
- Full-width green button (`#288F00`), ~80-85% screen width, ~52-56px height, ~8px border-radius
- Label: "Login" — white, bold, ~17px
- ~16px below the password field

**Overall positioning:**
- Logo + fields + button cluster is vertically centered with slight upward bias (~40-50% from top)
- No "Forgot password", "Sign up", or other links visible
- No app header — login screen uses its own standalone layout

---

## Common Spacing & Density Notes

| Element | Value |
|---|---|
| App header height | ~56px |
| Dark header content area (detail screens) | ~140-160px total including nav row |
| Search bar height | ~44px |
| Filter tab row height | ~40px |
| Order card border-radius | ~12px |
| Order card internal padding | ~16px horizontal, ~14px vertical |
| Gap between order cards | ~12px |
| Status pill padding | ~4px 8px |
| Status pill font size | ~12px |
| Order ID font size | ~22-24px |
| Status card border-radius | ~16px |
| Accordion row height | ~56px |
| Progress bar height | ~6px |
| Progress bar node diameter | ~14px |
| Form input height | ~44-48px |
| Form input border-radius | ~4-6px |
| Content horizontal padding | ~16px |
| Between form fields | ~12px |
| Between form sections | ~20-24px |

---

## Color Usage in Customer Mobile App

| Context | Color | Hex |
|---|---|---|
| App header background | Near-black | `#1A1A1A` |
| Detail screen dark header | Near-black | `#1A1A1A` |
| Page/list background | Very light gray | `#F5F5F5` |
| Card background | White | `#FFFFFF` |
| "AIRSPACE" wordmark | White (in-app) / Dark (login) | `#FFFFFF` / `#111111` |
| Green "A" logo chevron | Airspace green | `#288F00` |
| Primary action / green elements | Airspace green | `#288F00` |
| "AVAILABLE FOR PICKUP" pill | Green | `#288F00` |
| "EN ROUTE TO PICKUP" pill | Blue | `#1976D2` |
| Active filter tab background | Near-black | `#1A1A1A` |
| Active filter tab text | White | `#FFFFFF` |
| Inactive filter tab text | Dark gray | `#333333` |
| Progress bar — completed | Green | `#288F00` |
| Progress bar — upcoming | Light gray | `#CCCCCC` |
| Accordion chevron (collapsed) | Green | `#288F00` |
| Accordion label (expanded) | Green | `#288F00` |
| Order ID text | Near-black | `#111111` |
| Body text (route, company) | Dark gray | `#333333` |
| Secondary / label text | Medium gray | `#888888` |
| Dividers | Light gray | `#E0E0E0` |
| "EDIT" link | Green | `#288F00` |
| Login button | Green | `#288F00` |
| Frequent Shipment dropdown | Near-black | `#1A1A1A` |
| Form input border | Light gray | `#E0E0E0` |

---

## Customer Mobile vs Commander (Routes) — Key Differences

| Feature | Customer Mobile | Commander (Routes) |
|---|---|---|
| Navigation pattern | Hamburger menu drawer; no bottom nav bar | Persistent bottom navigation tabs |
| Primary user | External customer (airline, med device company) | Airspace driver or internal fleet operator |
| Primary use case | Track orders, create shipments, view POD | Execute pickups/deliveries, update stop status |
| Order list filters | Will Call / Active / Complete tabs | Stop list by route, action-focused |
| Route display | International cities with country codes (e.g., "Hamburg, DE → SINGAPORE, SG") | Local facility names and addresses |
| Status representation | Large text pills with full label ("AVAILABLE FOR PICKUP") | Compact status indicators, step-based |
| Order card density | Medium density — one order per card, spacious | Denser — optimized for quick driver scanning |
| Detail view header | Dark extended header with delivery time + route summary visible above fold | Header with stop name and action button |
| Progress indicator | Horizontal 5-node stepped progress bar | Checkpoint-style or list-based |
| Post-delivery view | Proof of delivery with event digest (flight numbers, airport codes) | Stop completion confirmation |
| Edit capability | "EDIT" link per order on list view | Primarily status updates, not order editing |
| New shipment flow | Full form with company selector, service type, address book | Not applicable |
| Branding | Dark header + green A logo; map background on login | Shared dark header + green A logo |
| Font weight emphasis | Order ID in very large bold (~22px) | Stop name/address in medium weight |
| Timezone handling | Explicit timezone suffix on all times (CET, EET, +08) | Typically local time only |
