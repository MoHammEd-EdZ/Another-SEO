---
name: seo-geo
description: Use when the user asks about AI search visibility, GEO, AEO, AI Overviews, ChatGPT or Perplexity citations, AI crawler access, llms.txt, markdown alternates or how to become citation-ready.
---

# GEO and AI search readiness

GEO makes a site fetchable, extractable, trustworthy and measurable enough to be selected in AI-generated answers. AEO is the answer-level craft inside that work. Neither guarantees citations: AI systems choose their sources and change their behavior.

This skill assesses **citation readiness** and, when a panel is run, reports **observed citations**. It never turns an absence of citations into a fabricated loss.

Related skills: `seo-agentic` for task completion, `seo-content` for information gain, `seo-schema` for entity proof, and `seo-technical` for crawler access.

## 1. Scope and inputs

| Input | Why it matters | Default |
|---|---|---|
| Domain or page set | Access and content checks are scoped | Required |
| Business model | Shapes entities, proof and prompts | `default` |
| Markets and languages | AI answers vary by locale | User's language |
| Priority topics and competitors | Focus the panel and gap analysis | Infer or ask |
| Existing AI observations | Baseline for change | None; start a panel |
| Access constraints | Paywall, login, licensing | Public pages only |

If the user has no panel, say that readiness can be assessed but citation performance is currently unmeasured.

## 2. Baseline with the engine

```bash
aseo audit https://example.com --max-pages 50 --out .seo/runs/geo-baseline --model saas --lang en
aseo page https://example.com/guide --out .seo/runs/geo-page --model saas --lang en
aseo rules --pillar horizon
```

The Horizon pillar contains deterministic checks such as AI crawler access, llms.txt, markdown alternates, schema and agent-readiness signals. Read rule outcomes from `findings.json`; where the engine says `unknown`, do not guess.

External link checks and field data are opt-in:

```bash
aseo audit https://example.com --max-pages 50 --out .seo/runs/geo-external --model saas --check-external --field-data
```

Use those flags only with approval and disclose the external services contacted.

## 3. The CITE framework

CITE has four criteria. Assess each qualitatively with evidence. Do not invent a precise aggregate score unless a documented panel and formula produced it.

### C - Crawl and citation access

Can the AI system fetch the page and use it without breaking?

| Check | Evidence | Failure mode |
|---|---|---|
| Response and status | 200, stable, no redirect chain | 403, 429, 5xx, login wall |
| Robots policy | Exact user-agent groups and paths | Blanket block of all AI agents |
| Meta and header controls | `noindex`, `X-Robots-Tag` | Accidental exclusion |
| Rendering | Content present in server HTML | Client-only content |
| CDN, WAF and paywall | Bot rules, rate limits, licensed access | Legitimate crawler challenged |
| Canonical and duplicates | One clear URL per answer unit | Citations split across variants |

Decision rule: distinguish **search/citation crawlers** from **training crawlers**. Blocking training does not automatically remove search citations; blocking the search crawler usually removes the opportunity. Make that choice explicitly with the site owner.

### I - Information gain and extractability

Does the page add something worth citing, and can a model lift a correct, self-contained answer?

| Sub-check | What good looks like |
|---|---|
| Original evidence | Data, benchmark, survey, experiment or first-hand experience with constraints |
| Synthesis | A comparison, definition or explanation that is better than a summary |
| Answer placement | Direct answer in the first screen, before background |
| Structure | Question headings, short paragraphs, lists, tables and labeled definitions |
| Traceability | Units, dates, scope, caveats, author, sources and matching schema |
| Anchors | Stable links to each section so an answer can point to the exact passage |

Common failure: a long page that never states the answer, or evidence trapped in an image, video or PDF.

### T - Trust and entity proof

Can a reader or model verify who is responsible and why the claim is credible?

| Signal | Good state | Weak state |
|---|---|---|
| Organization identity | Consistent name, legal name, logo, contact | Anonymous template site |
| About and team | Real people, roles, credentials | Stock photos and no names |
| Author | Bylined, bio, expertise, other work | "Admin" or no author |
| Sources | Named, dated, linked, primary where possible | Unsupported statistics |
| Reviews | Genuine, verifiable, recent | Fabricated or gated reviews |
| External consistency | Same entity across profiles and directories | Conflicting names and addresses |
| `sameAs` and third parties | Accurate profiles, independent mentions | Broken links or self-published claims only |

Do not manufacture authority. A new site cannot fake a Wikipedia entry, reviews or press. It can publish real expertise, named authors, methodology and evidence.

### E - Evidence and measurement

How do we know whether any of this works?

- A dated prompt panel with a documented sample.
- Citation logs: which URLs are cited, for which prompts, in which locale.
- Competitor citation comparison on the same panel.
- Before/after measurement around access and content changes.
- Explicit uncertainty: model, date, locale, sample size, variance.
- A decision log showing what changed and what was observed.

