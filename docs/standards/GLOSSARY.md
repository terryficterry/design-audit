# Glossary

> Status: Draft
> Owner: Neil Holt
> Last updated: 2026-03-18

## Purpose

Define Airspace-specific terminology so Claude and team members use consistent language in prototypes, tickets, and documentation. When building prototypes, use these exact terms — do not invent synonyms.

---

## People & Roles

### Drivers

| Term | Definition |
|------|-----------|
| **Commander** | A contractor driver who works for Airspace. Has TSA certification. Uses the Commander/Routes app to receive and execute jobs. Also called an "on-demand driver." |
| **Copilot** | A secondary Airspace contractor driver type. Does NOT have TSA certification. In practice, "Commander" and "Copilot" are sometimes used interchangeably, but the TSA distinction matters for airport/flight-leg assignments. |
| **Dedicated Driver** | A driver supplied and employed by Airspace, assigned to a specific customer for part or all of the day. May convert to a regular contractor later in their shift. |
| **W2 Driver** | A driver directly employed by a customer (not by Airspace). Managed through Fleet Manager. |
| **Agent Driver** | A driver employed by an agent partner (third-party courier company), not directly by Airspace. |
| **Preferred Driver/Agent** | A driver or agent partner that a customer has flagged to be auto-assigned to their orders. |

### Internal Roles

| Term | Definition |
|------|-----------|
| **Operator (Ops Specialist)** | An Airspace employee who monitors and manages orders on the Airspace Dashboard. Triages exceptions and ensures orders stay on track. The ops team is staffed around the clock, but individual operators don't necessarily work 24/7 shifts — different people cover different shifts. |
| **Dispatcher** | Assigns drivers to orders/segments, manages the dispatch queue. |

### Customer Roles

| Term | Definition |
|------|-----------|
| **Customer** | A standard customer who places orders through ASAP. |
| **Customer Operator** | A customer user with access to the Control Tower function in Fleet Manager. Can assign orders to dedicated drivers, W2 drivers, and other available drivers. |
| **Customer Admin** | A customer user who can add/remove users and manage account settings. |

### Partners

| Term | Definition |
|------|-----------|
| **Agent Partner / Agency** | A third-party courier company that has its own driver fleet. Airspace sends jobs to these partners when needed. They may accept jobs through Partner Portal, but not all agents use the portal — sometimes Airspace reaches out to them directly (phone, email). |
| **Customs / Cargo Handler** | Partners who handle customs clearance or airport cargo operations — not drivers, but part of the logistics chain. |

---

## Platforms & Apps

| Platform | What It Is | Who Uses It |
|----------|-----------|-------------|
| **ASAP** | Customer portal. Where customers place orders, monitor shipments, and view history. | Customers |
| **Airspace Dashboard** (Ops Dashboard) | Internal operations dashboard. Where operators see all incoming orders, manage them through their lifecycle, and handle exceptions. | Airspace operators |
| **Control Tower** | The dispatch function within ASAP and Fleet Manager. Used to assign orders to drivers, manage routes, and monitor real-time status. | Dispatchers, Customer Operators |
| **Fleet Manager** | Platform for customers who want to use Airspace technology to manage and route their own drivers (dedicated, W2, or preferred). | Customer Operators, Customer Admins |
| **Partner Portal** | Platform where agent partners accept Airspace jobs and dispatch them to their agent drivers. Similar to Control Tower but focused on partner communication with Airspace. | Agent Partners |
| **Commander App** (Driver Partner App) | Legacy driver-facing mobile app. Contractors receive individual job offers from Airspace. | Commanders, Copilots |
| **Routes App** | New driver-facing mobile app. Drivers receive full routes (multiple stops) rather than individual jobs. They execute orders stop-by-stop within a route. | Commanders |
| **Fleet IQ** | Future concept — a more robust SaaS platform combining Fleet Manager and Partner Portal. Agents and customers could fully manage their own drivers and send orders to a shared "job cloud" for other agencies to pick up. | (Not yet built) |

