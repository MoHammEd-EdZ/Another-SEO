# SEARCH

SEARCH is Another SEO's diagnostic framework. It answers one question: **where is this site weak, and what evidence supports that judgement?**

| Letter | Pillar | Core question | Typical owner |
|---|---|---|---|
| S | Structure | Can crawlers and agents find, render and index the right URLs? | Technical SEO, engineering |
| E | Experience | Is the page fast, stable, usable and accessible? | Performance, design, engineering |
| A | Authority | Does the site and brand deserve to be trusted and cited? | Content, PR, brand |
| R | Relevance | Does the content match the query, intent and topic? | Content, research |
| C | Conversion | Does the journey turn demand into a valuable action? | Growth, product, CRO |
| H | Horizon | Is the site ready for AI answers, agents and change? | GEO, product, engineering |

SEARCH is not a ranking model, a traffic forecast or a revenue model. It is a structured way to inspect a site, compare runs and decide what to fix next.

## Design principles

1. **Evidence over opinion.** A rule either has evidence or it does not.
2. **One rule, one question.** A rule should not silently test five unrelated things.
3. **Scope matters.** A page-scoped rule contributes once through its pass rate; a site-scoped rule contributes once as a binary or a documented fraction.
4. **Missing data is not failure.** `unknown` is excluded from the denominator. It is a gap in the audit, not a defect in the site.
5. **Partial credit must be explicit.** `warn` receives half credit in the engine and still produces a finding.
6. **The score is a map, not a target.** Do not optimise the number without understanding the rules behind it.

## Scoring mechanics

### Rule outcomes

| Outcome | Score contribution | Appears as finding | Treatment |
|---|---|---|---|
| `pass` | 1.0 for that page or site | No | Meets the rule |
| `warn` | 0.5 for that page or site | Yes | Partial or uncertain failure |
| `fail` | 0 for that page or site | Yes | Does not meet the rule |
| `unknown` | Excluded from the denominator | No | Data was unavailable or the check could not run |
| `not_applicable` | Excluded from the denominator | No | The rule does not apply to this page or site |

A rule's pass rate is the sum of its page-level contributions divided by the number of applicable pages. A template defect on every page drives that rule's pass rate toward zero; a one-page defect moves a site score very little but must still appear as a finding.

### Pillar score

In words: multiply each evidenced rule's weight by its pass rate, sum those products, divide by the total weight of evidenced rules, and multiply by 100.

A pillar receives a score only when both conditions hold:

- at least **3 evidenced rules**, and
- at least **50%** of applicable rule weight has evidence.

Otherwise the pillar shows **Insufficient evidence** and the missing checks. No number is invented.

### Site score

The site score is the weighted average of scored pillars only, renormalised over the pillars that produced a score. Business-model weights apply. The score is suppressed and labelled **Baseline incomplete** when any of these is true:

- fewer than **4 scored pillars**,
- less than **60%** total evidence coverage,
- fewer than **3 audited pages**.

A critical site-scoped failure caps the affected pillar at **60** until it is resolved. A critical page-scoped failure caps that page's health, not the whole site score, and remains a top finding.

### Compact scoring interpretation

The bands below are a reading convention, not an engine threshold. The engine emits a number; the interpretation is expert judgement and should be labelled as such.

| State | Reading | Default action | Do not |
|---|---|---|---|
| 85–100 | Strong; residual gaps are local | Protect, monitor, test improvements | Assume no risk; check coverage |
| 70–84 | Sound with specific gaps | Fix the largest evidenced gap, keep the rest stable | Chase the last points |
| 50–69 | Weak; a credible constraint candidate | Investigate the rules and templates behind the score | Launch a broad content programme first |
| 0–49 | Critical; the pillar is limiting the site | Stop expansion, fix the systemic cause, re-audit | Treat the number as a traffic forecast |
| Capped at 60 | A critical site-scoped failure is active | Resolve the critical failure before anything else | Report the raw score as if uncapped |
| Insufficient evidence | Fewer than 3 evidenced rules or under 50% weight | Collect the missing evidence before judging | Substitute an opinion for a score |
| Baseline incomplete | Fewer than 4 pillars, under 60% coverage or fewer than 3 pages | Fix measurement and crawl coverage first | Compare it with a complete baseline |
| High coverage, low confidence | Evidence is broad but thin or low quality | Validate the weak rules and the sample | Present precision the data lacks |

