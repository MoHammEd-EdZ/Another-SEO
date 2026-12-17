# 90-Day SEO Plan

Use this template after a baseline exists. A plan written before measurement is a hypothesis list, not a plan. Replace every bracketed field; delete sections that do not apply and say why.

## 1. Document control

| Field | Value |
|---|---|
| Client / site | [name and canonical origin] |
| Business model | [saas / local / other; CLI `--model`) |
| Markets and languages | [countries, languages, currencies] |
| Plan owner | [name, role] |
| Executive sponsor | [name, role] |
| Period | [YYYY-MM-DD to YYYY-MM-DD] |
| Baseline run | [path to `.seo/runs/...`, date, command and flags] |
| Methodology | SEARCH 1.0.0, deterministic engine rules |
| Status | draft / approved / active / closed |

## 2. Executive decision

Write no more than five sentences:

1. The site's measured state in one line, including whether the score is suppressed.
2. The single binding constraint for the quarter.
3. The three bets the team will fund.
4. What the team will explicitly not do this quarter.
5. The decision the sponsor must make now.

## 3. Baseline and evidence

| Input | Value | Source | Date | Confidence |
|---|---|---|---|---|
| Site score | [n/100 or Baseline incomplete] | `summary.json` | [date] | [high/medium/low] |
| Evidence coverage | [n%] | `summary.json` | [date] | measured |
| Pillars scored | [n/6] | `summary.json` | [date] | measured |
| Pages audited | [n] of estimated [n] | crawl report | [date] | measured |
| Suppression reasons | [list or none] | `summary.json` | [date] | measured |
| Search Console data | [period and property] | export | [date] | imported |
| Analytics / CRM | [period and definition] | export | [date] | imported |
| Backlinks | [provider and date or not measured] | import | [date] | imported |
| AI citation panel | [model, locale, prompts, n] | manual panel | [date] | observed |
| Competitor set | [URLs] | agreed list | [date] | expert |

Limitations to carry into every review:

- The measured score is rule-based and not a ranking, traffic or revenue forecast.
- Backlinks and AI citations are not measured by the engine in this release.
- A different page cap or opt-in set is a different measurement.

## 4. Diagnosis by pillar

| Pillar | Score | Evidence state | Root cause | Constraint? |
|---|---:|---|---|---|
| Structure | [n or insufficient] | [n/n rules] | [template or systemic issue] | [yes/no] |
| Experience | [n or insufficient] | [n/n rules] | [cause] | [yes/no] |
| Authority | [n or insufficient] | [n/n rules] | [cause] | [yes/no] |
| Relevance | [n or insufficient] | [n/n rules] | [cause] | [yes/no] |
| Conversion | [n or insufficient] | [n/n rules] | [cause] | [yes/no] |
| Horizon | [n or insufficient] | [n/n rules] | [cause] | [yes/no] |

Name one binding constraint and justify it. "Everything is weak" is not a constraint.

## 5. Goals

Use three goals at most. Each goal needs a baseline, a target range, a guardrail and an owner.

| Goal | Baseline | Target range | Guardrail | Owner | Confidence |
|---|---|---|---|---|---|
| G1 [business outcome] | [value and date] | [+x to +y by date] | [metric must not fall] | [name] | [high/medium/low] |
| G2 [search outcome] | [value] | [range] | [guardrail] | [name] | [...] |
| G3 [quality or readiness outcome] | [value] | [range] | [guardrail] | [name] | [...] |

Rules:

- If no baseline exists, the goal is "establish baseline" with a date.
- Use ranges, not single promised numbers.
- Separate leading indicators from lagging outcomes.
- Never target a rank position or an AI citation directly; target the conditions that make them possible.

## 6. Workstreams

