# ASAP API Catalog

Complete reference for all `/api/asap/` endpoints in PackageTracker.
Sourced from `config/routes.rb` and controller analysis (Feb 2026).

**Auth:** `Authorization: Token token=<key>` + `Airspace-Company-Context: <company_id>` headers

---

## Quick Reference for Prototyping

| Priority | Endpoint | Why |
|----------|----------|-----|
| Essential | `GET /driver_management/jobs` | Core dispatch data — segments + drivers |
| Essential | `GET /driver_management/driver_tags` | Filter dropdown values |
| Essential | `GET /companies/:id/map_drivers` | Drivers with map positions |
| Useful | `GET /driver_management/companies` | Company filter |
| Useful | `GET /driver_management/airports` | Airport filter |
| Useful | `GET /driver_management/driver_types` | Driver type filter |
| Useful | `GET /driver_management/preferred_drivers` | Driver list for cards |
| Useful | `GET /companies/:id/map_drivers/locations` | Real-time GPS pings |
| Useful | `GET /orders` | Order list with filtering |
| Useful | `GET /tracking/:guid` | Order tracking details |
| Nice to have | `POST /driver_management/assign_drivers` | Interactive assignment |
| Nice to have | `GET /address_books/autocomplete` | Address search |

---

## 1. Orders (Core)

Base: `/api/asap/orders`

### GET /orders
List orders with filtering and pagination.
- **Params:** Filtering, sort, pagination params
- **Returns:** Decorated order collection

### POST /orders
Create a new order.
- **Returns:** Created order payload

### GET /orders/:id
Show single order with full details.
- **Returns:** Full order payload with `OrderShowDecorator`

### PATCH /orders/:id
Update an existing order.

### POST /orders/builder
Create an order via the builder flow.

---

## 2. Confirmation Workflow

Base: `/api/asap/confirmation`

The confirmation namespace handles order confirmation — a multi-step process where customers finalize pending orders. All endpoints enforce pending order status.

### PATCH /confirmation/orders/:id
Update a pending order during confirmation.
- **Params:** `updated_delivery_time`, `should_hold_at_airlines`, `pickup_type`, `pickup_time`

### POST /confirmation/orders/:id/confirm
Confirm the order (transitions from pending to customer_completed).
- **Side effects:** Updates all linked siblings, dispatches task events, triggers status transitions via `MasterOrderUpdater`

### POST /confirmation/orders/:id/stale
Check if the order data is stale (needs refresh).

### POST /confirmation/orders/:id/pieces
Create/update pieces on a pending order.
- **Params:** Piece details (dimensions, weight, dangerous goods, etc.)
- **Side effects:** Rebuilds piece collection, adjusts DG compliance, reconciles pickup time, updates vehicle type

### POST /confirmation/orders/:id/documents
Upload documents to a pending order.

### POST /confirmation/orders/:id/external_references
Add external reference numbers.

### GET /confirmation/orders/:id/external_references
List external references.

### DELETE /confirmation/orders/:id/external_references/:ref_id
Remove an external reference.

### POST /confirmation/orders/:id/linked_orders
Link orders together (multistop).
- Uses `MasterOrders::LinkOrderService`

### DELETE /confirmation/orders/:id/linked_orders
Unlink orders.
- Uses `MasterOrders::DecrementMultistopPositionsService`

### PATCH /confirmation/orders/:id/multistop_position
Reorder multistop positions.
- Uses `OrderMultistopPositionService`

### POST /confirmation/orders/:id/order_custom_attribute_values
Set custom attribute values on the order.

### PATCH /confirmation/orders/:id/address_custom_attribute_values
Update custom attributes on addresses.

### POST /confirmation/orders/:id/order_viability_trackers
Create viability tracker entry.
- **Feature flag:** `viability_tracker-AT-19467`
- **Params:** `id`, `name`, `occurred_at`, `duration`, `company_viability_tracker_id`

### GET /confirmation/orders/:id/vertical_commodities
Get commodity options for the company's vertical.

### POST /confirmation/orders/:id/quick_quotes
Confirm a quick quote.
- Uses `QuickQuotes::ConfirmQuote` service

### PATCH /confirmation/address/:id
Update pickup or delivery address during confirmation.
- Uses `AddressEffects::Manager` for side effects

### POST /confirmation/orders/route
Assign a route from Albatross routing engine.
- Uses `AlbatrossRoute.from_parsed_response` + `Api::Asap::RouteAssigner`

