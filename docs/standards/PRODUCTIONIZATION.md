# Productionization Guide

> Status: Draft
> Owner: Chris Stump
> Last updated: 2026-03-18
> Source: VP Engineering prototype-claude.md standards

## Purpose

This guide defines what happens when a validated prototype is being considered for production. During rapid prototyping, speed is prioritized — mock data, React hooks, no backend, no tests. This document describes the standards that must be met before prototype concepts are handed off to engineering for production implementation.

This is NOT required during the prototyping phase. It applies only when a prototype has been validated and a decision has been made to build it for real.

## When This Applies

A prototype enters the productionization phase when:

- The problem and solution have been validated (see `PROBLEM_VALIDATION.md` and `SOLUTION_VALIDATION.md`)
- A decision has been made to build the feature for production
- Engineering is being engaged for implementation planning

## Production Tech Stack

Production code in PackageTracker uses a different stack than prototypes. Engineering will rebuild — not copy-paste — using the prototype as a functional spec.

| Concern | Prototype (Product Kit) | Production (PackageTracker) |
|---------|------------------------|----------------------------|
| Frontend framework | Next.js 16 | Vite + shakapacker/Webpack |
| React version | React 19 | React 18 |
| Component library | MUI v7 | MUI v6 |
| State management | React hooks (useState, useReducer) | MobX 6 with decorators (@observable, @action, @computed) |
| Styling | MUI sx prop | MUI sx + styled-components |
| Backend | None (mock data) | Ruby on Rails |
| Database | None | PostgreSQL |
| Build tool | Next.js built-in | Vite (dev) + shakapacker (prod) |
| Testing | Build + typecheck only | RSpec, Jest, Cypress |

## Engineering Handoff Checklist

Before handing a prototype to engineering, prepare these artifacts:

- [ ] **Working prototype URL** (deployed to Vercel) that engineering can interact with
- [ ] **Clear description** of what the prototype validates and the user problem it solves
- [ ] **Surface identification** — which product surface this belongs to (ASAP, Ops Dashboard, Fleet Manager, etc.)
- [ ] **Data requirements** — what real data/APIs are needed (reference `docs/api/API_CATALOG.md` for existing endpoints)
- [ ] **Interaction inventory** — list of all interactive states, flows, and edge cases demonstrated in the prototype
- [ ] **Scope boundaries** — what is in scope vs. what was prototyped for context but isn't part of the feature

## Production Code Standards (from VP Engineering)

The following standards apply to production code, not prototypes. Engineering follows these when rebuilding validated concepts.

### Frontend

- **React 18** with **MobX 6** for state management
- MobX stores with decorators (`@observable`, `@action`, `@computed`)
- `mobx-react-form` for complex form handling
- **MUI 6** component library
- Import MUI icons individually: `import SearchIcon from '@mui/icons-material/Search'`
- **Vite** with `@vitejs/plugin-react-swc` for builds
- ESLint (flat config) + Prettier, `unused-imports` plugin, `react/no-array-index-key` as error
- Prefix intentionally unused variables with underscore

### Backend

- **Ruby on Rails** when the feature needs rapid scaffolding, ActiveRecord modeling, or merges into PackageTracker
- **Node.js** (Express or Fastify) when frontend-heavy, needs WebSocket support, or targets serverless
- **PostgreSQL** for all data storage with connection pooling
- Custom schema search path to separate tables cleanly
- `online_migrations` patterns for safe, zero-downtime changes
- `scenic` for database views, `fx` for PostgreSQL functions

### Code Patterns

- **Service object pattern** for business logic — plain Ruby class with `.call`, single responsibility, clear result pattern
- **Draper decorators** for serialization and presentation logic
- **AASM** or `state_machines-activerecord` for lifecycle states
- Keep controllers thin: authenticate, authorize, call service, render response
- Max line length 120, max method length 20 lines, max class length 200 lines (Ruby)

### Security (Production)

- Rate limiting on all API endpoints: **Rack::Attack** (Rails) or **express-rate-limit** (Node)
  - Write endpoints: 100 requests/hour
  - Read endpoints: 500 requests/hour
  - Limits configurable via environment variables
- JWT for API authentication
- Explicit cache-control headers (`no-cache, no-store`) on authenticated responses
- Generic error messages to API consumers — never expose stack traces or internal details
- CSRF protection for browser-facing endpoints, `:null_session` for token-authenticated APIs
- No PII in logs
- Pin all gem and npm dependency versions
- `bundle audit` and `npm audit` in CI

### Testing (Production)

- **Ruby:** RSpec with FactoryBot, Faker, WebMock/VCR, Timecop. SimpleCov for coverage. Random order, parallel execution.
- **JavaScript:** Jest + `@testing-library/react` for unit tests. Cypress for E2E on critical user flows.
- Run full test suite before merging
- Run `/security-review` after every changeset

### Git Workflow (Production)

- Feature branches: `feature/descriptive-name`
- Bugfix branches: `bugfix/descriptive-name`
- Hotfix branches: `hotfix/descriptive-name`
- Reference ticket in every PR description
- Squash and merge all PRs
- All CI checks must pass before merging

## What Engineering Needs from You

The prototype is a **functional spec**, not production code. Engineering will use it to understand:

1. **What it looks like** — visual design, layout, component choices
2. **How it behaves** — interactions, state transitions, edge cases
3. **What data it needs** — entity shapes, API calls, filtering/sorting logic
4. **Who it serves** — persona, workflow context, where it fits in the product

The better your prototype demonstrates these four things, the faster and more accurately engineering can rebuild it.
