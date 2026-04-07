# Shared Prototype Rules (All Surfaces)

These rules apply to EVERY prototype regardless of surface. Read these files in order:

1. **This file** (`COMMON.md`) — shared rules
2. **`COMPONENT_PATTERNS.md`** — MUI code snippets for common UI patterns (tables, cards, forms, etc.)
3. **`DATA_MODELS.md`** — entity shapes and mock data conventions
4. **The surface-specific file** (e.g., `ASAP.md`, `INTERNAL_DASHBOARD.md`)
5. **The visual reference** in `references/` for your surface (e.g., `references/ASAP_VISUAL_REFERENCE.md`)

---

## File Structure

Build your prototype in:
```
src/app/page.tsx                      # Main page (required)
src/prototype/components/             # Feature-specific components
  *.tsx
src/prototype/data/
  mockData.ts                         # All mock data lives here
```

For multi-page prototypes, add routes under `src/app/` using Next.js App Router conventions.

- All files must be TypeScript (`.tsx` for components/pages, `.ts` for data/utilities)
- Every page and component file must have `'use client'` as the first line

---

## Must-Not Rules

- **Do NOT** modify any file under `src/components/shells/` — these are locked shell components
- **Do NOT** install new npm packages — use only what is already in `package.json` (includes `mapbox-gl`, `react-map-gl`, and `recharts`)
- **Do NOT** create API routes or any backend logic
- **Do NOT** use `next/image` — use standard `<img>` tags instead
- **Do NOT** import from paths that do not exist in the repo
- **Always include the Airspace logo** (`/airspace-logo.svg` in the `public/` directory) in the prototype header or nav bar

---

## Interactivity Requirements

Build a minimum of **2–3 interactive views or states**, such as:
- Tab panels (e.g., Overview / Details / History)
- List → Detail drill-down
- Filter/sort controls that visibly change the data
- Step-by-step wizard flows
- Expandable rows or accordion panels
- Modal or drawer for detail/edit views

Use React hooks for all state (`useState`, `useReducer`, `useMemo`). Add realistic transitions between views using MUI `Fade`, `Slide`, or `Collapse` where appropriate.

---

## Component Guidelines

- Use MUI components from `@mui/material` for all UI elements
- Use MUI icons from `@mui/icons-material`
- Use `sx` prop for all custom styling (no inline `style` objects, no external CSS files)
- Use MUI `Grid` (v2 API: `<Grid container>` / `<Grid size={...}>`) for layouts
- Use MUI `Stack` for simple linear layouts
- Use MUI `Chip` for status badges
- Use MUI `DataGrid` from `@mui/x-data-grid` only if already in package.json — otherwise use MUI `Table`

---

## Mock Data Conventions

All mock data lives in `data/mockData.ts`. No hardcoded data in component files.

**IMPORTANT:** Read `docs/prompts/DATA_MODELS.md` for complete entity shapes, status values, and field definitions. Use those interfaces as your data model — do not invent new field names or status values.

### Healthcare Vertical
- Hospital names: Scripps Memorial Hospital, Sharp HealthCare, UCSD Medical Center, Cedars-Sinai Medical Center, Hoag Hospital, Providence Saint John's, Stanford Health Care
- Commodities: surgical kit, implant case, tissue sample, organ transport, blood product, diagnostic reagent, sterile instrument tray, bone graft, cardiac device
- Handling: temperature-sensitive (2–8°C), time-critical (organ SLA ≤4h), chain-of-custody required
- Urgency levels: STAT, Urgent, Routine

### Semiconductor Vertical
- Customer names: TSMC, GlobalFoundries, ON Semiconductor, Skyworks Solutions, Broadcom
- Commodities: wafer shipment, photomask set, test equipment, cleanroom supplies, reticle transport
- Handling: vibration-sensitive, ESD-protected, Class 1000 cleanroom compliance
- Urgency: Hot Lot, Rush, Standard

### General Vertical
- Standard logistics: freight, parts, equipment, samples
- Standard urgency: Rush, Priority, Standard

### Cities / Geography
Use realistic US locations:
- Southern California: Carlsbad, San Diego, Chula Vista, Escondido, Temecula, Los Angeles, Irvine, Anaheim
- Other US: Phoenix AZ, Dallas TX, Chicago IL, Atlanta GA, Nashville TN, Denver CO, Seattle WA, Boston MA, New York NY

### Timestamps
Compute all timestamps relative to `new Date()` — never hardcode dates or times.
```ts
const now = new Date();
const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
const inTwoHours = new Date(now.getTime() + 2 * 60 * 60 * 1000);
```

### People
Use realistic driver/operator names: Marcus Chen, Sarah Rodriguez, James Thompson, Priya Patel, David Okafor, Elena Vasquez, Kevin Park, Amara Williams, Luis Moreno, Chloe Martin.

### IDs
Use short human-readable IDs: `ASP-10042`, `ORD-9981`, `DRV-204`, `FLT-AA2291`.

---

## Persona Guidance

Build content appropriate for the target persona:

| Persona | Focus |
|---|---|
| `dispatcher` | Order management, assignment workflows, status tracking, driver assignment, timeline views |
| `operator` | Real-time monitoring, exception handling, alert management, 24/7 dashboards |
| `driver` | Route info, step-by-step pickup/delivery flows, status updates, navigation prompts |
| `executive` | KPIs, ROI metrics, high-level summary dashboards, trend charts, period-over-period comparisons |
| `partner` | Agent operations, capacity management, performance tracking, job acceptance/decline |
| `all` | Build for the most common use case inferred from the idea description |

---

## Design Tokens

These are the official Airspace design tokens. Apply these consistently. Do not invent off-brand colors. For the Quiet Command (greenfield/dark) token set, see `docs/prompts/GREENFIELD_DESIGN_SYSTEM.md`.

| Token | Value |
|---|---|
| Primary green | `#288F00` |
| Light green (active/selected) | `#61B212` |
| Dark green (hover) | `#006808` |
| Text primary | `#22242A` |
| Text secondary | `#5D6273` |
| Background default | `#ffffff` |
| Divider | `#CFD2DC` |
| Warning amber | `#F59E0B` |
| Error red | `#EF4444` |
| Info blue | `#3B82F6` |
| Font family | `Ubuntu, sans-serif` |

Status chip colors:
- Delivered / Complete / Active: `#288F00` background, white text
- In Transit / In Progress: `#3B82F6` background, white text
- At Risk / Warning: `#F59E0B` background, white text
- Failed / Delayed / Cancelled: `#EF4444` background, white text
- Pending / Unassigned: `#5D6273` background, white text

---

## Build Verification

After generating all files, run:
```bash
npm run build
```
Fix any TypeScript or compilation errors before finishing. Also run:
```bash
npm run typecheck
```
to catch type errors not surfaced by the build.
