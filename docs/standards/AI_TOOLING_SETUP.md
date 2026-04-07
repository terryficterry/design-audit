# AI Tooling Setup

> Status: Draft
> Owner: Neil Holt
> Last updated: 2026-03-18

## Purpose

This is the entry point for anyone on the product team starting with the prototyping workflow. You're reading this because you already have Claude Code installed and you've cloned the product-kit repo. This guide walks you through everything else you need.

---

## 1. Starting a New Prototype

Every new prototype starts by cloning this repo:

```bash
git clone https://github.com/AirspaceTechnologies/product-kit.git my-prototype-name
cd my-prototype-name
npm install
npm run dev
```

Open http://localhost:3000 to see the starter page. Then open Claude Code from inside the project:

```bash
claude
```

Claude automatically loads the `CLAUDE.md` at the root, which references all the standards, prompt files, and conventions. You don't need to paste context — just describe what you want to build and which surface it belongs to.

**Example:** "Build an ASAP Control Tower prototype with driver status filters"

---

## 2. MCP Servers

MCP (Model Context Protocol) servers extend Claude Code with access to external tools and Airspace systems. Make sure you have these configured.

**If you don't have access to any of the Airspace-specific MCPs below, reach out to Spence.**

#### Core MCPs (everyone needs these)

| MCP Server | What it does |
|------------|-------------|
| **GitHub** | Code search, PR review, repo exploration across AirspaceTechnologies |
| **Notion** | Search pages, create tasks, read meeting notes, fetch design docs |
| **Slack** | Read channels/threads, search messages, send messages |
| **Google Workspace** | Access Drive, Docs, Sheets, Calendar, Gmail |
| **Atlassian** | Jira ticket creation/search, Confluence documentation |

#### Airspace-Specific MCPs

| MCP Server | What it does |
|------------|-------------|
| **Airspace Data (mcp-data-prod)** | Execute SQL directly against each Airspace microservice's PostgreSQL database — PT (PackageTracker), Carmen, Solicitor, Canary, Parrot, Mallard, Vulture, Magpie, and RAG. Also provides database health analysis, query explanation, and S3 access for documents/emails. Use for pulling real data into prototypes or understanding production data shapes. |
| **Snowflake** | Access Airspace's Snowflake data warehouse for analytics queries. Uses browser-based authentication. To set up, just ask Claude: "set up the Snowflake MCP." |
| **Airspace RAG (mcp-rag)** | Knowledge graph of Airspace's entire architecture. Use `understand("routing")` to get a high-level overview of any concept, then `detail()` to drill into specific tables, schemas, data flows, dependencies, and failure patterns across services. The best starting point when you need to understand how something works before building a prototype. |
| **Airspace 402 (mcp-402-prod)** | Direct access to Airspace's operational services: **Albatross** (route planning with flight selection and scoring), **Canary** (real-time risk assessment and delay detection), **Carmen** (driver locations — current, history, nearby search), **Solicitor** (driver recommendations), **Mallard** (flight schedules and alerts), **Parrot** (pricing and rate sheets), **Stork** (geocoding, directions, distance matrix), and **Inference** (ML models for drive scoring, drive time prediction, flight scoring). Extremely powerful for prototypes that need real operational data or behavior. |
| **Looker** | List data models, search fields, run queries against Airspace's Looker instance. Useful for pulling KPI data into dashboard prototypes. |

#### Prototype Testing MCPs

| MCP Server | What it does |
|------------|-------------|
| **Playwright** | Browser automation — navigate, click, fill forms, take screenshots, evaluate JavaScript. **Best practice: use Playwright to test your prototypes.** Write clear acceptance criteria for what the prototype should do, then have Claude use Playwright to verify the prototype meets those criteria. This catches layout issues, broken interactions, and missing states before stakeholder review. |

#### Nice to Have

| MCP Server | What it does |
|------------|-------------|
| **Figma** | Pull screenshots, design variables, and component specs from Figma files |
| **Context7** | Look up documentation for external libraries (MUI, Mapbox, etc.) |
| **Tavily** | Web search and content extraction |

MCP servers are configured in your Claude Code settings. Ask Spence or Neil if you need help getting set up.

---

## 3. API Tokens for Prototype Data

It's possible to use API tokens in your prototypes to pull real data. Some common ones:

**Mapbox Token** — Required for any map-based prototype. This is a public token. Claude can help you add it to your `.env.local`:

```bash
cp .env.local.example .env.local
# Then add your NEXT_PUBLIC_MAPBOX_TOKEN
```

**Airspace Company API Key** — If your prototype needs real order, driver, or operational data from a demo or staging environment, you'll need a company-level API key. To get one:
1. Log in to the environment (e.g., demo, staging)
2. Navigate to `{environment}.airspace.com/integration/company_api_keys`
3. Copy the key and add it to your `.env.local`

**Airspace User API Key** — For user-level access, log in to the environment and find your user token in the browser console. Claude can help you figure out how to extract it.

Claude can walk you through setting up any of these. Just ask: "Help me set up API tokens for my prototype."

Never commit `.env.local` files — they are gitignored. See `docs/api/API_CATALOG.md` for the full endpoint reference.

---

## 4. Deploying with Vercel

Vercel is how we deploy prototypes for stakeholder review. Neil currently manages the Vercel account — contact him when you need to deploy.

```bash
# Install Vercel CLI if you don't have it
npm i -g vercel

# Deploy from your prototype directory
vercel deploy

# Share the generated URL in Slack
```

Vercel's free tier covers all prototype use cases. Eventually we'll systematize this, but for now reach out to Neil if you're trying to deploy.

---

## 5. Other Tools

| Tool | What it's for | How to get it |
|------|--------------|---------------|
| **Mapbox** | Maps in prototypes. Free tier (50k loads/month) covers all prototype needs. | Sign up at mapbox.com, no credit card needed for free tier |
| **VS Code** or **Cursor** | Code editor. Cursor has native Claude integration as an alternative to the CLI. | Download from code.visualstudio.com or cursor.com |
| **Ghostty** | Terminal. Recommended for the prototyping workflow. | Download from ghostty.org |
| **Chrome** | Browser. Can be opened in app mode (no tabs/address bar) for demo-ready presentation. | You probably already have this |

---

## MCP Checklist

Claude should verify these are configured. If any are missing, ask Claude to help set them up or reach out to Spence.

- [ ] GitHub MCP — connected and authenticated
- [ ] Notion MCP — connected and authenticated
- [ ] Slack MCP — connected and authenticated
- [ ] Google Workspace MCP — connected and authenticated
- [ ] Atlassian MCP — connected and authenticated
- [ ] Airspace Data (mcp-data-prod) — connected
- [ ] Snowflake MCP — connected (browser auth)
- [ ] Airspace RAG (mcp-rag) — connected
- [ ] Airspace 402 (mcp-402-prod) — connected
- [ ] Looker MCP — connected
- [ ] Playwright MCP — connected
