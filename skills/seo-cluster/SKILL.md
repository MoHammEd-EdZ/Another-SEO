---
name: seo-cluster
description: Use when a site needs topic clusters, pillar pages, keyword-to-URL mapping, internal-link architecture, cannibalisation resolution or content-gap analysis, or when too many pages compete for the same intent and the site needs one owner page per job.
---

# Topic Clusters and Internal Architecture

A cluster is a set of pages with distinct jobs that support one another. It is not a pile of articles linked to a keyword page. This skill designs clusters around audience decisions and makes internal links and ownership explicit.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Topic and intent clustering | Keyword volume guarantees |
| Pillar and supporting page roles | Publishing volume targets |
| Keyword-to-URL mapping | Stuffing every variant into one page |
| Internal-link direction and anchors | Link schemes or reciprocal link networks |
| Cannibalisation detection and resolution | Deleting pages by intuition |
| Content-gap analysis against owned data | Scraping competitor sitemaps as strategy |
| Cluster measurement and iteration | Treating clusters as a ranking trick |

Related skills: `seo-content`, `seo-content-brief`, `seo-page`, `seo-programmatic`, `seo-sxo`.

## 2. Cluster model

| Role | Job | Typical page | Links to |
|---|---|---|---|
| Pillar | Own the broad category decision | Guide, hub, category explainer | Every supporting page once |
| Supporting | Answer one sub-question or task | How-to, comparison, template, example | Pillar and relevant siblings |
| Transactional | Convert a specific intent | Product, pricing, demo, location | Proof, docs, purchase path |
| Proof | Reduce risk | Case study, benchmark, review, security | Transactional pages |
| Utility | Perform a task | Calculator, checker, template | Relevant guides |

Rules:

- One page owns one primary intent. Two pages may share a topic but not a job.
- A cluster needs a reason to exist beyond internal links: demand, business value, proof or utility.
- Supporting pages must stand on their own. A page that only links to the pillar has no value.
- Link direction follows user journeys, not an arbitrary star graph.
- Every important page should be reachable within a few clicks from a relevant hub.

## 3. Workflow

1. **Collect demand.** Use Search Console, imports, sales calls, support tickets and community questions. Label each source and date.
2. **Normalise and group.** Merge spelling and locale variants. Group by intent, not by string similarity alone.
3. **Define jobs.** For each group, write who needs it, the decision, the action and the page type.
4. **Assign owners.** Map every query group to one existing or proposed URL. Mark conflicts.
5. **Audit existing pages.** Capture status, canonical, content quality, links, conversions and overlap. Identify prune, merge and improve candidates.
6. **Design the architecture.** Choose pillar, supporting and transactional pages. Define parent-child and sibling links.
7. **Write link specifications.** From page, to page, anchor text, placement, reason. Validate destinations.
8. **Plan production order.** Start with the pages that unblock the most links and revenue, not the easiest drafts.
9. **Implement and re-crawl.** Verify links resolve, anchors are descriptive and no page becomes orphaned.
10. **Measure by cluster.** Track query coverage, impressions, clicks, conversions and internal link equity proxies separately from brand traffic.

## 4. Cannibalisation diagnosis

| Symptom | Evidence | Likely cause | Resolution |
|---|---|---|---|
| Two URLs alternate for a query | Search Console page/query report over time | Overlapping intent | Merge or re-target one page |
| Wrong page ranks | Query-page map, title and H1 | Keyword used on both pages | Clarify one page's job; adjust links |
| Impressions split, clicks flat | Page-level trends | Duplicate answers | Consolidate and redirect |
| New page replaces old, then reverses | Publication dates and links | Insufficient differentiation | Strengthen or revert |
| Category and article compete | Same query, different formats | Category is thin; article is broader | Make category navigational and article informational |

Rules:

- Confirm cannibalisation over a meaningful period, not one day.
- Do not redirect a page with unique conversions, links or legal value without review.
- After a merge, update internal links and the sitemap, and monitor the redirect.
- Keep one canonical owner; do not leave both pages indexable "to see what happens".

## 5. Internal-link specification

```text
From: /guides/technical-seo/
To: /guides/canonical-tags/
Anchor: "canonical tags"
Placement: section "Duplicate URLs"
Reason: reader needs the implementation detail next
Owner: content lead
Verification: link returns 200 and is followed
```

Avoid:

- "Click here", "read more" and exact-match repetition across every link.
- Linking every page to every other page.
- Adding links only in footers or unrelated sidebars.
- Changing anchors after publication without a reason.

## 6. Output contract

```text
## Scope and sources
Market, locale, demand sources, dates

## Cluster map
Pillar, supporting, transactional and proof pages with owners

## Query map
Query group, intent, owner URL, action, conflict state

## Gap and overlap analysis
Missing jobs, competing pages, prune or merge candidates

## Link plan
From, to, anchor, placement, reason, owner

## Production order
Sequence, dependencies, capacity, exit checks

## Measurement
Cluster KPIs, guardrails, review cadence

## Limits
Unmapped queries, missing data, pages not crawled

## Next check
Date, crawl command, expected ownership state
```

## 7. Safety and boundaries

- Do not invent search volume, difficulty or competitor traffic.
- Do not create doorway pages or near-duplicate location/keyword pages.
- Do not buy links or build reciprocal link networks.
- Do not delete or redirect pages without approval, a redirect map and a rollback note.
- Do not force every query into a new URL; consolidation is often the better decision.
- Do not use internal links to manipulate anchors at scale without user value.
- Do not claim a cluster structure guarantees rankings.
- Treat customer questions and sales data as confidential.

## 8. Quality gates

- [ ] Every query group has one owner page.
- [ ] The cluster has a business or user reason, not just a keyword theme.
- [ ] Pillar, supporting and transactional roles are explicit.
- [ ] Conflicts and cannibalisation are resolved or scheduled.
- [ ] Every internal link has a source, destination, anchor and reason.
- [ ] Orphan and over-linked pages are addressed.
- [ ] Measurement separates brand, non-brand and conversion outcomes.
- [ ] No volume, ranking or traffic guarantee appears.
