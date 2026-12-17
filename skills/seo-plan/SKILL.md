---
name: seo-plan
description: Use when the user asks for an SEO strategy, 90-day plan, roadmap, budget, KPI tree, team ownership model or prioritization, or needs audit findings turned into an executable program.
---

# SEO strategy and execution plan

Turn evidence into a sequenced program with owners, budgets, leading indicators and a review cadence. A plan is not a list of tactics. It is a set of choices about where to spend constrained capacity.

Related skills: `seo-flow` for execution, `seo-drift` for baseline comparison, `seo-audit` for evidence, and the specialist skills for the workstreams a plan names.

## 1. Inputs

| Input | Required | Default |
|---|---|---|
| Business model | Yes | `default` |
| Primary business goal | Yes | Clarify before planning |
| Baseline audit or performance data | Strongly preferred | Run `seo-audit` or a two-week measurement sprint |
| Markets and languages | Yes | User's market |
| Team and capacity | Yes | Ask for roles and hours |
| Budget range and currency | Yes | Range, not false precision |
| Time horizon | Yes | 90 days plus a 12-month view |
| Constraints | Yes | Legal, brand, platform, sales cycle |
| Existing initiatives | Yes | Avoid duplicate work |

If the baseline is missing, the first plan milestone is measurement. Do not invent a starting score, traffic number or keyword volume.

## 2. Baseline gate

Use the engine where available:

```bash
aseo init
aseo doctor
aseo audit https://example.com --max-pages 50 --out .seo/runs/plan-baseline --model saas --lang en
```

Read from `summary.json`:

- `score.siteScore` and `score.suppressed`
- `score.evidenceCoverage`, `score.pillarsScored`, `score.confidence`
- `score.pillars` and their evidenced rules
- `site.pagesAudited`, `site.crawlCoverage`
- `limitations`

If the score is suppressed, the plan starts with the missing evidence, not with a target. A plan built on "Baseline incomplete" must say so on page one.

## 3. Business-model diagnosis

| Model | Demand and money pages | Priority pillars | Primary KPI | Typical constraint | First proof |
|---|---|---|---|---|---|
| SaaS / B2B | Problem, solution, comparison, integration, pricing, docs | Relevance, Authority, Conversion | Qualified signups or pipeline | Long sales cycle, attribution | Activation and pipeline by landing page |
| Local service | Service plus location, emergency, proof, booking | Conversion, Authority, Horizon | Calls, forms, bookings | Proximity, reviews, capacity | Qualified actions by location |
| E-commerce | Category, product, comparison, buying guides | Structure, Conversion, Relevance | Non-brand revenue and conversion rate | Facets, feeds, CWV, returns | Revenue per indexable template |
| Publisher | News, evergreen explainers, reviews, archives | Relevance, Authority, Horizon | Engaged sessions, subscriptions | Freshness, crawl budget, trust | Returning and subscribed readers |
| Agency / consultant | Service, case study, thought leadership, pricing | Authority, Conversion, Relevance | Qualified leads | Differentiation, proof | Lead quality by source |
| Marketplace | Supply, demand, category, location, trust | Structure, Relevance, Conversion | Active listings and transactions | Thin pages, duplication, trust | Match rate and transaction quality |
| Default | Mixed | Relevance, Structure, Conversion | One agreed business outcome | Unclear model | A measurable action |

Diagnosis questions:

1. Where does revenue or mission value actually come from?
2. Which page types carry that value?
3. What is the binding constraint: demand, crawl, relevance, trust, conversion or capacity?
4. What can this team change in 90 days?
5. What must not change because of brand, legal or platform risk?

## 4. Goal and KPI tree

Build one tree from the business goal to observable metrics.

```text
Business goal
  -> SEO objective
    -> Outcome metric (lagging)
      -> Leading indicators (weekly or monthly)
        -> Guardrails (do not harm)
```

Example structure with placeholders:

