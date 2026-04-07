# Data Models Reference

This file defines the entity shapes Claude should use when generating mock data for prototypes. Using consistent, realistic data shapes makes prototypes feel like the real product.

---

## Shipment / Order

Compiled from `route-optimizer-types.ts` (prototype layer) and the real API response shapes observed in `mapService.ts` and `controlTowerService.js`.

```typescript
interface Order {
  id: string;                    // Display ID: "ORD-001" format
  tracking_id: string;           // Alphanumeric: "AT2D92J39X"
  commodity: string;             // e.g. "Surgical Kit" — see commodity list below
  priority: 'standard' | 'urgent' | 'stat';
  status: OrderStatus;           // See status values below
  pieces: number;                // Number of physical items, typically 1–4

  // Timestamps — always use relative helpers, never hardcode dates
  created_at: string;            // ISO 8601 — when order was placed
  quoted_pickup_time: string;    // ISO 8601 — SLA pickup window
  quoted_delivery_time: string;  // ISO 8601 — SLA delivery deadline (the "due by")
  pickup_time?: string;          // ISO 8601 — actual pickup (null until picked up)
  delivery_time?: string;        // ISO 8601 — actual delivery (null until delivered)

  // Pickup location
  pickup: {
    company: string;             // Facility/company name
    street: string;              // Street address
    city: string;
    state: string;               // 2-letter abbreviation
    zip?: string;
    lat: number;
    lng: number;
    contact_name?: string;
    contact_phone?: string;
  };

  // Delivery location
  delivery: {
    company: string;
    street: string;
    city: string;
    state: string;
    zip?: string;
    lat: number;
    lng: number;
    contact_name?: string;
    contact_phone?: string;
  };

  // Customer / company info
  customer_name?: string;        // Individual who placed the order
  company_name?: string;         // e.g. "Scripps Health System"
  reference_number?: string;     // Customer's internal PO or reference
  special_instructions?: string; // Free-text notes for pickup/delivery
}
```

### Status Values

| Status | Display Label | Color |
|---|---|---|
| `available_for_pickup` | Available for Pickup | blue |
| `en_route_to_pickup` | En Route to Pickup | blue |
| `arrived_at_pickup` | Arrived at Pickup | blue |
| `picked_up` | Picked Up | indigo |
| `en_route_to_delivery` | En Route to Delivery | purple |
| `arrived_at_delivery` | Arrived at Delivery | purple |
| `delivered` | Delivered | green |
| `cancelled` | Cancelled | gray |
| `exception` | Exception | red |

### Priority Values

| Priority | Description | Typical Time Window |
|---|---|---|
| `standard` | Routine medical supplies, no hard deadline pressure | 4–8 hours |
| `urgent` | Time-sensitive but not life-critical | 2–4 hours |
| `stat` | Life-critical, organ/specimen transport | Under 2 hours |

### Commodity Examples

Use these values — they match what dispatchers actually see:

- `Surgical Kit`
- `Tissue Sample`
- `Medical Device`
- `Medical Specimen`
- `Organ Transport`
- `Medical Devices`
- `Pharmaceutical`
- `Blood Products`

### Example Order Object

```typescript
const now = new Date();
const hoursFromNow = (h: number) => new Date(now.getTime() + h * 3600000).toISOString();
const hoursAgo = (h: number) => new Date(now.getTime() - h * 3600000).toISOString();

const exampleOrder: Order = {
  id: 'ORD-001',
  tracking_id: 'AT2D92J39X',
  commodity: 'Surgical Kit',
  priority: 'urgent',
  status: 'en_route_to_pickup',
  pieces: 2,
  created_at: hoursAgo(1),
  quoted_pickup_time: hoursFromNow(0.5),
  quoted_delivery_time: hoursFromNow(2.5),
  pickup: {
    company: 'Airspace Warehouse',
    street: '8885 Rio San Diego Dr',
    city: 'San Diego',
    state: 'CA',
    zip: '92108',
    lat: 32.7601,
    lng: -117.1526,
  },
  delivery: {
    company: 'Scripps Memorial Hospital',
    street: '9888 Genesee Ave',
    city: 'La Jolla',
    state: 'CA',
    zip: '92037',
    lat: 32.8710,
    lng: -117.2107,
  },
  company_name: 'Scripps Health',
  reference_number: 'PO-98234',
};
```

---

## Driver

Compiled from `MapDriver` in `mapService.ts`, the flat prototype model in `driverService.js`, and the mock data in `drivers-mockData.js` and `map-view-mockDrivers.ts`.

Two shapes exist depending on context:

**Map/Dispatch context** (real API shape — used in map views, control tower):

