# Another SEO — Universal SEO / GEO / AEO Operating System

**Date:** 2026-12-13
**Status:** Approved — Phase 1 implemented in `0.1.0`; Phase 2 skill catalogue implemented in `0.2.0`, with roles, playbooks and connectors still planned
**License:** MIT
**Working name:** Another SEO (`another-seo`), CLI: `aseo`
**Tagline:** The open SEO, GEO and AEO operating system for any coding agent.

---

## ملخص عربي

**الفكرة:** نبني حزمة مفتوحة المصدر (MIT) تعمل كـ«نظام تشغيل» للسيو والـGEO/AEO، وليست مجرد مجموعة أوامر. تتكوّن من:

1. **محرك حتمي** (Node/TypeScript) يزحف ويحلّل ويقيّم ويولّد تقارير قابلة للتكرار بدون مفاتيح API.
2. **30 سكيل** (سكيل رئيسي + 29 تخصصي) مكتوبة من الصفر، تعمل عبر 15 هدفًا وكيليًا في الإصدار 0.2.0، إضافة إلى T3 Code عبر مزوّداته.
3. **20 دورًا متخصصًا** كهدف طويل المدى (شُحن خمسة أدوار في 0.2.0)، مع محوّلات للأدوات التي تدعم الوكلاء، وبدائل نصية للبقية.
4. **طبقة استراتيجية حقيقية:** منهجية SEARCH، إطار CITE للـGEO، إطار ACT للجاهزية الوكلية، وخطط 90 يومًا وميزانيات ومؤشرات لكل نموذج عمل.
5. **مثبّت آمن** يدعم `--agent` للأهداف الثلاثة عشر، مع نسخ احتياطي، بيان ملكية، وإلغاء تثبيت نظيف.
6. **ذاكرة مشروع** في `.seo/` لحفظ الأساس، النتائج، الخطط، والتغيّرات (Drift).

**المنهجية:** SEARCH = Structure, Experience, Authority, Relevance, Conversion, Horizon. كل تقرير يبيّن الدرجة، الدليل، الأثر، الجهد، طريقة الإصلاح، وطريقة التحقق. لا أرقام مُختلقة، ولا توصيات عامة، ولا تقنيات سوداء.

**التسليم على مراحل:** الأساس أولًا (محرك + مثبّت + 6-8 سكيلات رئيسية + استراتيجية + اختبارات)، ثم بقية الكتالوج، ثم التكاملات والتقارير المتقدمة. كل مرحلة لها معيار خروج قابل للاختبار.

---

## 1. Intent and why

Create an original, free, MIT-licensed **SEO / GEO / AEO operating system** that any coding agent can install and use, and that a human SEO can trust, audit and extend.

The project exists because most "SEO skills" are prompt collections: they produce plausible advice, but the same site can get different verdicts on different runs, findings arrive without evidence, and strategy is reduced to generic checklists. At the same time, proprietary audit platforms are expensive, opaque, and increasingly gamed by AI-generated content. There is room for a public-good tool that combines:

- **deterministic measurement** (the same inputs produce the same findings),
- **expert judgment** (context, prioritisation, trade-offs),
- **real marketing strategy** (plans, budgets, KPIs, owners, cadences),
- **portability** (works in Claude Code, Claude Desktop, Cursor, Codex CLI, DeepSeek Harness, Agent Harness, Gemini CLI, OpenCode, Copilot, Kiro, Antigravity, AdaL),
- **honesty** (no invented metrics, no black-hat tactics, no guaranteed rankings).

The intended beneficiary is anyone who owns or operates a website: a local business, an e-commerce store, a SaaS company, a publisher, a freelancer, an agency, or an in-house team. The code and content are public so they can be inspected, forked, taught and improved.

## 2. Goals

1. **One install, fifteen agent targets.** A single installer supports `claude-code`, `claude-desktop`, `cursor`, `codex`, `deepseek-harness`, `agent-harness`, `pi`, `hermes-agent`, `gemini-cli`, `antigravity2.0`, `antigravity-cli`, `github-copilot`, `kiro-cli`, `opencode` and `adal`, with project/global installs, dry-run, backup, manifest-based uninstall, and a doctor command. Claude Desktop receives a manual import bundle. T3 Code is a provider orchestrator, not a target: install for the provider it drives.
2. **A complete catalogue.** One orchestrator skill (`seo`) plus 29 specialist skills, all original, covering the domains named in the brief.
3. **Twenty specialist roles target.** Five roles ship in `0.2.0`; the remaining roles are planned. Portable role prompts plus native subagent adapters where an agent supports them; graceful degradation to prompt-driven roles elsewhere.
4. **Deterministic audits.** A Node/TypeScript engine that crawls, parses, checks, scores, and writes canonical JSON, Markdown and HTML without requiring a paid API key.
5. **Strategy that is actionable.** Business-model playbooks, 90-day plans, quarterly roadmaps, budgets, KPI trees, content engines, digital PR plays, and executive reporting templates.
6. **Evidence over opinion.** Every finding carries rule ID, severity, confidence, evidence, impact, effort, fix, verification, and references. Estimates are labelled as estimates.
7. **Project memory.** `.seo/` stores configuration, run history, baselines, drift snapshots, plans and reports in a git-friendly format.
8. **Open-source quality.** MIT license, contribution guide, code of conduct, security and privacy policies, CI, tests, changelog, roadmap, and bilingual documentation (English and Arabic).
9. **Extensible by design.** Optional connectors (Google, Bing, DataForSEO, PostHog, Maps, Shopify, image generation) plug in without making the core depend on them.
10. **Public benefit.** No telemetry by default, no account required, no paywall, no lock-in, and a documented methodology anyone can reproduce.

## 3. Non-goals

- Not a hosted SaaS dashboard, not a backlink index, not a rank-tracking database.
- Not a replacement for Screaming Frog, Ahrefs, Semrush or Search Console; it complements them and can ingest their exports.
- Not a guarantee of rankings, traffic, revenue or AI citations.
- Not a black-hat toolkit: no PBNs, paid link schemes, cloaking, doorway pages, fake reviews, scraped content, or mass AI spam.
- Not a silent writer: no change to a user's site, CMS, repository or APIs without explicit approval and a rollback plan.
- Not an API-key requirement: every core capability works offline (network access to the audited site is required for crawling).
- Not a data fabricator: no invented search volumes, backlinks, rankings, citations or competitor metrics.
- Not a browser automation monster: JavaScript rendering is optional and clearly marked when used.

