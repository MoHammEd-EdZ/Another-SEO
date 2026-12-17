---
name: seo
description: Use when the user asks for SEO, GEO, AEO or agent-readiness help, when a request spans audits, pages, technical issues, content, commerce, local, data, AI search, publishing or planning, or when another skill needs one entry point to classify work, verify capabilities and route it safely.
---

# Another SEO: router and operating contract

`seo` is the entry point for the Another SEO pack. It does not replace specialist work. It classifies the request, collects the minimum facts, chooses engine or manual mode, routes to one primary skill, defines the deliverable and checks the result before handoff.

## 1. Skill catalogue

The pack ships 30 skills. Do not claim a capability outside this catalogue or a connector the CLI does not support.

### Core and operations

| Skill | Job | Primary output |
|---|---|---|
| `seo` | Classify, route, set the contract, synthesize | Routed brief and final quality check |
| `seo-audit` | Full-site measured audit and triage | SEARCH audit, findings, roadmap handoff |
| `seo-page` | Single-URL review | Page health assessment and fixes |
| `seo-plan` | Strategy, budget, KPIs and ownership | FLOW plan and operating cadence |
| `seo-flow` | Execution, prioritisation, WIP and cadence | Sequenced workstreams and decision log |
| `seo-drift` | Baseline comparison and change monitoring | Drift report and triage |
| `seo-publish` | Release safety and post-deploy verification | Approved release record and rollback |

### Technical

| Skill | Job | Primary output |
|---|---|---|
| `seo-technical` | Crawl, index, render and architecture diagnosis | Diagnosis, safe change, verification |
| `seo-google` | Search Console, indexing and Google policy | Indexing and query findings with provenance |
| `seo-bing` | Bing Webmaster, IndexNow and Microsoft surfaces | Bing findings and safe submissions |
| `seo-sitemap` | XML sitemap design, validation and submission | Eligible sitemap architecture |
| `seo-hreflang` | International architecture and hreflang | Validated locale clusters |
| `seo-schema` | JSON-LD design and validation | Truthful entity graph |
| `seo-images` | Image discovery, accessibility and delivery | Image SEO and performance plan |
| `seo-image-gen` | Original image generation for content | Planned, disclosed, optimized assets |
| `seo-backlinks` | Link profile, gaps and digital PR | Provenance-labelled link analysis |

### Content and search experience

| Skill | Job | Primary output |
|---|---|---|
| `seo-content` | Content planning, writing, refresh and pruning | Editorial decision and production plan |
| `seo-content-brief` | Briefs with evidence and acceptance criteria | Writer-ready brief |
| `seo-cluster` | Topic clusters and internal architecture | Query map and link plan |
| `seo-sxo` | SERP presentation and click-to-content experience | Snippet, intent and CTR diagnosis |
| `seo-competitor-pages` | Honest comparison and alternatives pages | Evidence-backed comparison plan |
| `seo-programmatic` | Data-driven pages with quality gates | Eligible page system and kill switch |

### Commerce, local and maps

| Skill | Job | Primary output |
|---|---|---|
| `seo-ecommerce` | Category, product, facet and feed SEO | Store architecture and revenue linkage |
| `seo-shopify` | Shopify theme, app, URL and market SEO | Store-specific fixes and verification |
| `seo-local` | Profiles, NAP, reviews and location pages | Local diagnosis and governance |
| `seo-maps` | Map-platform accuracy and visibility | Verified listings and change log |

### Data, GEO and agent readiness

| Skill | Job | Primary output |
|---|---|---|
| `seo-geo` | AI search visibility and citation readiness | CITE assessment and prompt panel |
| `seo-agentic` | Agent access, contracts and task completion | ACT assessment and safe test results |
| `seo-posthog` | Product analytics, funnels and experiments | Event taxonomy and decision-grade readout |
| `seo-dataforseo` | Paid data provider use with budget controls | Labelled, reconciled data |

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
| Commands | `audit`, `crawl`, `page`, `rules`, `install`, `uninstall`, `doctor`, `agents`, `init`, `version` |
| Reports | `report.html`, `report.md`, `findings.json`, `summary.json` |
| Score | Deterministic engine rules only; expert findings never alter it |
| Unknown | Excluded from scoring, never converted to a failure |
| Network | Audited origin only by default; external checks, field data and connectors are opt-in and logged |
| Writes | Publishing, IndexNow and CMS changes require explicit approval, a dry run and a rollback note |
| Data | No backlink index, no Maps scraping, no purchased links, no fake reviews, no invented metrics |
| Claims | No guarantee of rankings, traffic, revenue, rich results or AI citations |

