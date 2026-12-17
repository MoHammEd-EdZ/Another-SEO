---
name: seo-google
description: Use when the work involves Google Search Console, Google indexing, URL Inspection, Performance reports, sitemap submission, rich-result status, Manual Actions, Security Issues or Google-specific search documentation, or when a user supplies a Search Console export and expects it to be interpreted correctly.
---

# Google Search Operations

Google is one search surface, not the whole of search. This skill turns Search Console and Google's public documentation into evidence-led decisions about indexing, queries, pages and eligibility. It does not promise rankings, rich results or Indexing API access.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Search Console properties, users and data freshness | Rankings guarantees or position forecasting |
| Performance exports by query, page, country and device | Search volume from a paid provider (use `seo-dataforseo`) |
| Page indexing, URL Inspection and sitemap status | Bypassing verification, quotas or ownership |
| Manual Actions and Security Issues | Removing a manual action by hiding evidence |
| Rich result and enhancement reports | Claiming rich-result eligibility without validation |
| Google-specific crawl and indexing policy | Treating Google as the only search engine |
| Indexing API and IndexNow boundaries | Using Indexing API for ordinary pages in violation of policy |

Related skills: `seo-technical` for crawl and rendering, `seo-sitemap` for XML design, `seo-schema` for markup, `seo-bing` for Microsoft surfaces, `seo-posthog` for on-site behaviour.

## 2. Required access and provenance

| Input | Required | Default if absent |
|---|---|---|
| Verified property or domain property | Yes for first-party data | Work from public crawl only and say so |
| Export period, filters and comparison period | Yes when an export is used | Ask; never invent dates |
| Search type (`web`, `image`, `video`, `news`, `discover`) | Yes for interpretation | State that `web` is assumed and unverified |
| Country and device filters | Recommended | Mark aggregate, not segmented |
| Brand regex definition | Required for brand/non-brand splits | Show total and label brand split unknown |
| Property type (URL-prefix vs domain) | Recommended | State unknown and avoid protocol/subdomain claims |

Name the export date and timezone. Search Console data is sampled, delayed and filtered; treat it as imported evidence, not as the deterministic engine score.

## 3. Workflow

1. **Confirm the property.** Check verification method, property type, users and whether the audited origin is covered. Note subdomains and protocol variants that are not covered.
2. **Define the question.** Choose one: indexing health, query demand, page performance, enhancement eligibility, manual action, or migration verification.
3. **Pull the matching report.** Use the smallest date range that answers the question, plus a comparison period of equal length. Export with query, page, country and device breakdowns where available.
4. **Check indexing before performance.** If pages are excluded, query data is incomplete for those pages. Read Page Indexing reasons and URL Inspection results for a sample of affected URLs.
5. **Inspect a stratified sample.** Include the homepage, a money page, a template page, a recently published page and a page that lost impressions. Record the inspected URL, crawl date, canonical Google selected and verdict.
6. **Reconcile with a crawl.** Run `aseo audit <origin> --max-pages <n> --model <model>` and compare robots, canonical, status, title and sitemap findings with Search Console. A difference is a finding, not a rounding error.
7. **Analyse queries.** Group by intent and page. Separate branded, navigational, informational and commercial queries. Look for page-query mismatch, cannibalisation and unexpected impressions with weak CTR.
8. **Review enhancements.** Check each enhancement report and validate the live URL with the Rich Results Test. Eligibility is not a guarantee of display.
9. **Check Actions and Security.** Read Manual Actions and Security Issues. If either is non-empty, stop performance work and plan remediation with the site owner.
10. **Write the decision.** State what the data supports, what it cannot support, and the next verification date.

Useful engine checks:

```bash
aseo rules --pillar structure
aseo rules --pillar relevance
aseo audit https://example.com --max-pages 50 --model default --out .seo/runs/gsc-check
```

## 4. Report interpretation rules

| Observation | Valid interpretation | Invalid interpretation |
|---|---|---|
| Impressions rise, clicks flat | More queries or lower average position; CTR may have fallen | "Google likes us more now" |
| Average position improves | A mix change can cause this without any page improving | "Every page moved up" |
| Page excluded as "Crawled - currently not indexed" | Google chose not to index; assess quality, duplication and demand | "Google has not crawled it" |
| Page excluded as "Discovered - currently not indexed" | Queued discovery; check internal links and sitemap | "Submit the URL and it will index" |
| URL Inspection says "URL is on Google" | The inspected version is indexed; it may not be the version you expect | "This exact HTML is indexed" |
| Enhancement report shows valid items | Markup passed validation for the sampled items | "Rich results are guaranteed" |
| CTR drops after a title change | Possible title/query mix effect; verify dates and SERP display | "The new title is worse" without a before/after period |
| Manual action present | A policy problem exists; remediation and reconsideration are required | "Disavow everything and resubmit" |

Rules:

- Never compare periods of different lengths or filters.
- Never sum query rows to estimate total impressions when rows are truncated or anonymised.
- Never present Search Console data as the SEARCH measured score.
- Never infer a ranking position from a single observation or a third-party pixel.

## 5. Indexing and submission

| Action | When allowed | Control |
|---|---|---|
| Request indexing in URL Inspection | A small number of changed, canonical, valuable URLs | Manual, documented, rate-limited |
| Submit a sitemap | Sitemap is valid, canonical and current | Record submission date and result |
| Use Indexing API | Only job posting or livestream content per Google's documented policy | Do not use it for articles, products or landing pages |
| Remove URLs temporarily | Urgent removal of sensitive or harmful content | Use the correct tool; plan the permanent fix |
| Change robots or noindex | After an approved change request | Dry run, rollback note, verification |

Quotas and eligibility can change. Read current Google documentation instead of assuming an old limit.

## 6. Output contract

```text
## Scope and provenance
Property, period, filters, export date, property type

## Indexing state
Coverage summary, exclusion reasons, inspected sample, canonical mismatches

## Query and page findings
Clusters, page-query mismatches, cannibalisation, branded split

## Enhancements and actions
Validation results, manual actions, security issues

## Measured cross-check
Engine findings that confirm or contradict Search Console

## Recommended actions
Action, owner, effort, expected verification, priority

## Limits
Sampling, delays, missing properties, data not supplied

## Next verification
Date, command or report, pass condition
```

Every number keeps its source, period and filter. Mark estimates as estimates.

## 7. Safety and boundaries

- Do not ask for or store Google account passwords, cookies or verification tokens.
- Do not add users, change ownership, remove properties or alter settings without explicit approval.
- Do not submit thousands of URLs or use the Indexing API for ineligible content.
- Do not request removal to hide a legitimate ranking or reputation problem.
- Do not present sampled Search Console data as a census.
- Do not promise indexing, ranking, rich-result display, Discover traffic or AI Overview citation.
- Do not disavow links without a manual review and documented evidence.
- Treat exports and screenshots as client-confidential; redact personal data.
- Use the official API or a user-supplied export; never scrape a logged-in Search Console UI.

## 8. Quality gates

- [ ] The property, period, filters and search type are stated.
- [ ] Indexing was checked before query performance.
- [ ] A stratified URL sample was inspected and recorded.
- [ ] Branded and non-branded queries are separated or the split is marked unknown.
- [ ] Search Console findings are reconciled with a public crawl or the gap is stated.
- [ ] Manual Actions and Security Issues were checked.
- [ ] Enhancement claims are validated on live URLs.
- [ ] No ranking, indexing or rich-result guarantee appears.
- [ ] The next verification date and pass condition are explicit.
