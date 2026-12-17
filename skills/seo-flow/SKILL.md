---
name: seo-flow
description: Use when an SEO plan must be executed across teams, when priorities compete for limited capacity, when work stalls between strategy and delivery, or when a weekly operating loop, WIP limits, dependencies, decision log and review cadence need to be installed.
---

# FLOW: Execution Operating Loop

FLOW turns strategy into delivered work: Focus, Leverage, Orchestrate, Watch. This skill is the execution layer after `seo-plan`. It protects the binding constraint, limits work in progress and makes decisions reviewable.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Quarterly focus and binding constraint | Replacing strategy or budgeting |
| Prioritisation and WIP limits | Endless task lists |
| Dependencies, sequencing and owners | Micromanaging specialists |
| Weekly and monthly operating cadence | Guaranteed outcomes |
| Decision log and escalation | Hiding trade-offs |
| Leading and lagging indicators | Vanity dashboards |

Related skills: `seo-plan`, `seo-audit`, `seo-drift`, `seo-publish`, `seo-content`, `seo-technical`.

## 2. FLOW model

| Letter | Question | Artifact |
|---|---|---|
| **F - Focus** | What single constraint matters most this quarter? | Constraint statement with evidence |
| **L - Leverage** | Which work compounds across pages, templates or surfaces? | Prioritised portfolio |
| **O - Orchestrate** | Who does what, in what order, with which dependencies? | Sequenced plan and RACI |
| **W - Watch** | How will drift and results be detected? | Leading/lagging indicators and cadence |

## 3. Focus

The binding constraint is the factor that limits the outcome more than any other. Name one.

| Candidate constraint | Evidence | Why it binds |
|---|---|---|
| Measurement absent | No reliable baseline or events | Cannot prioritise or verify |
| Indexation blocked | Crawl, robots, canonical or quality issue | Traffic cannot materialise |
| Template defect | Repeated finding across many URLs | Fixing one page will not scale |
| Content not differentiated | Low engagement, no information gain | More pages will not help |
| Conversion path broken | Drop-off at one step | Traffic gains leak away |
| Authority absent | No citations, proof or links | Competitive topics unreachable |
| Capacity absent | Owner overloaded | Plan cannot be delivered |

Rules:

- "Everything is important" is not a focus.
- Fix measurement before optimising what cannot be measured.
- Fix a template before rewriting individual pages.
- Do not choose a constraint the team cannot influence this quarter.

## 4. Prioritisation

Score with evidence, not gut feel:

```text
priority = (impact x confidence) / effort
```

Then adjust for:

- Hard dependencies (cannot start until X ships).
- Compliance, security or indexation risk.
- Reversibility and blast radius.
- Capacity of the named owner.
- Whether the work unlocks other work.

| Priority | Criteria | Response |
|---|---|---|
| P0 | Indexation, security, checkout or legal risk | Stop other work; fix now |
| P1 | Binding constraint or money template | Current sprint |
| P2 | Compounding improvement | Next sprint |
| P3 | Nice-to-have | Backlog with review date |
| Won't do | No evidence, no capacity or poor fit | Record the reason |

## 5. Orchestrate

| Workstream | Owner | Depends on | Deliverable | Exit check |
|---|---|---|---|---|
| Measurement | Analyst | Access | Events and baseline | Definitions approved |
| Technical foundation | Developer | Measurement | Template and index fixes | Re-crawl clean |
| Content | Editor | Brief and expert | Priority pages | Quality bar met |
| Conversion | Designer | Content | Test or flow fix | Readout recorded |
| Authority | Marketer | Proof asset | Published asset | Citations or mentions observed |
| Reporting | Reporter | All | Monthly review | Decision log updated |

Rules:

- Every workstream has one accountable owner, not a committee.
- Limit work in progress: one or two active items per owner.
- Sequence dependencies explicitly; parallelise only independent work.
- Define "done" as an observable state, not an activity.
- Escalate a blocked item within one cadence, not at quarter end.

## 6. Watch

| Layer | Leading indicator | Lagging indicator | Guardrail |
|---|---|---|---|
| Measurement | Events live, baseline saved | Decision latency | Definitions unchanged |
| Technical | Rule pass rate, crawl errors | Indexed valid pages | No new P0 |
| Content | Briefs approved, pages meeting bar | Non-brand impressions, CTR | Quality review pass |
| Conversion | Test live, sample accruing | Activation, revenue | Refund or lead quality stable |
| Authority | Assets published, outreach sent | Referring domains, citations | No paid links |
| Operations | Cadence held, blockers cleared | Quarter outcomes | WIP limit respected |

Cadence:

- **Weekly:** status, blockers, leading indicators, next action.
- **Monthly:** drift, score, KPIs, risks, re-prioritisation.
- **Quarterly:** outcomes, learning, next constraint and budget.

## 7. Decision log

```text
Date:
Decision:
Constraint or opportunity:
Options considered:
Evidence:
Owner:
Expected effect:
Review date:
Outcome:
```

Every major trade-off is recorded. Reopening a settled decision requires new evidence.

## 8. Output contract

```text
## Focus
Binding constraint, evidence, why now

## Leverage
Prioritised portfolio with impact, confidence, effort

## Orchestrate
Workstreams, owners, dependencies, WIP limits, exit checks

## Watch
Leading and lagging indicators, guardrails, cadence

## Decisions
Log entries and open questions

## Risks
Risk, trigger, mitigation, owner

## Limits
Capacity, data, dependencies

## Next review
Date, attendees, decisions required
```

## 9. Safety and boundaries

- Do not claim a constraint without evidence.
- Do not overload owners or hide capacity gaps.
- Do not execute production writes without approval, a dry run and rollback.
- Do not re-baseline or redefine metrics to make results look better.
- Do not promise rankings, traffic, revenue or delivery dates without assumptions.
- Do not leave a P0 open while starting new growth work.
- Do not treat activity volume as progress.
- Keep client data, credentials and personnel details out of plans.

## 10. Quality gates

- [ ] One binding constraint is named with evidence.
- [ ] The portfolio fits real capacity.
- [ ] Every item has an owner, dependency and observable exit check.
- [ ] WIP limits are explicit.
- [ ] Leading and lagging indicators are defined.
- [ ] The decision log is current.
- [ ] P0 risks are not deferred behind growth work.
- [ ] No outcome guarantee or hidden trade-off appears.
