# SaaS Search Playbook

How organic search creates qualified pipeline for a SaaS business. This playbook assumes a self-serve or sales-assisted product with a defined ICP, a trial or demo path, and a CRM that can attribute pipeline. Adapt the page portfolio to the actual buying motion.

## 1. When this playbook fits

Use it when:

- Revenue depends on trials, demos, subscriptions or expansion.
- Buyers research categories, alternatives and use cases before contacting sales.
- The product has a definable ICP and a repeatable onboarding path.

It fits less well for pure marketplaces, local services or ad-supported publishers. Use the closest playbook and state the adaptation.

## 2. Commercial diagnosis

Before choosing keywords or pages, answer:

| Question | Why it changes the work | Source |
|---|---|---|
| Who is the ICP and who is the user? | Determines query language and proof | CRM, interviews |
| What are the top three jobs-to-be-done? | Defines use-case and comparison pages | Sales calls, support |
| Where does the funnel leak? | Decides whether to fix traffic, activation or expansion | Analytics, CRM |
| What is the average contract value and sales cycle? | Sets how much content and proof is justified | Finance |
| Which segments expand? | Prioritises post-signup content | Product data |
| Which competitors appear in deals? | Frames alternatives and comparison pages | CRM loss reasons |
| What can be demonstrated publicly? | Determines interactive and data assets | Product, legal |

The binding constraint is often not traffic. It may be message-market fit, trial activation, pricing clarity or trust. Search work should not be funded to compensate for a broken product funnel.

## 3. Query map by buying stage

Build the map from real language: sales calls, support tickets, search console queries, community threads and win/loss notes.

| Stage | Buyer question | Query families | Page type | Primary action |
|---|---|---|---|---|
| Problem aware | "How do I solve X?" | problem, symptom, manual process | Guide, explainer, template | Learn, subscribe |
| Solution aware | "What category solves X?" | category, software, tool | Category page, buyer guide | Compare, trial |
| Vendor aware | "Which tool is best?" | best, top, alternatives, vs | Comparison, alternatives, review | Demo, trial |
| Offer aware | "Does this product do X?" | feature, integration, use case | Feature, integration, use-case page | Trial, demo |
| Deciding | "How much and how fast?" | pricing, implementation, security | Pricing, onboarding, trust pages | Buy, book |
| Post-purchase | "How do I get value?" | how to, setup, template | Docs, academy, templates | Activate, expand |

Rules:

- One page type per dominant intent. Do not force a comparison query onto a feature page.
- Do not build a page for every keyword permutation. Build for a distinct job.
- A "best X" page must actually compare options, including honest trade-offs. Fake rankings and invented reviews are prohibited.
- If the brand is not yet in the consideration set, problem and solution content may matter more than bottom-funnel pages.

## 4. Page portfolio

| Page type | Job | Minimum evidence | Common failure |
|---|---|---|---|
| Homepage | Category clarity and proof | ICP, outcome, proof, next step | Vague category language |
| Product / feature | Explain one capability and its outcome | Screenshots, limits, use cases, CTA | Feature list with no job |
| Use case | Connect product to a workflow | Before/after, example, metrics method | Generic industry filler |
| Integration | Show a real, supported connection | Setup steps, permissions, limits | Claimed integration that is not live |
| Comparison / alternatives | Help a buyer decide | Criteria, honest trade-offs, sources | Straw-man competitor |
| Pricing | Reduce cost uncertainty | Units, limits, currency, FAQ | Hidden fees and ambiguous seats |
| Templates / tools | Earn links and emails | Real utility, no forced signup | Gated empty template |
| Docs / academy | Retain and activate | Accurate, versioned, searchable | Stale screenshots |
| Trust / security | Remove deal blockers | Certifications, subprocessors, status | Unverifiable claims |
| Glossary | Define the category | Clear definitions, internal links | Thin SEO filler |

Portfolio rule: every stage needs at least one credible destination. A site with ten bottom-funnel pages and no problem-aware content has a narrow ceiling.

## 5. Programmatic pages

Programmatic is justified when the page has a distinct job, real data and a path to quality.

| Pattern | Good use | Required controls |
|---|---|---|
| Integration pages | Each live integration with setup and limits | Only live integrations; unique content; no empty pages |
| Template libraries | Each template genuinely usable | Preview, instructions, category links |
| Location or segment pages | Real operational difference | Unique proof, local contact, no doorway clones |
| Data pages | Original data with a clear method | Methodology, date, update owner |
| Glossary | Category education | Definitions, examples, internal links |

Do not index pages that differ only by a swapped city or keyword. If a page has no unique evidence, keep it out of the index and link it from a hub.

## 6. Content operations

A repeatable system beats heroics.