### Coverage and confidence

| Total evidence coverage | Scored pillars | Confidence label | What to say |
|---|---|---|---|
| 80% or more | 5 or 6 | High | The baseline is usable for trend comparison |
| 60–79% | 4 or 5 | Medium | The direction is usable; name the missing pillars |
| Below 60% | Any | Low | The baseline is incomplete; do not rank or forecast |
| Any | Fewer than 4 | Low | The site score is suppressed by definition |

Coverage is not quality. A site can have 90% coverage from rules that do not test the commercial pages. Always check which URLs were crawled and which templates they represent.

## How to read a pillar

Use this sequence every time. Do not start with the number.

1. **Check the baseline state.** Is the site score present, suppressed or capped? Read the suppression reasons.
2. **Check the evidence.** How many rules were evidenced? What percentage of applicable weight? Which checks are missing?
3. **Check the scope.** Which templates and URLs produced the findings? Is the defect sitewide, template-level or page-level?
4. **Check the cap.** Is a critical site-scoped failure holding the pillar at 60?
5. **Read the findings, not only the score.** A pillar at 72 can hide one critical page defect; a pillar at 55 can be one template issue.
6. **Choose the constraint.** Decide whether this pillar is the binding constraint on the business goal. A weak pillar that does not affect the goal is not automatically first.
7. **Write the action.** Name the rule, the template, the owner, the acceptance test and the verification method.

## S — Structure

**Question:** Can crawlers and agents find, render and index the right URLs?

### What evidence looks like

- HTTP status codes, final URLs and redirect chains.
- HTTPS and canonical host consistency.
- robots.txt reachability and directives.
- XML sitemap validity and inclusion rules.
- Indexability directives: `noindex`, `X-Robots-Tag`, robots blocks.
- Self-referencing canonical and canonical target status.
- Title, meta description, single H1 and heading order.
- Internal links, crawl depth and broken-link status.
- URL structure, duplicate clusters, pagination and facet rules.
- JavaScript dependency: content present without rendering or marked `unknown`.
- Soft 404s and mobile viewport.

### Common failure patterns

- `noindex` left on pricing, product or location pages after a launch.
- Canonicals pointing to a redirect, a 404 or a generic parent page.
- Sitemaps containing noindex, redirected or parameter URLs.
- Revenue pages orphaned or buried beyond four clicks.
- Main content rendered only on the client, with no server-rendered fallback.
- Redirect chains from legacy domains, trailing slashes or case variants.
- Duplicate title groups caused by a template default.
- Faceted URLs competing with the canonical category page.
- Mobile DOM missing content that desktop HTML contains.

### Diagnostic questions

- Which URLs are excluded from the index, and were they excluded on purpose?
- Which template emits the defect, and how many pages use it?
- Does the canonical target return 200 and is it indexable?
- Can the page's main content be read with JavaScript disabled?
- Do sitemap, canonical, hreflang and internal links agree on one URL?
- Does the mobile page contain the same primary content and links?
- What is the crawl depth of the pages that produce revenue?

### Priority rules

1. Fix active critical failures first: server errors, accidental sitewide blocks, broken canonical targets.
2. Restore indexability before improving metadata or copy.
3. Fix the template once rather than the affected pages one by one.
4. Treat three or more pages with the same defect as a template issue.
5. Defer cosmetic URL changes that would create redirect risk without a measured benefit.

## E — Experience

**Question:** Is the page fast, stable, usable and accessible?

