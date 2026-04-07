# Customer Mobile App Surface — Prototype Instructions

Read these files in order before writing code:
1. `docs/prompts/COMMON.md` — shared rules
2. `docs/prompts/COMPONENT_PATTERNS.md` — reusable MUI code snippets
3. `docs/prompts/DATA_MODELS.md` — entity shapes for mock data
4. **This file** — Customer Mobile-specific instructions
5. `docs/prompts/references/CUSTOMER_MOBILE_VISUAL_REFERENCE.md` — annotated descriptions of the customer mobile app

These instructions extend and override COMMON.md for the Customer Mobile surface.

---

## Shell Setup

Use the `MobileShell` component to wrap your prototype. It handles the phone frame, header, and bottom navigation automatically.

```tsx
'use client'

import AirspaceThemeRegistry from '@/components/shells/AirspaceThemeRegistry'
import { MobileShell } from '@/components/shells/mobile'
import mobileTheme from '@/components/shells/mobile/mobileTheme'
import LocalShippingIcon from '@mui/icons-material/LocalShipping'
import InventoryIcon from '@mui/icons-material/Inventory'
import NotificationsIcon from '@mui/icons-material/Notifications'
import PersonIcon from '@mui/icons-material/Person'

export default function PrototypePage() {
  return (
    <AirspaceThemeRegistry theme={mobileTheme}>
      <MobileShell
        headerVariant="white"
        activeTab="track"
        bottomNavItems={[
          { label: 'Track', value: 'track', icon: <LocalShippingIcon /> },
          { label: 'Orders', value: 'orders', icon: <InventoryIcon /> },
          { label: 'Alerts', value: 'alerts', icon: <NotificationsIcon /> },
          { label: 'Account', value: 'account', icon: <PersonIcon /> },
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

White header with subtle shadow (consumer-oriented, lighter feel than the driver app):

```tsx
<Box sx={{ bgcolor: '#ffffff', px: 2, py: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #CFD2DC', flexShrink: 0 }}>
  <Typography sx={{ color: '#288F00', fontWeight: 700, fontSize: 18 }}>Airspace</Typography>
  <IconButton size="small"><NotificationsIcon sx={{ color: '#5D6273' }} /></IconButton>
</Box>
```

---

## Bottom Navigation

> **Note:** `MobileShell` handles bottom navigation automatically via the `bottomNavItems` prop. The code below is for reference or for customizing navigation outside the shell.

```tsx
<BottomNavigation value={activeTab} onChange={(_, v) => setActiveTab(v)} sx={{ borderTop: '1px solid #CFD2DC', flexShrink: 0 }}>
  <BottomNavigationAction label="Track" value="track" icon={<LocalShippingIcon />} />
  <BottomNavigationAction label="Orders" value="orders" icon={<InventoryIcon />} />
  <BottomNavigationAction label="Alerts" value="alerts" icon={<NotificationsIcon />} />
  <BottomNavigationAction label="Account" value="account" icon={<PersonIcon />} />
</BottomNavigation>
```

---

## Design Philosophy

This surface serves **customers** (hospital coordinators, device company staff) — not internal ops users. Apply these principles:

- **Simplicity over density**: show one primary action or status per screen
- **Clear hierarchy**: large status, secondary details, action buttons
- **Reassurance**: customers are anxious about time-critical shipments — show confidence with clear ETAs and status language
- **Minimal friction**: flows should require as few taps as possible

---

## Design System Standards

| Element | Spec |
|---|---|
| Screen title | `<Typography variant="h6" sx={{ fontWeight: 600, color: '#22242A', px: 2, pt: 2 }}>` |
| Status headline | `<Typography variant="h4" sx={{ fontWeight: 700, color: '#288F00' }}>` for positive status |
| ETA display | Large `variant="h5"` with clock icon |
| Cards | `<Paper elevation={1} sx={{ mx: 2, mb: 2, p: 2, borderRadius: 2 }}>` |
| Timeline dots | Filled circle for completed, outlined for upcoming, `#288F00` for active |
| Notification badge | `<Badge badgeContent={3} color="error">` |

---

## Common Patterns

**Shipment Tracking Screen**

Primary view — show a single active shipment with:
- Large status at top: "IN TRANSIT" / "OUT FOR DELIVERY" / "DELIVERED"
- ETA: "Estimated delivery by 3:45 PM"
- Map placeholder (green-tinted box, 200px height)
- Timeline of status events (most recent at top):
  ```
  ● 2:14 PM  Driver picked up package — Carlsbad
  ● 1:52 PM  Package scanned at origin
  ○ Est. 3:45 PM  Delivery to Sharp HealthCare
  ```
- Shipment details accordion: Order ID, Commodity, Temp requirements, Reference #

**Order List Screen**

- Search bar at top
- Filter chips: All / Active / Completed / Cancelled
- Order cards: Order ID, status chip, origin → destination, ETA or delivered time
- Tap to open tracking detail

**Push Notification Mockup**

Show notification banners as a dismissible overlay:
```tsx
<Snackbar open={showNotif} autoHideDuration={4000} anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
  <Alert severity="success" sx={{ width: '100%' }}>
    ASP-10042: Driver is 10 minutes away
  </Alert>
</Snackbar>
```

**Delivery ETA Card**

```
┌─────────────────────────────────┐
│  Delivering to:                 │
│  Sharp HealthCare — OR Suite 4  │
│                                 │
│  ⏱  Arriving in 18 min         │
│     Estimated 3:45 PM           │
│                                 │
│  Marcus Chen · (619) 555-0182   │
│  [Contact Driver]               │
└─────────────────────────────────┘
```

**Proof of Delivery Screen**

- Recipient name field (pre-filled)
- Signature placeholder box with "Tap to sign" prompt
- Photo placeholder
- "Confirm Delivery" button

---

## Touch Optimization

- Same 44px minimum tap target rule as Routes surface
- Full-width primary CTAs
- Avoid multi-column layouts — single column flow on mobile
- Use `Accordion` for secondary details to keep the primary view clean

---

## Persona Notes

- **Customer (hospital coordinator / device company staff)**: Focus on tracking + order list. They want to know where their shipment is and when it will arrive.
- **Executive (customer-side)**: Focus on order history, on-time performance summary, spend by period.
- **All**: Default to shipment tracking + order list.
