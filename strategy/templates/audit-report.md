# Audit Report Template

A client-ready audit report answers four questions: what is the measured state, what does it mean, what should happen next, and how will we know it worked. Keep measured evidence and expert assessment visibly separate.

## 1. Cover

| Field | Value |
|---|---|
| Report title | SEO and search-readiness audit |
| Site | [canonical origin] |
| Prepared for | [client and contact] |
| Prepared by | [author, role] |
| Date | [date] |
| Methodology | SEARCH 1.0.0, Another SEO deterministic engine |
| Run reference | [run directory and command] |
| Mode | engine / manual |
| Model | [saas / local / other) |
| Page cap and opt-ins | [cap, `--check-external`, `--field-data`] |

## 2. Executive summary

Three decisions, not a feature tour:

1. **State:** the measured score or `Baseline incomplete`, with coverage and pages audited.
2. **Binding constraint:** the one issue that limits everything else.
3. **Next move:** the three actions for the next 30 days with owners.

Include one paragraph of context on the business goal and one line on what this audit does not cover.

## 3. Scope and limitations

| Item | Value |
|---|---|
| Origin and URL scope | [origin, sections, exclusions] |
| Pages crawled and audited | [n / n] |
| Crawl coverage | [n%] |
| Page cap | [n] |
| Network origins contacted | [list] |
| Opt-ins enabled | [external links, field data, connectors] |
| Data imported | [GSC, analytics, CRM, backlinks; dates] |
| Not measured | backlinks, AI citations, rankings, revenue |
| Known blockers | [WAF, login, JS rendering, robots] |

State plainly: the score is a rule-based baseline, not a ranking or revenue forecast. Suppressed means "not enough evidence", not "bad score".

## 4. SEARCH scorecard

| Pillar | Score | Weight | Evidenced rules | Reading |
|---|---:|---:|---|---|
| Structure | [n/100 or Insufficient] | [weight] | [n/n] | [one line] |
| Experience | ... | ... | ... | ... |
| Authority | ... | ... | ... | ... |
| Relevance | ... | ... | ... | ... |
| Conversion | ... | ... | ... | ... |
| Horizon | ... | ... | ... | ... |

Below the table:

- Overall score: [n/100 or Baseline incomplete].
- Evidence coverage: [n%]. Confidence: [high/medium/low]. Pillars scored: [n/6].
- Suppression reasons: [list].
- Model and methodology version.

Add a one-paragraph interpretation that names what the score does and does not support.

## 5. Top risks

| # | Severity | Rule or observation | Scope | Evidence | Consequence | Owner |
|---:|---|---|---|---|---|---|
| 1 | [critical/high] | [ST-xxx or EXP-xx] | [URL/template] | [fact] | [mechanism] | [role] |
| 2 | ... | ... | ... | ... | ... | ... |

Every risk needs a reproducible evidence pointer. Do not list a risk you cannot verify.

## 6. Top opportunities

| # | Opportunity | Pillar | Evidence | Effort | Confidence | Expected mechanism |
|---:|---|---|---|---|---|---|
| 1 | [specific change] | [pillar] | [fact] | [S/M/L] | [H/M/L] | [why it should help] |

Opportunities are not promises. State the mechanism and the measurement.

## 7. Findings by pillar

Group by root cause. For each group:

```text
Root cause:
Scope: [template, section, count of URLs]
Measured findings: [rule IDs and outcomes]
Expert assessment: [separate, labelled]
Evidence: [URLs, responses, screenshots, exports]
Consequence:
Fix:
Owner:
Verification:
Dependencies:
```

Repeat for Structure, Experience, Authority, Relevance, Conversion and Horizon. Put measured findings before expert assessment in every group.

## 8. Expert assessment (not scored)

| ID | Observation | Evidence | Confidence | Why it matters | Suggested action |
|---|---|---|---|---|---|
| EXP-01 | [judgment] | [specific page or export] | [H/M/L] | [mechanism] | [action] |

Rules:

- Expert assessment never changes the measured score.
- A judgment without evidence is removed or downgraded to a question.
- Opinions about brand, design or copy must name the audience and the job of the page.

## 9. Ninety-day roadmap

| Window | Focus | Deliverables | Owner | Exit check |
|---|---|---|---|---|
| Days 0-14 | Measurement and P0 | baseline accepted, critical fixes | [role] | reproducible score |
| Days 15-30 | Templates and indexation | fixes shipped and verified | [role] | rule pass rate |
| Days 31-60 | Relevance and conversion | priority pages, one test | [role] | quality bar met |
| Days 61-90 | Authority, GEO, scale | proof asset, access fixes | [role] | leading indicators |

Include what is explicitly out of scope this quarter.

## 10. Measurement plan

Summarise the KPI tree, baselines, target ranges, event definitions and reporting cadence. Link to the full `templates/measurement-plan.md`.

## 11. Methodology and provenance

- Pillars and weights, methodology version.
- Rule outcomes: pass, fail, warn, unknown, not applicable.
- Evidence thresholds and suppression rules.
- Data sources with dates.
- Network origins contacted and opt-ins used.
- Reproduction command.

## 12. Appendix

- Full finding list reference: `findings.json`.
- Full summary: `summary.json`.
- Crawl log and excluded URLs.
- Questions requiring client input.
- Glossary for non-specialist readers.

## 13. Quality check before sending

- [ ] The score matches `summary.json` exactly.
- [ ] Suppression and coverage are visible, not buried.
- [ ] Measured and expert findings are separated.
- [ ] Every top risk and opportunity has evidence and an owner.
- [ ] Every priority uses impact, confidence and effort.
- [ ] No ranking, traffic, revenue or citation guarantee appears.
- [ ] No invented benchmark, competitor metric or backlink count appears.
- [ ] Limitations are stated where they affect the conclusion.
- [ ] Writes and connector opt-ins are disclosed.
- [ ] The report has one clear next step.