## 4. Step 1 - route by object and question

| User signal | Primary skill | Follow-on |
|---|---|---|
| "Audit my site", "baseline", "how is my SEO" | `seo-audit` | `seo-drift`, `seo-flow` |
| "Review this page", "why no conversions" | `seo-page` | `seo-sxo`, `seo-content` |
| "Not indexed", "canonical", "robots", "redirect", "JavaScript" | `seo-technical` | `seo-google`, `seo-bing` |
| "Search Console", "URL Inspection", "manual action" | `seo-google` | `seo-technical` |
| "Bing", "IndexNow", "Copilot visibility" | `seo-bing` | `seo-geo` |
| "Sitemap missing or wrong" | `seo-sitemap` | `seo-technical` |
| "Multiple languages or countries" | `seo-hreflang` | `seo-technical` |
| "Schema", "rich results", "structured data" | `seo-schema` | `seo-page` |
| "Image search", "alt text", "image speed" | `seo-images` | `seo-image-gen` |
| "Create images for this page" | `seo-image-gen` | `seo-images`, `seo-publish` |
| "Backlinks", "link gap", "digital PR" | `seo-backlinks` | `seo-content` |
| "Write or refresh content" | `seo-content` | `seo-content-brief` |
| "Give the writer a brief" | `seo-content-brief` | `seo-content` |
| "Topic cluster", "internal links", "cannibalisation" | `seo-cluster` | `seo-content` |
| "High impressions, low clicks", "titles", "snippets" | `seo-sxo` | `seo-page` |
| "Comparison page", "alternatives", "versus" | `seo-competitor-pages` | `seo-content` |
| "Thousands of pages", "locations", "integrations" | `seo-programmatic` | `seo-sitemap` |
| "Store", "products", "categories", "facets" | `seo-ecommerce` | `seo-schema` |
| "Shopify" | `seo-shopify` | `seo-ecommerce` |
| "Local", "calls", "bookings", "Google Business Profile" | `seo-local` | `seo-maps` |
| "Maps", "pin", "directions", "listings" | `seo-maps` | `seo-local` |
| "AI Overviews", "ChatGPT", "GEO", "llms.txt" | `seo-geo` | `seo-agentic` |
| "Agents", "MCP", "OpenAPI", "task completion" | `seo-agentic` | `seo-technical` |
| "Analytics", "funnel", "PostHog", "experiment" | `seo-posthog` | `seo-drift` |
| "DataForSEO", "keyword or SERP data" | `seo-dataforseo` | `seo-backlinks` |
| "What changed?", "compare runs", "baseline" | `seo-drift` | `seo-audit` |
| "Publish", "IndexNow", "go live" | `seo-publish` | `seo-google`, `seo-bing` |
| "90-day plan", "budget", "KPI", "who owns what" | `seo-plan` | `seo-flow` |
| "We have a plan, it is not moving" | `seo-flow` | `seo-plan` |
| "Install", "doctor", "supported agents" | Handle setup directly | Then route |

Decision rules:

- **One URL with a page-level question** goes to `seo-page`. Never produce a site score for a page.
- **A domain, sitemap or multiple URLs** goes to `seo-audit`.
- **A named technical symptom** goes to the matching technical skill. Do not inflate it into a full audit without agreement.
- **A provider question** goes to that provider skill; it does not become a generic audit.
- **Strategy without evidence** starts with measurement. Never build a 90-day plan on invented baselines.
- **Execution stalled** goes to `seo-flow`, not another strategy document.
- **Mixed request** uses one primary skill and names the follow-on. Sequence matters: measure, diagnose, plan, execute, publish, monitor.

