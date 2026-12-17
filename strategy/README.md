# Strategy Layer

The strategy layer turns a measured audit into decisions. It is deliberately separate from the engine: the engine produces deterministic findings and a SEARCH score; the strategy layer supplies context, choices, sequencing, owners and measurement.

Another SEO is open source (MIT), runs on Node.js 20 or later, and is installed as the `aseo` CLI. The strategy documents are plain Markdown so they can be read by a human, loaded by an agent, forked by a team and versioned with the rest of the project.

## What this layer is for

Use it when the question is no longer "what is broken?" but "what should we do, in what order, with whom, and how will we know?". It is designed for four jobs:

1. Diagnose a site with a shared vocabulary instead of a pile of opinions.
2. Decide what to do next under real capacity and budget constraints.
3. Make AI-search and agent readiness operable, not aspirational.
4. Report progress with evidence, uncertainty and a decision the reader can make.

## File index

| Path | Type | Question it answers | Primary user |
|---|---|---|---|
| `frameworks/search.md` | Framework | How healthy is the site across Structure, Experience, Authority, Relevance, Conversion and Horizon? | Strategist, reporter |
| `frameworks/cite.md` | Framework | Can AI systems crawl, understand, trust and cite the site, and how is that measured? | GEO lead, content lead |
| `frameworks/act.md` | Framework | Can an AI agent access the site, understand its contracts and complete a task? | Product, engineering |
| `frameworks/flow.md` | Framework | How do we choose one constraint, sequence the work and watch for drift? | Strategy lead, delivery lead |
| `playbooks/saas.md` | Playbook | How does search create pipeline for a SaaS business? | SaaS marketing team |
| `playbooks/local.md` | Playbook | How does search create calls, bookings and visits for a local business? | Local operator, agency |
| `templates/90-day-plan.md` | Template | What are the goals, workstreams, milestones, owners and risks for the next 13 weeks? | Strategy lead |
| `templates/measurement-plan.md` | Template | How do we define, baseline, target and QA every metric? | Analyst, reporter |
| `templates/audit-report.md` | Template | How do we present the audit to a client without overstating it? | Reporter |

## How to use the layer

1. **Establish the baseline.** Run `aseo audit <url> --model <saas|local>` or `aseo crawl <url>`. Read `summary.json` before reading findings. Record the score state, evidence coverage, confidence, pages audited and limitations.
2. **Diagnose with SEARCH.** Use `frameworks/search.md` to read the six pillars, distinguish insufficient evidence from a low score, and identify the binding constraint.
3. **Check the AI surfaces.** Use `frameworks/cite.md` for citation access and extractability, and `frameworks/act.md` for agent task completion. These are opportunities and risks, not separate scores.
4. **Choose a playbook.** Use `playbooks/saas.md` or `playbooks/local.md` to map demand, page types, proof and measurement to the business model. The installed playbooks cover SaaS and Local only. For other models, use the default SEARCH weights and adapt the closest playbook explicitly.
5. **Run the operating loop.** Use `frameworks/flow.md` to name one constraint, select compounding work, assign owners and set the watch cadence.
6. **Write the plan.** Use `templates/90-day-plan.md`. A plan without owners, milestones and dependencies is not a plan.
7. **Instrument it.** Use `templates/measurement-plan.md` before launch, not after.
8. **Report it.** Use `templates/audit-report.md` to keep measured evidence and expert assessment separate.

## Choosing a starting point

| Situation | Start here | Why |
|---|---|---|
| Score is suppressed or coverage is below 60% | SEARCH, then measurement plan | The baseline is not yet decision-grade |
| Score is present but flat for two quarters | FLOW, then playbook | The problem is prioritisation or capacity, not diagnosis |
| Traffic is stable but pipeline is weak | SaaS playbook, Conversion pillar | The constraint is likely message, page type or activation |
| Calls and direction requests are weak | Local playbook, Conversion and Authority | The constraint is likely proof, proximity or offer |
| AI answers mention competitors but not the brand | CITE | The gap is citation access, extractability or entity proof |
| Agents fail at forms or checkout | ACT | The gap is clarity or task completion, not content |
| A client needs a defensible deliverable | Audit report template, reporter role | The risk is overclaiming, not analysis |

## Operating principles

- **Measure first, then judge.** The measured SEARCH score uses deterministic engine rules only. Expert assessment is stored separately and cannot change the score.
- **Evidence has a receipt.** Every claim points to a URL, response, selector, header, file or named export. Missing data stays `unknown`.
- **One constraint at a time.** A strategy that improves everything has no priority. Name the constraint, fund it, and defer the rest.
- **Ranges over false precision.** Budgets and targets are ranges with assumptions. If the baseline is missing, the first milestone is measurement.
- **Compounding over episodic.** Prefer reusable templates, original data, durable internal links and proof assets to one-off campaigns.
- **Safety is non-negotiable.** No black-hat tactics, no purchased links, no fake reviews, no Maps scraping, no backlink index, no ranking or citation guarantees. Writes require explicit approval and a rollback note.
- **Accessibility and privacy are constraints.** Speed, conversion and agent-readiness work must preserve them.

## Decision rules

- If fewer than four pillars are scored, fewer than 60% of applicable rule weight has evidence, or fewer than three pages were audited, the site score is suppressed. Label it `Baseline incomplete` and fix measurement before growth.
- If a pillar has fewer than three evidenced rules or less than 50% evidenced weight, report `Insufficient evidence` and list the missing checks. Never substitute an opinion.
- If a critical site-scoped rule fails, the affected pillar is capped at 60 until the failure is resolved. Treat the cap as a priority signal, not a permanent grade.
- If a recommendation cannot be verified by a re-crawl, an export or a controlled test, it is not ready for the roadmap.
- If a tactic requires a purchased link, a fake review, a doorway page or a scraped dataset, reject it and propose a durable alternative.

## Quality bar for strategy deliverables

- The document states the business model, audience, market and time horizon.
- The baseline and its limitations appear before the recommendations.
- Every goal has a baseline, a target range, a guardrail and an owner.
- Every workstream maps to a SEARCH pillar and a funnel stage.
- Every initiative has an effort signal, a dependency and a verification step.
- The plan says what the team will not do.
- The report distinguishes measured evidence, expert assessment and assumption.
- The document can be understood by a client, a developer and a finance lead.

## Relationship between the frameworks

```
SEARCH  diagnostic layer   ->  where the site is weak and what evidence exists
CITE    AI citation lens   ->  can AI systems access, extract, trust and measure it
ACT     agent task lens    ->  can an agent complete a real task on the site
FLOW    execution layer    ->  what to do, in what order, with whom, watched how
```

SEARCH does not replace CITE or ACT. CITE and ACT expose risks that the six pillars only partially capture. FLOW does not replace a playbook. The playbook supplies the business model; FLOW supplies the operating discipline.

## Current release scope

The current release includes the four frameworks, the SaaS and Local playbooks, and the three templates in this folder, alongside the 30-skill catalogue. Later phases extend the playbook library to e-commerce, marketplaces, publishers, agencies and regulated businesses. Until then, do not pretend a missing playbook exists: use the closest one and state the adaptation.

## Maintenance

- Update a framework only when the underlying method changes, not when a single client disagrees with a finding.
- Keep rule IDs, thresholds and methodology versions consistent with the engine.
- Record material changes in the project changelog and re-baseline affected plans.
- When a playbook changes a target or budget assumption, note the date and the reason.
