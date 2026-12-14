# Rule Catalogue

The engine evaluates a transparent catalogue of deterministic rules. Each rule has a stable ID, a pillar, a scope, a weight, a severity, evidence requirements, a fix and a verification method.

List the catalogue at any time:

```bash
aseo rules
aseo rules --pillar structure
aseo rules --pillar horizon --json
```

## How to read a rule

| Field | Meaning |
|---|---|
| ID | Stable identifier: two-letter pillar prefix and three digits. |
| Scope | `page` evaluates every audited URL; `site` evaluates the site once. |
| Weight | Contribution to the pillar. Weight is not severity. |
| Severity | Communication priority: `critical`, `high`, `medium`, `low`. |
| Outcome | `pass`, `fail`, `warn`, `unknown` or `not_applicable`. |
| Evidence | Observed values recorded in `findings.json`. |

Page-scoped rules contribute their weight once through their pass rate across applicable pages. Site-scoped rules contribute once. See [methodology.md](methodology.md).

## Data-dependent rules

Some checks cannot be answered from public HTML. They return `unknown` by design rather than inventing data:

| Rule | Requirement | Phase 1 behavior |
|---|---|---|
| `EX-008` | PageSpeed/CrUX field data | `unknown` unless `--field-data` returns usable data |
| `AU-007` | Backlink export or connector | Always `unknown`; no backlink index |
| `RE-007` | Target query map or Search Console import | Always `unknown` |
| `CV-006` | Analytics funnel export or connector | Always `unknown` |
| `HZ-005` | Optional agent action surface | Pass, or `unknown` rather than failure |
| `HZ-008` | Saved drift baseline | `unknown` on a first run; compare runs for drift |

`unknown` is excluded from the denominator. A site with several unknown rules can still receive a score if enough weight remains evidenced.

## Structure (ST)

| ID | Rule | Scope | Severity | Weight |
|---|---|---|---:|---:|
| `ST-001` | No server errors during the crawl | site | critical | 2 |
| `ST-002` | Site is served over HTTPS | site | high | 2 |
| `ST-003` | robots.txt is reachable and readable | site | medium | 2 |
| `ST-004` | A valid XML sitemap is declared | site | high | 2 |
| `ST-005` | Canonical points to the page itself | page | high | 2 |
| `ST-006` | Page is indexable | page | high | 1 |
| `ST-007` | Title is present and well sized | page | high | 2 |
| `ST-008` | Titles are unique across the site | site | medium | 1 |
| `ST-009` | Meta description is present and useful | page | medium | 2 |
| `ST-010` | Page has exactly one H1 | page | medium | 1 |
| `ST-011` | Page links to related internal pages | page | medium | 1 |
| `ST-012` | URL is clean and stable | page | low | 1 |
| `ST-013` | No broken internal links | site | high | 3 |
| `ST-014` | Sitemap URLs are indexable | site | medium | 1 |
| `ST-015` | Page declares a mobile viewport | page | high | 1 |

What the group checks:

- Fetch health and transport security.
- Robots and sitemap availability and validity.
- Canonical self-reference and indexability.
- Title, meta description, H1 and heading structure.
- Internal discovery, broken links and URL hygiene.
- Mobile viewport declaration.

`ST-001` is a critical site-scoped rule. A persistent server error caps the Structure pillar at 60 until resolved.

## Experience (EX)

| ID | Rule | Scope | Severity | Weight |
|---|---|---|---:|---:|
| `EX-001` | Server responds quickly | page | medium | 1 |
| `EX-002` | HTML document stays within a reasonable size | page | low | 1 |
| `EX-003` | Images reserve layout space | page | high | 2 |
| `EX-004` | Images have alternative text | page | medium | 2 |
| `EX-005` | Head scripts do not block rendering | page | medium | 1 |
| `EX-006` | Form controls have labels | page | medium | 1 |
| `EX-007` | Page exposes a main landmark | page | low | 1 |
| `EX-008` | Core Web Vitals field data is good | page | high | 3 |
| `EX-009` | No intrusive interstitial patterns | page | medium | 1 |

What the group checks:

- TTFB and document weight.
- Image dimensions and alt text.
- Render-blocking head scripts.
- Labels and landmarks for basic accessibility.
- Field Core Web Vitals when data is enabled.
- Intrusive interstitial patterns in the HTML.

`EX-008` is not a lab score. Without field data it is `unknown` and does not count against the site.

## Authority (AU)

| ID | Rule | Scope | Severity | Weight |
|---|---|---|---:|---:|
| `AU-001` | Content exposes author or byline signals | site | high | 2 |
| `AU-002` | An about page is linked from the site | site | medium | 2 |
| `AU-003` | A contact path is linked from the site | site | medium | 2 |
| `AU-004` | Organization or person schema is present | site | medium | 2 |
| `AU-005` | Entity schema links to external profiles | site | low | 1 |
| `AU-006` | Reviews and ratings are marked up where relevant | site | medium | 2 |
| `AU-007` | Backlink profile is measured | site | high | 6 |
| `AU-008` | Content cites external sources | site | low | 1 |
| `AU-009` | Content shows publication or update dates | site | low | 1 |
| `AU-010` | Brand identity is consistent | site | low | 1 |

