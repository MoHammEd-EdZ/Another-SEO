# Methodology

Another SEO uses one transparent scoring model across the engine, reports and skills. This document defines the methodology, the evidence thresholds and the limits of what the measured score can support.

## 1. Design goals

1. Reproducible findings from public evidence.
2. A score that cannot be inflated by opinion.
3. Explicit treatment of missing data.
4. A stable vocabulary for engineers, marketers and clients.
5. Honest degradation when the engine cannot run.

## 2. The SEARCH pillars

| Pillar | Question | Example evidence |
|---|---|---|
| **S - Structure** | Can engines and agents find, crawl, render and index the right pages? | robots, sitemaps, canonicals, status codes, redirects, titles, internal links |
| **E - Experience** | Is the page fast, stable, usable and accessible? | TTFB, HTML size, image dimensions, script blocking, labels, landmarks, field CWV |
| **A - Authority** | Does the site and brand deserve trust and citation? | author signals, about and contact paths, organization schema, sources, dates, reviews |
| **R - Relevance** | Does content match the query, intent and topic? | substantive content, specific titles, heading structure, anchors, duplication, freshness |
| **C - Conversion** | Does the journey produce a valuable action? | next action, form usability, trust pages, pricing or contact path, analytics events |
| **H - Horizon** | Is the site ready for AI answers, agents and change? | AI crawler access, llms.txt, markdown alternates, entity schema, agent surfaces, drift baseline |

Pillars are intentionally broad. Specialist skills interpret them; the engine measures only the deterministic rules in the catalogue.

## 3. Rule outcomes

| Outcome | Meaning | Enters denominator | Credit |
|---|---|---|---|
| `pass` | The rule is satisfied for the applicable scope. | yes | full |
| `fail` | The rule is violated. | yes | zero |
| `warn` | Partial or ambiguous evidence. | yes | half |
| `unknown` | Data needed for the check is unavailable. | no | none |
| `not_applicable` | The rule does not apply to this site or page. | no | none |

`unknown` is never converted to a failure. This is the most important honesty rule in the model.

For page-scoped rules, a rule is evaluated on each audited page. Its pass rate is `passed pages / applicable pages`. Warns count as 0.5 passed pages. The rule contributes its weight once, not once per URL.

For site-scoped rules, the rule is evaluated once for the site and contributes its weight once.

Rule-level status after aggregating pages:

- `pass` when all applicable pages pass.
- `warn` when there is at least one warn and no failure, or a mix of pass and warn.
- `fail` when at least one applicable page fails.
- `unknown` when no page provides evidence.
- `not_applicable` when the rule does not apply.

## 4. Pillar score

For a pillar with applicable rules `R`:

```text
covered      = rules with outcome "scored" and applicable > 0
evidencedW   = sum(weight of covered rules)
applicableW  = sum(weight of rules with outcome != "not_applicable")
coverage     = evidencedW / applicableW
rawScore     = 100 * sum(weight * passRate) / evidencedW
```

Where `passRate = passed / applicable`, clamped to 0..1.

A pillar is scored only when both conditions hold:

- At least **3 evidenced rules**.
- At least **50% of applicable rule weight** is evidenced.

Otherwise the pillar score is `null`, the report says **Insufficient evidence**, and the missing checks are listed. A pillar is never shown as zero for missing data.

### Critical cap

If a critical site-scoped rule fails, the affected pillar is capped at **60** when its measured score is higher. The raw score is preserved in `rawScore`, and the cap is flagged with `capped: true` and a reason.

The cap never raises a lower score. Critical page-scoped failures affect page-level priority and are surfaced as top findings; they do not cap the whole site.

## 5. Site score

The site score is the weighted average of scored pillars, renormalised over the pillars that were actually scored:

```text
siteScore = sum(pillarScore * pillarWeight) / sum(pillarWeight)
```

It is reported only when all three conditions hold:

- At least **4 of 6 pillars** are scored.
- At least **60% total evidence coverage**.
- At least **3 audited pages**.

When any condition fails:

- `siteScore` is `null`.
- `suppressed` is `true`.
- `suppressionReasons` lists the exact failures.
- Every report labels the score **Baseline incomplete**.

A suppressed score means "not enough evidence for an overall conclusion", not "the site scores zero".

### Confidence

| Level | Condition |
|---|---|
| high | coverage >= 80% and at least 5 pillars scored |
| medium | coverage >= 60% and at least 4 pillars scored |
| low | anything else |

Confidence describes evidence completeness, not the likelihood that a fix will work.

## 6. Pillar weights by model

| Model | S | E | A | R | C | H |
|---|---:|---:|---:|---:|---:|---:|
| `saas` | 15 | 15 | 20 | 25 | 15 | 10 |
| `local` | 10 | 10 | 15 | 20 | 25 | 20 |
| `ecommerce` | 20 | 15 | 10 | 20 | 20 | 15 |
| `publisher` | 15 | 10 | 20 | 30 | 10 | 15 |
| `agency` | 15 | 15 | 20 | 20 | 20 | 10 |
| `marketplace` | 20 | 15 | 10 | 25 | 15 | 15 |
| `default` | 20 | 15 | 15 | 25 | 10 | 15 |