## 4. Anti-goals (what would make this a failure)

- Findings that are generic, unsupported, or not tied to a URL, selector, response, or export.
- Non-deterministic output for identical inputs and configuration.
- An installer that overwrites user files, leaves orphaned files, or breaks an agent's configuration.
- A paid API being required to get value from the core.
- Strategy documents that read like listicles and contain no owners, budgets, sequencing or measurement.
- Skills that only work in one agent while claiming to be universal.
- A report that is a wall of warnings without a prioritised plan.
- Recommendations that violate search-engine guidelines or the law.
- A project that is hard for a new contributor to understand, test or extend.

## 5. Users and jobs to be done

| User | Job |
|---|---|
| Local business owner | Find why the site is not showing in the map pack; get a 90-day local plan. |
| E-commerce operator | Fix category/product indexing, schema, faceted navigation and CWV; grow non-brand revenue. |
| SaaS marketer | Build topic clusters, comparison pages, and AI-search visibility; measure pipeline. |
| Publisher / media | Protect crawl budget, freshness, E-E-A-T and discoverability across thousands of URLs. |
| Freelancer / agency | Run a repeatable audit, produce a white-label report, and turn it into a retainer plan. |
| In-house SEO / dev | Get precise, verifiable fixes with code-level guidance and regression checks. |
| AI/agent builder | Make a site readable, actionable and trustworthy for agents (llms.txt, WebMCP, structured actions). |
| Contributor | Add a rule, skill, playbook or connector with tests and documentation. |

## 6. Approaches considered

### A. Markdown-only skill pack

A collection of `SKILL.md` files with prompts and checklists, installed by copying folders.

- **Pros:** fast to build, trivially portable, no runtime dependencies, low maintenance.
- **Cons:** no deterministic evidence, variable results, weak reporting, hard to test, easy to drift into generic advice.

### B. Deterministic core + skill judgment + strategy library + agent adapters (chosen)

A small TypeScript engine does the measurable work and emits canonical JSON. Skills wrap the engine with judgment, research, writing and planning. A strategy library turns findings into real plans. An installer adapts the pack to each agent.

- **Pros:** reproducible, testable, evidence-rich, portable, offline-first, differentiates on strategy, extensible.
- **Cons:** more engineering, more documentation, needs careful installer and compatibility work.

### C. Full SaaS platform

A hosted crawler, dashboard, database and billing.

- **Pros:** easiest end-user experience, scalable data collection.
- **Cons:** out of scope, costly, privacy-heavy, slow to launch, contradicts the public-good/open-source intent.

**Decision:** B. Build the smallest deterministic core that makes the skills trustworthy, then expand breadth through skills, roles and playbooks. Option C remains a possible future integration, not a dependency.

## 7. Product principles

1. **Measure first, then judge.** The engine collects facts; the model interprets them.
2. **Every claim has a receipt.** A finding must point to a URL, response, selector, header, file or user-provided export.
3. **Prioritise by impact, effort and confidence.** A small number of high-leverage fixes beats a long list.
4. **Strategy is part of SEO.** A finding without an owner, sequence and measurement is incomplete.
5. **Read-only by default.** Writes require an explicit flag or approval.
6. **Honest limitations.** If JavaScript rendering, field data, or a paid source is unavailable, say so.
7. **Portable by construction.** Use the Agent Skills specification; isolate agent-specific features in adapters.
8. **No dark patterns.** Refuse manipulative or deceptive tactics, even when asked.
9. **Public money should produce public goods.** MIT license, no telemetry, no account, no lock-in.
10. **Boring where it matters.** Stable schemas, semantic versioning, deterministic IDs, tests and migrations.

## 8. System architecture

```
another-seo/
├─ package.json                 # single npm package + bin: aseo
├─ tsconfig.json
├─ LICENSE                      # MIT
├─ README.md / README.ar.md
├─ CHANGELOG.md
├─ CONTRIBUTING.md
├─ CODE_OF_CONDUCT.md
├─ SECURITY.md
├─ PRIVACY.md
├─ ROADMAP.md
├─ docs/
│  ├─ architecture.md
│  ├─ methodology.md
│  ├─ strategy.md
│  ├─ commands.md
│  ├─ installation.md
│  ├─ agents.md
│  ├─ rules.md
│  ├─ reporting.md
│  ├─ integrations.md
│  ├─ contributing-skills.md
│  └─ superpowers/specs/2026-12-13-another-seo-design.md
├─ src/
│  ├─ cli.ts                    # unified CLI
│  ├─ core/
│  │  ├─ crawl/                 # fetcher, robots, sitemap, link graph, optional renderer
│  │  ├─ parse/                 # html, meta, links, schema, hreflang, images, content
│  │  ├─ rules/                 # rule modules by SEARCH pillar + commerce/local/i18n
│  │  ├─ score/                 # SEARCH scoring, weights, caps
│  │  ├─ report/                # json, markdown, html, csv
│  │  ├─ state/                 # config, run store, baseline, drift, manifest
│  │  ├─ connectors/            # optional integrations, never imported by default
│  │  ├─ schemas/               # runtime validation (zod)
│  │  └─ util/                  # url, hash, fs, log, redact, ssrf, rate limit
│  ├─ installer/
│  │  ├─ agents.ts              # registry of 10 agents + paths + capabilities
│  │  ├─ install.ts             # copy/backup/manifest/uninstall
│  │  ├─ adapters.ts            # native agent adapters
│  │  └─ doctor.ts              # post-install validation
│  └─ types.ts
├─ skills/
│  ├─ seo/                      # orchestrator
│  │  ├─ SKILL.md
│  │  ├─ references/            # orchestration, methodology, quality gates, output contract
│  │  ├─ scripts/               # thin launchers that resolve the pack root
│  │  └─ assets/
│  ├─ seo-agentic/SKILL.md
│  ├─ seo-audit/SKILL.md
│  └─ ... 27 more
├─ roles/                       # 20 portable specialist role prompts
├─ strategy/
│  ├─ frameworks/               # SEARCH, CITE, ACT, FLOW
│  ├─ playbooks/                # saas, local, ecommerce, publisher, agency, marketplace, b2b
│  ├─ templates/                # 90-day plan, roadmap, calendar, brief, PR, measurement, exec report
│  └─ data/                     # kpi tree, channel matrix, budget tiers, benchmarks (sourced)
├─ schemas/                     # JSON Schemas for config, finding, report, plan, manifest
├─ templates/                   # report.md, report.html, styles.css, RTL styles
├─ data/                        # ai-crawlers, schema types, directories, countries, sources
├─ examples/                    # saas-audit, local-audit, ecommerce-audit fixtures + outputs
├─ test/
│  ├─ unit/
│  ├─ fixtures/
│  ├─ installer/
│  ├─ golden/
│  └─ skill-lint/
└─ .github/workflows/ci.yml
```