E is not an on-page factor. It is the discipline that keeps GEO honest.

## 4. AI crawler access

Use vendor documentation for current user-agent strings and purposes. This table is a working set, not a permanent list.

| User agent | Primary association | What blocking can affect |
|---|---|---|
| `GPTBot` | OpenAI crawler for model improvement | Training/content use, not necessarily ChatGPT search |
| `OAI-SearchBot` | OpenAI search indexing | Discovery for ChatGPT search surfaces |
| `ChatGPT-User`, `Claude-User`, `Perplexity-User` | User-initiated fetching | The user's requested page retrieval |
| `ClaudeBot` | Anthropic crawler | Anthropic model and product access |
| `PerplexityBot` | Perplexity indexing | Perplexity answer surfaces |
| `Google-Extended` | Gemini training/grounding control | Gemini use, not Google Search inclusion |
| `Bingbot` | Bing index, also used by Copilot surfaces | Bing and Copilot discovery |
| `Applebot`, `Applebot-Extended` | Apple search and AI controls | Apple discovery or training use |
| `CCBot` | Common Crawl | Downstream datasets built from Common Crawl |

Verification steps:

1. Fetch `robots.txt` and identify every group that matches an AI agent.
2. Check meta robots and `X-Robots-Tag` on representative URLs.
3. Confirm 200 without login, CAPTCHA or geo-block for the intended market.
4. Inspect CDN/WAF rules for bot challenges.
5. Compare raw HTML with the rendered page for primary content.
6. Record the policy, date and decision owner; re-check after changes.

Never spoof a search-engine crawler, bypass a bot challenge or ignore a site's terms to "test" access. If a site you do not own blocks you, that is a finding, not an obstacle to defeat.

## 5. llms.txt and markdown alternates

`llms.txt` is a proposed convention for giving language models a curated site map. It is not a ratified standard and not all AI systems fetch or honor it. Treat it as a measurable experiment, not a switch that produces citations.

```markdown
# Example Company
> One sentence describing the organization and what it is authoritative for.

## Core pages
- [Product overview](https://example.com/product): What it does and who it is for.
- [Pricing](https://example.com/pricing): Plans, limits and currency.

## Evidence
- [Methodology](https://example.com/methodology): How results are measured.
- [Benchmark](https://example.com/benchmark): Dataset, method and limitations.
```

Rules:

- Use canonical, stable, public URLs.
- Keep descriptions factual and short.
- No hidden instructions, prompt injection, credentials or client data.
- Do not list `noindex`, redirected or authenticated pages.
- Update the file when the site changes.
- Check logs for fetches before claiming impact.

Markdown alternates:

- Serve a clean `.md` version or support `Accept: text/markdown`.
- Keep parity with HTML: same facts, dates, author and canonical.
- Return the correct status and content type.
- Never publish drafts, internal notes or different claims in markdown.
- Measure fetches. Absence of evidence is not evidence of citation.

## 6. Entity clarity

Run this checklist for the organization and priority authors.

- [ ] One canonical brand name across site and external profiles.
- [ ] Legal name, address and contact route are visible and consistent.
- [ ] `Organization` schema with `name`, `url`, `logo`, `sameAs` and contact.
- [ ] About page explains what the organization does, for whom and with what credentials.
- [ ] Author pages are real, bylined and linked from articles.
- [ ] External profiles are claimed and consistent.
- [ ] Wikipedia or Wikidata exists only if genuinely notable and compliant.
- [ ] Reviews and ratings are genuine and traceable.

Entity work is slow and cumulative. Do not promise that schema alone will make a model recommend the brand.

## 7. Citation-worthy content

Build assets that answer a question with evidence a model can quote.

| Asset | Why it can be cited | Minimum evidence |
|---|---|---|
| Original benchmark | Unique data and method | Dataset, sample, date, limitations |
| Cost breakdown | Specific numbers and assumptions | Currency, scope, source, date |
| Definition | Resolves a term cleanly | Scope, examples, related terms |
| Comparison | Explicit criteria and verdict | Criteria, tested options, date |
| Methodology or case study | Explains how a claim was produced | Steps, baseline, result, caveat |
| Changelog | Proves freshness and maintenance | Dates and substantive changes |

Answer block pattern:

```text
Question as a heading
Direct answer in 2-4 sentences.
Key condition or caveat.
Table or list of specifics.
Source, date and method.
```

Avoid generic "ultimate guide" pages, unsupported statistics, invented quotes, keyword-stuffed summaries and AI-spun content with no review.

## 8. Prompt panel measurement

A panel is a small, repeated, documented sample of AI answers. It measures observation, not absolute visibility.

Design:

- 20-50 prompts for a focused program; fewer for a single page.
- Segments: brand, category, problem, comparison, how-to, local, post-purchase.
- Locale and language must match the market.
- Include prompts where the brand should and should not appear.
- Avoid leading prompts that contain the brand in every line.
- Record the engine, interface, date, locale and whether personalization was active.