| Workstream | Pillar | Owner | Effort | Dependency | Leading indicator | Lagging indicator | Exit check |
|---|---|---|---|---|---|---|---|
| WS1 Measurement and events | Structure / Horizon | [analyst] | [days] | access | events live | data completeness | definitions approved |
| WS2 Indexation and templates | Structure | [dev] | [days] | WS1 | rule pass rate | indexed valid pages | re-crawl clean |
| WS3 Priority page quality | Relevance | [content] | [days] | WS2 | pages meeting bar | impressions and CTR | editorial review |
| WS4 Conversion path | Conversion | [design/dev] | [days] | WS3 | funnel completion | leads or revenue | test readout |
| WS5 Authority and GEO proof | Authority / Horizon | [marketer] | [days] | WS3 | assets published | mentions or citations | panel shift |
| WS6 Ops and reporting | All | [reporter] | [days] | WS1 | cadence kept | decision latency | monthly review held |

Add a "will not do" row for each deferred idea and its reason. Deferred work is a decision, not a failure.

## 7. Thirteen-week milestones

| Week | Milestone | Deliverable | Owner | Evidence of completion |
|---:|---|---|---|---|
| 1 | Access and measurement | GSC, analytics, CRM, audit rerun | analyst | access list signed off |
| 2 | Baseline accepted | Scope, limitations, owners | strategy lead | baseline note approved |
| 3-4 | Critical fixes | P0 fixes and verification runs | dev | rule outcomes improved |
| 5-6 | Template fixes | Title, meta, canonical, sitemap | dev | template pass rate |
| 7-8 | Content sprint 1 | Priority pages rewritten | content | page quality bar |
| 9-10 | Conversion test | Test live with power estimate | design | readout recorded |
| 11-12 | Authority and GEO assets | Proof asset, access fixes | marketer | published and indexed |
| 13 | Quarter review | Results, drift, next bets | reporter | decision log updated |

## 8. Capacity and budget

| Resource | Available | Allocated | Gap | Assumption |
|---|---:|---:|---:|---|
| Engineering days | [n] | [n] | [n] | [rate or vendor] |
| Content days | [n] | [n] | [n] | [rate or vendor] |
| Design days | [n] | [n] | [n] | [rate or vendor] |
| Analytics days | [n] | [n] | [n] | [rate or vendor] |
| Tool and data budget | [range] | [range] | [range] | [approved vendors only] |
| Paid media support | [range] | [range] | [range] | [not a substitute for organic fixes] |

All costs are ranges with stated assumptions. Do not hide a dependency on a paid API or agency retainer.

## 9. Owners and RACI

| Activity | Responsible | Accountable | Consulted | Informed |
|---|---|---|---|---|
| Baseline and reporting | analyst | strategy lead | client lead | sponsor |
| Technical fixes | developer | engineering lead | strategy lead | client lead |
| Content production | editor | content lead | subject expert | strategy lead |
| Conversion tests | designer | product lead | analyst | sponsor |
| Digital PR and proof | marketer | marketing lead | legal | strategy lead |
| Compliance review | legal | client lead | strategy lead | sponsor |

## 10. Risks and dependencies

| Risk | Likelihood | Impact | Trigger | Mitigation | Owner |
|---|---|---|---|---|---|
| Baseline stays incomplete | M | H | coverage below 60% at week 4 | measurement sprint, connector approval | analyst |
| Dev capacity pulled | M | H | sprint allocation below plan | pre-agreed minimum, scope cut list | eng lead |
| Algorithm or AI-surface shift | M | M | unexplained drift | monitor, do not panic-rewrite | strategist |
| Content quality fails review | M | M | two rejected drafts | brief and editor early | content lead |
| Compliance block | L | H | legal rejection | review before production | client lead |
| Tracking misconfigured | M | H | missing events | event QA in week 1 | analyst |

## 11. Measurement and review

- Weekly: workstream owners update status, blockers and evidence links.
- Monthly: score and coverage rerun with identical flags; drift compared; priorities adjusted.
- End of quarter: results against ranges, decision log, next-quarter options.
- The measurement plan is `templates/measurement-plan.md`; attach it to this plan.

## 12. Approval

| Role | Name | Decision | Date |
|---|---|---|---|
| Sponsor | [name] | approved / changes requested | [date] |
| Strategy lead | [name] | approved | [date] |
| Client lead | [name] | approved | [date] |

Writes to production systems remain gated: explicit approval, dry run, rollback note, verification.