### 8.1 Runtime and packaging

- **Node.js >= 20**, TypeScript, ESM, npm package `another-seo`, binary `aseo`.
- Build with `tsup`; test with `vitest`; schema validation with `zod`; HTML parsing with `cheerio` (or `parse5` if lighter); YAML frontmatter with `gray-matter`.
- By default, network calls go only to the audited origin and the URLs it publishes in its sitemaps/robots. External-link checks, PageSpeed/CrUX field data, and every connector are opt-in and logged. The report lists every origin contacted.
- The npm package bundles `skills/`, `roles/`, `strategy/`, `schemas/`, `templates/`, `data/`, and `dist/`.

### 8.2 Canonical pack and skill wrappers

The installer copies one **canonical pack** to `~/.another-seo/pack` (global) or `<project>/.another-seo/pack` (project). Each installed skill folder is a thin copy of its `skills/<name>/` directory plus a generated `.aseo-root` file containing the absolute pack path. Skill scripts resolve the pack root from `.aseo-root`, then run `node <pack>/dist/cli.js`. If `.aseo-root` is missing (for example, a skill installed manually), the script falls back to `npx --yes another-seo@<version>` and warns.

This keeps one copy of the engine and strategy data, while letting each agent see normal skill folders. Uninstall uses the manifest to remove only files the installer owns.

### 8.3 State layout

```
.seo/
├─ config.json                  # site, business model, goals, markets, competitors, constraints
├─ manifest.json                # installed pack version, skills, agents
├─ baseline.json                # last accepted audit snapshot
├─ runs/
│  └─ 2026-12-13T10-00-00Z/
│     ├─ crawl.json
│     ├─ findings.json
│     ├─ report.md
│     ├─ report.html
│     ├─ summary.json
│     └─ logs.txt
├─ drift/
│  └─ 2026-12-13.json
├─ plan/
│  ├─ plan.md
│  ├─ roadmap.csv
│  └─ kpis.json
├─ content/
│  ├─ briefs/
│  └─ drafts/
└─ cache/                       # gitignored; HTTP cache, screenshots
```

No secrets in `.seo/`. Connector credentials live in the user's environment, OS keychain, or a gitignored `.env` referenced by name only. Reports redact tokens and personal data.

## 9. The SEARCH methodology

A single, transparent scoring model used by every skill and report.

| Pillar | Question it answers | Example checks |
|---|---|---|
| **S — Structure** | Can search engines and agents find, crawl, render and index the right pages? | robots, sitemaps, canonicals, redirects, status codes, architecture, internal links, JS rendering, indexability |
| **E — Experience** | Is the page fast, stable, usable and accessible? | Core Web Vitals, page weight, mobile UX, accessibility basics, visual stability, intrusive interstitials |
| **A — Authority** | Does the site and brand deserve to be trusted and cited? | backlinks, referring domains, brand mentions, E-E-A-T evidence, author entities, reviews, digital PR |
| **R — Relevance** | Does the content match the query, intent and topic? | query mapping, clusters, titles/headings, depth, freshness, cannibalisation, information gain, AI extractability |
| **C — Conversion** | Does the journey turn search demand into a valuable action? | page type fit, CTA clarity, forms, trust, pricing, friction, analytics events |
| **H — Horizon** | Is the site ready for AI answers, agents and change? | GEO/CITE, AEO, AI crawler access, llms.txt, WebMCP, agent tasks, drift monitoring |

### 9.1 Scoring rules

- Each rule has a pillar, scope (`page` or `site`), weight, severity and confidence.
- A rule outcome is `pass`, `fail`, `warn`, `not_applicable`, or `unknown`. `unknown` and `not_applicable` are excluded from the denominator; `unknown` never becomes a failure. `warn` contributes half credit and still produces a finding.
- **Page-scoped rule pass rate** = `passed pages / applicable pages`. A rule contributes its weight once, not once per URL. A template defect that affects 100 of 100 pages drives that rule's pass rate to zero; a one-page defect barely moves the site score but still appears as a finding.
- **Site-scoped rules** are binary (or a documented fraction when they cover a finite list such as sitemap entries).
- **Pillar score** = `100 × Σ(rule weight × rule pass rate) / Σ(rule weight of applicable rules)`.
- A pillar is scored only when it has at least **3 evidenced rules** and **≥ 50% of its applicable rule weight** has evidence. Otherwise the pillar shows **“Insufficient evidence”** and the missing checks, never a number.
- **Critical site-scoped failures** cap the affected pillar at 60 until resolved, but a cap never raises a lower measured score. Critical page-scoped failures cap that page's health score, not the whole site; they are always surfaced as top findings.
- **Site score** = weighted average over **scored pillars only**, renormalised to 100. The report always shows `evidenceCoverage` (evidenced weight ÷ applicable weight), `confidence`, and `pillarsScored` (n/6). The overall score is suppressed and labelled **“Baseline incomplete”** when fewer than 4 pillars are scored, total coverage is below 60%, or fewer than **3 pages** were audited. A single URL uses the page audit and never receives a site score.
- Because scores are rule-normalised, a 50-page and a 500-page audit are comparable only when coverage is comparable; the report states this limitation.
- The official SEARCH score is computed **only from deterministic engine rules**. Skill-generated and manual findings are stored separately as expert assessment; they may inform prioritisation but cannot change the measured score. A human override, if ever added, must be explicit and versioned.
- Scores are never presented as Google rankings or revenue forecasts.
- The scoring model is versioned; changing weights, thresholds or formulas requires a changelog entry and a golden-test update.

**Business-model pillar weights:**

| Model | Structure | Experience | Authority | Relevance | Conversion | Horizon |
|---|---:|---:|---:|---:|---:|---:|
| SaaS / B2B | 15 | 15 | 20 | 25 | 15 | 10 |
| Local service | 10 | 10 | 15 | 20 | 25 | 20 |
| E-commerce | 20 | 15 | 10 | 20 | 20 | 15 |
| Publisher | 15 | 10 | 20 | 30 | 10 | 15 |
| Agency / consultant | 15 | 15 | 20 | 20 | 20 | 10 |
| Marketplace | 20 | 15 | 10 | 25 | 15 | 15 |
| Default | 20 | 15 | 15 | 25 | 10 | 15 |