| Field | Example |
|---|---|
| Panel ID | `P-014` |
| Segment | Comparison |
| Prompt | "Best project management tools for a 20-person agency" |
| Engine, date, locale | Named product/model, ISO date, `en-US` |
| Brand mentioned | Yes / No |
| Citation and order | Exact URLs and position, if ordered |
| Accuracy and competitors | Correct, partly correct, wrong; named competitors |

Metrics:

- **Mention rate:** prompts with a brand mention / prompts run.
- **Citation rate:** prompts citing an owned URL / prompts run.
- **Citation share:** owned citations / all citations observed.
- **Answer accuracy:** correct brand claims / claims observed.
- **Competitor share:** competitor mentions / prompts run.

Always report the denominator. A 40% mention rate on five prompts is not a market estimate. AI answers are non-deterministic: repeat in separate sessions, report variance, and do not claim significance from a small convenience sample. Prefer manual capture or approved tools; respect terms of service and do not scrape at scale.

## 9. Competitor citation analysis

For each prompt, list every cited domain and classify it.

| Source class | Example | Implication |
|---|---|---|
| Direct competitor | Competing product or service | Compare access, evidence and entity |
| Publisher | Industry publication or news | Earned coverage opportunity |
| Community | Forum, Reddit, video, newsletter | Participation and reputation work |
| Marketplace | Directory or comparison site | Listing accuracy and category presence |
| Documentation or review site | Vendor docs, standards body, review platform | Technical authority or review gap |

Questions:

1. Which competitor URLs are cited repeatedly, and for which segments?
2. What format is cited: definition, table, benchmark, review, thread, video?
3. Is the cause access, entity strength, original data or third-party corroboration?
4. Which gaps are actionable in 30, 60 or 90 days, and which need a product or reputation change?

Do not claim a competitor's traffic, revenue or citation share beyond the panel you actually ran.

## 10. Reporting uncertainty

Use language that matches the evidence.

| Evidence | Valid claim | Invalid claim |
|---|---|---|
| Robots allows a bot | "Access is permitted for this user agent on this date" | "ChatGPT will cite us" |
| llms.txt exists | "The file is published and valid" | "LLMs now use our site" |
| One panel run | "Observed in n of m prompts on this date" | "We have 40% AI market share" |
| Two panel runs | "Mention rate moved from x to y in our sample" | "The change caused the increase" |
| Competitor cited | "This URL appeared for this prompt" | "They dominate AI search" |

Every GEO report states engine, date, locale, sample size, prompt set, capture method and limitations. If no panel ran, say "citation performance unmeasured".

## 11. Output contract

```markdown
## Scope and baseline
## CITE assessment
| Criterion | Status | Evidence | Priority | Action |
| C | Strong / Partial / Weak / Unknown | ... | ... | ... |
| I | ... | ... | ... | ... |
| T | ... | ... | ... | ... |
| E | ... | ... | ... | ... |
## Access findings (deterministic)
## Observed citations (dated panel, n=...)
## Competitor citation gaps
## 30/60/90-day actions
## Uncertainty and limits
```

Status: **Strong** means evidenced with no material gap; **Partial** means a named gap limits readiness; **Weak** means a blocking gap; **Unknown** means not measured.

Actions: 30 days to unblock crawlers, fix rendering, publish llms.txt and markdown where appropriate, correct entity basics and add answer blocks. 60 days to publish one or two evidence assets, strengthen authors and methodology, start the panel and correct third-party profiles. 90 days to expand the panel, build earned mentions, test formats and retire what was not cited.

## 12. Safety and boundaries

- No guarantee of AI citations, recommendations, traffic or revenue.
- No prompt injection, cloaking, hidden text or bot-only claims.
- No fake reviews, fabricated authors, invented data or manufactured Wikipedia notability.
- No mass AI publishing without human review, original value and a quality gate.
- No scraping at scale or bypassing access controls to collect answers.
- Writes to robots.txt, llms.txt, markdown routes or CDN rules require approval, a dry run and a rollback note.
- Full agent-readiness testing (ACT: access, clarity, task completion) belongs to `seo-agentic`; cover only GEO-relevant access and structure here.

## 13. Completion checklist

- [ ] Scope, locale and date are explicit.
- [ ] Crawler access was checked against named user agents.
- [ ] Search/citation access is separated from training policy.
- [ ] llms.txt and markdown claims are modest and measurable.
- [ ] Information gain is evidenced, not asserted.
- [ ] Entity proof names real people and verifiable profiles.
- [ ] The panel has a denominator, dates and limitations.
- [ ] Readiness and observed citations are reported separately.
- [ ] No guarantee, fabricated citation or black-hat tactic appears.
- [ ] Actions have owners and verification.
