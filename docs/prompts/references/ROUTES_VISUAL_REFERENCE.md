# Commander (Routes) Visual Reference

Annotated descriptions of production Commander app screens. The Commander app is the driver-facing mobile experience for Airspace routes. Use these to match layout, spacing, density, and component placement when generating Commander/driver-facing prototypes.

**Important correction:** The app header is near-black (#1A1A1A), NOT green. Green is used only for CTAs, status pills, navigate buttons, and contact action buttons.

---

## 1. Overall Application Chrome

**Status bar:**
- Native iOS status bar sits above the app header
- Time shown at top-left, signal/wifi/battery icons at top-right
- Dark background behind status bar matches the app header

**App header bar (~56px tall, background #1A1A1A near-black):**
- Top-left: green pill badge reading "DEMO 1.3.3 (170)" — white bold text on green (#288F00) background, ~6px border-radius, ~10px font size
- Below the badge (vertically stacked within the bar area): hamburger menu icon (three horizontal lines, white) at far left
- Page title centered horizontally: white, uppercase, bold (~18px), e.g., "JOBS LIST"
- On inner screens (stop detail, route complete): back arrow (←) at far left replaces the hamburger; route ID dropdown (e.g., "R26_35848 ▾") centered; map-pin icon (location marker) at far right

**Tab bar (below header, still dark background):**
- Three tabs: "ALL" | "ACTIVE" | "FUTURE"
- Tab text: white, uppercase, bold (~14px)
- Active tab: short bright green (#288F00) underline bar beneath the label (not a filled background)
- Inactive tabs: no underline, same white text — no visual distinction other than the underline

---

## 2. Jobs List View

**Source screenshots:** active-route.png, expanded-route.png

**"Show Completed Routes" toggle row:**
- Sits between the tab bar and the first route group card
- Left: iOS-style toggle switch (gray/off state)
- Right: label "Show Completed Routes" in dark text (~15px)
- Background: white, ~16px vertical padding

**Route group card structure:**
- Each route is a group container with:
  - **Dark header bar** (black, ~40px height): route code bold white left-aligned (e.g., "R26_35848"), time right-aligned white (e.g., "7:40 PM")
  - **In the collapsed/single-order view (active-route.png):** the "In Progress" pill appears on the order card itself (top-right), NOT in the route header
  - **In the expanded view (expanded-route.png):** the "In Progress" pill appears in the route header bar at right (white text on green pill), and individual order cards appear below without their own status pill

**Order card (within a route group):**
- White background with light drop shadow / card border
- Top row: circular icon (arrow-up for pickup, arrow-down for drop-off) in gray circle at left + order number (e.g., "Order 35851") in medium-bold dark text
- Top-right: "In Progress" pill — green (#288F00) background, white text, rounded corners (~4px radius), ~12px font, ~24px height
- Second row — two-column layout separated by a vertical divider line:
  - Left column: label "Pickup by:" or "Drop Off by:" in small gray text (~12px); below it the time in large bold dark text (~24px, e.g., "5:00 PM")
  - Right column: facility name in medium bold (~14px, e.g., "Selected Warehouse"), street address below (~13px gray), city/state/zip below (~13px gray)
- Card padding: ~16px horizontal, ~12px vertical
- Between order cards within the same route group: ~8px gap (tight grouping)

**Pickup vs. Drop-off icon differentiation:**
- Pickup: arrow-up icon in gray outlined circle
- Drop-off: arrow-down icon in filled dark circle (nearly black)

**Stop list in expanded view (expanded-route.png):**
- Multiple order cards stacked in sequence within the route group
- Stops appear in route order (pickups first, then deliveries)
- Each card follows the same structure described above
- No route header "In Progress" pill visible in collapsed single-order view — it appears only when the route group is expanded

---

## 3. Route Offer Screen

**Source screenshot:** route-offer.png

**Overall layout:** Two-zone — top ~40% is a Mapbox map, bottom ~60% is a white content panel.

**Map zone (top):**
- Road map (not satellite), standard Mapbox style
- Shows route start and end markers
- No overlaid UI within the map zone

**Content panel (white, bottom):**
- "Pick Up Now!" — bold dark text (~18px), left-aligned, top of panel
- "52 mile job" — smaller gray text (~13px) immediately below, left-aligned
- Earnings displayed at top-right of panel: large bold green text (~32px, e.g., "$150.67")
- Delivery deadline row: truck icon + "Deliver on Jan 31 at 6:57 AM Sharp" + "YOU WILL STILL RECEIVE ELIGIBLE OFFERS." in smaller gray text below
- Package specs row (pill/chip badges): "2 pcs" chip | "40 lbs total" chip | "Car" vehicle chip — all outlined chips, small text
- CDL info row + "More Details" text link (small, dark, underlined or green)
- **Bottom buttons — full-width, side by side:**
  - Left: "DECLINE" — outlined style, dark border, dark text, white background, ~48px height, ~50% width
  - Right: "CONFIRM" — green (#288F00) filled, white text, ~48px height, ~50% width
  - Buttons are separated by a small gap, both have rounded corners

---

## 4. Active Stop / Go To Next Stop Screen

**Source screenshot:** route-start.png

**Header:** Dark (#1A1A1A), back arrow left, route ID dropdown centered (e.g., "R26_35848 ▾"), map-pin icon right

**Main content area (dark background #1A1A1A throughout — this entire screen has a dark background, not white):**

**Order identification:**
- "Order 35854" — white, ~14px, top of content
- "Go to next stop now" — white, bold, ~22px, large instruction text immediately below

**Stop card:**
- Dark background card (slightly lighter than #1A1A1A, approximately #2A2A2A or dark gray) with subtle border/separation
- Left column: "Pickup by:" label in small gray text + time "5:25 PM" in large bold white (~24px)
- Vertical divider line
- Right column: facility name in white bold (~14px, e.g., "Scripps Mercy Hospital"), street address in lighter gray (~13px), city/state/zip in lighter gray
- Far right: circular green (#288F00) navigate button (~44px diameter) with a white diamond/arrow icon (routing symbol) — this is the "navigate" CTA within the card

**Special Instructions card:**
- Dark gray background card (~#2A2A2A), slightly lighter than the page background
- Header: "Special Instructions" in green (#288F00) text, bold (~14px)
- Body: instruction text in white (~13px, e.g., "Leave in back")
- Rounded corners (~8px)

**Need Help? section:**
- Label "Need Help?" in white bold (~15px)
- Sub-label "Call if you have problems with the order." in gray (~13px)
- Right: green (#288F00) rounded-rectangle button "Call Ops" with phone icon at left, white text — ~36px height, ~120px width

**Pickup Contact section:**
- Label "Pickup Contact" in white bold (~15px)
- Contact name in gray (~13px, e.g., "Neil Holt")
- Right: same green rounded-rectangle button "Call PoC" with phone icon

**Upload Photos section:**
- Label "Upload Photos" in white bold (~15px)
- Sub-label "Provide photos on Ops request." in gray (~13px)
- Right: green rounded-rectangle button "Photo" with camera icon
- Below button: "0 photo(s) taken" in small gray text

**Bottom CTA — "GO HERE NOW" button:**
- Full-width, green (#288F00) filled, ~56px height, large rounded-rectangle (pill style with ~28px radius)
- White chevron/arrow icon in a slightly darker green circle on the left
- "GO HERE NOW" in white bold uppercase, centered
- Floats above the bottom safe area, fixed to screen bottom

---

## 5. Stop Detail / Task Verification Screen

**Source screenshot:** stop-detail.png

**Header:** Same dark header as active stop screen — back arrow, route ID dropdown, map-pin icon

**Order identification:**
- "Order 35851" — white, ~14px
- "Drop Off by:" label + "7:25 PM" large bold white (~24px) — left column of stop card
- Facility name + full address — right column of stop card
- Green circular navigate button at far right of stop card (same as active stop screen)

**From: origin row:**
- "From: UC San Diego Medical Center" in smaller gray text, full address below (~12px)
- "More Details ▾" text link at far right — small dark or gray text, expandable

**Task completion panel (white card, rounded top corners ~12px, sits above the dark background):**
- **Counter header:** "0 of 1 Tasks Completed" — dark bold text (~16px), centered, with a thin horizontal divider below
- **Task card:**
  - Row: "Verify Order" label in dark bold text at left
  - Right of label: amber/orange pill badge "⚠ Required" — orange/amber background, white or dark text, ~12px font
  - Far right: chevron-down (▾) expand icon
  - Below (expanded or sub-row): checkbox (unchecked square) at left + "1 pieces | 7.8 lbs total" in dark text + "Medical Devices" in gray text below + chevron right (›) at far right
  - Checkbox is outlined only (not checked), approximately 20x20px
- White card has ~16px padding and sits on white/near-white background

**Bottom CTA — "I'M DONE, GO TO NEXT STOP" button:**
- Full-width, dark gray (#2A2A2A or #333333) filled button — NOT green
- White uppercase bold text (~15px)
- ~56px height, slight rounded corners (~4px)
- Fixed to screen bottom above safe area

---

## 6. Photo Capture Screen

**Source screenshot:** stop-action.PNG

**Overall:** Full-screen camera viewfinder — the camera live feed fills the entire screen.

**Top instruction bar (overlaid on camera, dark semi-transparent strip):**
- Instruction text in white: e.g., "Group photo of all pieces in this order. Include the background for reference"
- Info (ℹ) icon at right end of the instruction text

**Bottom control bar (black, ~80px height):**
- Three icons centered horizontally, evenly spaced:
  - Left: back arrow (←) in white
  - Center: shutter button — white circle outline (~64px diameter), tap to capture
  - Right: gallery/image icon (landscape photo icon) in white
- No text labels on icons

---

## 7. Photo Review Screen

**Source screenshot:** stop-review.PNG

**Header:** Dark (#1A1A1A) with back arrow left, title "Pictures (1)" centered in white bold (~18px) — count in parentheses updates dynamically

**Content area (white background):**
- Photo thumbnail grid — thumbnails approximately square (~140x140px), arranged in rows
- Each thumbnail: rounded corners (~4px), red "×" delete button badge at top-right corner (~24px red circle with white ×)
- Sequence number badge at bottom-left of thumbnail: small black circle with white number (e.g., "1")
- Large empty white space below thumbnails (remaining content area)

**Bottom button row (pinned to bottom):**
- Left button: "Add Another" — outlined style, green text, green border, white background, camera icon at left, ~48px height, ~48% width
- Right button: "Submit" — green (#288F00) filled, white text, checkmark icon at left, ~48px height, ~48% width
- ~8px gap between buttons, ~16px side padding

---

## 8. Route Complete Screen

**Source screenshot:** route-complete.PNG

**Header:** Dark (#1A1A1A), back arrow left, route ID + dropdown centered (e.g., "R26_35848 ▾"), map-pin icon right

**Content area (white background, centered):**
- Large celebration graphic: party popper emoji / 3D illustration centered horizontally (~160px), colorful confetti illustrated throughout the content area
- Below graphic: "CONGRATS!" in very large bold dark text (~36px), centered
- Below title: "Your route is now completed" in regular-weight dark text (~16px), centered
- Below subtitle: "Back to Home" — outlined button, rounded-rectangle pill (~48px height, ~180px width), green text, white background, green border — centered horizontally

**Vertical spacing:**
- Graphic takes approximately the top 55% of the white content area
- "CONGRATS!" sits ~24px below the graphic
- Subtitle sits ~8px below the title
- "Back to Home" button sits ~24px below subtitle

---

## 9. Common Spacing & Density Notes

| Element | Value |
|---|---|
| App header height | ~56px (dark #1A1A1A) |
| Status bar height | ~44px (iOS, sits above app header) |
| Tab bar height (below header) | ~44px |
| Green active tab underline | ~3px thick, full label width |
| Route group header height | ~40px |
| Order card padding (horizontal) | ~16px |
| Order card padding (vertical) | ~12px |
| Between order cards in a group | ~8px |
| Between route groups | ~16px |
| "Show Completed Routes" row height | ~48px |
| Stop card time text size | ~24px bold |
| Stop card label text size (e.g., "Pickup by:") | ~12px gray |
| Stop card facility name size | ~14px bold white |
| Navigate button diameter | ~44px |
| "GO HERE NOW" / primary CTA height | ~56px |
| "I'M DONE" button height | ~56px |
| Confirm/Decline button height (offer screen) | ~48px |
| Section label text size | ~15px bold white |
| Section body/description text size | ~13px gray |
| Card border-radius (task panel, special instructions) | ~8-12px |
| Bottom button row side padding | ~16px |

---

## 10. Color Usage in Commander App

| Context | Color | Hex |
|---|---|---|
| App header background | Near-black | `#1A1A1A` |
| Active stop screen background | Near-black | `#1A1A1A` |
| Route group header background | Black | `#000000` |
| Dark card / section background | Dark gray | `#2A2A2A` |
| Primary CTA button (GO HERE NOW, CONFIRM, Submit) | Airspace Green | `#288F00` |
| Active tab underline | Airspace Green | `#288F00` |
| Navigate circular button | Airspace Green | `#288F00` |
| Call Ops / Call PoC / Photo action buttons | Airspace Green | `#288F00` |
| "In Progress" status pill background | Airspace Green | `#288F00` |
| Special Instructions label text | Airspace Green | `#288F00` |
| Earnings text on offer screen | Airspace Green | `#288F00` |
| "Add Another" / "Back to Home" button text + border | Airspace Green | `#288F00` |
| DEMO badge background | Airspace Green | `#288F00` |
| Primary text on dark backgrounds | White | `#FFFFFF` |
| Tab labels (all states) | White | `#FFFFFF` |
| App header title | White | `#FFFFFF` |
| Secondary text on dark backgrounds | Medium gray | `#9EA0AC` |
| Order card background | White | `#FFFFFF` |
| Task panel / photo review background | White | `#FFFFFF` |
| Task panel header text | Dark | `#22242A` |
| Task counter text | Dark | `#22242A` |
| "I'M DONE" button background | Dark gray | `#333333` |
| "Required" badge background | Amber/orange | `#F59E0B` |
| Delete photo badge background | Red | `#EF4444` |
| "DECLINE" button background | White | `#FFFFFF` |
| "DECLINE" button border + text | Dark | `#22242A` |
| Vertical divider in stop card | Light gray | `#CFD2DC` |
| Drop-off icon circle (filled) | Near-black | `#1A1A1A` |
| Pickup icon circle (outlined) | Light gray outline | `#9EA0AC` |