### What evidence looks like

- TTFB, HTML size, request count and page weight.
- Image dimensions, alt text, lazy-loading and format.
- Render-blocking scripts and styles in the head.
- Core Web Vitals field data at p75 when `--field-data` is enabled; otherwise lab and HTML evidence with a limitation.
- Intrusive interstitials and mobile usability.
- Form labels, landmarks and basic accessibility.
- Third-party tags and their loading conditions.

### Common failure patterns

- The hero image is the LCP element and is lazy-loaded or oversized.
- A consent banner, chat widget or ad injects late and shifts the layout.
- Third-party tags load before content and block the main thread.
- A font swap causes visible text reflow.
- Forms use placeholder-only labels or have no error state.
- A full-screen modal blocks content on the first mobile visit.
- A desktop-first template ships a mobile layout with hidden content.
- Lab scores improve while field data stays poor because the test conditions differ.

### Diagnostic questions

- Is field data available, and what is the p75 experience on mobile?
- Which element is the LCP, and when is it discovered?
- Which interaction is slow, and which script owns the long task?
- What shifts, and what inserts it?
- Which third parties load before consent or before content?
- Does the mobile journey preserve content, navigation and conversion?
- Does the fix help users, or only the synthetic score?

### Priority rules

1. Fix field failures on templates that carry revenue or support demand.
2. Remove or defer third parties before micro-optimising images.
3. Protect accessibility and consent while improving speed.
4. Verify with the same device, network, location and cache conditions.
5. Do not claim a Core Web Vitals pass without field evidence.

## A — Authority

**Question:** Does the site and brand deserve to be trusted and cited?

### What evidence looks like

- Named authors, bylines and author pages.
- About, contact and editorial policy pages.
- Organization, Person or LocalBusiness schema with a stable identity.
- `sameAs` links to official profiles.
- Visible reviews and valid review markup where relevant.
- External citations to primary sources.
- Publication and update dates.
- Brand-name consistency across titles and entity markup.
- Backlink and referring-domain data only when imported or connected; otherwise `unknown`.

### Common failure patterns

- Anonymous editorial content with no accountable author.
- An about page that exists but is orphaned from navigation.
- `sameAs` links to unrelated profiles or dead URLs.
- Organization name differs between schema, titles and footer.
- Reviews are displayed but not marked up, or marked up but not visible.
- Claims cite a homepage instead of the specific study or document.
- Dates update automatically without a content change.
- A backlink gap is reported as a failure even though no link data was measured.

### Diagnostic questions

- Who is accountable for this content, and can a reader verify them?
- Can the entity be disambiguated from similarly named organisations?
- Is the proof visible on the page, not only in a schema field?
- Are sources primary, current and specific?
- Is review data genuine, visible and consistent with the markup?
- Was link data imported, or is authority only assessed on-page?
- Does the brand present one identity across the site and external profiles?

### Priority rules

1. Fix entity clarity and trust pages before pitching digital PR.
2. Never invent or purchase authority signals, reviews or links.
3. Treat backlinks as `not measured` until an import or connector exists.
4. Build proof assets that sales and content can reuse.
5. Measure earned coverage by quality and relevance, not by link count alone.

## R — Relevance

**Question:** Does the content match the query, intent and topic?

### What evidence looks like

- Thin-content proxy: word count and boilerplate ratio.
- Duplicate and near-duplicate clusters.
- Title and heading overlap as a cannibalisation proxy.
- Internal anchor quality and cluster links.
- Freshness signals and visible dates.
- Target keyword or entity coverage when a target list is supplied.
- Answer-first structure, headings, tables, definitions and lists.
- Intent and page-type fit, information gain and editorial quality as expert assessment.

### Common failure patterns

- Two pages target the same intent and split internal links.
- A product page tries to answer an informational query.
- A blog post ranks for a transactional query but has no path to purchase.
- The first screen is a brand story instead of the answer.
- Content is current in the title but stale in the body.
- Keyword coverage is broad but the page never states a clear position.
- AI-generated pages repeat the same structure with no original evidence.
- Internal anchors say "learn more" and give no topical signal.

