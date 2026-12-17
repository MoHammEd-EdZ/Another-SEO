---
name: seo-dataforseo
description: Use when a task needs DataForSEO SERP, keyword, backlink, on-page or competitor data, when an API budget and credential policy must be defined, or when third-party data must be labelled, cached and reconciled with first-party evidence without treating it as ground truth.
---

# DataForSEO Integration

DataForSEO is a paid data provider, not a search engine. This skill defines how to use it responsibly: explicit approval, budget caps, credential safety, provenance and reconciliation. The Another SEO engine does not ship a DataForSEO connector in this release.

## 1. Scope

| In scope | Out of scope |
|---|---|
| DataForSEO use-case selection and cost planning | Shipping credentials or scraping the dashboard |
| SERP, keyword, backlink and on-page data requests | Reselling raw provider data in violation of terms |
| Credential and environment handling | Storing API keys in files or reports |
| Caching, sampling and reconciliation | Presenting vendor estimates as measured facts |
| Budget and rate-limit controls | Unbounded loops or retry storms |
| Data provenance in reports | Ranking or traffic guarantees |

Related skills: `seo-google`, `seo-backlinks`, `seo-competitor-pages`, `seo-cluster`. DataForSEO is optional; manual or first-party data remains the default.

## 2. Approval and budget

Before any paid call, confirm:

| Item | Required |
|---|---|
| Business question and expected decision | Yes |
| Endpoint family and estimated units | Yes |
| Maximum spend per run and per month | Yes |
| Credential owner and environment | Yes |
| Data retention and deletion | Yes |
| Whether a free or first-party source suffices | Yes |
| Who reviews the output | Yes |

Rules:

- Prefer Search Console, Bing Webmaster Tools, a site export or a manual SERP observation when they answer the question.
- Never run a paid call just to fill a template.
- Set a hard maximum. Stop on unexpected usage or repeated errors.
- Do not retry a failing paid request in a loop.
- Log endpoint, parameters, units, cost and timestamp for every batch.

## 3. Credential handling

```text
1. Create a dedicated API user for the project.
2. Store login and password in an environment variable or OS keychain.
3. Never write credentials to the repository, reports, prompts or logs.
4. Restrict the key to the minimum required scope.
5. Rotate after staff changes or suspected exposure.
6. Revoke unused keys.
```

The CLI does not read DataForSEO credentials. Any integration must add explicit configuration, redaction and tests before claiming support.

## 4. Use-case map

| Need | Data family | Alternative first |
|---|---|---|
| SERP features and competitors | SERP | Manual dated observation |
| Keyword volume and difficulty | Keywords | Search Console impressions, sales data |
| Rank tracking | SERP | GSC average position with caveats |
| Backlink profile | Backlinks | User export from GSC or provider |
| On-page crawl | On-page | `aseo audit` and `aseo crawl` |
| Competitor pages | SERP and on-page | Public crawl |
| Content gap | Keywords and SERP | First-party queries and manual review |

Use the smallest data family that answers the question. Do not combine several vendor scores into a fabricated composite.

## 5. Workflow

1. **Confirm the decision.** Write the question and what changes if the answer is A or B.
2. **Check free sources first.** Use Search Console, Bing, server logs, exports and the engine.
3. **Get approval.** Name the budget, endpoint and owner.
4. **Prepare the request.** Use a small sample, explicit location, language, device and depth.
5. **Call with limits.** Set timeouts, retries with backoff, and a hard stop on cost or errors.
6. **Store raw data.** Keep the response and request metadata in a restricted folder with a retention date.
7. **Normalise carefully.** Do not discard location, device, date or sample size.
8. **Reconcile.** Compare with first-party data and explain differences.
9. **Label in reports.** `provider: DataForSEO`, endpoint, date, location, device and limitations.
10. **Delete or archive.** Follow the retention policy and remove credentials from any temporary file.

## 6. Output contract

```text
## Decision
Question, hypothesis, what changes

## Source choice
Why the provider is needed, alternatives considered

## Request
Endpoint, parameters, location, language, device, sample

## Cost
Units, estimated and actual cost, budget owner

## Findings
Data points with date and provider label

## Reconciliation
Agreement or difference with first-party evidence

## Limits
Coverage, sampling, vendor methodology, freshness

## Retention
Storage location, deletion date, access owner
```

## 7. Safety and boundaries

- Do not expose API credentials in prompts, code, logs or reports.
- Do not resell, redistribute or misuse provider data against its terms.
- Do not present vendor estimates as measured search-engine facts.
- Do not scrape the provider dashboard when an API is available.
- Do not run unbounded paid jobs or ignore budget limits.
- Do not use provider data to fabricate rankings, traffic or competitor revenue.
- Do not claim a connector exists when the CLI does not support it.
- Comply with privacy, contract and data-residency requirements.

## 8. Quality gates

- [ ] A free or first-party source was considered first.
- [ ] Spend, scope, owner and retention are approved.
- [ ] Credentials are outside the repository and reports.
- [ ] Requests are bounded and logged.
- [ ] Provider, endpoint, date, location and device are labelled.
- [ ] Data is reconciled with first-party evidence or the gap is stated.
- [ ] Raw data has a restricted location and deletion date.
- [ ] No vendor estimate is presented as a guarantee.
