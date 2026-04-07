# Product Principles

> Status: Draft
> Owner: Neil Holt
> Last updated: 2026-03-18
> Source: Airspace Product Strategy doc, Product Lab principle review system

## Purpose

These principles guide every product decision at Airspace — from what we build, to how we build it, to how we evaluate prototypes. They apply across all surfaces (ASAP, Ops Dashboard, Fleet Manager, Routes, Partner Portal) and all personas.

When evaluating a prototype or feature idea, score it against these 5 principles and 2 strategic priorities. Product Lab's principle review system automates this scoring, but the thinking applies even without the tool.

---

## The 5 Principles

### 1. Digitize Then Optimize

Understand and digitize the real-world process before attempting to optimize it. Build tools that work with how drivers and dispatchers actually operate, not how we wish they operated. Optimization comes after we've proven the digitized process works.

That said, tools that help us *learn more* about a process in order to digitize it are also valuable — and those tools may include AI. The goal is understanding before optimization, not technology avoidance.

**What this means in practice:**
- Before building an AI route optimizer, make sure we can accurately capture and display the current manual routing process
- Watch how operators actually use the Dashboard before redesigning their workflow
- A prototype that faithfully represents today's process is more valuable than one that skips to a futuristic workflow
- "Make the invisible visible" before trying to make it better
- AI tools that help us observe, capture, or understand a process (e.g., analyzing dispatch patterns, surfacing hidden workflows) are valuable even in the "digitize" phase — they accelerate learning

**Anti-patterns:**
- Building an optimization feature before the underlying data capture is reliable
- Designing a workflow that assumes perfect data when the reality is messy
- Avoiding AI entirely during the digitization phase — AI can help us learn faster, the point is to learn before we optimize

---

### 2. Transparency Creates Trust

Make operations visible to all stakeholders. Drivers see why they're assigned specific routes. Customers see exactly where shipments are. Operations see the margin impact of decisions. When everyone sees the same truth, trust builds and the network strengthens.

**What this means in practice:**
- Show drivers the reasoning behind route assignments, not just the assignment itself
- Give customers real-time visibility into shipment status — don't hide behind vague updates
- Surface cost/margin data to ops so they can make informed trade-offs
- When something goes wrong, show what happened honestly — don't hide errors

**Anti-patterns:**
- Black-box algorithms that make decisions without explanation
- Hiding delay information from customers until the last possible moment
- Dashboards that show vanity metrics instead of actionable truth
- Different stakeholders seeing conflicting information about the same order

---

### 3. Specialized Networks Over Commodity Scale

Build for time-critical situations where specialized capability matters, not commodity volume. Choose defensibility through driver expertise and operational excellence over competing on price and generic capacity.

**What this means in practice:**
- Features should reinforce Airspace's position in time-critical, high-value logistics (organs, semiconductors, surgical kits)
- Driver capabilities matter — TSA certification, medical handling experience, temperature-sensitive training
- Build tools that leverage specialized knowledge (hospital loading dock procedures, airline cargo cutoff times)
- Don't build generic features that any logistics company could offer

**Anti-patterns:**
- Building features optimized for high-volume, low-value shipments
- Competing on price rather than capability and reliability
- Treating all drivers as interchangeable rather than leveraging their specializations

---

### 4. Empower the Users at the Edges

Push decision-making to the users closest to the work — drivers navigating to stops in a hospital, dispatchers selecting routes, customers controlling their networks. Build tools that enable good decisions, not systems that enforce rigid processes. Autonomy for users at the edges creates resilience at scale.

**What this means in practice:**
- Give drivers the information they need to make good decisions on the ground (hospital maps, contact info, delivery instructions)
- Let dispatchers override AI recommendations when they have local knowledge
- Allow customer operators in Fleet Manager to manage their own driver networks
- Build guardrails, not gates — guide users toward good outcomes without blocking them

**Anti-patterns:**
- Centralized systems that require operator approval for every decision
- Removing driver agency by turning them into "just follow the GPS" robots
- Hiding information from edge users "to keep things simple"
- Rigid workflows that can't accommodate real-world exceptions

---

### 5. Build for the Next Customer

Every product decision should consider: does this make onboarding the next enterprise customer faster? Choose platform capabilities over one-off customizations. Technical debt is anything that slows down growth.

**What this means in practice:**
- Build configurable features, not customer-specific ones
- When a customer asks for something custom, ask: "Would this be valuable to our next 10 customers?"
- Prototype with realistic multi-tenant scenarios (company hierarchies, role-based access)
- Design data models and APIs that scale to new verticals (healthcare today, semiconductor tomorrow)

**Anti-patterns:**
- Building a feature that only works for one customer's workflow
- Hardcoding customer-specific logic instead of making it configurable
- Ignoring the onboarding experience because "we can always white-glove it"
- Technical shortcuts that work for current scale but block future growth

---

## Strategic Priorities

These two priorities sit above the principles. They represent the compounding advantages that make Airspace defensible long-term.

### Data Flywheel

Does this feature create or leverage a data advantage that compounds over time? More usage generates more data, which makes the product better, which drives more usage.

**Examples of the flywheel in action:**
- Every completed route teaches Albatross better time estimates for that corridor
- Driver feedback on AI route suggestions improves the next round of suggestions
- Canary's delay predictions get more accurate with every shipment it monitors
- Customer order patterns enable proactive capacity planning

**When evaluating a prototype, ask:**
- Does this generate data that makes another part of the system smarter?
- Does this get better with more usage, or stay static?
- Are we capturing feedback loops (driver overrides, dispatcher corrections) as training data?

### Network Effect

Does this feature become more valuable as more customers, partners, and drivers use it? Does adoption create self-reinforcing growth?

**Examples of network effects:**
- More drivers in the Commander network → faster pickup times → more customers → more demand → more drivers
- More customers on Fleet Manager → more shared routes → better optimization → lower costs → more customers
- Fleet IQ concept: more agencies on the platform → more capacity in the job cloud → more reliable service → more agencies
- Partner Portal: more agent partners → more geographic coverage → more enterprise customers → more partner demand

**When evaluating a prototype, ask:**
- Does adding one more user (driver, customer, partner) make the platform better for everyone else?
- Could this feature create a marketplace dynamic?
- Does this increase switching costs in a way that's genuinely valuable to the user (not just lock-in)?

---

## Using These Principles

### In Prototyping

When building a prototype, keep these principles in mind. Not every prototype will score high on all 7 dimensions — that's fine. But you should be able to articulate which principles the prototype serves and which it doesn't address.

### In Decision-Making

When debating a product direction, frame the discussion around these principles:
- "Does option A or option B better serve Transparency Creates Trust?"
- "This is a Digitize Then Optimize question — have we digitized the process first?"
- "How does this contribute to the Data Flywheel?"

