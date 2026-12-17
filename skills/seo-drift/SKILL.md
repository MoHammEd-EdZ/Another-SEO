---
name: seo-drift
description: Use when two or more audits must be compared, when a site needs baseline and change monitoring, when scores moved without an obvious cause, or when a release, migration or algorithm update must be separated from measurement noise using reproducible run data.
---

# Baseline and Drift Monitoring

A score without a baseline is a snapshot. Drift monitoring shows what changed, where and when. This skill defines comparable runs, separates coverage changes from real regressions, and turns drift into a triage decision.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Baseline creation and run comparability | Treating score movement as a ranking forecast |
| New, fixed and persisting findings | Blaming every change on an algorithm update |
| Coverage and sample-change detection | Comparing runs with different scopes as if equal |
| Release and migration verification | Guaranteed detection of every issue |
| Alert thresholds and triage | Replacing logs, analytics or Search Console |
| Decision log and review cadence | Hiding regressions in averages |

Related skills: `seo-audit`, `seo-publish`, `seo-technical`, `seo-google`, `seo-posthog`.

## 2. Comparable run contract

Two runs are comparable only when all match:

| Setting | Why it must match |
|---|---|
| Start URL and origin | Different origins are different sites |
| Model | Pillar weights change |
| Page cap and URL sample | A larger sample can change coverage and score |
| `--check-external` and `--field-data` | Opt-ins add evidence classes |
| Network scope | Different origins contacted |
| Methodology version | Rule semantics and weights change |
| Crawl date and site state | Content and releases change |

If any setting differs, label the comparison **not directly comparable** and explain why.

## 3. Workflow

1. **Create an accepted baseline.** Run with `--save-baseline` when the audit scope is approved and clean enough to represent the site.
2. **Record the command.** Store URL, model, cap, flags, methodology version, date and operator in the decision log.
3. **Run the comparison.** Use the same settings. Read `drift` in `summary.json` and the report's changes section.
4. **Check coverage first.** If coverage, pages audited or scored pillars changed, explain it before interpreting score movement.
5. **Compare rule outcomes.** New, fixed and persisting findings matter more than a single score delta.
6. **Group by root cause.** Ten new title findings on one template are one regression.
7. **Classify the change.** Release, content, crawl access, third-party script, measurement change, or unknown.
8. **Triage severity.** Critical and high findings first; then new failures on money pages; then warnings.
9. **Verify the cause.** Re-fetch the affected URLs, inspect headers, compare deploy times and check analytics.
10. **Decide and log.** Fix, accept, watch or re-baseline. Record the reason and owner.

## 4. Drift classification

| Pattern | Likely meaning | Action |
|---|---|---|
| Same score, new high findings | Coverage or rule mix shifted; fix may have traded one issue for another | Compare rule outcomes |
| Score rises, coverage falls | Evidence shrank; not a real improvement | Restore coverage before celebrating |
| Score falls, pages audited falls | Sample change, not necessarily regression | Re-run with the same cap |
| Many new findings on one template | Release or theme regression | Check deploy time and template diff |
| Findings fixed without a release | Crawl access, rendering, CDN or data changed | Verify the cause before claiming success |
| Same finding persists | Fix not shipped, not effective or not detected | Inspect the URL and verification |
| Critical cap appears | Critical site rule failed | Stop and fix infrastructure or indexation |
| Huge swings with no site change | Network, WAF, bot blocking or measurement change | Check crawl logs and access |

## 5. Alert thresholds

Example defaults; adapt to the site and risk:

| Condition | Severity | Response |
|---|---|---|
| New critical finding | P0 | Immediate owner notification |
| New high finding on a money template | P1 | Same-day triage |
| Coverage drops more than 10 points | P1 | Check crawl access and sample |
| Pages audited drop more than 20% | P1 | Check WAF, robots and errors |
| Score drops more than 10 points with stable coverage | P1 | Compare rule outcomes |
| New medium findings above threshold | P2 | Weekly triage |
| Fixed findings increase | Info | Verify the fix, update baseline |

Do not alert on a single warning or a one-point score change. Use a minimum evidence rule.

## 6. Output contract

```text
## Baseline
Run directory, date, command, settings, methodology

## Current run
Run directory, date, command, settings

## Comparability
Matching and differing settings; verdict

## Coverage
Pages, coverage, pillars scored, suppression reasons

## Drift
New, fixed and persisting counts with rule IDs and URLs

## Root-cause groups
Template, release, content, access or unknown

## Triage
Severity, owner, action, due date

## Decision
Fix, accept, watch or re-baseline, with reason

## Limits
Sample, unavailable checks, external changes
```

## 7. Safety and boundaries

- Do not compare runs with different scopes, models, caps or opt-ins as if identical.
- Do not claim a score change proves an algorithm update or a fix worked.
- Do not hide coverage loss behind a higher score.
- Do not re-baseline to make a regression disappear.
- Do not alert on noise or use a single finding as a trend.
- Do not store client data, credentials or personal data in run reports.
- Do not modify production to test a hypothesis without approval and rollback.
- Do not present drift as a ranking, traffic or revenue forecast.

## 8. Quality gates

- [ ] Baseline command and settings are recorded.
- [ ] Current run matches or the difference is stated.
- [ ] Coverage and sample changes were checked first.
- [ ] Rule outcomes, not just the score, were compared.
- [ ] Findings are grouped by root cause.
- [ ] Severity and owner are assigned.
- [ ] The decision and reason are logged.
- [ ] No re-baseline hides a real regression.