```typescript
interface MapDriver {
  id: number;                          // Numeric API ID
  name: string;                        // Full name: "Marcus Rivera"
  first_name: string;
  last_name: string;
  driver_type: DriverType;             // See driver type values below
  app_status: 'available' | 'unavailable' | 'on_job';
  vehicle_types: string[];             // e.g. ["car"], ["suv"], ["van"]
  tag_list: string[];                  // e.g. ["San Diego Morning", "Medical"]
  location: {
    latitude: number;
    longitude: number;
    updated_at?: string;               // ISO 8601 — when GPS last updated
  } | null;                            // null if driver has no location fix
  active_jobs_count?: number;          // How many jobs currently assigned
}
```

**Fleet Manager / Driver Management context** (richer prototype model):

```typescript
interface Driver {
  id: string;                          // "drv-001" format
  _apiId?: number;                     // Numeric API ID if backed by real API
  firstName: string;
  lastName: string;
  phone: string;                       // Formatted: "(619) 555-0167"
  email: string;
  source: 'preferred' | 'airspace_assigned' | 'w2';  // How driver was added
  status: 'active' | 'inactive';       // Whether driver is currently working
  tags: string[];                      // Capability/region tags — see tag list below
  vehicle: {
    type: VehicleType;
    licensePlate: string;              // e.g. "8ABC123"
  };
  rating: number;                      // 1.0–5.0, typically 4.3–4.9
  completedDeliveries: number;         // Lifetime delivery count
  lastActiveDate: string;              // "YYYY-MM-DD"
  addedBy: string;                     // "Airspace System", "Airspace Dispatch", or user name
  region: string;                      // See region list below
}
```

### App Status Values

| Status | Meaning |
|---|---|
| `available` | Driver is online and ready for assignment |
| `unavailable` | Driver is offline or not accepting jobs |
| `on_job` | Driver has one or more active jobs |

### Driver Type Values

| Type | Description |
|---|---|
| `commander` | Airspace's primary driver network (the Commander app) |
| `copilot` | Secondary Airspace driver type |
| `agent` | Third-party agent (no app) |
| `agent_driver` | Agent who also drives |
| `economy_driver` | Lower-cost driver tier |

### Source Values (Fleet Manager)

| Source | Display Label | Description |
|---|---|---|
| `preferred` | Preferred | Customer's approved driver list |
| `airspace_assigned` | Airspace | Assigned by Airspace dispatch |
| `w2` | W2 Employee | Customer's own employed drivers |

### Tag Examples

```
'Surgical Kits', 'Bay Area', 'Overnight Available', 'CDL',
'Temperature Sensitive', 'Priority', 'Organ Transport', 'Same Day',
'Los Angeles', 'San Diego', 'North County', 'Medical', 'Oceanside',
'San Diego Morning', 'San Diego Evening'
```

### Vehicle Types

`Sedan`, `SUV`, `Van`, `Sprinter Van`, `Box Truck`

### Region Examples

`San Francisco Bay Area`, `Los Angeles Metro`, `San Diego County`,
`Sacramento Valley`, `Central Coast`, `Inland Empire`, `Orange County`

### Example Driver Objects

```typescript
// Map/dispatch context (MapDriver shape)
const mapDriver: MapDriver = {
  id: 1001,
  name: 'Marcus Rivera',
  first_name: 'Marcus',
  last_name: 'Rivera',
  driver_type: 'commander',
  app_status: 'available',
  vehicle_types: ['car'],
  tag_list: ['San Diego Morning', 'Medical'],
  location: { latitude: 33.1581, longitude: -117.3506 },
  active_jobs_count: 0,
};

// Fleet Manager context (rich Driver shape)
const fleetDriver: Driver = {
  id: 'drv-001',
  firstName: 'Marcus',
  lastName: 'Chen',
  phone: '(415) 555-0142',
  email: 'marcus.chen@fastcourier.com',
  source: 'preferred',
  status: 'active',
  tags: ['Surgical Kits', 'Bay Area', 'Temperature Sensitive'],
  vehicle: { type: 'Sprinter Van', licensePlate: '8ABC123' },
  rating: 4.9,
  completedDeliveries: 342,
  lastActiveDate: '2026-02-09',
  addedBy: 'Airspace System',
  region: 'San Francisco Bay Area',
};
```

---

## Route / Driving Segment

From `RouteDetails`, `RouteStop`, and `RouteJob` in `mapService.ts`, with real examples from `mockRouteData.ts`.

```typescript
interface RouteDetails {
  polyline: { points: string } | null;  // Encoded Google polyline string; null if no route yet
  stops: RouteStop[];                   // Ordered list of pickup/dropoff stops
  jobs?: RouteJob[];                    // One job per order (covers pickup + delivery pair)
}
```