### Diagnostic questions

- Which query or job does this page own?
- Does the page type match the stage and intent?
- What does this page know that the top results do not?
- Is there one canonical page per intent, or several competitors?
- Is the answer visible in the first screen?
- Is the content current, and does the date reflect a real change?
- Do internal links connect the cluster in a way a reader can follow?

### Priority rules

1. Protect pages that already earn demand before writing new ones.
2. Consolidate cannibalised pages instead of adding a third competitor.
3. Fix intent and page-type mismatch before polishing prose.
4. Require original value for every new page; volume is not a strategy.
5. Measure content by qualified engagement and conversion, not word count.

## C — Conversion

**Question:** Does the journey turn demand into a valuable action?

### What evidence looks like

- A clear primary CTA on the page.
- Form labels, validation, field count and error handling.
- Trust pages, pricing, contact and proof near the decision.
- Tracking events for the primary action and the steps before it.
- Friction proxies: hidden pricing, unclear next step, mobile layout, slow response.
- Page-type fit for the buying stage.
- CTA clarity, persuasion quality and offer fit as expert assessment.

### Common failure patterns

- The only CTA is a generic "Contact us" below the fold.
- Pricing is hidden, or the page sends every visitor to a sales form.
- Forms have no labels, no validation and no confirmation state.
- The primary action is not tracked, so the team cannot see the effect.
- Trust proof sits on a separate page that the journey never reaches.
- The page asks for a demo when the visitor needs a template or a price.
- Mobile navigation hides the conversion path.
- A/B tests run without a defined success event or stopping rule.

### Diagnostic questions

- What is the one action this page exists to produce?
- Is it visible without scrolling, and is the next step unambiguous?
- Does the form work for a first-time visitor on mobile?
- Is there proof near the decision point?
- What happens after submission, and is it confirmed?
- Can we measure the action and the steps before it?
- Does the page type match the visitor's stage and intent?

### Priority rules

1. Fix broken or untracked conversion paths before adding traffic.
2. Match the ask to the stage: template, price, demo, call or booking.
3. Put proof where the decision happens, not only on a trust page.
4. Reduce fields before adding persuasion.
5. Treat a conversion change as an experiment with a guardrail.

## H — Horizon

**Question:** Is the site ready for AI answers, agents and change?

### What evidence looks like

- AI crawler access: GPTBot, ClaudeBot, PerplexityBot, Google-Extended and others in robots.txt and at the edge.
- `llms.txt` and `llms-full.txt` availability and accuracy.
- Markdown alternates or content negotiation.
- Schema for entity and content understanding.
- WebMCP, OpenAPI or MCP descriptions where relevant.
- Agent task checks: search, form, booking, checkout, contact.
- A drift baseline and a change log.
- Citation-readiness structure: answer-first sections, sources, dates, extractable tables.
- AI visibility from a prompt panel as expert measurement or import, never as a ranking guarantee.

### Common failure patterns

- A WAF blocks AI crawlers while robots.txt allows them.
- `Google-Extended` is blocked by copy-paste, with no discussion of the trade-off.
- `llms.txt` lists pages that are noindex, redirected or stale.
- Markdown alternates drift from the HTML and omit the answer.
- The entity is described differently on the site, LinkedIn and Wikidata.
- An agent can read pricing but cannot request a quote or book a call.
- No baseline exists, so "AI visibility" cannot be measured.
- The team treats an AI citation as a ranking and promises it to a client.

### Diagnostic questions

- Which AI crawlers are allowed, and is that a deliberate policy?
- Does the edge allow the same bots that robots.txt allows?
- Is `llms.txt` accurate, current and consistent with the sitemap?
- Do markdown and HTML contain the same answer and sources?
- Can an agent complete the primary task without a human?
- Is there a baseline for citations or prompt-panel visibility?
- What changed since the last run, and who owns the response?