- Reports show the measured score, `crawlCoverage` (pages crawled ÷ discovered), `evidenceCoverage` (evidenced rule weight ÷ applicable rule weight), `pillarsScored` (n/6), confidence, and methodology version.

### 9.2 GEO — the CITE framework

| Letter | Criterion | What good looks like |
|---|---|---|
| **C** | Clarity | The page answers a specific question in the first screen; entities are named and unambiguous. |
| **I** | Information gain | Original data, examples, experience, comparisons or synthesis that is not available everywhere. |
| **T** | Traceability | Sources, dates, authors, methodology and citations make claims checkable. |
| **E** | Extractability | Clean headings, lists, tables, definitions, schema and HTML that a model or agent can quote. |

GEO checks include AI crawler access (`GPTBot`, `OAI-SearchBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Bingbot`), `llms.txt` / `llms-full.txt`, markdown alternates, answer-first structure, entity consistency, brand presence on Wikipedia/Wikidata/Reddit/YouTube/LinkedIn/review sites, and prompt-panel measurement. Absence of a citation is reported as an opportunity, not a fabricated loss.

### 9.3 AEO — answer readiness

Question mapping, People Also Ask, featured-snippet structure, FAQ/HowTo where genuinely applicable, voice-friendly answers, definition blocks, comparison tables, and speakable markup where supported. AEO is folded into Relevance and GEO checks; no separate score.

### 9.4 Agent readiness — the ACT framework

| Letter | Criterion | What good looks like |
|---|---|---|
| **A** | Access | Agents can reach content without brittle auth; robots and terms permit it; llms.txt and markdown exist. |
| **C** | Contracts | Semantic HTML, structured data, stable URLs, an OpenAPI description, WebMCP tools, or an MCP server describe what can be done. |
| **T** | Tasks | Forms, search, booking, checkout, contact and error recovery work with labels, validation and machine-readable outcomes. |

The `seo-agentic` skill reports Lighthouse Agentic Browsing results when available, and otherwise runs its own deterministic checks. It never claims an official score it did not measure.

### 9.5 FLOW — the operating loop

An original four-stage delivery loop used by plans and retros:

1. **Frame** — define the business goal, audience, constraints, baseline and success metric.
2. **Leverage** — choose the few highest-impact initiatives, owners and dependencies.
3. **Optimize** — ship, measure, iterate; keep a decision log and experiment register.
4. **Watch** — monitor drift, regressions, algorithm/format changes and AI-surface shifts; update the plan.

FLOW is the strategy execution layer; SEARCH is the diagnostic layer; CITE and ACT are the AI/agent lenses.

## 10. Skill catalogue (30 total)

Every skill follows the same contract: frontmatter, when to use, required inputs, workflow, quality gates, outputs, references, and a short self-check. Skills are thin where the engine can measure and rich where judgment is required.

### Orchestration and planning

| Skill | Purpose | Primary pillars |
|---|---|---|
| `seo` | Entry point, routing, capability detection, orchestration, output contract. | All |
| `seo-audit` | Full-site audit with parallel roles and a prioritised plan. | All |
| `seo-page` | Deep single-page analysis. | All |
| `seo-plan` | Business-model strategy, 90-day plan, budget, KPIs. | Relevance, Conversion, Authority |
| `seo-flow` | FLOW operating loop: frame, leverage, optimize, watch. | All |

### Technical

| Skill | Purpose | Primary pillars |
|---|---|---|
| `seo-technical` | Crawl, index, render, architecture, status codes, canonicals, redirects. | Structure |
| `seo-sitemap` | Analyze, validate, generate and segment XML sitemaps. | Structure |
| `seo-images` | Image SEO, formats, alt text, dimensions, lazy loading, srcset. | Experience, Relevance |
| `seo-hreflang` | International targeting, hreflang, locale architecture. | Structure, Relevance |
| `seo-programmatic` | Programmatic SEO strategy, templates, index management. | Structure, Relevance |
| `seo-drift` | Baseline, compare and monitor SEO changes over time. | Horizon |
| `seo-publish` | Publish content safely: CMS, schema injection, sitemap ping, IndexNow, rollback. | Structure, Relevance |
| `seo-shopify` | Shopify-specific technical and commerce SEO. | Structure, Conversion |

### Content and experience

| Skill | Purpose | Primary pillars |
|---|---|---|
| `seo-content` | E-E-A-T, quality, depth, freshness, cannibalisation, information gain. | Relevance, Authority |
| `seo-content-brief` | Briefs with intent, outline, entities, internal links, sources and QA gates. | Relevance |
| `seo-cluster` | SERP-based topic clustering and cluster architecture. | Relevance |
| `seo-sxo` | Search experience: page type, intent fit, personas, friction, conversion. | Experience, Conversion |
| `seo-competitor-pages` | Comparison and alternative pages built on evidence, not spin. | Relevance, Conversion |

### Structured data and AI search

| Skill | Purpose | Primary pillars |
|---|---|---|
| `seo-schema` | Detect, validate, generate and test Schema.org markup. | Relevance, Horizon |
| `seo-geo` | CITE audit, AI crawler access, citations, prompt panels, AI visibility. | Horizon, Relevance |
| `seo-agentic` | ACT audit: llms.txt, markdown, WebMCP, agent tasks, Lighthouse Agentic Browsing. | Horizon, Structure |

### Authority, local and commerce

| Skill | Purpose | Primary pillars |
|---|---|---|
| `seo-backlinks` | Backlink profile analysis, link gaps, digital PR and prospecting. | Authority |
| `seo-local` | GBP, NAP, citations, reviews, local landing pages, map pack. | Authority, Conversion |
| `seo-maps` | Geo-grid analysis, location intelligence, competitor proximity. | Authority, Conversion |
| `seo-ecommerce` | Category/product architecture, facets, feeds, schema, marketplaces. | Structure, Conversion |

### Data and platforms

| Skill | Purpose | Primary pillars |
|---|---|---|
| `seo-google` | Search Console, GA4, PageSpeed, CrUX, Indexing API, reports. | Structure, Experience, Relevance |
| `seo-bing` | Bing Webmaster Tools and IndexNow submission. | Structure |
| `seo-posthog` | Product analytics for SEO journeys, funnels and experiments (read-only). | Conversion |
| `seo-dataforseo` | Paid SERP, keyword, backlink and AI-visibility data with budget guards. | Relevance, Authority, Horizon |