### Route Stop

```typescript
interface RouteStop {
  type: 'pickup' | 'dropoff';   // Note: API uses "dropoff" not "delivery"
  sort: number;                  // 1-based position in the route sequence
  status: RouteStopStatus;       // 'pending' | 'en_route' | 'completed'
  order_id?: number;             // Links stop to a specific order
  address: {
    company?: string;            // Facility name, e.g. "Scripps Memorial Hospital"
    airport_name?: string;       // Populated for airport pickups/dropoffs
    name?: string;               // Fallback display name
    street?: string;             // Street address
    city?: string;
    state?: string;
    lat: number;                 // Required for map rendering
    lng: number;
  };
}
```

### Route Job

```typescript
interface RouteJob {
  id: number;                          // Job ID (different from order ID)
  order_id: number;                    // The order this job fulfills
  status: string;                      // Mirrors order status values
  quoted_pickup_time?: string;         // ISO 8601 SLA
  quoted_delivery_time?: string;       // ISO 8601 SLA
  pickup_time?: string;                // ISO 8601 actual (null until done)
  delivery_time?: string;              // ISO 8601 actual (null until done)
  eta?: string | null;                 // ISO 8601 live ETA from routing engine
  distance_miles?: number;             // Leg distance
  hub_directionality?: string;         // "inbound" | "outbound" | "hub_to_hub"
  start_address?: {                    // Simplified pickup address for display
    company?: string;
    airport_name?: string;
    street?: string;
    city?: string;
    state?: string;
  };
  end_address?: {                      // Simplified delivery address for display
    company?: string;
    airport_name?: string;
    street?: string;
    city?: string;
    state?: string;
  };
}
```

### Route Stop Status Values

| Status | Meaning |
|---|---|
| `pending` | Stop not yet reached |
| `en_route` | Driver is heading to this stop now |
| `completed` | Stop finished (pickup done or delivery done) |

---

## Control Tower / Dispatch

From `controlTowerService.js` — the `/api/asap/driver_management/jobs` endpoint response.

```typescript
interface ControlTowerResponse {
  segments: DrivingSegment[];          // Active driving segments (jobs in progress)
  drivers: MapDriver[];                // All drivers with current status
  company_subtree_ids: number[];       // Company hierarchy IDs
  preferred_driver_ids: number[];      // IDs of preferred/approved drivers
  unassigned_jobs_count: number;       // Jobs waiting for a driver
  assigned_jobs_count: number;         // Jobs currently being worked
  drivers_count: number;               // Total active driver count
  exceeds_max_jobs: boolean;           // Warning flag: too many jobs for current drivers
}
```

Use these counts for realistic dashboard states:

```typescript
// Busy morning scenario
{ unassigned_jobs_count: 12, assigned_jobs_count: 28, drivers_count: 18, exceeds_max_jobs: false }

// Understaffed scenario
{ unassigned_jobs_count: 25, assigned_jobs_count: 15, drivers_count: 10, exceeds_max_jobs: true }

// Quiet period
{ unassigned_jobs_count: 3, assigned_jobs_count: 7, drivers_count: 12, exceeds_max_jobs: false }
```

---

## Address Book Entry

Used for saved pickup/delivery locations in customer accounts.

```typescript
interface AddressBookEntry {
  id: string;                          // "addr-001"
  company_name: string;                // Facility name
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;                     // "US"
  lat: number;
  lng: number;
  contact_name?: string;               // Primary contact at this location
  contact_phone?: string;              // Formatted: "(619) 555-0100"
  special_instructions?: string;       // e.g. "Use loading dock B, call on arrival"
  is_default_pickup?: boolean;
  is_default_delivery?: boolean;
}
```

---

## Quick Quote

Used in ASAP order placement flow before a full order is committed.

```typescript
interface QuickQuote {
  id: string;                          // "QQ-8823"
  origin: {
    company: string;
    city: string;
    state: string;
    lat: number;
    lng: number;
  };
  destination: {
    company: string;
    city: string;
    state: string;
    lat: number;
    lng: number;
  };
  service_level: 'standard' | 'urgent' | 'stat';
  estimated_price: number;             // USD, e.g. 145.00
  estimated_transit_minutes: number;   // Drive time estimate
  pieces: number;
  commodity: string;
  expires_at: string;                  // ISO 8601 — quotes expire after 15 minutes
}
```

---

## Route Optimization (AI Dispatcher)

From `route-optimizer-types.ts` — used in the AI route optimizer / Airspace Intelligence surfaces.

