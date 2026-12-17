---
name: seo-ecommerce
description: Use when an online store needs category, product, facet, pagination, feed, structured-data, inventory, review or seasonal search work, when product pages are duplicated or thin, or when organic demand must connect to add-to-cart, checkout and revenue metrics.
---

# E-commerce SEO

E-commerce search work is won or lost at the template and data level. This skill covers category and product architecture, facets, feeds, structured data and revenue measurement without promising rankings or sales.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Category, product, brand and facet architecture | Guaranteed revenue or rankings |
| Canonical, pagination and duplicate handling | Indexing every filter permutation |
| Product feeds and Merchant Center alignment | Misrepresenting price or availability |
| Product, offer, review and breadcrumb schema | Fake reviews or ratings |
| Inventory, seasonality and out-of-stock handling | Selling prohibited or restricted goods |
| Add-to-cart, checkout and revenue measurement | Payment or checkout changes without engineering review |
| International and currency variants | Tax, customs or legal advice |

Related skills: `seo-shopify`, `seo-schema`, `seo-images`, `seo-sitemap`, `seo-google`, `seo-posthog`.

## 2. Template decisions

| Page type | Job | Index rule | Common failure |
|---|---|---|---|
| Home | Brand and category navigation | Index | Vague positioning |
| Category | Help choose within a category | Index | Thin copy and unsorted products |
| Subcategory | Narrow the choice | Index when demand and depth exist | Duplicate parent category |
| Product | Answer fit, price, availability and proof | Index canonical variant only | Variant duplicates |
| Brand page | Browse a brand | Index when distinct | Same products as category |
| Facet URL | Filter a category | Index only selected, stable, valuable combinations | Thousands of crawlable permutations |
| Search results | Internal query | Noindex | Indexed search pages |
| Cart and checkout | Transaction | Noindex | Crawled cart URLs |
| Blog or guide | Support research | Index if original | Thin affiliate filler |

Rules:

- One canonical product URL per purchasable item. Variants use one URL with parameters for selection or distinct URLs with clear canonicals.
- Category pages need real content above or below the grid: buying criteria, ranges, compatibility, proof and FAQs.
- Facets should be crawlable only when they represent real demand and have unique inventory. Otherwise canonicalise, block or noindex.
- Pagination must be crawlable and linked. Avoid canonicalising every page to page one.
- Out-of-stock products stay indexable if they will return and have demand; otherwise redirect or remove after review.

## 3. Product page checklist

| Element | Requirement |
|---|---|
| Title | Product name, key variant and differentiator |
| H1 | Matches the product, not a keyword dump |
| Price | Visible, current, currency, taxes and shipping context |
| Availability | Accurate, including backorder and region |
| Images | Multiple real images, dimensions, alt text and zoom |
| Variants | Clear selection, stable URLs, no duplicate content |
| Specs | Structured, comparable and complete |
| Reviews | Genuine, moderated, dated and source-labelled |
| Shipping and returns | Visible before checkout |
| Schema | `Product` + `Offer` matching visible data |
| Internal links | Category, related products and buying guides |
| CTA | Add to cart, enquire or notify, with a clear state |

## 4. Workflow

1. **Map templates and demand.** Inventory categories, products, brands, facets, guides and utility pages. Estimate demand from first-party data, not guesses.
2. **Crawl and compare.** Run `aseo crawl` with a cap; compare discovered, indexed and feed URLs.
3. **Audit duplication.** Find variant, parameter, pagination and print/search duplicates. Decide canonical, redirect or noindex.
4. **Audit category depth.** Check product count, sort order, copy, internal links and whether the page helps a choice.
5. **Audit product data.** Check completeness, price, availability, images, specs and reviews against the feed.
6. **Validate schema.** Confirm product and offer markup matches the page and feed, including currency and availability.
7. **Review feeds.** Compare Merchant Center diagnostics with the site. Fix disapprovals at the data source.
8. **Check performance.** Prioritise category and product templates, image weight, third-party scripts and LCP.
9. **Connect to revenue.** Define view-item, add-to-cart, checkout and purchase events. Reconcile with backend orders.
10. **Plan seasonality.** Prepare category and product updates before peak, keep URLs stable and document rollback.

Useful checks:

```bash
aseo audit https://shop.example.com --max-pages 500 --model ecommerce --out .seo/runs/shop
aseo rules --pillar conversion
```

## 5. Facets and pagination

| Pattern | Index decision | Implementation |
|---|---|---|
| Single facet with demand | Index selected combinations | Unique title, copy, canonical self |
| Multi-facet permutation | Usually noindex or block | Robots or `noindex`, not canonical to unrelated page |
| Sort and view parameters | Do not index | Canonical to clean URL |
| Pagination | Index pages, self-canonical | Crawlable links, no canonical to page one |
| Search results | Noindex | Block crawling where sensible |
| Price or stock filters | Do not index | Keep crawlable only if useful to users |

Never canonicalise a valuable facet to its parent category; that hides the page rather than solving duplication.

## 6. Output contract

```text
## Store scope
Origin, markets, currencies, templates, crawl cap

## Architecture
Category, product, brand, facet and guide decisions

## Duplication and index state
Canonical, parameter, pagination and search findings

## Product data and schema
Completeness, price, availability, reviews, validation

## Feed alignment
Merchant diagnostics and site differences

## Performance
Template LCP, image weight, third-party scripts

## Revenue measurement
Events, funnel, reconciliation, guardrails

## Actions
Owner, priority, effort, verification

## Limits
Checkout access, feed access, sample size
```

## 7. Safety and boundaries

- Do not mark up reviews, ratings, prices or availability that are not real and visible.
- Do not index search-result, cart, checkout or account pages.
- Do not create doorway category pages for every keyword permutation.
- Do not misrepresent stock, shipping, taxes or discounts in feeds or markup.
- Do not change checkout, payment or inventory logic without engineering and compliance review.
- Do not scrape competitor prices or private catalogues.
- Do not promise revenue, ranking or conversion lifts.
- Treat customer, order and payment data as highly confidential.

## 8. Quality gates

- [ ] Every template has an explicit index rule.
- [ ] Product variants have a canonical strategy.
- [ ] Facets and pagination do not create uncontrolled crawl space.
- [ ] Product data and schema match visible price, availability and reviews.
- [ ] Feed diagnostics are reconciled with the site.
- [ ] Category and product templates meet performance guardrails.
- [ ] Revenue events are defined and reconciled with orders.
- [ ] No fabricated proof or revenue guarantee appears.
