---
name: seo-shopify
description: Use when a Shopify store needs collection, product, variant, tag, metafield, theme, app, redirect, sitemap or international SEO work, when duplicate collection URLs are indexed, or when theme and app changes must be verified without breaking checkout or merchant data.
---

# Shopify SEO

Shopify provides a strong default foundation and several traps. This skill focuses on Shopify-specific architecture, theme output, apps, URLs and market settings. It does not replace the broader `seo-ecommerce` method.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Collections, products, variants, tags and metafields | Changing checkout or payment logic |
| Theme templates, Liquid output and JSON-LD | Editing a live theme without approval and backup |
| App-generated pages, scripts and redirects | Recommending apps as a ranking fix |
| Sitemap, robots and canonical behavior | Bypassing Shopify platform limits |
| Markets, currencies and subfolders | Tax, customs or legal advice |
| Duplicate URL diagnosis and redirects | Scraping competitor stores |
| Migration in or out of Shopify | Guaranteed revenue or rankings |

Related skills: `seo-ecommerce`, `seo-technical`, `seo-sitemap`, `seo-hreflang`, `seo-images`, `seo-schema`.

## 2. Shopify-specific URL behavior

| URL pattern | Behavior | SEO decision |
|---|---|---|
| `/products/<handle>` | Canonical product page | Index |
| `/collections/<handle>` | Collection page | Index when valuable |
| `/collections/<handle>/products/<handle>` | Alternate path to product | Canonical should resolve to product |
| `/collections/all` | All products | Usually canonical or noindex depending on value |
| `/products/<handle>?variant=` | Variant selection | Keep crawlable state clean; canonical to product |
| `/pages/<handle>` | Static page | Index if useful |
| `/blogs/<blog>/<article>` | Article | Index if original |
| `/search?q=` | Internal search | Noindex |
| `/cart`, `/account`, `/checkout` | Transaction | Noindex |
| Tagged collection URLs | Filtered views | Canonical or noindex by rule |
| Duplicate `/products/.../products/...` | Path duplication | Fix links and canonicals |

Check the live canonical and status for each pattern. Shopify's defaults can change with theme and app behavior.

## 3. Workflow

1. **Inventory the store.** Export products, collections, pages, blogs, redirects, markets and sitemap URLs.
2. **Crawl the storefront.** Use `aseo crawl` with a cap and `--model ecommerce`. Inspect canonical, robots, pagination and duplicate paths.
3. **Audit collections.** Check product count, sort, copy, internal links, tags and whether the collection answers a buying need.
4. **Audit product pages.** Check title, description, variants, images, price, availability, reviews and schema.
5. **Inspect the theme.** Read `theme.liquid`, product/collection templates and snippets for title, meta, canonical, JSON-LD and hreflang output.
6. **Audit apps.** Identify apps that inject scripts, redirects, sitemap entries, schema or duplicate pages. Test their output, not their marketing claims.
7. **Check markets.** Confirm subfolders or domains, currency, language, hreflang and default market behavior.
8. **Fix duplicates and redirects.** Map old handles, variant URLs, tagged collections and app-generated paths to canonical destinations.
9. **Test performance.** Measure template LCP, image delivery, app scripts and theme JavaScript on mobile.
10. **Verify after changes.** Re-crawl, check redirects, validate schema, submit sitemaps and monitor orders.

Useful commands:

```bash
aseo audit https://shop.example.com --max-pages 300 --model ecommerce
aseo rules --pillar structure
```

## 4. Theme review points

| File or area | Check |
|---|---|
| `layout/theme.liquid` | Title, meta description, canonical, hreflang, structured data |
| `templates/product.json` | Product sections, reviews, variant handling |
| `sections/main-product.liquid` | Price, availability, schema inputs |
| `snippets/meta-tags.liquid` | Duplicate or missing tags from apps |
| `robots.txt.liquid` | Disallow rules and sitemap declaration |
| `sitemap.xml` | Shopify-generated; verify indexed URLs and extensions |
| Redirect settings | Old handles, trailing slashes, uppercase variants |
| Apps | Script tags, pixels, injected schema, duplicate content |

Do not edit theme code directly in production without a duplicate theme, a staging preview, approval and a rollback path.

## 5. Common failure table

| Symptom | Likely cause | Check | Fix |
|---|---|---|---|
| Tagged collections indexed | Theme links every tag | Crawl and Search Console | Noindex or canonical filtered views |
| Product appears under multiple collections | Path duplication | Canonical and internal links | Canonical to product; fix links |
| Wrong currency in schema | Theme uses store default | Product JSON-LD | Localize offer currency per market |
| Reviews missing from markup | App injects client-side only | Rendered HTML | Server-render genuine review data |
| Slow collection page | App scripts and large images | LCP and third-party requests | Remove or defer non-critical apps |
| Old product URL 404s | Handle changed | Redirect list | Add 301 to the new product |
| Sitemap contains noindex pages | App or theme settings | Sitemap sample | Exclude and fix source |
| Hreflang points to unpublished market | Market configuration | Hreflang matrix | Remove or publish the market page |

## 6. Output contract

```text
## Store context
Plan, theme, apps, markets, currencies, crawl cap

## URL and index map
Templates, canonical rules, duplicate paths, exclusions

## Collection findings
Demand, copy, products, internal links, pagination

## Product findings
Data completeness, variants, images, reviews, schema, CTA

## Theme and app findings
Files, injected output, performance impact, owners

## Markets and hreflang
Subfolders, currency, language, default, gaps

## Change plan
File or setting, dry run, approval, rollback, verification

## Limits
Checkout access, app internals, sample size

## Next check
Crawl, redirect test, schema validation, order reconciliation
```

## 7. Safety and boundaries

- Do not edit the live theme without a duplicate, staging preview, approval and rollback.
- Do not change product handles or redirects in bulk without a URL map.
- Do not add apps that inject fake reviews, schema or hidden content.
- Do not mark up price, availability or reviews that differ from the storefront.
- Do not access checkout, customer or payment data.
- Do not scrape competitor stores or reuse their assets.
- Do not claim a Shopify app or theme change guarantees rankings or revenue.
- Treat merchant exports and customer data as confidential.

## 8. Quality gates

- [ ] URL patterns and canonical behavior were verified live.
- [ ] Tagged, filtered, search, cart and account URLs have index rules.
- [ ] Collection and product templates were checked on mobile.
- [ ] Theme and app output was inspected in rendered HTML.
- [ ] Markets, currencies and hreflang are consistent.
- [ ] Redirects cover changed handles without chains.
- [ ] Schema matches visible product data.
- [ ] A staging and rollback path exists for theme changes.
