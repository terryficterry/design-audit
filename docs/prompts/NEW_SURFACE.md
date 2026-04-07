# New Surface — Prototype Instructions

Read these files in order before writing code:
1. `docs/prompts/COMMON.md` — shared rules
2. `docs/prompts/COMPONENT_PATTERNS.md` — reusable MUI code snippets
3. `docs/prompts/DATA_MODELS.md` — entity shapes for mock data
4. **This file** — New Surface instructions
5. `docs/prompts/GREENFIELD_DESIGN_SYSTEM.md` — the Quiet Command dark-mode brand system

These instructions apply when the idea does not map to any existing Airspace product surface.

---

## Shell Setup

Use the Quiet Command dark-mode theme. This is a standalone design system — do NOT use `AirspaceThemeRegistry` or the standard Airspace theme.

```tsx
'use client'

import { ThemeProvider, CssBaseline } from '@mui/material'
import quietCommandTheme, { qc } from '@/components/shells/greenfield/quietCommandTheme'

export default function PrototypePage() {
  return (
    <ThemeProvider theme={quietCommandTheme}>
      <CssBaseline />
      {/* Your complete layout here — dark background is automatic */}
      {/* Google Fonts (Sora, Figtree, Source Code Pro) are loaded in the prototype layout */}
    </ThemeProvider>
  )
}
```

Use `qc` tokens in `sx` props for all Quiet Command colors: `sx={{ color: qc.green, bgcolor: qc.surfaceAlpha }}`

---

## Design Freedom

You have **maximum creative latitude** on this surface. Make intentional decisions based on the idea's requirements:

| Decision | Guidance |
|---|---|
| Desktop vs. mobile | Choose based on the target persona. Ops/analytics → desktop. Driver/customer → mobile (use the mobile frame from ROUTES.md). |
| Layout type | Dashboard, wizard, map-centric, timeline, kanban, form flow — pick what serves the use case. |
| Navigation | Top nav, sidebar, tabs, bottom nav, breadcrumbs — match the complexity and depth of the content. |
| Density | Match the persona: ops users want dense data, consumers want clean simplicity. |

---

## Non-Negotiable Brand Constraints

Even on a greenfield surface, these always apply:

- **Colors**: Use only the Quiet Command palette from `GREENFIELD_DESIGN_SYSTEM.md`. No off-brand colors. The primary green is `#4DC575` (NOT `#288F00`).
- **Typography**: Three-font system — Sora (headings), Figtree (body/UI), Source Code Pro (data). NOT Ubuntu.
- **Dark mode only**: Background is `#0B1A12`. No white or light backgrounds.
- **Airspace identity**: Include the Airspace logo (`/airspace-logo.svg`) or wordmark in the header. On dark backgrounds, use `#4DC575` green text if using text instead of the SVG.
- **Component quality**: MUI components with the Quiet Command theme — no raw HTML form elements. Limit CSS animations to status dots and 80ms hover transitions.
- **Border radius**: 2px maximum on data surfaces (cards, panels, tables).

---

## Layout Starter Templates

Choose the template that best fits the idea, then customize freely. All layouts use the Quiet Command dark theme. See `GREENFIELD_DESIGN_SYSTEM.md` for complete code examples of each pattern.

**Option A — Command Center (sidebar + content)**
```
┌──────────────────────────────────────────────────┐
│  Header (48px, bg: #0B1A12, green border-bottom)  │
├─────────────┬────────────────────────────────────┤
│  Sidebar    │  Content area                       │
│  (220px)    │  (gradient mesh background)         │
│  bg: #0B1A12│                                     │
└─────────────┴────────────────────────────────────┘
```

**Option B — Dashboard (top nav + grid)**
```
┌──────────────────────────────────────────────────┐
│  Header with gradient mesh background             │
│  Sub-nav / filter bar (panel header style)        │
├──────────────────────────────────────────────────┤
│  Full-width content grid (glassmorphism cards)    │
└──────────────────────────────────────────────────┘
```

**Option C — Mobile Dark**
```
┌──────────────────────────────────────────────────┐
│  428px centered container, dark bg                │
│  Dark header (48px, bg: #0B1A12)                  │
│  Content (glassmorphism cards on dark bg)          │
│  Bottom nav (border-top: surfaceBorder)           │
└──────────────────────────────────────────────────┘
```

**Option D — Wizard / Multi-Step Flow**
```
┌──────────────────────────────────────────────────┐
│  Header with step indicator (Source Code Pro)      │
├──────────────────────────────────────────────────┤
│  Centered glassmorphism card (max-width 640px)    │
│  [Ghost Button: Back]        [Primary: Continue]  │
└──────────────────────────────────────────────────┘
```

**Option E — Map-Centric**
```
┌──────────────────────────────────────────────────┐
│  Header                                           │
├──────────────────────┬───────────────────────────┤
│  Panel (glassmorphism)│  Map area (dark bg)        │
│  (list / filters)    │  (green-tinted placeholder) │
└──────────────────────┴───────────────────────────┘
```

---

## Design Quality Bar

For a new surface to feel production-ready, it must:

1. Have a clear visual hierarchy — one primary action or piece of information per screen section
2. Use consistent spacing — stick to MUI's 8px grid (`p: 1` = 8px, `p: 2` = 16px, etc.)
3. Show at least 2–3 distinct states or views (per COMMON.md requirement)
4. Include realistic content — not "Lorem ipsum" or "Item 1, Item 2"
5. Have actionable elements — buttons, filters, or interactions that change the UI

---

## Persona Notes

- Let the idea description guide which persona this serves
- If the persona is unclear, build for the most specific audience implied by the idea
- New surfaces often serve new personas not in Airspace's current product — that is fine, define the persona from the idea context