| Level | Metric | Formula | Source | Cadence | Owner |
|---|---|---|---|---|---|
| Business | Qualified pipeline | Qualified opportunities x average value | CRM | Monthly | Sales/exec |
| SEO outcome | Non-brand organic conversions | Conversions from non-brand organic | Analytics + CRM | Monthly | SEO lead |
| Leading | Indexable money pages | Indexable canonical money URLs / planned money URLs | Crawl + console | Weekly | Technical SEO |
| Leading | Template rule pass rate | Passing pages / applicable pages | `aseo` findings | Biweekly | Dev |
| Leading | Priority page conversion rate | Conversions / sessions on priority pages | Analytics | Monthly | CRO |
| Guardrail | Crawl errors | 5xx and 4xx internal URLs | Crawl | Weekly | Dev |
| Guardrail | Brand demand | Branded search volume or branded sessions | Console/analytics | Monthly | Marketing |

Target-setting rules:

- Derive targets from baseline, capacity and observed lag.
- Use a range: low, base, high, with assumptions.
- If no baseline exists, set a measurement target first, then a performance target.
- Never use an industry benchmark as a promise.
- Separate leading indicators you control from lagging outcomes you influence.

KPI anti-patterns: sessions alone, average position alone, word count, number of backlinks without quality, "AI mentions" without a panel, and any metric whose source cannot be named.

## 5. FLOW operating loop

### Focus

Define the one problem worth solving this quarter.

Output:

```text
Business goal:
Audience:
Binding constraint:
Baseline:
Success metric:
Non-goals:
Constraints:
```

A plan that tries to fix technical debt, publish 40 articles, build links and redesign the site in 90 days with two people has not focused.

### Leverage

Choose the few initiatives with the highest impact per unit of effort and confidence.

- Group findings by root cause, not by page.
- Identify enablers: measurement, indexation, template fixes, analytics events.
- Prefer changes that affect a template or a segment.
- Name the dependency chain for each initiative.
- Cut initiatives that cannot be owned or measured.

Output: a portfolio of 3-7 initiatives with impact, confidence, effort and dependency.

### Orchestrate

Turn the portfolio into sequenced work.

- Assign one accountable owner per initiative.
- Set start and finish windows.
- Define the deliverable and the exit criterion.
- Reserve capacity for review, QA and rollback.
- Keep a decision log and an experiment register.
- Sequence measurement before scale, and indexation before content volume.

Output: the 90-day plan, budget, RACI and risk register.

### Watch

Keep the plan honest after launch.

- Weekly: deploy and incident check.
- Monthly: KPI review, initiative status, budget, risks.
- Quarterly: portfolio review, bets, next-quarter plan.
- Watch for drift: new templates, migrations, CMS changes, algorithm updates, AI-surface changes.
- Retire work that is not producing the expected leading indicator.

Output: monthly review pack, updated plan, decision log.

## 6. Prioritization model

Score each initiative on four dimensions.

| Dimension | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Impact | Minimal | Localized | Segment-level | Many valuable URLs | Site-wide revenue or indexation |
| Confidence | Speculative | Expert hypothesis | Partial evidence | Strong evidence | Reproduced measurement |
| Effort | Hours | One day | Several days | Multi-week | Multi-month program |
| Dependency | None | Soft dependency | Prerequisite for one stream | Prerequisite for several | Blocked until a major change |

Base score: `(Impact x Confidence) / Effort`.

Apply a dependency multiplier:

| Dependency state | Multiplier |
|---|---|
| None | 1.0 |
| Soft or parallel | 0.7 |
| Hard prerequisite | 0.4 |

Priority bands:

- `>= 8`: P0, start now.
- `4 - 7.9`: P1, current quarter.
- `< 4`: P2, backlog or drop.

Mandatory work bypasses the score: security, legal compliance, indexation loss, data loss and accessibility blockers.

Portfolio mix:

- **Quick wins:** high confidence, low effort, visible momentum.
- **Big bets:** high impact, lower confidence, need an experiment or evidence asset.
- **Foundations:** measurement, architecture, design system, analytics.
- **Fill-ins:** low effort, low impact; use only to fill capacity.

Limit work in progress. A half-finished migration is worse than a planned one.

## 7. Ninety-day plan