### GET /confirmation/orders/route/filter_options
Get route filter options.

---

## 3. Edit (Will-Call Orders)

Base: `/api/asap/edit`

Only available for will-call orders. Enforced via `require_will_call` before_action.

### PATCH /edit/address/:id
Update address on a will-call order.
- Validates delivery route segment status before allowing changes

### POST /edit/orders/:id/linked_orders
Link will-call orders.

### DELETE /edit/orders/:id/linked_orders
Unlink will-call orders.

### PATCH /edit/orders/:id/multistop_position
Reorder multistop positions on will-call orders.

---

## 4. Driver Management (Control Tower)

Base: `/api/asap/driver_management`

The dispatch/Control Tower API. Powers the main operational view.

### Discovery & Filtering

#### GET /driver_management/companies
Fetches companies (excluding current user's) for filtering.
- **Params:** `filter` (optional search term)
- **Returns:** `{ companies: [{ id, name, ... }] }` (max 15)

#### GET /driver_management/drivers
Search drivers for current user's accessible companies.
- **Params:** `filter` (name/ID search), `driver_ids[]`, `limit` (default 50)
- **Returns:** `{ drivers: [{ id, name, ... }] }`

#### GET /driver_management/driver_types
Available driver type options.
- **Returns:** `{ driver_types: ["commander", "copilot", "agent", "agent_driver", "economy_driver"] }`

#### GET /driver_management/airports
Search airports by IATA code.
- **Params:** `filter` (IATA code search)
- **Returns:** `{ airports: [{ iata_code, address: {...} }] }` (max 15)

#### GET /driver_management/driver_tags
Driver tags for filtering.
- **Params:** `filter` (optional text filter)
- **Returns:** `{ driver_tags: ["tag1", "tag2", ...] }`

#### GET /driver_management/preferred_drivers
Paginated preferred drivers for specified companies.
- **Params:** `company_ids[]`, `page`, `per_page` (default 100)
- **Returns:**
```json
{
  "drivers": [{
    "id": 5152145,
    "app_status": "available" | "unavailable",
    "phone": { "country_code": "1", "number": "9415875244" },
    "vehicle_types": ["car"],
    "user": { "email": "...", "first_name": "...", "last_name": "..." },
    "driver_type": "commander" | "agent_driver",
    "tag_list": ["San Diego Morning"]
  }],
  "meta": { "total_count": 10 }
}
```
**Note:** Rating, completed deliveries count, region/airports, and last active date are NOT in this response.

### Core Data

#### GET /driver_management/jobs
The primary dispatch endpoint. Returns assigned + unassigned driving segments and active drivers.
- **Params:** `company_ids[]` (defaults to current company), `unassigned_query`, `assigned_query`, `debug` (enables stats)
- **Returns:**
```json
{
  "segments": [/* decorated driving segments */],
  "drivers": [/* decorated active drivers */],
  "company_subtree_ids": [123, 456],
  "preferred_driver_ids": [789, 101],
  "unassigned_jobs_count": 25,
  "assigned_jobs_count": 15,
  "drivers_count": 10,
  "exceeds_max_jobs": false
}
```
**Limits:** Max 200 jobs by default.

### Assignment Operations

#### POST /driver_management/assign_drivers
Assign a driver to one or more driving segments.
- **Params:** `driver_id`, `segment_ids[]`, `route_stop_positions[]` (optional: `delivery_route_segment_id`, `stop_type`, `position`)
- **Returns:** `{ batch_id: "uuid" }` (if batch) or `{}` (success)
- **Side effects:** Unassigns existing driver if segment already assigned; notifies routes app.

#### POST /driver_management/unassign_drivers
Unassign drivers from segments.
- **Params:** `segment_ids[]`
- **Returns:** `{ batch_id: "uuid" }` (if batch >5 segments) or `{}`

#### POST /driver_management/solicit_drivers
Initiate on-demand driver solicitation via Solicitor service.
- **Params:** `segment_id`
- **Returns:** `{ soliciting: true }` or `{ errors: [...] }`

### Order Operations

#### PUT /driver_management/orders
Bulk update pickup and delivery times.
- **Params:** `orders: [{ id, driving_segment_id, quoted_pickup_time, quoted_delivery_time }]`
- **Returns:** `{ segments: [/* updated segments */] }`
- **Validation:** Pickup time must be before delivery time.

#### POST /driver_management/cancel_orders
Cancel an order (if not in progress).
- **Params:** `order_id`, `order: { event_note: "reason" }`
- **Returns:** `{}` or `{ errors: "Order is already in progress" }`

#### POST /driver_management/cancel_orders/undo_cancel
Restore a previously cancelled order.
- **Params:** `order_id`
- **Returns:** `{}`

#### POST /driver_management/deliver_orders
Mark an order as delivered with proof of delivery.
- **Params:** `deliver_orders: { order_id, delivered_at }`
- **Returns:** `{}`

#### PUT /driver_management/reactivate_orders/:id
Reactivate a cancelled or completed order.
- **Params:** `reactivate_order: { order_status, segment_id }`
- **Returns:** `{ message: "Order reactivated successfully" }`

### Scheduling

#### POST /driver_management/push_to_next_day
Reschedule pickup or delivery to the next day.
- **Params:** `driving_segment_id`, `stop_type` ("start"|"end"), `include_pickup` (only for "end")
- **Returns:** `{ segments: [/* updated */] }`

#### POST /driver_management/do_today
Move a future-scheduled order to today.
- **Params:** `driving_segment_id`, `stop_type` ("start"|"end")
- **Returns:** `{ segments: [/* updated */] }`

### Route Management

#### POST /driver_management/route_optimization
Optimize routes using VRP solver (via Solicitor service).
- **Params:** `driver_ids[]`, `segment_ids[]`
- **Returns:** Optimized route data.
- **Limits:** Configurable max orders/drivers via env vars.

#### PUT /driver_management/:active_driver_id/route_stop_positions *(deprecated — RR-790)*
Update stop order in a driver's route.
- **Params:** `route_stop_positions: [{ delivery_route_segment_id, stop_type, position }]`
- **Returns:** `{ message, route_stop_positions: [...] }`

#### POST /driver_management/:active_driver_id/route_details *(deprecated — RR-490)*
Fetch route polylines and stops.
- **Params:** `segment_ids[]`
- **Returns:** `{ polyline: { points: "encoded" }, stops: [...] }`

#### POST /driver_management/update_routes *(feature-flagged: RR-836-Feels-Fast)*
Batch assign, unassign, and reorder in one transaction.
- **Params:** `assigned_segments[]`, `unassigned_segments[]`, `route_stop_positions[]`
- **Returns:** `{ message: "Routes updated successfully" }`

### Monitoring

#### GET /driver_management/status
Check results of background batch jobs.
- **Params:** `job_id` (single or array)
- **Returns:** `{ job_results: [{ id, results: [{ type, result }] }] }`

---

## 5. Companies & Map

Base: `/api/asap/companies`

### GET /companies
List accessible companies.

### GET /companies/:id
Show company details.

### GET /companies/count
Get company count.

### GET /companies/root
Get root company in hierarchy.

### POST /companies/:company_id/resource_roles
Add a user role to a company.

### POST /companies/:company_id/resource_roles/remove_user
Remove a user role from a company.

### GET /companies/:company_id/map_drivers
Drivers with positions for map display. Used by Map View prototype.
- **Params:** Vehicle type filters, status filters
- **Returns:** Drivers with lat/lng positions, status, vehicle info

### GET /companies/:company_id/map_drivers/locations
Real-time GPS location pings for drivers.
- **Params:** Driver IDs
- **Returns:** Location data points

### POST /companies/:company_id/route_details/:active_driver_id
Fetch route polylines and stops for a driver on the map.
- **Params:** `segment_ids[]`
- **Returns:** `{ polyline: { points: "encoded" }, stops: [...] }`

### GET /companies/:company_id/delivered_jobs
List delivered jobs for a company.

### GET /companies/:company_id/upcoming_jobs
List upcoming jobs for a company.

---

## 6. Address Books

Base: `/api/asap/address_books`

### GET /address_books
List address book entries with pagination.

### POST /address_books
Create a new address book entry.

### GET /address_books/:id
Show address book entry.

### PATCH /address_books/:id
Update address book entry.

### DELETE /address_books/:id
Delete address book entry.

### GET /address_books/count
Get total address book entry count.

### GET /address_books/autocomplete
Search address book for autocomplete suggestions. Useful for order entry forms.
- **Params:** Search query
- **Returns:** Matching address entries

### POST /address_books/copy
Copy address book entries (between companies or templates).

### POST /upload_address_book_schedules
Bulk upload address book schedules from file.

---

## 7. Tracking

Base: `/api/asap/tracking`

### GET /tracking
List tracked orders.

### GET /tracking/:guid
Show tracking details for an order by GUID.

### GET /tracking/:guid/location
Get live location for a tracked order.

### GET /tracking/:guid/quick_quote
Get quick quote associated with a tracked order.

---

## 8. Quick Quotes

Base: `/api/asap/quick_quotes`

### GET /quick_quotes
List quick quotes.

### POST /quick_quotes
Create a new quick quote.

### GET /quick_quotes/:id
Show quick quote details.

### PATCH /quick_quotes/:id
Update a quick quote.

### DELETE /quick_quotes/:id
Delete a quick quote.

### POST /quick_quotes/:id/duplicate
Duplicate an existing quick quote.

---

## 9. Users

Base: `/api/asap/users`

### GET /users
List users for accessible companies.

### POST /users
Create a new user.

### GET /users/:id
Show user details.

### PATCH /users/:id
Update user.

### DELETE /users/:id
Delete user.

### GET /users/:id/roles
Show user's roles.

### PATCH /users/:id/roles
Update user's roles.

---

## 10. Other Resources

### Airports
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/asap/airports` | List/search airports |
| GET | `/api/asap/airports/:id` | Show airport details |

### Frequent Shipments
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/asap/frequent_shipments` | List frequent shipments |
| POST | `/api/asap/frequent_shipments` | Create frequent shipment |
| GET | `/api/asap/frequent_shipments/:id` | Show details |
| PATCH | `/api/asap/frequent_shipments/:id` | Update |
| GET | `/api/asap/frequent_shipments/new` | New shipment form data |
| GET | `/api/asap/frequent_shipments/:id/edit` | Edit form data |

### Piece Libraries
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/asap/piece_libraries` | List piece templates |
| POST | `/api/asap/piece_libraries` | Create piece template |
| GET | `/api/asap/piece_libraries/:id` | Show details |
| PATCH | `/api/asap/piece_libraries/:id` | Update |
| DELETE | `/api/asap/piece_libraries/:id` | Delete |

### Dashboard (Looker Embedding)
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/asap/dashboard/look/:id` | Embed a Looker Look |
| GET | `/api/asap/dashboard/explore/:model/:explore` | Embed a Looker Explore |
| GET | `/api/asap/dashboard/user_dashboard/:id` | Embed a user dashboard |
| GET | `/api/asap/dashboard/lookml_dashboard/:model/:dashboard` | Embed a LookML dashboard |

### Stops
| Method | Path | Description |
|--------|------|-------------|
| PATCH | `/api/asap/stops/:stop_id/addresses/:id` | Update a stop's address |

### Authorization & Preferences
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/asap/authorization` | Get current user's authorization info |
| POST | `/api/asap/authorization` | Create/refresh authorization |
| POST | `/api/asap/user_preferences` | Update user preferences |

### Job Status
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/asap/jobs/status` | Check background job status |

---

## Architecture Notes

### Authentication
All endpoints require:
```
Authorization: Token token=<API_KEY>
Airspace-Company-Context: <COMPANY_ID>
Content-Type: application/json
```

### Multi-Tenant Model
- Companies exist in a hierarchy (parent/child)
- `Company.accessible_by(current_ability, :show)` filters queries
- `company_subtree_ids` in responses indicate accessible scope

### Key Design Patterns
- **Decorator pattern** for responses: `OrderShowDecorator`, `OrderIndexDecorator`, `CommodityDecorator`, etc.
- **Service objects** for business logic: `RouteAssigner`, `ConfirmQuote`, `MasterOrderUpdater`, `LinkOrderService`
- **Effects managers** for side effects: `AddressEffects::Manager`
- **Feature flags** control rollout: `RR-836-Feels-Fast`, `viability_tracker-AT-19467`
- **Batch jobs** for heavy operations: assign/unassign return `batch_id`, poll via `/status`

### External Service Integrations
| Service | Used By | Purpose |
|---------|---------|---------|
| Albatross | Route confirmation | Routing engine — path optimization |
| Solicitor | Driver solicitation, route optimization | Auto-dispatch, VRP solver |
| Carmen | Map locations | Real-time driver GPS |
| Stork | Address management | Geocoding |