### Priority rules

1. Fix access before extractability. A blocked crawler cannot cite the page.
2. Fix entity proof before pitching AI visibility.
3. Make the primary task completable before adding more content.
4. Measure with a documented prompt panel and report uncertainty.
5. Treat Horizon work as risk reduction and option value, not a guaranteed channel.

## Prioritisation

### Score the work

Use four dimensions and make the trade-off visible:

| Dimension | Scale | Question |
|---|---|---|
| Severity | Critical, high, medium, low | What happens if this stays unfixed? |
| Reach | Sitewide, template, page | How much of the journey is affected? |
| Confidence | High, medium, low | How strong is the evidence? |
| Effort | Small, medium, large | What does it take to ship and verify? |

A practical ordering formula:

```
priority = (severity_weight × reach_weight × confidence_weight) / effort_weight
```

Use consistent numeric weights within one plan, for example severity 4/3/2/1, reach 3/2/1, confidence 3/2/1 and effort 1/2/3. The formula is a conversation aid, not a precise science. Record the weights so two people can reproduce the order.

### Decision rules

- If the site score is suppressed, measurement is the first workstream.
- If a critical site-scoped failure exists, it outranks every non-critical item.
- If a defect affects three or more pages or a shared template, treat it as a template issue.
- If two pillars are weak, choose the one on the critical path to the business goal.
- If a fix is cheap but creates regression risk, require a rollback and a verification step before approving it.
- If a recommendation cannot be verified, it is not ready.
- If the only proposed tactic is prohibited, reject it and offer a durable alternative.

### Sequencing order

1. **Stop active damage.** Server errors, accidental blocks, broken conversion paths, security and compliance issues.
2. **Unblock discovery and indexation.** Access, canonicals, redirects, sitemaps and template rendering.
3. **Fix template-level experience defects.** Speed, layout stability, accessibility and mobile parity.
4. **Protect revenue journeys.** Intent fit, proof, forms, tracking and confirmation.
5. **Build compounding assets.** Original data, clusters, comparison pages, tools and durable internal links.
6. **Expand.** New markets, new segments and new formats, only after the base is stable.

## Worked readings

**Case A — a clear constraint.** Site score 58, coverage 72%, five pillars scored. Structure 41, Relevance 55, Conversion 78. The reading is not "improve everything". Structure is the lowest pillar and the likely constraint because it limits both discovery and the value of relevance work. First action: indexation triage and template fixes. Re-audit before a content expansion.

**Case B — an incomplete baseline.** Site score is null, coverage 44%, two pillars scored, 12 pages audited. The reading is `Baseline incomplete`, not "the site is bad". First action: expand the crawl to representative templates, enable field data if appropriate, and re-run. Do not set a traffic target yet.

**Case C — an authority gap with missing link data.** Authority 34, but backlinks are `unknown` and the on-page trust signals are weak. The reading is "on-page trust and entity proof are weak"; it is not "the site has no authority". First action: author, about, contact, entity schema and sources. Treat link data as a separate import.

## Anti-patterns

- Reporting a suppressed score as a low score.
- Treating `unknown` as a failure.
- Comparing two audits with different coverage as if they were a trend.
- Optimising a pillar score while the business constraint sits in another pillar.
- Using expert assessment to change the measured score.
- Presenting a page-level defect as a sitewide catastrophe, or a sitewide defect as a page issue.
- Adding content to compensate for an indexation or conversion problem.
- Promising rankings, citations or revenue from a score improvement.

## Output contract

Every SEARCH conclusion should state:

- the pillar and the rule IDs,
- the evidence and the affected URLs or templates,
- the pass rate, weight and coverage,
- the business consequence and the confidence,
- the fix, owner, effort and acceptance test,
- the verification method and the next review date.

If any of these is missing, the conclusion is a hypothesis, not a finding.