---

## Order & Logistics Concepts

| Term | Definition |
|------|-----------|
| **Order** | A shipment request placed in the system. Has a pickup location and a drop-off location. May include a flight. |
| **Segment** | A portion of an order's journey. Typically a driving segment (e.g., pickup → airport, airport → delivery) or a flight segment. Each segment can be assigned to a different driver or carrier. |
| **Stop** | An individual location where a driver must go to perform an action (pick up, drop off, etc.). |
| **Route** | An ordered sequence of stops assigned to a single driver. A route may contain stops from multiple orders. |
| **Solo Drive** | A shipment where one driver picks up at origin and delivers directly to destination. No flights involved. |
| **Multimodal Shipment** | A shipment that involves multiple transport modes — typically a driver picks up, brings to an airport, a flight carries it, and another driver delivers from the arrival airport. |
| **Task** | A workflow item shown to operators at a specific time on the Dashboard. Part of the task workflow system that helps ensure orders stay on track (e.g., "confirm pickup," "check flight status"). |

---

## Order Timing & Tracking

| Term | Abbreviation | Definition |
|------|-------------|-----------|
| **Quoted Pickup Time** | QPT | The pickup time given when the order is first created. The initial commitment. |
| **Quoted Delivery Time** | QDT | The delivery time given when the order is first created. The initial commitment. |
| **Updated Pickup Time** | UPT | A revised pickup time issued when there's a deviation from the original quote (e.g., delay, reroute). |
| **Updated Delivery Time** | UDT | A revised delivery time issued when there's a deviation from the original quote. |
| **Pickup At** | — | A time window given to drivers and customers specifying when a pickup must happen. |
| **Deliver At** | — | A time window given to drivers and customers specifying when a delivery must happen. |
| **Digest** | — | The complete event log for an order. Tracks every single thing that happened — status changes, driver assignments, time updates, exceptions, etc. The source of truth for order history. |
| **Notes** | — | Free-text communication on an order. Operators use notes to communicate back and forth about an order's status, issues, or special instructions. |

---

## Pricing & Finance

| Term | Definition |
|------|-----------|
| **Rate Engine 2.0** | Airspace's updated pricing system that splits expenses (what's paid to drivers/partners) from income (what's invoiced to customers). Provides more granular control over pricing and margin. |

---

## Internal Services & Tools

| Service | What It Does |
|---------|-------------|
| **Albatross** | Flight router. Plans the full route including the flight leg — selects optimal flights and builds the end-to-end multimodal plan. |
| **Solicitor** | Determines which driver should be offered a driving segment. Handles the logic of driver selection, bidding, and auto-dispatch. Also handles VRP (vehicle routing problem) optimization. |
| **Carmen** | Driver location service. Tracks real-time GPS positions of active drivers. |
| **Canary** | Delay detection service. Monitors shipments for potential delays and flags risks. |
| **VRP** | Vehicle Routing Problem — the optimization problem of assigning stops to drivers efficiently. Also used colloquially to refer to the routing service (Solicitor) that solves it. |
| **AirTrace** | Shipment tracking device tool. Displays real-time tracker data on shipments. Integrates with third-party trackers like Tive. |
| **Stork** | Address and geocoding service. |
| **Parrot** | Pricing and rates engine. |
| **Mallard** | Flight information service. |

---

## Usage Notes

- When referring to the customer-facing order portal, always say **"ASAP"** — not "customer portal" or "order portal"
- When referring to the internal ops tool, say **"Dashboard"** or **"Ops Dashboard"** — not "admin panel"
- When referring to the dispatch function, say **"Control Tower"** — not "dispatch console" or "driver management"
- **"Commander"** refers to the driver type AND the legacy app. Context usually makes it clear. The new app is **"Routes"**
- **"Fleet Manager"** is the customer-facing fleet management tool. **"Fleet IQ"** is the future vision — do not use "Fleet IQ" in current prototypes unless explicitly exploring the concept