What the group checks:

- Verifiable identity: author, about, contact, organization schema.
- Entity links to external profiles.
- Honest review markup where relevant.
- External sourcing and dates.
- Brand naming consistency.

`AU-007` is deliberately unknown. Without an imported backlink profile the Authority pillar may fall below the evidence threshold. That is an honest outcome, not a failure.

## Relevance (RE)

| ID | Rule | Scope | Severity | Weight |
|---|---|---|---:|---:|
| `RE-001` | Page has enough substantive content | page | high | 2 |
| `RE-002` | Title communicates a specific value | page | medium | 1 |
| `RE-003` | Headings structure the answer | page | medium | 1 |
| `RE-004` | Internal anchor text is descriptive | page | low | 1 |
| `RE-005` | No near-duplicate content cluster | site | medium | 1 |
| `RE-006` | Content shows freshness signals | site | low | 1 |
| `RE-007` | Target keyword and entity coverage is measured | site | medium | 2 |
| `RE-008` | Content is structured for extraction | page | medium | 1 |

What the group checks:

- Substantive content rather than thin pages.
- Specific titles and structured headings.
- Descriptive internal anchors.
- Near-duplicate clusters.
- Freshness signals.
- Extractable structure.

`RE-001` is a threshold, not a word-count target: a genuinely short answer can pass, and padded text does not rescue a thin page.

## Conversion (CV)

| ID | Rule | Scope | Severity | Weight |
|---|---|---|---:|---:|
| `CV-001` | Page presents a clear next action | page | high | 2 |
| `CV-002` | Forms are usable | page | medium | 1 |
| `CV-003` | Trust and policy pages are linked | site | medium | 1 |
| `CV-004` | Contact or pricing path is reachable | site | medium | 1 |
| `CV-005` | Analytics is present | site | medium | 1 |
| `CV-006` | Funnel events are measured | site | medium | 2 |
| `CV-007` | Page shows trust evidence near the action | page | medium | 1 |

What the group checks:

- A clear primary action on the page.
- Form labels, inputs and basic usability.
- Trust, privacy and policy paths.
- Contact or pricing reachability.
- Analytics presence and funnel measurement.

`CV-005` detects common analytics tags. It does not prove that events are configured correctly. `CV-006` requires an import.

## Horizon (HZ)

| ID | Rule | Scope | Severity | Weight |
|---|---|---|---:|---:|
| `HZ-001` | AI crawlers are not blocked | site | high | 2 |
| `HZ-002` | llms.txt is published | site | medium | 2 |
| `HZ-003` | Markdown alternates are discoverable | site | low | 1 |
| `HZ-004` | Structured data describes the page entity | page | medium | 1 |
| `HZ-005` | Agent action surfaces are discoverable | site | low | 1 |
| `HZ-006` | Agent task journeys are tested | site | low | 1 |
| `HZ-007` | Page is shaped for citation | page | medium | 1 |
| `HZ-008` | A drift baseline exists | site | low | 1 |
| `HZ-009` | Canonical page can be cited | page | medium | 1 |

What the group checks:

- robots.txt access for AI crawlers.
- `llms.txt` publication.
- Markdown alternates.
- Entity schema.
- Optional agent action surfaces.
- Citation-shaped page structure.
- Drift baseline availability.

`HZ-001` does not guarantee AI citation. It verifies that access is not blocked. `HZ-005` and `HZ-008` are optional or first-run checks and return `unknown` rather than fail.

## Adding a rule

Use test-driven development.

1. **Write a failing test** in `test/unit/rules.test.ts` or a dedicated test. Define the fixture page, the expected status and the expected evidence key.
2. **Add the rule** to `src/core/rules/catalog.ts` with:
   - A unique ID using the pillar prefix and next number.
   - Title, pillar, scope, weight, severity and confidence.
   - `whyItMatters`, `fix` with steps and owner type, `verify` with method and expected result.
   - At least one reference.
   - Tags and `since`.
   - An `evaluate` function using the shared helpers (`pass`, `fail`, `warn`, `unknown`, `notApplicable`).
3. **Record evidence** that is specific enough to reproduce. Do not include secrets or personal data.
4. **Run**:

```bash
npx vitest run test/unit/rules.test.ts
npx tsc --noEmit
npm test
```

5. **Update this document** with the rule row and any data dependency.
6. **Bump the methodology version** only if the new rule changes the meaning of an existing score, not for every addition. Record the change in `CHANGELOG.md`.

Rule design rules:

- A rule must be deterministic for the same input.
- Do not fetch external services inside a rule; the crawler owns network access.
- Return `unknown` when evidence is unavailable.
- Use `not_applicable` only when the rule cannot apply by design.
- Never encode a ranking guarantee or a proprietary benchmark.
- Prefer evidence keys that are stable across runs.
- Do not duplicate an existing rule under a new ID.