Weights express business emphasis, not the importance of the pillar to every query. State the model in every report.

## 7. Findings

Each finding has:

- A stable ID derived from the rule, normalized URL and evidence key.
- Rule ID, pillar, scope, severity and confidence.
- Evidence with observed values.
- Impact estimates for traffic, conversion and effort.
- Why it matters, a fix with owner type and steps, and a verification method.
- References, tags and an `i18nKey`.
- Status and first/last seen timestamps.

Findings are deduplicated by stable ID. A template defect that affects many pages produces one finding per rule/evidence key where possible, not a wall of duplicates.

Ordering:

- `findings.json` preserves evaluation order.
- Executive top risks are ranked by severity, then confidence, rule ID and URL.
- The report groups findings by pillar and orders by severity within each.

## 8. Measured versus expert

| Layer | Source | Changes measured score | Presentation |
|---|---|---|---|
| Measured | Deterministic engine rules | yes | Rule ID, outcome, evidence |
| Expert | Skill judgment and editorial review | no | "Expert assessment (not scored)" |
| Imported | GSC, analytics, CRM, backlink or panel export | no | Source and date |
| Observed | Dated SERP or AI-answer observation | no | Date, locale, sample size |
| Unknown | Missing data | no | Named once with reason |

Expert findings cannot raise or lower the SEARCH score. If an expert judgment conflicts with a measured rule, show both and explain the limitation; never silently override the engine.

## 9. CITE: AI citation readiness

CITE is the GEO lens used by `seo-geo` and the Horizon pillar:

| Letter | Question | Evidence |
|---|---|---|
| **C - Crawl and citation access** | Can AI crawlers and retrieval systems fetch and use the page? | robots directives, bot access, canonical, status, llms.txt, markdown alternates |
| **I - Information gain and extractability** | Is there something worth quoting, in a form a model can extract? | direct answers, definitions, data, tables, sources, self-contained sections |
| **T - Trust and entity proof** | Can the system verify who is responsible and why they are credible? | organization and author schema, about, contact, citations, dates, reviews |
| **E - Evidence and measurement** | Is citation presence measured with a defensible method? | dated prompt panel, locale, model, n, competitor comparison, uncertainty |

CITE is not a score in the current engine. It produces findings and observations. AI citation panels are samples, not rankings.

## 10. ACT: agent readiness

ACT evaluates whether an AI agent can complete a task on the site:

| Letter | Question | Evidence |
|---|---|---|
| **A - Access** | Can the agent reach the page and understand what is available? | fetchability, auth boundaries, OpenAPI or WebMCP discovery, stable URLs |
| **C - Clarity** | Are the contract, inputs and outcomes unambiguous? | labels, instructions, schemas, error messages, confirmation states |
| **T - Task completion** | Can the agent finish a real task safely? | form submission, booking, checkout, cancel, confirmation, recovery |

ACT findings are expert or manual unless a deterministic rule exists. Never submit real transactions or personal data without explicit approval.

## 11. FLOW: execution

FLOW turns a diagnosis into delivery:

| Letter | Question | Output |
|---|---|---|
| **F - Focus** | What single constraint matters most this quarter? | one binding constraint, with evidence |
| **L - Leverage** | Which work compounds across pages, templates or surfaces? | prioritized portfolio |
| **O - Orchestrate** | Who does what, in what order, with which dependencies? | owners, sequence, RACI |
| **W - Watch** | How will drift and results be detected? | leading and lagging indicators, cadence |

Prioritisation formula: `(Impact x Confidence) / Effort`, adjusted for hard dependencies and compliance risk. Cap work in progress.

## 12. Limitations

The measured score does not include:

- Backlinks or domain authority from an index.
- Rankings, search volume, traffic or revenue.
- AI citation share or model behavior.
- JavaScript execution or authenticated content.
- Server logs, crawl budget or log-file analysis.
- Local map-pack position or review-platform data.
- Competitor private data.

Additional limits:

- A different page cap, URL sample or opt-in set produces a different measurement.
- The score is a rule-based baseline, not a forecast.
- A single page never produces a site score.
- Field data depends on an external service and may be unavailable.
- Engine strings are English with stable translation keys.

## 13. Reproducing a result

```bash
aseo audit https://example.com --max-pages 50 --model saas --lang en --out .seo/runs/check
```

To compare runs:

1. Keep the same URL, model, cap, delay and opt-ins.
2. Compare rule outcomes and evidence before comparing scores.
3. Check coverage and sampled pages.
4. Record the run directory, date and command in the decision log.

## 14. Versioning

The methodology version is `1.0.0`. Changes to weights, thresholds, rule semantics or scoring math require a version bump and a changelog entry. Re-baseline affected projects after a methodology change.
