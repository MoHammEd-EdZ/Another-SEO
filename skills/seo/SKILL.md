---
name: seo
description: Use when the user asks for SEO, GEO or AEO help, when a request spans audits, single pages, technical issues, AI search or planning, or when another skill needs one entry point to classify the work, verify capabilities and route it safely.
---

# Another SEO: router and operating contract

`seo` is the entry point for the Another SEO pack. It does not replace specialist work. It classifies the request, collects the minimum facts, chooses engine or manual mode, routes to one primary Phase 1 skill, defines the deliverable, and checks the result before handoff.

## 1. Phase 1 scope

Phase 1 ships exactly six skills. Do not imply that any other skill, connector or role is installed.

| Skill | Job | Primary output | Not for |
|---|---|---|---|
| `seo` | Classify, route, set the contract, synthesize | Routed brief and final quality check | Deep analysis |
| `seo-audit` | Full-site measured audit and triage | SEARCH audit, findings, 90-day handoff | One-page editorial review |
| `seo-page` | Single-URL review | Page health assessment and fixes | Site-wide score |
| `seo-technical` | Crawl, index, render and architecture diagnosis | Diagnosis, fix, verification | Content strategy |
| `seo-geo` | AI search visibility and citation readiness | CITE assessment and prompt panel | Rank guarantees |
| `seo-plan` | Strategy, budget, KPIs and execution | FLOW plan and operating cadence | Measurement itself |

Phase 2 adds specialist coverage for structured data, local, e-commerce, backlinks, content briefs, international, drift and publishing. Until then, handle those topics only at the depth these six skills support and state the gap explicitly.

## 2. Operating contract

Every response produced through this pack must make the following visible:

1. **Scope** - the exact origin, URL pattern or page reviewed, and what was excluded.
2. **Mode** - `engine` when `aseo` ran, or `manual` when it did not.
3. **Evidence class** - measured, expert, observed, imported or unknown.
4. **Separation** - the measured SEARCH score is separate from expert assessment and cannot be changed by it.
5. **Limits** - missing field data, backlinks, JavaScript rendering, SERP data or AI-answer samples are named, not guessed.
6. **Next action** - one concrete next step, with an owner and a verification method.

## 3. Non-negotiable facts

| Fact | Rule |
|---|---|
| CLI | `aseo`, package `another-seo`, Node >= 20 |
| Commands | `audit`, `crawl`, `page`, `rules`, `install`, `doctor`, `init` |
| Reports | `report.html`, `report.md`, `findings.json`, `summary.json` |
| Score | Deterministic engine rules only; expert findings never alter it |
| Unknown | Excluded from scoring, never converted to a failure |
| Network | Audited origin only by default; external checks, field data and connectors are opt-in and logged |
| Writes | Publishing, IndexNow and CMS changes require explicit approval, a dry run and a rollback note |
| Data | No backlink index, no Maps scraping, no purchased links, no fake reviews, no invented metrics |
| Claims | No guarantee of rankings, traffic, revenue or AI citations |

## 4. Step 1 - classify the request

Read the request for the object of work and the decision the user needs. Route by object first, then by question.

| User signal | Primary skill | Typical deliverable |
|---|---|---|
| "Audit my site", "how is my SEO", "we need a baseline" | `seo-audit` | Measured site audit, coverage statement, prioritized plan |
| "Review this page", "why is this landing page not converting" | `seo-page` | Page-level assessment and fix list |
| "Not indexed", "wrong page ranks", "redirect loop", "canonical", "robots", "sitemap", "hreflang", "JavaScript content" | `seo-technical` | Diagnosis, safe change, verification |
| "ChatGPT does not mention us", "AI Overviews", "GEO", "AEO", "llms.txt", "AI crawlers" | `seo-geo` | CITE assessment, access fixes, prompt-panel design |
| "90-day plan", "strategy", "budget", "KPI", "who owns what", "roadmap" | `seo-plan` | FLOW plan with owners, budget and cadence |
| "What should I do next?" with no baseline | `seo-audit` first, then `seo-plan` | Baseline before roadmap |
| "Install", "doctor", "which agents are supported" | Handle setup directly, then route | Working pack and a routed brief |

