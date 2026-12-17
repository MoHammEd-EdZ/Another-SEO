---
name: seo-posthog
description: Use when SEO work needs product analytics, event taxonomy, funnel analysis, experiments, session replay, feature flags or cohort data from PostHog, or when organic traffic must be connected to activation and revenue without violating consent or confusing correlation with causation.
---

# PostHog for SEO Measurement

PostHog connects search demand to product behavior. This skill defines events, funnels, experiments and privacy controls so SEO decisions use product evidence rather than pageviews alone. It does not promise that analytics will prove causality.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Event taxonomy and naming | Sending personal data without consent |
| Organic landing-page funnels | Treating analytics as a ranking factor |
| Activation and retention cohorts | Inventing conversion benchmarks |
| A/B tests and feature flags | Testing on users without approval |
| Session replay and heatmap review | Recording sensitive inputs |
| Attribution and campaign parameters | Perfect attribution claims |
| Data quality and reconciliation | Bypassing consent or privacy law |

Related skills: `seo-audit`, `seo-ecommerce`, `seo-content`, `seo-publish`, `seo-flow`.

## 2. Event taxonomy

| Event | Trigger | Required properties | Destination |
|---|---|---|---|
| `pageview` | Page load with consent | path, template, referrer, locale | PostHog |
| `organic_landing` | First pageview with organic referrer | landing_path, query_group, device | PostHog |
| `cta_click` | Primary action click | cta_id, placement, template | PostHog |
| `signup_start` | Form or trial flow entered | form_id, plan, source | PostHog |
| `signup_complete` | Account created | plan, source, cohort | PostHog + backend |
| `trial_activated` | First value event | activation_type, days_since_signup | PostHog + product DB |
| `demo_request` | Booking confirmed | segment, source | PostHog + CRM |
| `purchase` | Payment captured | value, currency, items | PostHog + backend |
| `content_engaged` | Scroll or meaningful interaction | path, depth, seconds | PostHog |

Rules:

- One event name per real action. Do not reuse a name for different triggers.
- Use stable property names and document allowed values.
- Send conversion truth from the backend or CRM, not only the browser.
- Never send passwords, payment data, health data or free-text personal data.
- Version the taxonomy and record changes. A definition change resets the metric.

## 3. Workflow

1. **Define the decision.** What will change if the funnel improves? Name the metric and guardrail.
2. **Audit existing events.** List events, properties, volumes and owners. Find duplicates, missing steps and client-only conversions.
3. **Map the organic journey.** Landing page, category or query group, content engagement, signup, activation, purchase or lead.
4. **Build the event plan.** Add only the events needed for the decision. Name the owner and QA method.
5. **Implement with consent.** Respect consent state, regional rules and data minimization. Test in debug mode.
6. **Reconcile.** Compare PostHog conversions with backend, CRM or billing records. Explain gaps.
7. **Analyse by segment.** Separate brand and non-brand, template, device, locale and new vs returning.
8. **Design experiments.** Use a hypothesis, control, sample, duration and guardrail. Do not peek and stop early.
9. **Review qualitative data.** Use session replay and heatmaps with masking. Do not infer intent from one session.
10. **Document and iterate.** Record the readout, limitations and next decision.

## 4. Funnel and experiment rules

| Question | Method | Caveat |
|---|---|---|
| Where do organic users drop? | Funnel by landing template | Missing events create false drops |
| Did a page change improve activation? | Controlled test or interrupted time series | Seasonality and release timing |
| Which content leads to revenue? | Cohort and attribution analysis | Attribution is modelled |
| Are trials qualified? | CRM or product qualification | Volume alone misleads |
| Did a release hurt conversion? | Before/after with guardrails | Correlate with deploy time |
| Which segments expand? | Retention cohorts | Small samples mislead |

Experiment checklist:

- Hypothesis and primary metric defined before launch.
- Random assignment or a defensible quasi-experiment.
- Sample size and duration estimated; no early stopping without a plan.
- Guardrail metrics monitored.
- One primary change per test.
- Result reported as a range, not a single winning number.

## 5. Output contract

```text
## Decision and metric
Question, primary metric, guardrail, owner

## Event plan
Event, trigger, properties, destination, QA

## Data quality
Coverage, duplicates, consent, reconciliation result

## Funnel findings
Step, segment, drop-off, sample, confidence

## Experiment
Hypothesis, design, sample, duration, result, limits

## Recommendations
Change, owner, expected mechanism, verification

## Privacy
Consent, masking, retention, access

## Limits
Attribution, sample size, missing events

## Next check
Date, metric, pass condition
```

## 6. Safety and boundaries

- Do not collect personal or sensitive data without a lawful basis and consent.
- Do not record form inputs, passwords or payment fields in session replay.
- Do not run experiments on vulnerable users or regulated content without review.
- Do not claim causation from a before/after comparison alone.
- Do not use analytics to profile individuals for manipulative targeting.
- Do not expose client data in reports, screenshots or repositories.
- Do not invent conversion rates, benchmarks or revenue attribution.
- Follow the organisation's privacy, security and retention policies.

## 7. Quality gates

- [ ] The decision, primary metric and guardrail are defined.
- [ ] Events have one trigger, stable properties and an owner.
- [ ] Consent and data minimization were verified.
- [ ] Conversions are reconciled with a backend or CRM source.
- [ ] Brand and non-brand traffic are separated.
- [ ] Experiments have a control, sample and stopping rule.
- [ ] Qualitative evidence is masked and used carefully.
- [ ] No fabricated benchmark or causal guarantee appears.