### Visual

| Skill | Purpose | Primary pillars |
|---|---|---|
| `seo-image-gen` | Optional image generation for OG images, heroes and diagrams, with licensing and alt-text rules. | Experience, Relevance |

## 11. Specialist roles (20)

Roles are portable prompt files in `roles/`. The installer creates native subagent definitions where the target agent supports them; otherwise the orchestrator invokes the role prompt directly or runs it as a sequential workstream.

| Role | Responsibility |
|---|---|
| `seo-strategist` | Business model, goals, positioning, 90-day plan, budgets, KPIs, trade-offs. |
| `seo-technical` | Crawlability, indexation, rendering, architecture, status codes, canonicals. |
| `seo-performance` | Core Web Vitals, page weight, requests, third parties, perceived speed. |
| `seo-crawl` | Robots, sitemaps, redirects, internal linking, orphan pages, crawl budget. |
| `seo-schema` | Structured data coverage, validity, content-schema alignment, rich-result eligibility. |
| `seo-content` | E-E-A-T, depth, originality, freshness, cannibalisation, editorial QA. |
| `seo-researcher` | Query universe, SERP intent, clusters, entities, competitor content gaps. |
| `seo-international` | Hreflang, locale architecture, translation quality, regional targeting. |
| `seo-geo` | AI crawler access, citation readiness, brand presence, prompt panels. |
| `seo-agentic` | Agent access, llms.txt, markdown, WebMCP, task completion, machine-readable contracts. |
| `seo-local` | GBP, NAP, reviews, citations, service areas, local pages. |
| `seo-maps` | Geo-grid, proximity, location competitors, map-pack dynamics. |
| `seo-commerce` | Category/product pages, facets, feeds, marketplaces, Shopify. |
| `seo-backlinks` | Link profile, authority, gaps, digital PR, prospecting. |
| `seo-analytics` | GSC, GA4, Bing, PostHog, tracking quality, measurement design. |
| `seo-sxo` | Intent-to-page fit, information architecture, friction, conversion paths. |
| `seo-visual` | Screenshots, layout QA, above-the-fold, mobile rendering, visual regressions. |
| `seo-drift` | Baselines, diffs, regressions, change attribution. |
| `seo-flow` | FLOW loop facilitation, initiative sequencing, decision log. |
| `seo-reporter` | Synthesis, scoring, prioritisation, executive and technical reports. |

## 12. Audit engine

### 12.1 Crawl

- HTTP/HTTPS fetch with configurable user agent, timeouts, retries, concurrency and rate limit.
- Respect `robots.txt`; never bypass authentication, paywalls or bot protections.
- Discover URLs from the start URL, sitemaps, internal links, and optional user-provided lists.
- Default limits: 50 pages for `audit`, 500 for `crawl --deep`, 1 for `page`; all configurable.
- Optional JavaScript rendering through a separately installed Playwright adapter; when unavailable, detect likely client-rendered content and mark it `unknown` rather than guessing.
- SSRF protection: block private/link-local addresses, validate redirects, cap response size, sanitise filenames.
- Cache responses in `.seo/cache/` for reruns; `--fresh` bypasses.

### 12.2 Parse

Extract and normalise: status, headers, final URL, redirect chain, HTML language, title, meta description, robots meta, canonical, hreflang, Open Graph, Twitter cards, headings, links (internal/external/nofollow), images, JSON-LD and microdata, visible text, word count, author/date signals, forms, structured content blocks, scripts, styles, and performance timing where available.

### 12.3 Rule catalog

Rules live in typed modules with metadata and tests. A rule is either **engine-deterministic** (directly verifiable from HTTP/HTML/robots/sitemap/schema/exports) or **skill-judgment** (interpretive, stored as expert assessment and excluded from the measured score). Initial catalog (Phase 1 subset in bold; the 0.2.0 catalogue adds the 24 specialist skills):

- **Structure:** **HTTP status**, **redirects**, **HTTPS**, **robots.txt**, **sitemap**, **indexability**, **canonical**, **title**, **meta description**, **H1/headings**, **internal links**, **broken links** (internal always; external only with `--check-external`), **URL structure**, **duplicate clusters**, **pagination/facets**, **JS rendering detection**, **soft 404**, **mobile viewport**.
- **Experience:** **TTFB**, **page weight**, **requests**, **image dimensions**, **lazy loading**, **render-blocking assets**, **intrusive interstitials**, **basic accessibility (labels, landmarks, alt text)**; Core Web Vitals field data only when `--field-data` (PSI/CrUX) is enabled, otherwise `unknown`.
- **Authority:** **E-E-A-T signal presence (author, about, contact, sources, dates)**, **review/rating markup**, **brand consistency**, backlink profile imports, referring-domain distribution, anchor distribution, link gaps. Link-profile metrics require an import or connector; the engine never invents them.
- **Relevance:** **thin-content proxy (word count, boilerplate ratio)**, **duplicate content**, **title/heading overlap (cannibalisation proxy)**, **internal anchor quality**, **freshness signals**, **target keyword/entity coverage when a target list is supplied**, **AI extractability structure**; intent/page-type fit, information gain and editorial quality are skill-judgment.
- **Conversion:** **CTA presence**, **form usability (labels, validation, fields)**, **trust-page presence**, **contact/pricing availability**, **tracking-event presence**, **funnel friction proxies**; CTA clarity and persuasion quality are skill-judgment.
- **Horizon:** **AI crawler access**, **llms.txt**, **markdown alternates**, **schema for AI/agent use**, **WebMCP/OpenAPI detection**, **agent task checks**, **drift baseline**, **GEO citation-readiness structure**; citation share and brand-authority quality are skill-judgment or import-dependent.
- **Commerce:** Product/Offer/AggregateRating schema, availability, category depth, facet indexation, feed consistency, marketplace duplication.
- **Local:** NAP consistency, LocalBusiness schema, GBP link, review recency, service-area pages.
- **International:** hreflang reciprocity, x-default, lang attribute, locale URL consistency, currency/region signals.

Each rule defines: `id`, `pillar`, `severity`, `weight`, `confidence`, `scope`, `detect()`, `evidence`, `fix`, `verify`, `references`, `tags`, `since`, `source` (`engine` or `skill`), and test fixtures. Only `source: engine` rules participate in the measured score.

### 12.4 Findings

Canonical finding shape:

```json
{
  "id": "TECH-001:ab12cd34ef56",
  "ruleId": "TECH-001",
  "source": "engine",
  "judgment": false,
  "title": "Canonical points to a non-200 URL",
  "pillar": "structure",
  "severity": "high",
  "confidence": 0.98,
  "scope": { "type": "page", "url": "https://example.com/pricing" },
  "evidence": { "canonical": "https://example.com/old-pricing", "status": 404 },
  "impact": { "traffic": "high", "conversion": "medium", "effort": "low" },
  "whyItMatters": "...",
  "fix": { "summary": "...", "steps": ["..."], "owner": "developer", "code": null },
  "verify": { "method": "Re-crawl and confirm canonical resolves 200", "expected": "..." },
  "references": ["https://developers.google.com/..."],
  "tags": ["canonical", "indexation"],
  "i18nKey": "rules.tech_001",
  "firstSeen": "2026-12-13T10:00:00Z",
  "lastSeen": "2026-12-13T10:00:00Z"
}
```

IDs are stable across runs: `sha256(ruleId + normalizedUrl + evidenceKey)` truncated. This makes drift, dedupe and “fixed since last run” possible.

### 12.5 Reports

Reports: canonical JSON, Markdown, self-contained HTML (no external assets, RTL-ready), CSV findings. The report separates **Measured score** (engine rules) from **Expert assessment** (skill/manual findings), and includes `crawlCoverage`, `evidenceCoverage`, `pillarsScored`, limitations, and every network origin contacted.
Planned: XLSX workbook, PDF (optional Playwright), white-label theme, Arabic report template, full message catalogs.
Phase 3: shareable static report bundle and CI annotations.

Report sections: cover, scope and limitations, executive summary, SEARCH scorecard, top risks and top opportunities, findings by pillar, expert assessment, 90-day roadmap, measurement plan, methodology and rule appendix, data provenance.

**Localization contract:** engine strings (rule titles, `whyItMatters`, `fix`, `verify`) are English with stable `i18nKey` fields; the agent translates the narrative into the user's language, and `seo-plan` output is written in the user's language. Full Arabic message catalogs and engine-string translation remain planned. HTML is RTL-ready so the layout does not need rework.

## 13. Strategy layer

The strategy layer is a first-class deliverable, not an appendix.

### 13.1 Business-model playbooks

Each playbook covers: positioning, ICP, demand model, funnel, page-type map, query universe, content engine, authority/digital PR, local or marketplace specifics, AI-search plan, measurement, 90-day plan, 12-month roadmap, budget tiers, team/RACI, risks and compliance.

- SaaS / B2B
- Local service business
- E-commerce / DTC
- Marketplace
- Publisher / media
- Agency / consultant
- Regulated / YMYL

### 13.2 Reusable plans and templates

- 90-day plan (weeks, owners, deliverables, KPIs, dependencies)
- Quarterly roadmap and betting table
- Content calendar and production capacity model
- Content brief and editorial QA checklist
- Digital PR campaign brief and outreach tracker
- Link prospecting and qualification rubric
- Measurement plan and KPI tree
- Executive monthly report
- Budget model (labour, tools, content, PR, paid)
- Decision log and experiment register
- Risk register and rollback plan

### 13.3 Realism rules

- Budgets are ranges with assumptions, not false precision.
- Targets are derived from baseline and capacity; if the baseline is missing, the plan starts with measurement.
- Every initiative has an owner, a due window, a leading indicator and a lagging indicator.
- No tactic that violates search-engine guidelines or local law.
- AI-generated content is allowed only with human review, original value and a quality gate; mass publishing is refused.

## 14. Cross-agent installation

### 14.1 Agent registry

The installer supports fifteen agent targets and maps each to its skill and role directories. Project installs resolve under the current directory; global installs resolve the same relative paths under the user's home directory.

| Agent | `--agent` | Project skills | Project roles |
|---|---|---|---|
| Claude Code | `claude-code` | `.claude/skills/` | `.claude/agents/` |
| Claude Desktop | `claude-desktop` | `.another-seo/exports/claude-desktop/skills/` | `.another-seo/exports/claude-desktop/roles/` |
| Cursor | `cursor` | `.cursor/skills/` | `.cursor/agents/` |
| Gemini CLI | `gemini-cli` | `.agents/skills/` | `.agents/roles/` |
| Codex CLI | `codex` | `.agents/skills/` | `.agents/roles/` |
| DeepSeek Harness | `deepseek-harness` | `.dsh/skills/` | `.dsh/roles/` |
| Agent Harness | `agent-harness` | `.agents/skills/` | `.agents/roles/` |
| Pi | `pi` | `.agents/skills/` | `.agents/roles/` |
| Hermes Agent | `hermes-agent` | `.hermes/skills/` | `.hermes/roles/` |
| Antigravity 2.0 | `antigravity2.0` | `.antigravity/skills/` | `.antigravity/agents/` |
| Antigravity CLI | `antigravity-cli` | `.antigravity/skills/` | `.antigravity/roles/` |
| GitHub Copilot | `github-copilot` | `.github/skills/` | `.github/agents/` |
| Kiro CLI | `kiro-cli` | `.kiro/skills/` | `.kiro/agents/` |
| OpenCode | `opencode` | `.agents/skills/` | `.opencode/agent/` |
| AdaL | `adal` | `.adal/skills/` | `.adal/roles/` |

Paths are a registry, not hard-coded branches. `--agent all` installs to every detected target. Claude Desktop receives a manual import bundle, not a native project auto-discovery claim. Pi project skills require project trust, and Hermes Agent project skills require `hermes skills trust`. T3 Code is not a target: install the target for its enabled provider (Claude Code, Codex CLI, OpenCode or Pi).

### 14.2 Install guarantees

- `--dry-run` prints every write.
- Existing files not owned by Another SEO are backed up to a timestamped folder, never overwritten silently.
- A manifest records version, agent, path, files and hashes.
- `uninstall` removes only owned files and reports leftovers.
- `doctor` validates frontmatter, pack root, CLI execution, and skill visibility.
- Atomic writes; no partial installs on failure.
- No postinstall scripts that execute network code.
- Windows, macOS and Linux paths handled with a single path module.

### 14.3 Native agent adapters

- **Claude Code:** `.claude/agents/<role>.md` with frontmatter (`name`, `description`, `tools`, `model`).
- **OpenCode:** `.opencode/agent/<role>.md` with subagent frontmatter, plus skills.
- **GitHub Copilot:** `.github/agents/<role>.md` where supported.
- **Cursor / Kiro / others:** install role prompts as skills or documented prompt files; never pretend a native subagent exists.
- **All agents:** the `seo` orchestrator can simulate a role by reading its prompt and running the workstream sequentially or via the agent's own parallel mechanism.