| Window | FLOW stage | Workstreams | Deliverables | Exit criteria |
|---|---|---|---|---|
| Days 0-14 | Focus | Baseline, KPI tree, owners, analytics events, critical blockers | Accepted baseline, measurement plan, RACI | Baseline reproducible; P0 owner assigned |
| Days 15-30 | Leverage | Indexation, templates, canonical, redirects, sitemap, priority page briefs | Fix batch 1, page briefs, internal link plan | Template rule pass rate improves |
| Days 31-60 | Orchestrate | Content production, schema, conversion tests, digital PR, GEO assets | Published assets, experiments live, authority outreach | Agreed pages meet quality bar; experiments have sample plans |
| Days 61-90 | Watch | Measure, prune, scale winners, prepare next quarter | Review pack, next-quarter bets, updated risk register | Leading indicators reviewed; next plan approved |

Sequencing rules:

- Measurement before optimization.
- Indexation before content scale.
- Template fixes before one-off page fixes, unless a single page carries most of the value.
- Conversion work before paid amplification.
- Authority work needs a real asset or story; it cannot be outsourced to generic outreach.
- GEO work starts with access and evidence, not with llms.txt alone.

## 8. Budget model

Build a range with assumptions, not a single number.

```text
Total = labor + content + technical + tools + digital PR + paid amplification + contingency
```

| Line | Driver | Lean | Standard | Aggressive | Assumption |
|---|---|---|---|---|---|
| Labor | FTE months x local rate | 0.5 FTE | 1-1.5 FTE | 2-3 FTE | State currency and period |
| Content | Assets x cost per asset | 4 assets | 8-12 assets | 20+ assets | Includes editing and QA |
| Technical | Dev days x rate | 5 days | 15 days | 30+ days | Migration and template work |
| Tools | Crawl, analytics, data | Core only | Core plus one dataset | Multiple sources | No mandatory paid API |
| Digital PR | Campaigns and outreach | 1 campaign | 2-3 campaigns | Ongoing program | Includes creative production |
| Paid amplification | Optional distribution | None | Test budget | Scaled | Separate from organic performance |
| Contingency | Risk and rework | 10% | 15% | 20% | Not a slush fund |

Budget rules:

- Show FTE months and external spend separately.
- State currency, tax treatment and period.
- Tie each line to an initiative and a deliverable.
- If the budget cannot fund the plan, cut scope explicitly. Do not spread the same plan thinner.
- Do not promise a return multiple. Show the mechanism and the measurement.

## 9. Owners and RACI

| Activity | Exec sponsor | SEO lead | Developer | Content lead | Design | PR | Analytics |
|---|---|---|---|---|---|---|---|
| Strategy and goals | A | R | C | C | I | C | C |
| Baseline and audit | I | A/R | C | I | I | I | C |
| Technical fixes | I | C | A/R | I | I | I | I |
| Content production | I | C | I | A/R | C | I | I |
| Schema and templates | I | C | A/R | C | C | I | I |
| Digital PR | I | C | I | C | C | A/R | I |
| Conversion tests | I | C | C | C | A/R | I | C |
| Measurement | I | A | C | I | I | I | R |
| Publishing | I | A | C | R | I | I | I |

Rules: one accountable owner per row; consult the people who can block the work; keep the matrix small enough to use. If an agency owns delivery, the client still owns the business goal and data access.

## 10. Risk register

| Risk | Likelihood | Impact | Trigger | Mitigation | Owner |
|---|---|---|---|---|---|
| Migration or replatform loses indexation | Medium | High | Redirect map missing | Freeze, map, dry run, rollback | Technical lead |
| Algorithm update changes visibility | Medium | High | Sudden decline | Diversify, protect quality, review evidence | SEO lead |
| AI surface changes citation behavior | High | Medium | Panel shifts | Re-run panel, adjust access and evidence | SEO lead |
| Content quality or accuracy failure | Medium | High | Review backlog | Editorial gate, named author, sources | Content lead |
| Key-person dependency | Medium | High | Single owner | Document, pair, train | Exec sponsor |
| Budget cut mid-quarter | Medium | High | Finance review | Tiered scope, protect P0 | Exec sponsor |
| Legal or compliance issue | Low | High | Regulated claim | Legal review, evidence file | Legal |
| Measurement gap | High | Medium | Missing events or access | Fix tracking before scale | Analytics |
| Vendor lock-in | Medium | Medium | Paid dependency | Keep core exportable | SEO lead |