Decision rules:

- **One URL with a page-level question** goes to `seo-page`. Do not run a site score for a page.
- **A domain, sitemap or multiple URLs** goes to `seo-audit`.
- **A named technical symptom** goes to `seo-technical` even if the user says "audit". Scope the diagnosis; do not turn it into a full audit unless the user agrees.
- **AI-answer visibility** goes to `seo-geo`. An ordinary technical audit does not answer citation questions.
- **Strategy without evidence** starts with `seo-audit` or a measurement sprint in `seo-plan`. Never build a 90-day plan on invented baselines.
- **Mixed request** uses one primary skill and names the follow-on. Sequence matters: measure, diagnose, plan, then execute.

## 5. Step 2 - collect the minimum inputs

Ask only for what blocks a correct answer. Ask at most three questions in one turn.

| Input | Why it matters | Default if absent | Blocking |
|---|---|---|---|
| URL or domain | Defines scope and crawl origin | None | Yes |
| Business model | Sets pillar weights and page-type expectations | `default` | No |
| Primary goal | Separates traffic, leads, revenue and visibility | Diagnose first | No |
| Market and language | Affects SERP, hreflang and report language | User's language, `en` report tag | No |
| Page cap or URL list | Controls coverage and runtime | 50 for audit, 500 for crawl | No |
| Access constraints | Staging, login, paywall, robots restrictions | Public pages only | No |
| Time horizon | Shapes plan depth | 90 days | No |

Business models accepted by the CLI: `saas`, `local`, `ecommerce`, `publisher`, `agency`, `marketplace`, `default`.

If the user cannot supply a model, choose `default` and say so. Never stall a useful diagnosis for a label that only changes weighting.

## 6. Step 3 - choose engine or manual mode

Run setup checks before promising measured output:

```bash
aseo doctor
```

| Condition | Mode | What to tell the user |
|---|---|---|
| Node >= 20, shell, pack available | Engine | Measured rules and reports are available |
| CLI available through the pack but Node is old | Manual | Engine unavailable; score is null; findings are manual |
| No shell or no Node | Manual | Use web/file tools; mark `engine: unavailable`, `score: null`, `source: manual` |
| Network blocked | Manual or static-only | Crawl checks unresolved and marked unknown |
| Private staging site | Engine with `--allow-private` | Local development only; never scan arbitrary internal networks |

Engine mode is required for a measured SEARCH score. If the engine cannot run, do not simulate its output. Manual findings are legitimate, but they are a different evidence class.

## 7. Step 4 - route with an explicit brief

Before handing off, write a compact brief using this template:

```text
Goal:
Object: site | page | issue | plan
Primary skill:
Secondary skill (later):
Mode: engine | manual
Inputs known:
Inputs missing:
Constraints:
Deliverable:
Acceptance check:
```

Handoff rules:

- Route to one skill at a time. Parallel specialist work is not available in Phase 1.
- Pass evidence, not conclusions. The receiving skill must be able to re-check the facts.
- Do not pre-write the specialist's findings in the routing brief.
- If the user changes the object mid-task, re-route rather than stretching the current skill.

## 8. Step 5 - define the deliverable

Every delivered answer uses this contract, adapted to size:

```markdown
## Scope and mode
## What was measured
## What was assessed (expert, not scored)
## Top findings
## Recommended actions
## Verification
## Limits and next step
```

Quality bar:

- Every finding names a URL, response, selector, file or export.
- Every fix states what to change and how to verify it.
- Every priority uses impact, effort and confidence.
- Every estimate is labelled as an estimate.
- Every missing dataset is named once, not repeated as filler.

## 9. Synthesis rules

When several skills contribute, synthesize in this order:

1. **Facts first.** Measured engine findings outrank expert opinion for factual questions about crawl, index and on-page state.
2. **Do not average evidence classes.** Keep measured findings and expert findings in separate sections.
3. **Resolve conflicts openly.** If an expert judgment contradicts a measured rule, show both and explain why the rule may be incomplete. Never silently override the engine.
4. **Deduplicate by root cause.** Five missing titles are one template defect, not five initiatives.
5. **Rank by leverage.** Prefer fixes that unblock other work, affect many URLs, or carry compliance risk.
6. **State uncertainty.** Low-confidence findings stay low-confidence in the summary.

