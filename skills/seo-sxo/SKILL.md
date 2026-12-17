---
name: seo-sxo
description: Use when search results pages are changing, when titles, descriptions, snippets, breadcrumbs, dates or SERP features need improvement, when impressions are high but clicks are weak, or when page experience, intent match and the click-to-content transition need diagnosis without clickbait or ranking guarantees.
---

# Search Experience Optimization

Search experience optimization (SXO) improves how a result earns the click and how the page rewards it. It connects SERP presentation, intent match and page experience. It does not manipulate snippets, fake freshness or promise click-through rates.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Title, meta description and snippet presentation | Guaranteed snippets or rich results |
| Intent match between query, result and page | Clickbait or misleading titles |
| Breadcrumbs, dates and visible context | Fake freshness or hidden content |
| Page experience and the click-to-content transition | Core Web Vitals guarantees |
| CTR diagnosis with period and position context | Claiming a CTR benchmark |
| SERP feature observation, dated and localised | Inventing SERP features |
| A/B testing titles with proper controls | Manipulating users or search engines |

Related skills: `seo-page`, `seo-content`, `seo-schema`, `seo-google`, `seo-bing`, `seo-images`.

## 2. Diagnose before changing

| Symptom | First check | Do not assume |
|---|---|---|
| High impressions, low CTR | Position mix, branded vs non-brand, query intent | That the title is the only cause |
| CTR fell after a change | Dates, SERP layout, seasonality, competitors | That the new copy is worse |
| Snippet shows the wrong text | Page content, meta robots, structured data | That you can force a snippet |
| Title is rewritten in results | Length, keyword stuffing, boilerplate, brand placement | That Google always uses the tag |
| Users bounce back to results | Intent mismatch, slow load, intrusive elements | That bounce alone proves low quality |
| Rich result disappeared | Eligibility, policy, validation, visible content | That markup alone will restore it |
| Mobile result looks cramped | Title length, description length, display URL | That desktop appearance transfers |

## 3. Workflow

1. **Define the query set.** Use a small, stable set of non-brand queries with meaningful impressions. Record locale, device and date.
2. **Capture the current SERP.** Note the result type, features, top competing formats and whether the page matches the dominant intent. This is an observation, not a permanent baseline.
3. **Review the title.** Is it specific, honest, readable and differentiated? Does it contain the primary phrase naturally? Is the brand placement consistent?
4. **Review the description.** Does it state the outcome, proof or next step? Does it read like a sentence rather than a keyword list?
5. **Check the URL and breadcrumb.** Is the hierarchy understandable? Does the breadcrumb match the page's place in the site?
6. **Compare intent.** Does the page deliver the format the query expects: guide, comparison, tool, product, local answer or video?
7. **Audit the first screen.** Is the answer visible, is the primary action clear, and does the page load without layout shift or intrusive interstitials?
8. **Check extraction.** Can a search engine or assistant identify the answer, author, date and source from the HTML?
9. **Prioritise changes.** Fix intent and page experience before cosmetic copy. One change at a time where possible.
10. **Measure with controls.** Compare equal periods, segment by position and device, and record the change date. Do not promise a CTR uplift.

## 4. Title and description rules

| Element | Good practice | Avoid |
|---|---|---|
| Title | Specific benefit or subject, natural primary phrase, brand where useful | Keyword stuffing, all caps, vague slogans |
| Meta description | Concrete outcome, differentiator, evidence, next step | Duplicated boilerplate, fake urgency |
| H1 | Matches the page job and visible content | A different promise from the title |
| URL | Short, stable, readable hierarchy | Dates, IDs or parameters when avoidable |
| Breadcrumb | Real site hierarchy | Invented categories for keywords |
| Date | Only when the content was genuinely updated | Auto-updating "today" labels |

Title length is a display guideline, not a hard limit. Search engines may rewrite titles. Write for clarity first.

## 5. Measurement

| Metric | Use | Caveat |
|---|---|---|
| Impressions by query | Demand and coverage | Can rise with low-quality broad matches |
| CTR by position band | Presentation diagnosis | Position is modelled, not exact |
| Engaged sessions or scroll depth | Post-click quality | Consent and implementation affect data |
| Return-to-SERP behaviour | Intent mismatch signal | Requires a panel or analytics proxy |
| Conversion rate by landing page | Business outcome | Attribution model matters |
| Core Web Vitals pass rate | Experience guardrail | Field data may be unavailable |

Rules:

- Never compare CTR across different position mixes without saying so.
- Never use a single day to declare a winner.
- A title test needs enough impressions and a clean change window.
- Report ranges and uncertainty, not invented benchmarks.

## 6. Output contract

```text
## Query set and context
Queries, locale, device, period, source

## SERP observation
Format, features, competitors, date

## Presentation audit
Title, description, URL, breadcrumb, date, snippet

## Intent and page experience
Match, first screen, speed, layout, interstitials

## Findings
URL or template, evidence, issue, fix, owner, confidence

## Test plan
Change, control, sample, duration, success and guardrail

## Limits
Modelled position, missing data, SERP volatility

## Next check
Date, metric, pass condition
```

## 7. Safety and boundaries

- Do not use clickbait, false urgency, misleading dates or concealed content.
- Do not promise snippets, rich results, CTR or ranking improvements.
- Do not invent SERP features or benchmark CTR numbers.
- Do not run title tests on regulated or legally sensitive claims without review.
- Do not change metadata at scale without approval, a rollback note and monitoring.
- Do not use A/B tests to serve different content to search engines and users.
- Do not scrape logged-in or personalised search results.
- Treat query and behaviour data as client-confidential.

## 8. Quality gates

- [ ] The query set, locale, device and period are explicit.
- [ ] The live SERP was observed and dated.
- [ ] Intent and page experience were checked before copy changes.
- [ ] Titles and descriptions are honest and specific.
- [ ] Snippet and rich-result claims are validated, not assumed.
- [ ] Measurement uses equal periods and position context.
- [ ] A test has a control, sample, duration and guardrail.
- [ ] No CTR, ranking or snippet guarantee appears.