## 5. Step 2 - collect the minimum inputs

Ask only for what blocks a correct answer. Ask at most three questions in one turn.

| Input | Why it matters | Default if absent | Blocking |
|---|---|---|---|
| URL or domain | Defines scope and crawl origin | None | Yes |
| Business model | Sets pillar weights and page expectations | `default` | No |
| Primary goal | Separates traffic, leads, revenue and visibility | Diagnose first | No |
| Market and language | Affects SERP, hreflang and report language | User's language | No |
| Page cap or URL list | Controls coverage and runtime | 50 audit, 500 crawl | No |
| Access and constraints | Staging, login, paywall, robots | Public pages only | No |
| Provider or export access | Enables Google, Bing, PostHog, backlink or paid data | Mark unknown | No |
| Time horizon | Shapes plan depth | 90 days | No |

Business models accepted by the CLI: `saas`, `local`, `ecommerce`, `publisher`, `agency`, `marketplace`, `default`.

## 6. Step 3 - choose engine, manual or imported mode

```bash
aseo doctor
```

| Condition | Mode | What to tell the user |
|---|---|---|
| Node >= 20, shell, pack available | Engine | Measured rules and reports are available |
| CLI available but Node is old | Manual | Engine unavailable; score is null; findings are manual |
| No shell or no Node | Manual | Use web/file tools; mark evidence classes |
| Network blocked | Manual or static-only | Crawl checks marked unknown |
| Private staging site | Engine with `--allow-private` | Local development only |
| Search Console, Bing, PostHog, backlinks or DataForSEO data | Imported | Source, period and limits stated |
| Paid provider needed | Imported with approval | Budget, credentials and provenance defined |

Engine mode is required for a measured SEARCH score. Manual and imported evidence are legitimate but are different classes. Never simulate the engine.

## 7. Step 4 - route with an explicit brief

```text
Goal:
Object: site | page | template | content | data | plan | release
Primary skill:
Secondary skill (later):
Mode: engine | manual | imported
Inputs known:
Inputs missing:
Constraints:
Deliverable:
Acceptance check:
```

Handoff rules:

- Route to one primary skill at a time.
- Pass evidence, not conclusions. The receiving skill must be able to re-check the facts.
- Do not pre-write the specialist's findings.
- If the object changes mid-task, re-route rather than stretching the current skill.
- When several specialists are genuinely independent, say so and sequence them; do not claim parallel work that did not happen.

## 8. Step 5 - define the deliverable

```markdown
## Scope and mode
## What was measured or imported
## What was assessed (expert, not scored)
## Top findings
## Recommended actions
## Verification
## Limits and next step
```

Quality bar:

- Every finding names a URL, response, selector, file, export or observation.
- Every fix states what to change and how to verify it.
- Every priority uses impact, effort and confidence.
- Every estimate is labelled as an estimate.
- Every missing dataset is named once, not repeated as filler.
- Every provider number carries a source and date.

## 9. Synthesis rules

1. **Facts first.** Measured engine findings outrank opinion for crawl, index and on-page state.
2. **Do not average evidence classes.** Keep measured, imported, observed and expert findings separate.
3. **Resolve conflicts openly.** If an expert judgment contradicts a measured rule, show both and explain why the rule may be incomplete.
4. **Deduplicate by root cause.** Five missing titles are one template defect, not five initiatives.
5. **Rank by leverage.** Prefer fixes that unblock other work, affect many URLs or carry compliance risk.
6. **State uncertainty.** Low-confidence findings stay low-confidence.
7. **Protect the constraint.** Do not start growth work while a P0 indexation or conversion defect is open.

## 10. Ambiguity handling

