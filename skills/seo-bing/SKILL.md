---
name: seo-bing
description: Use when the work involves Bing Webmaster Tools, Microsoft Copilot or Bing search visibility, IndexNow, Bing sitemap and URL submission, Bing Webmaster API, or when a client asks why Microsoft surfaces differ from Google and wants a safe, documented answer.
---

# Bing and Microsoft Search Operations

Bing powers Microsoft's web search and feeds several assistant and enterprise surfaces. Treat it as a distinct index with its own tools, quotas and behavior. This skill covers evidence gathering and safe submission; it does not promise inclusion, ranking or Copilot citations.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Bing Webmaster Tools verification and reports | Guaranteed Bing or Copilot placement |
| Sitemap and URL submission | Bulk spam or quota evasion |
| IndexNow protocol and key management | Claiming IndexNow reaches every search engine |
| Bing Webmaster API imports | Scraping logged-in reports |
| Bing-specific crawl, index and keyword data | Assuming Bing mirrors Google |
| Copilot and Microsoft surface observation | Inventing assistant citations |

Related skills: `seo-google`, `seo-sitemap`, `seo-technical`, `seo-geo`, `seo-agentic`.

## 2. Inputs and provenance

| Input | Required | Notes |
|---|---|---|
| Verified site in Bing Webmaster Tools | For first-party data | Verification is per site or domain |
| Export period and report name | Yes | Keep the raw export |
| Sitemap URL and last submission date | When submitting | Record the response |
| IndexNow key and key location | When using IndexNow | Never commit the key or logs containing it |
| Country, language and device filters | Recommended | State aggregate when absent |
| Brand regex | For brand splits | Mark unknown when not agreed |
| Google comparison data | Optional | Compare periods and definitions, not totals blindly |

Bing Webmaster Tools data is delayed and sampled. Cite the export date. Do not merge Bing and Google numbers into a single "search" metric without showing both sources.

## 3. Workflow

1. **Verify access.** Confirm site verification, user role and whether the property covers the audited host, subdomains and protocol variants.
2. **Read the site health reports.** Review crawl errors, blocked URLs, index status, sitemap status and any malware or security warning before performance work.
3. **Check sitemap state.** Compare the submitted sitemap with the live file. Confirm status codes, canonical URLs, `lastmod` accuracy and that excluded URLs are absent.
4. **Inspect indexing.** Sample the homepage, a money page, a template page and a recent page. Record the indexed URL and any canonical selection difference.
5. **Review keywords and pages.** Group queries by intent, compare Bing and Google only where definitions and periods match, and look for page-query mismatch.
6. **Validate backlink and keyword data.** Bing's link data is partial. Label it as provider-reported, not a complete backlink index.
7. **Check IndexNow plumbing.** Confirm the key file is reachable, the key matches, and submissions are limited to changed URLs you own.
8. **Observe Copilot surfaces.** Use dated, locale-specific prompts and record whether the brand is mentioned, cited or linked. A sample is not a ranking.
9. **Reconcile with the engine.** Run `aseo audit` and compare robots, sitemaps, status codes, canonicals and titles with Bing reports.
10. **Write a source-separated decision.** State what Bing supports, what Google supports and what remains unknown.

```bash
aseo audit https://example.com --max-pages 50 --model default --out .seo/runs/bing-check
aseo rules --pillar structure
```

## 4. Bing-specific decision rules

| Situation | Action | Avoid |
|---|---|---|
| Sitemap rejected | Validate XML, check size and URL count, confirm status 200 and correct content type | Resubmitting the same invalid file repeatedly |
| Important URL missing | Check crawlability, canonical, internal links and sitemap inclusion; submit individually if allowed | Mass-submitting the whole site |
| Index shows a different canonical | Inspect redirects, duplicate variants and hreflang; fix at the source | Blocking the chosen canonical |
| IndexNow returns errors | Check key file, host, URL ownership and payload format | Rotating keys daily or retrying in a tight loop |
| Bing traffic differs sharply from Google | Compare query mix, locale and device; check index coverage | Assuming one engine is "wrong" |
| Copilot does not mention the brand | Improve entity clarity, evidence and extractable answers; measure again | Publishing fabricated comparisons or reviews |
| Security warning appears | Stop SEO changes; follow the security remediation process | Requesting reconsideration before the fix |

IndexNow is a notification protocol, not a guarantee. Submit only URLs that changed, returned 200, are canonical and are allowed to be indexed.

## 5. IndexNow controls

```text
1. Generate a key owned by the site.
2. Publish it at /<key>.txt or in the key file location.
3. Verify it returns 200 and contains the exact key.
4. Submit one changed URL in a test.
5. Check the response and the engine's documentation.
6. Log the URL, timestamp, response and rollback owner.
7. Batch only within documented limits; never loop on errors.
```

Do not reuse a personal key across unrelated clients. Do not place keys in client-side bundles, public reports or repositories.

## 6. Output contract

```text
## Scope and access
Property, verification, period, filters, export dates

## Index and crawl health
Errors, blocked URLs, sitemap state, inspected sample

## Query and page findings
Clusters, mismatches, Bing/Google comparison with source labels

## IndexNow and submissions
Key status, URLs submitted, responses, owner

## Microsoft surface observation
Prompt set, locale, date, sample size, observed presence

## Actions
Action, owner, priority, verification

## Limits
Partial provider data, sampling, missing access

## Next check
Date, report, pass condition
```

## 7. Safety and boundaries

- Do not bypass site verification or use someone else's property.
- Do not submit URLs you do not control or that are blocked, canonicalised elsewhere or returning errors.
- Do not rotate IndexNow keys to evade limits or hide attribution.
- Do not scrape Bing, Copilot or Webmaster Tools interfaces; use official APIs or user exports.
- Do not claim IndexNow reaches Google, or that Bing equals Google.
- Do not treat Copilot prompt samples as rankings or market share.
- Do not publish fabricated reviews, comparisons or entity claims to influence assistants.
- Keep API keys and exports out of repositories and reports.

## 8. Quality gates

- [ ] Verification, period, filters and export dates are stated.
- [ ] Crawl and security warnings were checked before performance.
- [ ] Sitemap status and a sampled index state are recorded.
- [ ] Any Bing/Google comparison uses matching definitions and periods.
- [ ] IndexNow key handling and submissions are documented and reversible.
- [ ] Copilot observations are dated, localised and sample-limited.
- [ ] Engine findings are reconciled or the gap is named.
- [ ] No inclusion, ranking or citation guarantee appears.