```typescript
interface ProposedRoute {
  id: string;                          // "route-001"
  driverId: string;                    // Links to a Driver
  stops: RouteStop[];                  // Ordered stops for this driver's run
  estimatedDurationMinutes: number;    // Total drive time
  estimatedMiles: number;
  reasoning: string[];                 // Human-readable AI justification bullets
}

interface OptimizationResult {
  routes: ProposedRoute[];
  summary: {
    totalStops: number;
    totalMiles: number;
    projectedOnTimeRate: number;       // 0.0–1.0, e.g. 0.94 = 94%
    estimatedTimeSavedMinutes: number; // vs. naive assignment
  };
  thinkingMessages: string[];          // Streamed "thinking" text from the AI
}
```

### Route Feedback / Edit Reason Tags

When dispatchers modify AI-proposed routes, capture the reason:

| Tag | Display Label |
|---|---|
| `closer` | Closer to pickup |
| `vehicle_fit` | Better vehicle fit |
| `driver_preference` | Driver preference |
| `schedule` | Schedule conflict |
| `area_knowledge` | Knows the area |
| `workload` | Balance workload |

---

## Mock Data Conventions

### Locations

Use real healthcare facilities. Default markets:

**San Diego / North County CA:**
- Scripps Memorial Hospital — 9888 Genesee Ave, La Jolla, CA (32.8710, -117.2107)
- Scripps Memorial Hospital Encinitas — 354 Santa Fe Dr, Encinitas, CA (33.0489, -117.2610)
- Tri-City Medical Center — 4002 Vista Way, Oceanside, CA (33.2148, -117.3258)
- Palomar Medical Center — 2185 Citracado Pkwy, Escondido, CA (33.1346, -117.0883)
- UC San Diego Medical Center — 9300 Campus Point Dr, La Jolla, CA (32.8801, -117.2340)
- Sharp Memorial Hospital — 7901 Frost St, San Diego, CA (32.8010, -117.1542)
- Rady Children's Hospital — 3020 Children's Way, San Diego, CA (32.7984, -117.1536)
- Scripps Mercy Hospital — 4077 Fifth Ave, San Diego (Hillcrest), CA (32.7502, -117.1614)
- Airspace Warehouse — San Diego hub, use (32.7601, -117.1526)

**Miami / South Florida:**
- Coral Gables Hospital — Coral Gables, FL
- Jackson Memorial Hospital / Lab — Miami, FL
- Mercy Hospital — Miami, FL
- Baptist Hospital — Miami, FL
- Hialeah Hospital — Hialeah, FL
- Doctors Hospital — Coral Gables, FL
- Airspace Warehouse — Miami, FL hub

### Timestamps — Always Use Relative Helpers

Never hardcode dates. Always generate timestamps relative to `new Date()`:

```typescript
const now = new Date();
const hoursFromNow = (h: number) =>
  new Date(now.getTime() + h * 60 * 60 * 1000).toISOString();
const hoursAgo = (h: number) =>
  new Date(now.getTime() - h * 60 * 60 * 1000).toISOString();
const minutesFromNow = (m: number) =>
  new Date(now.getTime() + m * 60 * 1000).toISOString();

// Usage
quoted_pickup_time: hoursFromNow(0.5),    // 30 min from now
quoted_delivery_time: hoursFromNow(2),     // 2 hrs from now
created_at: hoursAgo(1),                   // placed 1 hour ago
```

### ID Formats

| Entity | Format | Example |
|---|---|---|
| Order (display) | `ORD-NNN` | `ORD-042` |
| Order (numeric API) | integer | `90001` |
| Tracking ID | alphanumeric | `AT2D92J39X` |
| Driver (prototype) | `drv-NNN` | `drv-007` |
| Driver (numeric API) | integer | `5152145` |
| Job | integer | `80001` |
| Address | `addr-NNN` | `addr-003` |
| Route | `route-NNN` | `route-001` |
| Quote | `QQ-NNNN` | `QQ-8823` |

### Driver Names

Use diverse, realistic names. Reference names from mock data:
Marcus Rivera, Sarah Chen, James Okafor, Lisa Patel, David Kim, Ana Morales, Marcus Chen, Sarah Johnson, David Okafor, Lisa Patel, James Rivera, Michael Thompson, Amanda Garcia, Robert Kim, Jennifer Williams, Daniel Martinez, Carlos Mendoza, Emily Nguyen, Kevin Brooks, Rachel Hoffman, Anthony Wright.

### Airspace Warehouse

Always include "Airspace Warehouse" as a common hub location. It appears as both a pickup origin and delivery destination — it is the regional distribution hub between Airspace and its customers.