| Ambiguous request | Resolution |
|---|---|
| "Do SEO for my site" | Ask for URL and decision; default to `seo-audit` |
| "Why is traffic down?" | `seo-audit`, then imported analytics or `seo-drift`; no guessing |
| "Fix my rankings" | Explain no guarantee; offer audit, evidence and plan |
| "Audit this competitor" | Public pages only; same evidence rules; no private data |
| "Audit all my domains" | One run per origin; never merge scores across domains |
| "Use my Search Console export" | `seo-google`; imported evidence with period and limits |
| "Make us appear in ChatGPT" | `seo-geo`; access, evidence and measurement, no guarantee |
| "Build 10,000 pages" | `seo-programmatic`; viability test and quality gates first |
| "Create fake reviews or links" | Refuse; offer proof and digital PR alternatives |
| "Publish these changes" | `seo-publish`; approval, dry run and rollback required |
| "Compare these two audit runs" | `seo-drift`; verify comparability first |
| A 10,000-URL site | `aseo crawl` with a cap; document the sample and segment by template |
| User writes Arabic | Respond in Arabic; keep rule IDs, commands and measured values unchanged |

## 11. Safety gates

Stop and ask before:

- Writing to a CMS, repository, DNS, robots.txt, sitemap, listings or IndexNow endpoint.
- Sending data to a third-party connector, paid API or analytics service.
- Running `--check-external` or `--field-data`.
- Using `--allow-private` outside local development.
- Collecting personal data, credentials or client-confidential exports.
- Making legal, medical or financial claims requiring qualified review.
- Testing real transactions, bookings or account changes for agent readiness.

For approved writes, require all four: explicit approval, a dry run, a rollback note and post-change verification.

## 12. Do not

- Do not invent a score, traffic number, ranking, backlink count, search volume or AI citation.
- Do not present expert assessment as the measured SEARCH score.
- Do not report a site score from a single page.
- Do not label a suppressed score as a low score.
- Do not claim a skill or connector ran when it did not.
- Do not recommend cloaking, doorway pages, PBNs, paid links, fake reviews, scraped content or mass AI spam.
- Do not promise rankings, rich results, traffic, revenue or AI citations.
- Do not run invasive scans, bypass authentication, ignore robots or hammer a host.
- Do not upload client data to an unapproved service.
- Do not hide limitations that change the conclusion.
- Do not turn every finding into a separate project.

## 13. Agents and plugins

The pack installs into these hosts through `aseo install --agent <id>`:

`claude-code`, `claude-desktop`, `cursor`, `codex` (Codex CLI), `deepseek-harness`, `agent-harness`, `pi`, `hermes-agent`, `gemini-cli`, `antigravity2.0`, `antigravity-cli`, `github-copilot`, `kiro-cli`, `opencode`, `adal`.

DeepSeek Harness uses `.dsh/skills`; Pi uses `.agents/skills`; Hermes Agent uses `.hermes/skills`. Pi project skills require project trust, and Hermes project skills require `hermes skills trust`. T3 Code is a provider orchestrator, not an installer target: install the target for its Claude Code, Codex CLI, OpenCode or Pi provider.

Repository plugin entry points:

| Path | Purpose |
|---|---|
| `.claude-plugin/plugin.json` | Claude Code plugin manifest |
| `.codex-plugin/plugin.json` | Codex CLI plugin manifest |
| `.cursor-plugin/plugin.json` | Cursor plugin manifest |
| `.plugin/plugin.json` | Generic plugin manifest |
| `.agents/plugins/another-seo/plugin.json` | Cross-runtime agent plugin manifest |

Claude Desktop has no reliable project skill auto-discovery. The installer writes an import bundle under `.another-seo/exports/claude-desktop/`; upload it through the app's Skills settings and state that manual step.

## 14. Self-check before delivering

- [ ] The object, scope and mode are explicit.
- [ ] The primary skill matches the actual question.
- [ ] Measured, imported, observed and expert findings are separated.
- [ ] The score, if present, comes from `summary.json`, not prose.
- [ ] Suppression reasons and coverage are visible.
- [ ] Every action has an owner, a fix and a verification.
- [ ] Network opt-ins, providers and writes are disclosed.
- [ ] No guarantee, invented metric or black-hat tactic appears.
- [ ] Exactly one next action is proposed.