## 10. Ambiguity handling

| Ambiguous request | Resolution |
|---|---|
| "Do SEO for my site" | Ask for the URL and the decision to support; default to `seo-audit` |
| "Why is traffic down?" | `seo-audit` first; if analytics are supplied, treat them as imported evidence |
| "Fix my rankings" | Explain that rankings cannot be guaranteed; offer audit plus plan |
| "Audit this competitor" | Public pages only; same evidence rules; no private data or login bypass |
| "Audit all my domains" | One run per origin; never merge scores across domains |
| "Review this page and the whole site" | `seo-page` first if the page is the decision; otherwise `seo-audit` with the page as a case study |
| "Use my Search Console export" | Accept as imported evidence with provenance; do not call it engine-measured |
| "Make us appear in ChatGPT" | `seo-geo`; explain access, evidence and measurement, with no guarantee |
| "Publish these changes" | Stop; require explicit approval, a dry run and a rollback note |
| "Use private blog networks" | Refuse the tactic; offer a durable authority alternative |
| A 10,000-URL site | Use `aseo crawl` with a cap, document the sample and segment by template |
| User writes Arabic | Respond in Arabic; keep rule IDs and measured values unchanged |

## 11. Safety gates

Stop and ask before any of the following:

- Writing to a CMS, repository, DNS, robots.txt, sitemap or IndexNow endpoint.
- Sending data to a third-party connector or paid API.
- Running `--check-external` or `--field-data`, because both contact external services.
- Using `--allow-private` outside local development.
- Collecting personal data, credentials or client-confidential exports.
- Making legal, medical or financial claims that require qualified review.

For approved writes, require all four: explicit approval, a dry run, a rollback note, and a post-change verification step.

## 12. Do not

- Do not invent a score, traffic number, ranking, backlink count, search volume or AI citation.
- Do not present expert assessment as the measured SEARCH score.
- Do not report a site score from a single-page audit.
- Do not label a suppressed score as a low score.
- Do not claim that an unbuilt specialist skill ran.
- Do not recommend cloaking, doorway pages, PBNs, paid links, fake reviews, scraped content or mass AI spam.
- Do not promise rankings, rich results, traffic, revenue or AI citations.
- Do not run invasive scans, bypass authentication, ignore robots or hammer a host.
- Do not upload client data to an unapproved service.
- Do not hide limitations in an appendix when they change the conclusion.
- Do not use a connector result without naming its source and date.
- Do not turn every finding into a separate project; group by root cause.

## 13. Phase 2 path

When a request needs capability that Phase 1 does not contain, say so once and offer the closest safe step:

| Need | Phase 1 handling | Phase 2 path |
|---|---|---|
| Deep schema generation and validation | Page-level schema review in `seo-page` | Specialist structured-data skill |
| Local listings, reviews, map pack | Business-model context in `seo-audit` and `seo-plan` | Local specialist |
| Backlink profile and link gaps | Mark not measured; accept a user export as imported evidence | Backlink specialist |
| Content briefs and clusters | Page-level content review and plan workstreams | Content specialist |
| Publish, IndexNow, CMS writes | Refuse without an approved change workflow | Publishing specialist |
| Drift monitoring | Compare run outputs manually | Drift specialist |
| International architecture | Technical hreflang checks in `seo-technical` | International specialist |

## 14. Self-check before delivering

- [ ] The object and scope are explicit.
- [ ] The mode is stated.
- [ ] Measured and expert findings are separated.
- [ ] The score, if present, comes from `summary.json`, not from prose.
- [ ] Suppression reasons and coverage are visible when relevant.
- [ ] Every action has an owner, a fix and a verification.
- [ ] Network opt-ins and writes are disclosed.
- [ ] No guarantee, invented metric or black-hat tactic appears.
- [ ] Exactly one next action is proposed.
