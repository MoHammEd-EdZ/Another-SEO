---
name: seo-publish
description: Use when SEO changes are ready to ship to a CMS, theme, repository, redirects, robots.txt, sitemap, DNS or an indexing service, or when a release needs a dry run, approval record, rollback note, cache plan and post-deploy verification without unapproved writes.
---

# Publishing and Release Safety

Publishing is the highest-risk moment in SEO work. This skill turns an approved change into a controlled release with a dry run, a rollback and evidence. It never performs a write without explicit human approval.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Release planning, approvals and change windows | Unapproved production writes |
| CMS, theme, template, robots, redirect and sitemap changes | Bypassing change management |
| Cache, CDN and invalidation planning | Hiding changes from owners |
| Indexing and IndexNow submission | Guaranteed indexation |
| Post-deploy crawl, monitoring and rollback | Emergency access control changes without approval |
| Release evidence and audit trail | Bulk edits without a map |

Related skills: `seo-technical`, `seo-content`, `seo-sitemap`, `seo-google`, `seo-bing`, `seo-drift`.

## 2. Release record

Every release needs:

| Field | Content |
|---|---|
| Change ID | Stable identifier and link to the request |
| Owner | Person applying the change |
| Approver | Person accountable for production |
| Scope | URLs, templates, files, settings or services |
| Before state | Exact previous values, files or revision |
| After state | Exact new values or diff |
| Dry run | Where and how it was tested |
| Rollback | Steps, owner, target restore time |
| Window | Start, end and freeze periods |
| Verification | Command, URL, report and pass condition |
| Comms | Who is informed before and after |

## 3. Change classes

| Class | Examples | Required controls |
|---|---|---|
| Content | Copy, metadata, images, internal links | Editorial review, preview, publish approval |
| Template | Header, schema, canonical, hreflang | Staging, template sample, rollback |
| Configuration | robots.txt, redirects, headers, sitemap | Versioned config, dry run, crawl |
| Infrastructure | DNS, CDN, hosting, WAF | Change window, network owner, monitoring |
| Indexing | URL submission, IndexNow, removal | Explicit approval, quota check, log |
| Data | Feeds, catalogs, imports | Source validation, diff, reconciliation |

## 4. Workflow

1. **Freeze the change set.** One release, one purpose. Split unrelated changes.
2. **Capture the before state.** Save files, settings, headers, robots, sitemap, redirect rules and a crawl sample.
3. **Run a dry run.** Use staging, a preview URL or an isolated environment. Never test a destructive change in production.
4. **Crawl the preview.** Compare status, canonical, robots, titles, metadata, schema, links and rendering.
5. **Get explicit approval.** Name the approver, scope, window and rollback. An agent cannot approve its own write.
6. **Apply the smallest batch.** Prefer reversible changes and avoid mixing migrations with content edits.
7. **Verify immediately.** Re-run the crawl, fetch key URLs, check headers and inspect logs. Confirm the change is visible and intended.
8. **Submit only what should be indexed.** Update sitemaps and request indexing for canonical, valuable, changed URLs within quotas.
9. **Watch the guardrails.** Monitor 404s, 5xx, canonical changes, index coverage, conversions and error rates.
10. **Close the record.** Attach before/after evidence, rollback status, verification result and follow-up owner.

## 5. Rollback triggers

Roll back or pause when any occurs:

- A key template returns 404, 410, 5xx or a redirect loop.
- Canonical or robots changes affect a large unintended set.
- Checkout, booking, login or lead forms fail.
- Organic conversion rate or revenue drops outside the agreed guardrail.
- Index coverage or crawl errors spike beyond the release threshold.
- The applied change differs from the approved diff.
- The verification command cannot run or returns ambiguous results.

Do not improvise a second change during an incident. Stabilise first, then diagnose.

## 6. Verification examples

```bash
aseo crawl https://example.com --max-pages 500 --model default --out .seo/runs/release-check --save-baseline
aseo page https://example.com/changed-page --out .seo/runs/release-page
```

Manual checks:

- Fetch the changed URL with cache-busting query or a cold CDN edge.
- Confirm status, canonical, `robots`, title, H1, schema and primary CTA.
- Check mobile rendering and console errors.
- Confirm redirects resolve in one hop.
- Confirm sitemap and robots changes propagated.
- Confirm analytics and consent behavior unchanged.

## 7. Output contract

```text
## Release summary
Change ID, purpose, scope, owner, approver, window

## Before and after
Files, settings, URLs, diffs

## Dry run
Environment, commands, results

## Approval
Approver, decision, timestamp

## Rollback
Exact steps, owner, target time

## Verification
Commands, URLs, expected and observed results

## Monitoring
Guardrails, dashboards, review window

## Incidents and follow-up
Issues, owner, status

## Limits
Checks not performed, cached layers, external dependencies
```

## 8. Safety and boundaries

- Do not write to production without explicit approval, a dry run and a rollback note.
- Do not let an agent approve its own change.
- Do not publish, delete, redirect or submit URLs in bulk without a reviewed map.
- Do not store credentials, tokens or client data in release notes.
- Do not mix a migration, redesign and content rewrite in one release.
- Do not use indexing services to compensate for broken crawl or quality.
- Do not hide a failed verification; report it and roll back.
- Do not promise indexation, ranking, traffic or revenue from a release.

## 9. Quality gates

- [ ] One release has one purpose and a named owner.
- [ ] The before state is captured and restorable.
- [ ] The dry run matches the production path as closely as possible.
- [ ] Approval is explicit and recorded.
- [ ] The rollback is specific and tested.
- [ ] Post-deploy verification passed or the change was rolled back.
- [ ] Indexing submissions are limited to eligible, canonical URLs.
- [ ] Monitoring and follow-up ownership are active.
