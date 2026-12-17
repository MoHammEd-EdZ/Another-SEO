---
name: seo-hreflang
description: Use when a site serves multiple languages or countries and needs hreflang architecture, return-link validation, x-default handling, canonical consistency, localized URL strategy, sitemap or head implementation, or diagnosis of wrong-language pages appearing in search across international markets.
---

# International SEO and Hreflang

Hreflang helps search engines choose the right language or regional version. It is not a ranking boost and it cannot fix weak localization. This skill designs, implements and validates international clusters without breaking canonicals, redirects or crawlability.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Language and country targeting decisions | Translating content without local review |
| `hreflang` in HTML head, HTTP headers or sitemaps | Using hreflang as a ranking factor claim |
| Return-link and `x-default` validation | Machine translation published without review |
| Canonical, hreflang and redirect consistency | Geo-blocking that hides content from crawlers |
| Localized URL and directory strategy | IP-based redirects that fragment indexing |
| Language/country code selection | Currency, legal or tax advice |
| International crawl and duplication diagnosis | Guaranteed local rankings |

Related skills: `seo-technical`, `seo-sitemap`, `seo-content`, `seo-local`, `seo-google`.

## 2. Architecture decisions

| Decision | Options | Default guidance |
|---|---|---|
| URL structure | Country ccTLD, subdomain, subdirectory, parameter | Prefer ccTLD or subdirectory for clear targeting; avoid parameters for locale |
| Language vs country | `en`, `en-GB`, `en-US`, `ar-SA` | Use country only when content or offer genuinely differs |
| Default page | `x-default` | Point to a selector or the global English page, not to a geo-redirect |
| Implementation | HTML head, XML sitemap, HTTP `Link` header | One primary method per cluster; sitemaps scale best |
| Translation | Human, professional, machine-assisted | Human review is required for money and regulated pages |
| Currency and units | Localized or single global | State the choice visibly; do not fake localization |
| Geo redirection | None, suggestion banner, forced redirect | Avoid forced redirects that prevent crawling other versions |

Rules:

- Every hreflang cluster must be reciprocal: if A points to B, B must point back to A.
- Every hreflang URL must be canonical to itself and return 200.
- Do not hreflang to a redirect, `noindex` page, error page or a URL blocked by robots.
- `x-default` is for users whose language or region is not matched. It is not a fourth locale.
- Use ISO 639-1 language codes and ISO 3166-1 Alpha-2 region codes. Do not invent codes.
- Keep one canonical host and protocol per locale. Do not mix `http`, `www` and apex variants.

## 3. Workflow

1. **Map markets to business need.** List countries, languages, currencies, legal requirements and the pages that genuinely differ. Do not create locales for keywords alone.
2. **Inventory existing versions.** Crawl each host or locale path. Record URL, status, canonical, `lang` attribute, hreflang entries, title, visible language and currency.
3. **Choose the URL architecture.** Document why. Prefer a structure the team can maintain and that keeps locale versions crawlable.
4. **Define the cluster matrix.** Rows are pages; columns are locales. Every cell is a canonical URL or intentionally empty.
5. **Implement one source of truth.** Generate hreflang from the matrix into head tags or sitemaps. Do not hand-edit some pages and generate others.
6. **Validate reciprocity.** Check every pair in both directions, including `x-default`. Identify orphans and one-way links.
7. **Check canonical and redirect behavior.** A locale page must not canonicalize to another language. Language negotiation must not redirect crawlers away.
8. **Validate codes and content.** Confirm language, region, currency, dates and contact details match the locale. Check translated pages for untranslated boilerplate.
9. **Test with a crawl.** Run `aseo crawl` per host or locale segment and inspect `hreflang`, canonical and status findings.
10. **Record the result.** Report valid clusters, broken pairs, missing locales and pages intentionally excluded.

Useful checks:

```bash
aseo audit https://example.com/en/ --max-pages 100 --model default
aseo audit https://example.com/ar/ --max-pages 100 --model default
aseo rules --pillar structure
```

## 4. Code reference

HTML head:

```html
<link rel="alternate" hreflang="en" href="https://example.com/en/" />
<link rel="alternate" hreflang="en-GB" href="https://example.com/en-gb/" />
<link rel="alternate" hreflang="ar-SA" href="https://example.com/ar-sa/" />
<link rel="alternate" hreflang="x-default" href="https://example.com/" />
```

Sitemap:

```xml
<url>
  <loc>https://example.com/en/</loc>
  <xhtml:link rel="alternate" hreflang="en" href="https://example.com/en/" />
  <xhtml:link rel="alternate" hreflang="ar-SA" href="https://example.com/ar-sa/" />
  <xhtml:link rel="alternate" hreflang="x-default" href="https://example.com/" />
</url>
```

The `xhtml` namespace must be declared on `urlset`. Every `loc` in the cluster needs its own entry with the same alternate set.

## 5. Diagnosis table

| Symptom | Check | Common cause | Fix |
|---|---|---|---|
| Wrong country page ranks | Cluster matrix, canonical, geo redirect | Missing return links or IP redirect | Fix reciprocity; make versions crawlable |
| Hreflang ignored | Self-reference, status, canonical, `noindex` | URL points to a redirect or non-canonical | Point to final canonical 200 URL |
| Duplicate clusters | Multiple implementations | Head tags and sitemap disagree | Choose one source and regenerate |
| `x-default` missing | Default selector | Team forgot the fallback | Add a real default page |
| Translated page indexes English title | Localization QA | Boilerplate not translated | Localize metadata and templates |
| Region page cannibalises global | Content overlap | Same offer and copy | Differentiate or consolidate |
| Arabic pages show LTR layout | Template audit | Missing `dir="rtl"` and font support | Fix template, not hreflang |

## 6. Output contract

```text
## Markets and architecture
Countries, languages, URL pattern, rationale

## Cluster matrix
Pages, locales, canonical URLs, missing cells

## Implementation
Method, source of truth, owner, deployment path

## Validation results
Reciprocity, self-reference, x-default, status, canonical, codes

## Findings
URL, issue, evidence, fix, owner, verification

## Localization quality
Metadata, currency, legal, contact, RTL checks

## Limits
Languages not reviewed, hosts not crawled

## Next check
Date, crawl command, expected cluster health
```

## 7. Safety and boundaries

- Do not publish machine translations of money, legal, medical or safety pages without qualified review.
- Do not force-redirect all users to one locale or hide other versions from crawlers.
- Do not hreflang between pages that are not equivalent in purpose.
- Do not use hreflang to compensate for duplicate or thin content.
- Do not invent country codes, languages or localized offers.
- Do not change DNS, CDN geo rules or redirects without approval, a dry run and a rollback note.
- Do not claim hreflang improves rankings or that it guarantees the right locale appears.
- Treat locale content and market data as client-confidential.

## 8. Quality gates

- [ ] Market and language decisions have a documented business reason.
- [ ] Every cluster is reciprocal and self-referential.
- [ ] Every hreflang URL returns 200 and is canonical to itself.
- [ ] `x-default` exists and points to a real page.
- [ ] Codes are valid and match the visible locale.
- [ ] Canonical, redirect and robots behavior do not conflict with hreflang.
- [ ] Localized metadata, currency, legal and RTL details were checked.
- [ ] No ranking or traffic guarantee appears.
