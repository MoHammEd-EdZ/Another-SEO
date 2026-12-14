# Measurement Plan

A measurement plan makes results comparable across runs and teams. Write it before work starts. Every metric needs a definition, an owner, a source, a baseline and a QA check.

## 1. Principles

1. Separate measured engine evidence, imported platform data, observed SERP/AI panels and expert judgment.
2. Use one definition per metric. If the definition changes, the metric resets.
3. Prefer a small set of decision-grade metrics over a dashboard with everything.
4. Never present a rule-based score as a business forecast.
5. State missing data as `unknown`; never impute a convenient number.
6. Keep raw exports for auditability and do not commit client data to the repository.

## 2. KPI tree

```
Business outcome
├─ Qualified demand
│  ├─ Non-brand impressions
│  ├─ New-query coverage
│  └─ Share of voice in the agreed query set
├─ Qualified visits
│  ├─ Organic sessions by landing template
│  └─ Engaged sessions or scroll depth
├─ Conversion
│  ├─ Primary action completion
│  ├─ Form start and submit
│  └─ Revenue or pipeline by source
└─ Quality guardrails
   ├─ Measured SEARCH score and coverage
   ├─ Crawl and index health
   ├─ Core Web Vitals state
   └─ AI citation presence (observed panel, not a ranking)
```

## 3. Metric definitions

| Metric | Definition | Source | Grain | Owner | Baseline | Target range | Guardrail |
|---|---|---|---|---|---|---|---|
| SEARCH site score | Weighted rule pass score from `summary.json` | `aseo audit` | run | analyst | [n or incomplete] | [range] | coverage >= 60% |
| Evidence coverage | Evidenced weight / applicable weight | `summary.json` | run | analyst | [n%] | [n%] | must not fall |
| Pillars scored | Pillars meeting evidence thresholds | `summary.json` | run | analyst | [n/6] | [n/6] | none |
| Valid indexed pages | Pages indexed and canonical to themselves | GSC / crawl | snapshot | analyst | [n] | [range] | no P0 regression |
| Crawl errors | 5xx or DNS failures per crawl | crawl log | run | dev | [n] | [range] | zero P0 paths |
| Template rule pass | Pass rate for a named rule on a template sample | `findings.json` | template | dev | [n%] | [range] | no decline on other templates |
| Non-brand impressions | GSC impressions excluding brand regex | GSC export | week | analyst | [n] | [range] | brand impressions not cannibalised |
| Organic conversions | Completed primary action from organic | GA4 / CRM | week | analyst | [n] | [range] | lead quality score stable |
| Pipeline influenced | Opportunity value with organic touch | CRM | month | revops | [value] | [range] | attribution method unchanged |
| CWV pass rate | URL group passing all three field metrics | CrUX / PSI | month | dev | [n%] | [range] | sample size stated |
| AI citation presence | Prompts where the brand is cited / prompts run | manual panel | panel | strategist | [n/n] | [range] | panel method unchanged |
| Drift count | New findings vs accepted baseline | `drift` in `summary.json` | run | reporter | [n] | [range] | investigation within 5 days |

## 4. Event definitions

Define these before launching a conversion test.

| Event | Trigger | Parameters | Destination | QA |
|---|---|---|---|---|
| `form_start` | First focus in the form | form_id, page_template | GA4 | debug view |
| `form_submit` | Successful server response | form_id, lead_type | GA4 + CRM | test submission |
| `cta_click` | Primary action click | cta_id, placement | GA4 | click test |
| `demo_request` | Booking confirmed | plan, source | CRM | duplicate check |
| `purchase` | Payment captured | value, currency, items | GA4 + backend | reconciliation |
| `phone_click` | Tel link tapped | location | GA4 | mobile test |
| `booking_start` | Booking flow entered | service | GA4 | staging test |

Rules:

- Client-side events alone are not conversion truth. Reconcile with the backend or CRM.
- Consent and privacy rules apply. Do not send personal data to analytics.
- A conversion test without a power estimate is a coin flip with extra meetings.

## 5. Baselines and targets

For each metric record:

- Baseline value, period and sample size.
- Whether the baseline is measured, imported or observed.
- Target range and the assumption behind it.
- The earliest date a real signal is possible.
- The guardrail that would pause the work.

If a baseline is missing, the target is the measurement itself with a date.

## 6. QA checklist

- [ ] Property, view and currency are correct.
- [ ] Brand regex is agreed and tested.
- [ ] Internal traffic is excluded.
- [ ] Events fire once and carry the expected parameters.
- [ ] Cross-domain and subdomain tracking behave as designed.
- [ ] Consent mode is configured and verified.
- [ ] Data freshness and sampling limitations are documented.
- [ ] One person owns definitions and sign-off.
- [ ] Exports are dated and stored outside the public repository.
- [ ] Score comparisons use identical URL, model, cap and network flags.

## 7. Reporting cadence

| Cadence | Audience | Content | Decision |
|---|---|---|---|
| Weekly | delivery team | workstream status, blockers, leading indicators | unblock or re-sequence |
| Monthly | client lead | score and coverage, drift, KPI movement, risks | continue, adjust or stop |
| Quarterly | sponsor | outcome against ranges, learning, next bets | fund next quarter |

Every report states:

1. What was measured and how.
2. What changed and why it is believed to have changed.
3. What is still unknown.
4. The decision requested.

## 8. Attribution and uncertainty

- Organic conversion attribution is imperfect; name the model used.
- Correlation with a release is not proof. Look for mechanism and timing.
- AI citation panels are samples, not censuses. Report n, locale, model and date.
- Score movement can come from coverage changes. Compare rule outcomes before scores.
- If two data sources disagree, present both and explain the difference.

## 9. Data handling

- Store raw exports in a restricted folder, not in `.seo/` under version control.
- Redact personal data, tokens and client-confidential values from reports.
- Name connector credentials by environment variable, never in a file.
- Keep a retention period and a deletion owner.