Review the register monthly. A risk without an owner and a trigger is decoration.

## 11. Review cadence

| Cadence | Length | Inputs | Decisions | Output |
|---|---|---|---|---|
| Weekly ops | 30 min | Deploys, incidents, blockers, experiment status | Unblock, reassign | Action list |
| Monthly review | 60-90 min | KPI tree, initiative status, budget, risks, panel results | Continue, adjust, stop | Updated plan and decision log |
| Quarterly strategy | Half day | Outcomes, portfolio, market changes, capacity | Bets, budget, next quarter | Approved roadmap |

Monthly agenda:

1. Business outcome and guardrails.
2. Leading indicators versus plan.
3. Initiative status and evidence.
4. Experiments: valid, invalid, inconclusive.
5. Budget and capacity.
6. Risks and decisions.
7. Next month's commitments.

Keep a decision log: date, decision, evidence, owner, revisit date. Keep an experiment register: hypothesis, change, metric, sample, result, decision.

## 12. Arabic output

When the user writes Arabic, deliver the plan in Arabic.

- Use RTL-friendly Markdown and headings.
- Keep framework names in English with a short Arabic gloss: `SEARCH`, `CITE`, `FLOW`.
- Keep rule IDs, CLI commands, URLs, code, file names and metric formulas in English.
- Keep numbers and dates unchanged; do not convert currencies unless asked.
- Translate strategy and narrative, not evidence. Quote measured findings exactly.
- Use `aseo audit ... --lang ar` for the report language tag when appropriate.
- Avoid literal translations of technical terms that are clearer in English; add the Arabic explanation beside them.

## 13. Quality gates

- [ ] The plan names one binding constraint and one primary goal.
- [ ] The baseline is real, or the first milestone is measurement.
- [ ] Every initiative has an owner, window, deliverable and exit criterion.
- [ ] Every initiative has a leading and a lagging indicator.
- [ ] The budget shows assumptions, currency and capacity.
- [ ] Dependencies are sequenced, not ignored.
- [ ] Risks have triggers, mitigations and owners.
- [ ] The review cadence has dates and a decision log.
- [ ] No invented benchmark, guarantee or black-hat tactic appears.
- [ ] Scope matches the team's actual capacity.

## 14. Safety and boundaries

- Do not promise rankings, traffic, revenue, AI citations or a budget outcome.
- Do not build targets on a baseline the audit did not produce.
- Do not recommend purchased links, fake reviews, doorway pages, scraped content or mass AI spam.
- Do not plan writes without an owner, approval path, dry run and rollback note.
- Do not store client data or credentials in the plan.
- Do not hide a dependency, compliance risk or capacity gap to make the plan look stronger.
- Do not treat an assumption as a measurement; label it.
- Do not claim a specialist skill or connector ran when it did not.
- Keep the plan within the team's real capacity, or state the trade-off explicitly.

## 15. Output contract

```markdown
## Executive decision
## Baseline and diagnosis
## Focus
## Leverage portfolio
## 90-day plan
## Budget and capacity
## RACI
## KPI tree
## Risks
## Review cadence
## Limits and next step
```

The executive decision is three to five sentences: the constraint, the bet, the expected leading indicator, the cost and the review date.

## 16. Handoffs

| Need | Skill |
|---|---|
| Measured baseline or finding detail | `seo-audit` |
| Page-level content or conversion work | `seo-page` |
| Crawl, index, redirect or rendering fix | `seo-technical` |
| AI access, citations or prompt panel | `seo-geo` |
| Deep schema, local, e-commerce, backlinks or publishing | `seo-schema`, `seo-local`, `seo-ecommerce`, `seo-backlinks`, `seo-publish` |

Planning is bounded by installed capability and real capacity. Do not promise a specialist deliverable the pack cannot produce.