### 14.4 Capability detection and degraded mode

A skill never silently pretends the engine ran.

| Capability | Full mode | Degraded / manual mode |
|---|---|---|
| Node ≥ 20 and a shell | Engine crawl, rules, score, reports | — |
| Agent web/file tools only | — | Manual checklist subset; evidence from fetched pages and user exports; `engine: "unavailable"`; `score: null`; findings `source: "manual"` |
| No pack root but npx allowed | CLI via `npx --yes another-seo@<version>` with a warning | — |
| No network access | — | Static files/exports only; crawl checks unresolved and marked `unknown` |

`aseo doctor` reports every capability, and the report states which mode produced it. “Works in fifteen agent targets” means the skill instructions load and can operate in manual mode everywhere; deterministic scoring requires Node and a shell. The installer still installs the files when Node is absent, but tells the user that full mode is unavailable.

## 15. Safety, ethics and compliance

- **Read-only by default.** Writes to a CMS, repository or API require `--apply` or explicit approval. Every write has a rollback note.
- **Respect robots and terms.** Do not bypass authentication, paywalls, CAPTCHAs or rate limits. Identify the crawler with a clear user agent.
- **No black-hat.** Refuse PBNs, paid links, cloaking, doorway pages, fake reviews, scraped content and mass AI spam. Explain the risk and offer a durable alternative.
- **No fabricated data.** Search volumes, backlinks, rankings and citations must come from a named source or be labelled as an estimate. Missing data is `unknown`.
- **Privacy.** No telemetry by default. Redact credentials, tokens, emails and personal data from reports. Connector credentials stay local.
- **Paid API guard.** A per-run budget cap, a dry-run mode, a spend log and a confirmation step before any paid call. DataForSEO and similar connectors are opt-in.
- **Security.** SSRF protection, response-size caps, HTML sanitisation, path-traversal protection, dependency pinning and audit, secret scanning in CI, no remote code execution from audited pages.
- **Compliance.** Flag GDPR/CCPA, consent, accessibility and advertising-disclosure issues when relevant; do not provide legal advice.

## 16. Documentation and community

- English-first machine-facing content; Arabic README, quickstart and methodology summary.
- Docs: installation, commands, architecture, methodology, rules, strategy, reporting, integrations, agent compatibility, contributing a skill/rule/playbook.
- Examples with fixture sites and expected outputs.
- Issue templates (bug, rule proposal, skill proposal, integration request), PR template, good-first-issue labels.
- Governance: maintainer list, decision process, semver, deprecation policy, security disclosure.
- No telemetry; optional anonymous crash reports only with explicit opt-in.

## 17. Testing and quality gates

- **Unit tests** for URL handling, parsing, each rule, scoring, redaction and SSRF guards.
- **Golden tests** on static fixtures: same input and config produce byte-identical findings (excluding timestamps).
- **Installer tests** in temporary homes for all fifteen agent targets: install, reinstall, conflict backup, doctor, uninstall, idempotency.
- **Schema tests** for config, findings, reports, plans and manifest.
- **Skill lint** for frontmatter, trigger quality, broken links, line limits and banned claims.
- **Report tests** for Markdown/HTML validity, RTL rendering and XSS sanitisation.
- **CI** on Windows, macOS and Linux with Node 20 and 22; lint, typecheck, test, build, package smoke test.
- **Release gates** for semver, changelog, methodology version, and a real end-to-end audit of a fixture.

## 18. Phased delivery

### Phase 1 — Foundation (first release, `0.1.0`)

- Repo, license, governance docs, CI, package skeleton.
- Core: fetcher, robots, sitemap, HTML parser, link graph, canonical/status/redirect/title/meta/headings/images/schema/hreflang/llms/AI-crawler rules, SEARCH scoring with evidence thresholds, JSON/Markdown/HTML reports, `.seo/` state.
- Installer: ten original agents (fifteen targets in `0.2.0`), project/global, dry-run, backup, manifest, doctor, uninstall.
- Skills: `seo`, `seo-audit`, `seo-page`, `seo-technical`, `seo-geo`, `seo-plan`.
- Roles: `seo-strategist`, `seo-technical`, `seo-performance`, `seo-crawl`, `seo-reporter`.
- Strategy: SEARCH/CITE/ACT/FLOW frameworks, SaaS and local playbooks, 90-day plan and measurement templates.
- Docs: English README/quickstart/methodology + Arabic README; documented degraded/manual mode.
- Exit criteria: install in OpenCode and Claude Code; audit a real site end-to-end; deterministic golden test; installer tests pass; thin-evidence pillars show “Insufficient evidence” instead of a number; external network calls off by default; a report a consultant would show a client.

### Phase 2 — Skill catalogue (`0.2.0` shipped)

- The remaining 24 skills shipped, bringing the catalogue to 30. The 15 additional roles are deferred.
- Schema generation, content briefs, clustering, SXO, competitor pages, local/maps, e-commerce/Shopify, international, backlinks, drift, programmatic, publish, images and Bing are covered in `readiness`, `import` or `manual` mode.
- Claude Desktop, DeepSeek Harness, Agent Harness, Pi and Hermes Agent were added, and plugin manifests were added for the requested hosts. DeepSeek Harness writes its native `.dsh/skills`, Pi writes `.agents/skills`, and Hermes Agent writes `.hermes/skills`.
- T3 Code is documented as a provider bridge: install the target for its Claude Code, Codex CLI, OpenCode or Pi provider. No `t3-code` target is claimed.
- `package.json` exposes the pack as a Pi package with `pi.skills` and the `pi-package` keyword.
- The five role prompts and the SaaS/Local playbooks remain the installed strategy layer; all seven playbooks, Arabic report catalogues, XLSX and PDF reporting are deferred.
- Full rule catalog and fixtures per business model are still planned.
- Exit criteria for `0.2.0`: 30 skills pass lint; the router covers every skill; installer tests cover fifteen targets; plugin manifests resolve; docs describe the catalogue and its limits.

### Data modes before live connectors

Every data-dependent skill supports three modes, and reports which one produced the evidence:

| Mode | Requirements | Evidence | Phase |
|---|---|---|---|
| `readiness` | No keys; public pages and local files only | On-page/public checks; missing data marked `unknown` | 2 |
| `import` | User-supplied CSV/JSON exports (GSC, GA4, Bing, Moz/Ahrefs/Semrush, GBP, Shopify, PostHog, prompt panels) | Analysis of the user's own data, with provenance | 2 |
| `live` | API credentials, budget guard and explicit consent | Automated pull and refresh | 3 |