| Step | Artifact | Owner | Quality gate |
|---|---|---|---|
| Select | Prioritised topic with evidence | strategist | query and business case |
| Brief | Intent, outline, proof, internal links | editor | answers the query, no filler |
| Draft | Page with answer-first structure | writer | claims sourced |
| Expert review | Product or subject check | expert | accuracy and limits |
| Edit | Structure, clarity, accessibility | editor | style and reading level |
| Build | Template, schema, performance | developer | passes measured rules |
| Publish | Indexing, links, monitoring | marketer | request indexing where appropriate |
| Refresh | Review date and update log | owner | content still accurate |

Cadence:

- Weekly: one or two substantive pages, not ten shallow posts.
- Monthly: refresh the highest-value pages and fix decay.
- Quarterly: prune or consolidate pages that no longer serve a job.

## 7. Authority and digital PR

Authority cannot be bought with links. Build assets people cite:

- Original benchmarks from anonymised product data.
- Templates, calculators and checklists with genuine utility.
- Expert commentary on category changes.
- Open methodology and transparent corrections.
- Partnerships with communities the ICP already trusts.

Measure: referring domains from relevant sources, branded search, direct traffic, mentions in category roundups, and citation presence in AI answers. Do not promise a link count or a domain-rating target.

## 8. Activation and revenue linkage

Search should connect to product and revenue metrics:

```
Non-brand impressions
→ qualified organic sessions
→ trial or demo starts
→ activation (first value event)
→ paid conversion
→ expansion
```

Define the activation event with product. A traffic win that produces unactivated trials is not a business win.

Attribution rules:

- Name the model (last click, first touch, position-based).
- Reconcile with CRM pipeline, not only analytics.
- Separate brand and non-brand.
- Report ranges and uncertainty, not false precision.

## 9. Ninety-day plan

| Window | Focus | Key work | Exit check |
|---|---|---|---|
| Days 0-14 | Measurement | GSC, analytics, CRM events, baseline audit | definitions signed off |
| Days 15-30 | Structure and templates | indexation, canonical, title/meta, internal links | template rule pass improves |
| Days 31-60 | Priority pages | three to five commercial pages rebuilt | page quality bar met |
| Days 61-90 | Proof and tests | original asset, one conversion test, docs refresh | leading indicators move |

Do not launch a large content calendar before the measurement and template foundations are stable.

## 10. KPI tree and targets

| Layer | Metric | Source | Target style |
|---|---|---|---|
| Visibility | Non-brand impressions by cluster | GSC | range vs baseline |
| Demand capture | Qualified organic sessions | GA4 | range |
| Activation | Trial starts and first-value rate | Product | relative improvement |
| Revenue | Pipeline influenced, closed-won | CRM | range with assumptions |
| Efficiency | Cost per qualified lead | Finance | ceiling |
| Quality | Measured score and coverage | `summary.json` | floor |
| AI surface | Citation presence in panel | manual panel | narrative and n |

Targets are ranges derived from baseline and capacity. Never promise a rank, a traffic multiple or a citation.

## 11. Budget model

| Line | Typical range | Notes |
|---|---|---|
| Strategy and analysis | 10-15% of program | Includes reporting and planning |
| Content production | 35-45% | Briefs, writing, expert review |
| Technical delivery | 20-30% | Templates, performance, migrations |
| Digital PR and assets | 10-20% | Data, design, outreach |
| Tools and data | 5-10% | Approved vendors only |
| Contingency | 10% | Migrations and algorithm shifts |

Percentages are planning aids, not benchmarks. Adjust to the actual constraint.

## 12. Risks

| Risk | Signal | Response |
|---|---|---|
| Traffic without pipeline | Sessions rise, trials flat | Revisit intent and offer |
| Content bloat | Many pages, few conversions | Prune and consolidate |
| Programmatic thin pages | Indexed, no impressions | Noindex and improve sources |
| Competitor comparison risk | Legal or brand objection | Evidence, tone and approval |
| Dependency on one channel | Concentration in one cluster | Diversify query and asset types |
| Measurement drift | Definitions change | Freeze definitions, reset baseline |
| AI-answer disintermediation | Fewer clicks on informational queries | Prioritise decision-stage and agent readiness |

## 13. Completion checklist

- [ ] ICP, jobs and buying stages are documented.
- [ ] The binding constraint is named.
- [ ] The page portfolio covers every stage with a real destination.
- [ ] Programmatic patterns have unique evidence and index controls.
- [ ] Content operations have owners and quality gates.
- [ ] Authority work is asset-based, not link buying.
- [ ] Activation and revenue metrics are defined with product.
- [ ] Targets are ranges with baselines and assumptions.
- [ ] The 90-day plan names what the team will not do.
