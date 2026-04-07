# Airspace Validation Framework

> Status: Draft
> Owner: Neil Holt
> Last updated: 2026-03-18

> When building is cheap, knowing *what's worth building* is the competitive advantage.

AI has collapsed the cost of building from weeks to hours. This changes the game — but not in the way most people think. The risk isn't that we waste engineering time. The risk is that we build the wrong thing *faster and with more confidence*. Every major product thinker agrees: validation is more important now, not less. Speed amplifies both good and bad decisions.

This is our working guide. It acknowledges our B2B reality — sales owns key relationships, executives apply pressure from deals, and requirements often arrive as feature requests rather than validated problems. There are proven ways to work within these constraints. We're still learning, and we'll update this as our practice matures.

---

## Core concepts (apply to every user group)

### Jobs to Be Done

[Jobs to Be Done](https://www.christenseninstitute.org/theory/jobs-to-be-done/) (JTBD) is a framework from Clayton Christensen that reframes how you think about what you're building. The idea: customers don't buy products — they "hire" them to get a job done. A dispatcher doesn't want a better dashboard; they want to *get the right driver to the right pickup before the deadline*. That's the job.

When you frame discovery around the job, you stop asking "do people have this problem?" and start asking "what are people hiring today to get this done, and where does it fall short?" The current "hire" might be a competitor, a spreadsheet, a phone call, or just doing it from memory — and understanding that workaround tells you exactly what your solution has to beat.

The key interview questions for feature work: *"Walk me through how you handle [job] today. What's the hardest part?"* and *"When that breaks down, what do you do instead?"* The workaround is the signal. The more painful or creative the workaround, the higher the priority.

### Evidence hierarchy

Not all evidence is equal. This is the single most important concept in validation ([Bland & Osterwalder](https://www.strategyzer.com/library/testing-business-ideas-book)):

| Evidence | Signal | Reliability |
|---|---|---|
| What people **do** with real stakes | Payment, sustained usage, signed commitments | Strong |
| What people **do** without stakes | Clicks, sign-ups, prototype interactions | Moderate |
| What people **say** | Interview opinions, survey responses, demo enthusiasm | Weak |

An enthusiastic demo reaction from an enterprise buyer is weak evidence. A design partner using a prototype in their real workflow is strong. A driver who keeps using a rough feature despite its flaws is the strongest signal of all. The temptation in enterprise B2B is to treat a signed deal as validation — it's not. Renewal is the real test.

### Signals a solution has real legs

From [Lenny Rachitsky's](https://www.lennysnewsletter.com/p/how-to-validate-your-b2b-startup) research across hundreds of B2B companies, four signals that tell you something is working:

1. **Continued usage despite rough edges** — people tolerate bugs and gaps because the value is real
2. **Strong emotional reactions** — hatred of the status quo or genuine excitement about the new thing
3. **Unsolicited inbound** — people you didn't demo to start asking about it
4. **Willingness to pay or commit** — strangers (not friends) put real stakes behind it

If you're not seeing at least one of these, keep iterating.

### How to use JTBD with experiments

The job statement is your hypothesis. Before running any experiment, articulate it: *"We believe [persona] is hiring [current workaround] to [job to be done], and it's falling short because [gap]."* Every experiment tests a different part of that statement.

**Example:**
- **Job:** Dispatcher needs to get the right driver to the right pickup before the deadline
- **Current hire:** Mental tracking + phone calls to check driver availability
- **Gap:** Falls apart when volume spikes or shifts change

Now each experiment has a clear target:

| Experiment type | What part of the job statement it tests |
|---|---|
| **Interview** | Is the job statement accurate? Is the gap real? Is the workaround what we think it is? |
| **Stack ranking** | Where does this job's pain rank against other jobs they're trying to do? |
| **Prototype** | Does our solution do the job better than the current hire? Do they reach for the old workaround or use the new thing? |
| **Pilot** | Do they stop using the workaround? If the dispatcher is still making phone calls after the feature ships, the solution didn't do the job. |

The through-line: the job statement is the thing you're testing, and each experiment tests a different layer — whether the job is real, whether it's a priority, whether your solution does it better, and whether people actually switch.

---

## Typical users: Drivers, Agents, Operators

These users are accessible, hands-on, and give you fast feedback loops. They're the people using Commander, the Operator Dashboard, and Fleet Manager every day. There's no gatekeeper between you and the people doing the work.

### Phase 1: Discovery — Are we solving the right problem?

Talk to them directly and often — weekly touchpoints, not quarterly research sprints. Focus on past behavior, not opinions. Rank problems against each other, not in isolation; the problem you assumed was #1 might be #7.

| Experiment | What you learn | How it works |
|---|---|---|
| **User interviews (behavioral)** | Problem depth, workarounds, language, priorities | Ask about the last time they faced [problem]. What did they do? What workaround did they use? |
| **Ride-alongs / shadowing** | Workflow context, pain points they won't articulate | Sit with an operator for a shift or ride with a driver. Watch what's hard, not what they say is hard. |
| **Problem stack ranking** | Relative priority across pain points | Present 10-15 problems and ask users to rank them. Reveals what actually matters most vs. what's loudest. |
| **Workflow mapping** | Current "hires" and gaps | Map how they do the job today step by step. Identify where the workarounds live — that's where the opportunity is. |

### Phase 2: Solution Validation — Will this actually work?

Build fast, test with real users, watch behavior. Prototypes exist to learn, not to ship.

| Experiment | What you learn | How it works |
|---|---|---|
| **Functional prototype** | Usability, workflow fit, hidden requirements | Build 2-3 variations with AI tools in hours. Watch where users click, what they ignore, what surprises them. |
| **Concierge test** | Whether people value the outcome | Deliver the solution manually for a small group. If the outcome matters when a human does it, the automation is worth building. |
| **Smoke test / Fake door** | Demand before building | Feature button or UI element that measures real interest (clicks, engagement) before the thing exists. |
| **Pilot with kill switch** | Sustained usage, adoption signals | Release to a small group with the ability to turn it off. Do they ask for it back? Do they keep using it despite rough edges? |

---

## Enterprise B2B: Shippers, Logistics Directors, Procurement

These users are harder to reach. Sales owns the relationship and is protective of it. Executives apply pressure to build specific features for large accounts. Requirements arrive as deal terms, not discovery insights. This is the most common pattern in B2B — every major product thinker addresses it.

### Phase 1: Discovery — Are we solving the right problem?

You can't do weekly interviews with enterprise buyers the way you can with operators. Instead, use sales as a discovery channel, design partners for depth, and data to triangulate.

**Make sales a partner, not a wall.** When sales brings "Customer X needs feature Y," translate it: what's the underlying problem? Reframe feature requests as problem briefs and stack-rank across customers. Position product in sales calls as "listening to understand," not "promising features." Frame it as helping sales close: *"We're making sure what we build actually gets renewed."*

**Use the design partner model.** Pick 3-5 enterprise customers willing to engage deeply in exchange for early access and strategic influence. This sidesteps the gatekeeper problem — you're offering a relationship sales can position as a benefit, not borrowing a customer.

| Experiment | What you learn | How it works |
|---|---|---|
| **Sales call listening** | Real customer language, objections, unspoken needs | Join calls as a listener. Translate feature requests into problem statements. Track patterns across accounts. |
| **Feature request analysis** | Problem patterns across the customer base | Aggregate requests from sales, support, and CS. Reframe as problems, then stack-rank by frequency and revenue impact. |
| **Problem stack ranking with sales** | Which problems actually matter across accounts | Collect feature requests and pain points from sales, reframe as problems, then stack-rank with AEs and CSMs. Reveals whether the loudest request is actually the most common or just the most recent. |
| **Design partner interviews** | Deep workflow context, real environment constraints | Regular sessions with 3-5 committed enterprise customers. Explore their job-to-be-done, current workarounds, and what "better" looks like. |
| **Win/loss analysis** | Why deals close or don't — what actually matters to buyers | Interview customers who chose us and ones who didn't. Often reveals that the stated reason and the real reason are different. |

### Phase 2: Solution Validation — Will this actually work?

Enterprise validation moves slower but the stakes are higher. Build for the user, check the box for the buyer. Teresa Torres: *"Spend the vast majority of your time on what people actually use, and take a check-the-box approach for what unlocks the deal."*

**Share vision, not feature lists.** When execs pressure you to commit features for a deal, share the product *vision* instead. Enterprise customers want confidence in your direction — not a checklist. Validated problems and prototypes are more compelling than promises.

| Experiment | What you learn | How it works |
|---|---|---|
| **Prototype with design partners** | Solution fit in real enterprise workflows | Build a prototype, put it in front of design partners in their actual environment. Watch what works, what breaks, what they assumed would be there. |
| **Concierge / white-glove pilot** | Whether the outcome delivers real value | Deliver the solution manually or semi-manually for one enterprise customer. If they value it enough to keep engaging, it's worth building. |
| **Requirements table + user testing** | Whether "check the box" items actually matter to users | Satisfy the buyer's requirements, then test with the people who'll actually use it daily. The buyer's checklist and the user's needs often diverge. |
| **Letter of intent / expansion commitment** | Willingness to pay or expand | The strongest enterprise signal. If a customer will commit budget, sign an LOI, or expand scope before the feature is fully built, you have real validation. |

---

## The thinkers behind this

This framework synthesizes current thinking from people actively shaping how product teams work:

- **[Marty Cagan](https://www.svpg.com/)** (SVPG) — Discovery vs. delivery, getting past gatekeepers, why vision beats feature roadmaps
- **[Teresa Torres](https://www.producttalk.org/)** (Product Talk) — Build for the user / check the box for the buyer, continuous discovery habits
- **[Clayton Christensen](https://www.christenseninstitute.org/theory/jobs-to-be-done/)** (Christensen Institute) — Jobs to Be Done framework
- **[Shreyas Doshi](https://zeronoise.ai/)** — Customer Problem Stack Ranking, product sense as the durable moat
- **[David Bland & Alex Osterwalder](https://www.strategyzer.com/)** (Strategyzer) — Evidence hierarchy, the 44-experiment library, assumption mapping
- **[Lenny Rachitsky](https://www.lennysnewsletter.com/)** — B2B validation paths, design partner model, four signals of traction

---

*v1 — We're building this muscle as we go and will update as our practice matures. The principle stays the same: match the validation technique to the audience, make sales a partner in discovery not a barrier to it, and always seek behavioral evidence over opinions.*