- No backlink index is built. Link metrics come from imports or live connectors.
- No Google Maps scraping. Maps data comes from a GBP export, a user-provided rank grid, or the Places API in Phase 3.
- IndexNow/Bing submission and CMS publishing are **writes**: they require `--apply`, a dry run, and a rollback note.
- `seo-google`, `seo-bing`, `seo-posthog`, `seo-dataforseo`, `seo-shopify`, `seo-local`, `seo-maps`, `seo-backlinks`, `seo-geo` and `seo-publish` must all work in `readiness` or `import` mode before Phase 3.

### Phase 3 — Live data and polish (`1.0.0`)

- Google (GSC/GA4/PSI/CrUX/Indexing), Bing, DataForSEO, PostHog, Maps, Shopify connectors with guards.
- Image generation integration (BYO provider).
- Optional Playwright rendering and visual capture.
- Docs site, examples gallery, community release, security review, accessibility audit.
- Exit criteria: integrations are opt-in and safe; core still works with zero keys; 1.0 release with migration notes.

## 19. Success metrics

- Install success ≥ 99% across supported agents and platforms.
- Determinism: 100% of engine rules produce identical findings on rerun with the same inputs and config (timestamps excluded); 95% is the development floor, not the release target.
- Time to first useful audit < 5 minutes on a 50-page site with a normal connection.
- ≥ 80% of findings include a verification step.
- ≥ 60 tested rules by 1.0; ≥ 29 specialist skills; 20 roles; 7 playbooks.
- Zero critical security issues in the release audit.
- A new contributor can add a rule or skill by following one guide and one test fixture.
- Qualitative: a consultant can hand the report and 90-day plan to a client without rewriting them.

## 20. Decisions made in this document

- **Name:** working name Another SEO, package `another-seo`, CLI `aseo`; final name availability checked before publishing.
- **License:** MIT.
- **Language:** English for skills, code, schemas and machine-facing docs; Arabic README/quickstart/methodology; outputs follow the user's language.
- **Runtime:** Node.js ≥ 20, TypeScript, ESM, single npm package.
- **Architecture:** deterministic core + skill judgment + strategy library + agent adapters (Approach B).
- **Scoring:** SEARCH pillars with business-model weights and versioned methodology.
- **AI lenses:** CITE for GEO, ACT for agent readiness, FLOW for execution.
- **Install model:** canonical pack plus thin skill wrappers with a generated `.aseo-root`.
- **State:** `.seo/` project folder, git-friendly, no secrets.
- **Safety:** read-only default, explicit approval for writes, paid API guard, no black-hat.
- **Scope:** 30 skills shipped in `0.2.0`; 20 roles and 7 playbooks remain targets; 3 phases.
- **Score boundary:** the measured SEARCH score uses deterministic engine rules only; expert assessment is separate and cannot alter it.
- **Roll-up:** page-scoped rules contribute once via their pass rate; site-scoped rules are binary; critical caps apply per scope.
- **Evidence:** `unknown` is excluded; pillars need ≥ 3 evidenced rules and ≥ 50% evidenced weight; incomplete baselines suppress the overall score.
- **Network:** audited origin only by default; external-link checks, PSI/CrUX and all connectors are opt-in and logged.
- **Data modes:** readiness and import before live; no backlink index; no Maps scraping; writes require approval.
- **Degraded mode:** manual checklist with `score: null` when Node/shell/pack is unavailable.
- **Localization:** English engine strings with stable `i18nKey`; agent-translated narrative, including Arabic RTL reports; full Arabic catalogs remain planned.

## 21. What is deliberately left to the builder

- Final product name and npm scope (availability check).
- Exact package manager and release automation details.
- HTML parser and template engine choices (within the constraints above).
- The precise Phase 1 rule list beyond the named baseline.
- Whether Playwright ships as an optional peer dependency or a separate adapter package.
- Which connector ships first in Phase 3.
- Translation workflow for additional languages beyond English and Arabic.
- Governance model (single maintainer vs. steering group) after 1.0.

## 22. Builder review resolutions

A separate builder review raised seven questions; each is resolved here and reflected in the sections above.

1. **Engine vs judgment boundary.** Engine = facts and mechanical findings only; skill = expert assessment stored separately. The measured score cannot be changed by a skill. `aseo audit` produces the measured audit and rule-based actions; `seo-plan` adds strategy, budgets and owners. Golden tests cover engine output; judgment is rubric-evaluated.
2. **Page-to-site roll-up.** Page-scoped rules contribute once via pass rate; site-scoped rules are binary; pillar scores are rule-weight normalised, not URL-count normalised. Critical caps apply per scope. Comparability depends on coverage and is disclosed.
3. **Thin evidence.** `unknown` is excluded; a pillar needs ≥ 3 evidenced rules and ≥ 50% evidenced weight. Fewer than 4 scored pillars or < 60% total coverage suppresses the overall score. Authority uses on-page trust/E-E-A-T evidence; backlinks remain `not measured` until an import or connector. Experience uses lab/HTML evidence; CWV field data is opt-in.
4. **Network.** Audited origin only by default. External-link checks (`--check-external`), PSI/CrUX (`--field-data`) and all connectors are opt-in and logged. “Offline core” means no mandatory third-party calls, not that crawling is offline. Lighthouse Agentic Browsing is an optional future adapter.
5. **Connector-dependent skills.** Three modes: `readiness` (Phase 2), `import` (Phase 2), `live` (Phase 3). Phase 2 exit requires a tested readiness or import path per skill, not a live API. No Google Maps scraping and no proprietary backlink index.
6. **Engine prerequisite.** Full deterministic mode requires Node ≥ 20 and a shell. Otherwise skills run a manual checklist, mark `engine: unavailable`, set `score: null`, and emit `source: manual` findings. `doctor` reports capabilities.
7. **Localization.** English engine strings + `i18nKey`, agent-translated narrative, Arabic `seo-plan` output, RTL-ready HTML. Full Arabic message catalogs and report templates remain planned. This avoids retrofitting i18n later.

## 23. Approval

This document is the design of record. Approval means: the architecture, methodology, scope, phases, safety rules, and install model are accepted, and the next step is a written implementation plan followed by Phase 1 work.

**Approved by:** ____________________  **Date:** ____________
