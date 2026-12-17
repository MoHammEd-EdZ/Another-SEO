---
name: seo-programmatic
description: Use when a site plans to generate many pages from data, templates, locations, integrations, products or directories, when an existing programmatic set is thin, duplicated or causing index bloat, or when quality gates, index controls and measurement must be designed before scale.
---

# Programmatic SEO with Quality Gates

Programmatic pages work only when each page has a distinct job, real data and a path to quality. This skill designs the data model, templates, eligibility rules and kill switches before a site publishes at scale.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Data-driven page systems with unique value | Mass pages with swapped city or keyword |
| Template and data-model design | Scraping private or copyrighted datasets |
| Eligibility and indexation rules | Indexing every generated permutation |
| Quality scoring and sampling | Publishing unreviewed AI text at scale |
| Internal linking and hub design | Doorway pages or cloaking |
| Index bloat diagnosis and pruning | Guaranteed long-tail traffic |
| Measurement and iteration | Treating page count as success |

Related skills: `seo-cluster`, `seo-content`, `seo-sitemap`, `seo-ecommerce`, `seo-local`, `seo-publish`.

## 2. Viability test

Answer all before building:

| Question | Pass condition |
|---|---|
| Does the data create a real difference for the user? | Two pages differ in substance, not just a token |
| Is the data accurate, licensed and maintainable? | Source, owner and refresh process exist |
| Is there demand for the pattern? | Query or user evidence, not only a keyword tool |
| Can the page answer the query without filler? | Unique facts, prices, availability or outcomes |
| Can the team review a sample? | Editorial and subject review capacity |
| Can low-quality pages be excluded? | Eligibility rules and noindex controls |
| Will internal links help users? | Meaningful hubs and related pages |
| Is there a kill switch? | A way to stop, noindex or remove pages |

If any answer is no, do not scale the pattern.

## 3. Design workflow

1. **Model the entity.** Define the data schema, required fields, source, update frequency and confidence.
2. **Define page jobs.** Each page type answers one intent: integration, location, product variant, template, comparison or dataset.
3. **Set eligibility rules.** A page is published only when required fields are present, unique, current and above quality thresholds.
4. **Design the template.** Include unique data, context, proof, related links and a clear action. Avoid boilerplate that overwhelms the data.
5. **Plan URLs and canonicals.** Stable slugs, no parameters for indexable pages, canonical self-reference and explicit facet rules.
6. **Build internal linking.** Hub pages, related entities, breadcrumbs and previous/next where useful. Prevent orphan pages.
7. **Add index controls.** `noindex` for incomplete or duplicate pages, sitemap inclusion only for eligible URLs, and pagination rules.
8. **Create a quality score.** Combine completeness, uniqueness, freshness, demand and editorial review. Publish only above a threshold.
9. **Pilot a sample.** Launch 20-100 pages, crawl them, inspect samples and measure before scaling.
10. **Scale with monitoring.** Watch indexation, impressions, engagement, conversions and thin-page signals. Pause and fix when quality drops.

## 4. Page-level quality score

Example dimensions; weights depend on the model:

| Dimension | Evidence | Fail condition |
|---|---|---|
| Completeness | Required fields present | Missing price, location, availability or core fact |
| Uniqueness | Field-level comparison with siblings | Only the name or city changes |
| Accuracy | Source and last verified date | Stale or unverified data |
| Demand | Query or user evidence | No plausible demand |
| Utility | Tool, comparison, booking or decision support | Static filler |
| Proof | Reviews, data, photos, credentials | Invented or absent |
| Freshness | Update timestamp and owner | Expired data |
| Linkage | Internal links in and out | Orphan page |

A page below threshold is not published, or is published with `noindex` until fixed.

## 5. Index-bloat diagnosis

| Symptom | Check | Action |
|---|---|---|
| Thousands indexed, few impressions | Query and page reports | Noindex or consolidate low-value sets |
| Faceted URLs explode | Parameter crawl and canonical rules | Control facets; canonical or block non-value combinations |
| Duplicate titles across pages | Template variables | Add real differentiating data |
| Crawl budget wasted | Logs, sitemap and internal links | Remove or noindex low-value URLs |
| Soft 404s | Thin pages with no data | Return 404/410 or improve content |
| Wrong page ranks | Query-page map | Consolidate or re-target |

Pruning needs a redirect or removal plan, sitemap update, internal-link update and approval.

## 6. Output contract

```text
## Pattern and data
Entity, fields, source, licence, refresh, confidence

## Page jobs and demand
Page types, intents, evidence, priority

## Eligibility rules
Required fields, quality threshold, noindex conditions

## Template and links
Sections, unique data, proof, hub and related links

## Index controls
Canonical, robots, sitemap, pagination, facet rules

## Pilot results
Sample size, quality, indexation, impressions, issues

## Scale plan
Batches, owners, monitoring, kill switch

## Limits
Data gaps, review capacity, demand uncertainty

## Next check
Date, sample, pass condition
```

## 7. Safety and boundaries

- Do not mass-generate pages that differ only by token substitution.
- Do not scrape private, copyrighted or personal data.
- Do not publish AI-generated pages without human review and factual verification.
- Do not index incomplete, duplicate or expired pages.
- Do not create doorway pages, cloaked variants or fake locations.
- Do not build pages for entities the business does not serve.
- Do not publish at scale without approval, a pilot, a rollback plan and a kill switch.
- Do not promise long-tail traffic, indexation or revenue from page count.

## 8. Quality gates

- [ ] Every page type has a distinct job and demand evidence.
- [ ] The data is accurate, licensed and maintainable.
- [ ] Eligibility and noindex rules are implemented, not aspirational.
- [ ] A pilot was crawled, sampled and reviewed before scale.
- [ ] Internal links prevent orphans and support users.
- [ ] Index controls cover facets, pagination and incomplete pages.
- [ ] Monitoring includes quality, indexation and business outcomes.
- [ ] A kill switch and owner exist.
- [ ] No mass-spam tactic or traffic guarantee appears.
