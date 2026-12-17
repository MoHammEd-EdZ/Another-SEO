---
name: seo-sitemap
description: Use when a site needs an XML sitemap designed, generated, split, validated, cleaned or submitted, when sitemap URLs are not being indexed, when image, video, news or hreflang sitemap extensions are needed, or when a crawl reveals sitemap omissions, redirects, noindex URLs or wrong canonicals.
---

# XML Sitemap Engineering

A sitemap is a discovery aid, not an indexing command. This skill designs sitemaps that contain only canonical, indexable, valuable URLs and verifies them against the live site. It covers generation, validation, segmentation, extensions and submission without promising indexing.

## 1. Scope

| In scope | Out of scope |
|---|---|
| XML sitemap and sitemap index design | Forcing Google or Bing to index a URL |
| URL eligibility, canonical and status checks | Listing every URL regardless of value |
| `lastmod`, `changefreq` and `priority` hygiene | Fake freshness timestamps |
| Image, video, news and hreflang extensions | Paywall or login bypass |
| Splitting by 50,000 URLs and 50 MB uncompressed | Generating sitemaps from unverified scraped lists |
| robots.txt declaration and search-engine submission | Using sitemaps as a substitute for internal links |

Related skills: `seo-technical`, `seo-google`, `seo-bing`, `seo-hreflang`, `seo-images`, `seo-programmatic`.

## 2. Eligibility rules

A URL belongs in a sitemap only when all are true:

1. It returns `200` over the canonical protocol and host.
2. It is canonical to itself, with no conflicting canonical signal.
3. It is indexable: no `noindex`, no blocking `robots.txt` rule, no login wall.
4. It is an HTML page, or a supported extension type with the required metadata.
5. It has a unique job or value; parameter and filter variants are excluded unless they are canonical, stable and valuable.
6. It is linked from the site or otherwise discoverable; a sitemap is not the only path.
7. Its `lastmod` reflects a real substantive change, in W3C format with timezone when possible.

Never include redirects, 404s, 5xx pages, `noindex` pages, duplicate canonicals, staging hosts, search-result pages, tag archives with no unique value or URLs generated only to inflate coverage.

## 3. Workflow

1. **Inventory URL patterns.** Group by template: home, category, product, article, location, help, paginated, filters. Decide which patterns are indexable by design.
2. **Crawl the site.** Run:

```bash
aseo audit https://example.com --max-pages 500 --model default --out .seo/runs/sitemap-audit
aseo crawl https://example.com --max-pages 2000 --model default --out .seo/runs/sitemap-deep
```

3. **Compare sources.** Put discovered URLs, internal links, sitemap URLs, CMS records and analytics landing pages side by side. Explain every gap.
4. **Validate each candidate.** Check status, canonical, robots meta, `X-Robots-Tag`, content type, indexability and duplication.
5. **Choose segmentation.** Split by page type, locale or section when that makes diagnostics and ownership clearer. Keep the sitemap index small and readable.
6. **Generate deterministically.** Sort URLs predictably, escape XML, use absolute canonical URLs and write valid `lastmod` values from the CMS, not from generation time.
7. **Add extensions only with real data.** Image, video, news and hreflang entries must match visible content and the page's actual language versions.
8. **Validate.** Check XML well-formedness, schema, size, URL count, status of every sample, robots declaration and response headers. Test in Search Console and Bing Webmaster Tools.
9. **Submit and record.** Store the sitemap URL, submission date, engine, response and owner. Do not resubmit unchanged files repeatedly.
10. **Monitor.** Re-run the comparison after publication. Report submitted, indexed, excluded and orphaned URLs separately.

## 4. Structure reference

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://example.com/pricing</loc>
    <lastmod>2026-12-01T10:00:00+00:00</lastmod>
  </url>
</urlset>
```

Sitemap index:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>https://example.com/sitemaps/pages.xml</loc>
    <lastmod>2026-12-01T10:00:00+00:00</lastmod>
  </sitemap>
</sitemapindex>
```

Rules:

- Use absolute HTTPS URLs with the canonical host.
- Do not include `priority` or `changefreq` by default; they are ignored by major engines and often false.
- Keep each file at or below 50,000 URLs and 50 MB uncompressed. Prefer far smaller files.
- Compress with gzip only if the server serves the correct content type and encoding.
- Declare the sitemap in `robots.txt` with an absolute URL, and submit it through official tools.

## 5. Failure diagnosis

| Symptom | Likely cause | Check | Fix |
|---|---|---|---|
| Sitemap accepted, URLs not indexed | Low value, duplication, crawl budget, canonical conflict | URL Inspection, content quality, internal links | Improve or remove the URL; fix canonical |
| "Couldn't fetch" | 5xx, timeout, blocked bot, wrong content type | Status, headers, robots, WAF logs | Serve a stable 200 XML response |
| Sitemap contains redirects | CMS emits old slugs | Crawl status of sitemap URLs | Emit canonical final URLs only |
| Wrong URLs indexed | Sitemap includes variants | Canonical and hreflang consistency | Remove variants; fix internal links |
| `lastmod` ignored | Timestamp always "now" | Compare with content history | Emit real modification dates |
| Image URLs missing | No image extension or blocked images | Image sitemap, CDN robots | Add extension and allow crawling |
| Hreflang errors | Missing return links or wrong codes | Validate the cluster | Fix reciprocity and canonical host |

## 6. Output contract

```text
## Scope and patterns
Templates reviewed, inclusion criteria, exclusions

## Inventory comparison
Discovered, linked, sitemap and orphan counts with sources

## Eligibility results
Status, canonical, indexability, duplicates, lastmod quality

## Sitemap design
Files, segmentation, URL counts, update owner

## Validation
XML, size, sample status, robots declaration, submission response

## Findings and fixes
URL or pattern, evidence, owner, verification

## Limits
Crawl cap, CMS gaps, unverified URL sources

## Next check
Date, command, expected counts
```

## 7. Safety and boundaries

- Do not generate a sitemap from a scraped list of URLs you do not control.
- Do not add `noindex`, redirected, error or duplicate URLs to inflate counts.
- Do not fake `lastmod` or include every possible URL variant.
- Do not submit sitemaps for staging, private or client-confidential hosts.
- Do not change robots.txt, sitemap configuration or server headers without approval, a dry run and a rollback note.
- Do not claim that sitemap submission guarantees indexing or ranking.
- Do not use sitemaps to bypass internal linking, navigation or content quality problems.
- Keep large generated files and client URL inventories out of public repositories.

## 8. Quality gates

- [ ] Every included URL is canonical, indexable and returns 200.
- [ ] Excluded patterns and reasons are documented.
- [ ] `lastmod` comes from real content changes.
- [ ] File size, URL count and XML validity are checked.
- [ ] The sitemap is declared in robots.txt and submitted through official tools.
- [ ] Image, video, news and hreflang extensions match visible content.
- [ ] The submission response and owner are recorded.
- [ ] No indexing or ranking guarantee appears.
