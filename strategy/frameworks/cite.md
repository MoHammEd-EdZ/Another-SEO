# CITE

CITE is Another SEO's operating framework for Generative Engine Optimisation (GEO). It asks a practical question: **can an AI system access this source, extract a useful answer, trust the source and prove that the answer was used?**

| Letter | Criterion | Question | Primary evidence |
|---|---|---|---|
| C | Crawl and citation access | Can AI crawlers and answer engines reach, render and quote the content? | robots.txt, edge rules, HTTP responses, llms.txt, markdown alternates |
| I | Information gain and extractability | Is there something worth citing, in a form that survives extraction? | Answer-first structure, original data, tables, definitions, sources |
| T | Trust and entity proof | Is the source identifiable, credible and consistent? | Authors, about, schema, sameAs, reviews, citations, NAP |
| E | Evidence and measurement | Can citations be observed, compared and reported honestly? | Prompt panels, logs, referrals, competitor citation analysis |

CITE is not a ranking system for chatbots. AI answers are probabilistic, personalised and unstable. The output of CITE is an observed citation rate with a date, a method and an uncertainty statement, not a promise.

## What GEO is and is not

GEO is the work of making a brand a usable, trustworthy source for AI-generated answers. It overlaps with SEO, digital PR, content design, entity management and measurement.

It is not:

- a guarantee that ChatGPT, Claude, Perplexity, Gemini or Copilot will cite the brand;
- a separate "AI ranking" that can be bought or hacked;
- a reason to mass-produce generic pages;
- a substitute for being findable and useful in classical search;
- permission to scrape AI answers in violation of a provider's terms.

## C — Crawl and citation access

### The crawler landscape

AI systems use different crawlers for different jobs. Policies and user-agent tokens change, so verify the current published documentation before making a sitewide decision.

| Crawler | Operator | Typical role | Practical control |
|---|---|---|---|
| `GPTBot` | OpenAI | Crawling content for model development | robots.txt and edge policy |
| `OAI-SearchBot` | OpenAI | Search and answer retrieval surfaces | robots.txt and edge policy |
| `ChatGPT-User` | OpenAI | User-initiated retrieval | Often treated as a user action; verify current docs |
| `ClaudeBot` | Anthropic | Crawling content for model development | robots.txt and edge policy |
| `Claude-SearchBot` | Anthropic | Search and retrieval surfaces | robots.txt and edge policy |
| `Claude-User` | Anthropic | User-initiated retrieval | Verify current docs |
| `PerplexityBot` | Perplexity | Indexing and retrieval | robots.txt and edge policy |
| `Perplexity-User` | Perplexity | User-initiated retrieval | Verify current docs |
| `Google-Extended` | Google | Controls use of content in Gemini training and grounding; it is not the Google Search crawler | robots.txt token |
| `Bingbot` | Microsoft | Search index that feeds Bing and Copilot experiences | robots.txt and edge policy |

Two distinctions prevent most mistakes:

1. **Training access is not citation access.** Blocking a training crawler may be a legitimate policy choice, but it does not automatically block the retrieval crawler that cites sources. Decide each separately.
2. **Google-Extended is not Googlebot.** Blocking Google-Extended does not remove a page from Google Search. Blocking Googlebot does. Write the policy in plain language before touching robots.txt.

### Access audit

| Check | Method | Pass condition | Failure pattern |
|---|---|---|---|
| robots.txt policy | Fetch `/robots.txt`, parse groups | Explicit allow or block per crawler, intentional | Copy-pasted block with no rationale |
| Edge and WAF | Review CDN rules and logs | Allowed crawlers receive 200, not 403 or a challenge | robots allows, WAF blocks |
| HTML reachability | Fetch without JavaScript | Primary content and links present | Content only after client render |
| Response stability | Sample key templates | 200, no redirect chain, reasonable TTFB | 5xx, soft 404, consent wall |
| Sitemap access | Fetch sitemap and entries | Canonical, indexable URLs | Redirects, noindex, stale URLs |
| Rate limits | Review logs or test politely | Crawler can fetch without throttling | Aggressive 429s on content |
| Terms and licensing | Read site terms and provider docs | Access is permitted | Scraping against terms |

Do not spoof a crawler to bypass a bot challenge. Test from an authorised environment, with a clear user agent where appropriate, and record what you tested. A 200 response to a user-agent string does not prove that the real crawler will fetch or cite the page.

### llms.txt

`llms.txt` is a proposed, machine-readable map of a site for language models. It is not universally consumed and it is not a ranking factor. Treat it as low-cost documentation that may help agents find the right pages, not as a guarantee.

A useful file is short and accurate:

```markdown
# Example Company

> Example Company provides project management software for design teams.

## Product
- [Product overview](https://example.com/product): what the product does and who it is for
- [Pricing](https://example.com/pricing): plans, limits and billing
- [Integrations](https://example.com/integrations): supported tools and setup

## Resources
- [Documentation](https://example.com/docs): setup, API and troubleshooting
- [Comparison](https://example.com/compare): evidence-based comparisons

## Company
- [About](https://example.com/about): team, history and contact
```

Rules:

- Include only canonical, indexable, current URLs.
- Keep descriptions factual and specific; no keyword stuffing.
- Mirror the real information architecture, not a wish list.
- Update it when pages move or are removed.
- Do not publish confidential, stale or noindex content in it.
- Keep `llms-full.txt` optional; if used, generate it from the same source as the pages and date it.

### Markdown alternates

Markdown is easier for agents to parse than a full HTML shell. Offer it where the content is genuinely useful to machines.

| Approach | Implementation | Trade-off |
|---|---|---|
| `.md` URL per page | Serve `text/markdown` at a stable path | Extra URL to maintain and monitor |
| Content negotiation | Return Markdown when `Accept: text/markdown` | CDN and cache complexity |
| `rel="alternate"` | Link the HTML page to its Markdown version | Discoverability depends on the agent |
| Markdown API | Expose a documented endpoint for licensed use | Auth, rate limits and terms |

Keep parity. The Markdown version must contain the same answer, author, date, sources and limitations as the HTML. Do not strip the proof and leave a marketing summary. Use a canonical link or `Link` header to the HTML page, and test how the intended crawlers handle the alternate before adding `noindex`.

### Access decision rules

- If the business depends on AI citations, allow retrieval crawlers and verify the edge.
- If training use is a legal or licensing concern, block training crawlers explicitly and document the trade-off.
- Never block a crawler by accident through a blanket WAF rule.
- Never claim citation access from a robots.txt allow alone; test the full path.

## I — Information gain and extractability

### Answer-first structure

A citable page answers one clear question before it explains itself.

1. Use a heading that matches the question or task.
2. Answer in the first paragraph, in plain language, with the condition or caveat.
3. Follow with the evidence, method, examples and exceptions.
4. Make each section understandable without the previous one.
5. Use tables for comparisons and definitions for terms.
6. State units, currencies, dates and scope.
7. Put the author and last-reviewed date near the answer.
8. Link to the primary source for every external claim.

Answer-first does not mean simplistic. It means the reader or model can extract the answer without reconstructing the page.

### Information gain

Information gain is the reason a model should cite this page instead of a hundred similar ones. Acceptable forms include:

| Type | Example | Proof required |
|---|---|---|
| Original data | A benchmark from your own product or customers | Method, sample, date, limitations |
| First-hand experience | A migration write-up with real errors and fixes | Specific details, screenshots, dates |
| Proprietary framework | A decision model with defined inputs and outputs | Clear definitions, worked example |
| Hands-on comparison | A comparison after using both products | Criteria, test conditions, disclosure |
| Cost or effort analysis | A build-versus-buy model | Assumptions, ranges, source dates |
| Failure analysis | What went wrong and why | Evidence, timeline, what changed |
| Templates and tools | A calculator or checklist that solves the task | Accuracy, maintenance, limitations |
| Expert synthesis | A position that resolves conflicting sources | Citations, reasoning, counterarguments |

Avoid "information gain" theatre: a unique opinion with no evidence, a rewritten summary of the top results, or a page generated only to capture a prompt.

### Extractability checklist

- One H1 that states the page's subject.
- Question-shaped H2s for the questions the page answers.
- Short paragraphs; no wall of text.
- Tables with clear headers and units.
- Definitions in a sentence, not a vague gesture.
- Lists where sequence or criteria matter.
- Visible author, date and sources.
- Schema that matches the visible content.
- No critical answer locked in an image, video or accordion that is absent from the DOM.
- No consent wall that hides the answer from a crawler.

## T — Trust and entity proof

### Entity clarity

An AI system must be able to tell who is speaking and whether the source is the same entity it has seen elsewhere.

| Element | Good practice | Failure pattern |
|---|---|---|
| Name | One public name used consistently | Legal name, brand name and schema name diverge |
| Description | One-sentence positioning repeated consistently | Different categories on every profile |
| Organization schema | Stable `@id`, name, url, logo, sameAs | Partial or contradictory markup |
| About page | Team, history, location and contact | Generic mission statement with no people |
| Authors | Named experts with credentials and profiles | Anonymous "editorial team" |
| Contact | Real channel and response expectation | Form only, no confirmation |
| Reviews | Genuine, visible, consistent with markup | Purchased or gated reviews |
| External profiles | Official LinkedIn, Crunchbase, GitHub, Wikipedia or Wikidata where genuinely notable | Fake or abandoned profiles |
| NAP | Same name, address and phone everywhere | Inconsistent local data |

Do not create a Wikipedia page, Wikidata item or review to manufacture authority. If the entity is not notable, build proof through real work, published expertise and earned coverage.

### Trust signals for AI answers

- Primary sources with specific links, not homepages.
- A visible methodology for original data.
- Author credentials that match the topic.
- A correction or update policy.
- Clear commercial disclosure.
- Dates that reflect real review.
- Consistent claims across the site and external profiles.
- Reviews and case studies that a reader can verify.

## E — Evidence and measurement

### Prompt panel design

A prompt panel is a repeated, documented sample of AI answers. It measures observed citations and mentions, not rankings.

| Design choice | Recommendation | Why |
|---|---|---|
| Prompt count | 30–60 to start, grouped by journey stage | Enough coverage without an unmanageable panel |
| Journey stages | Problem, solution, comparison, vendor, implementation, pricing, support | Mirrors real buying behaviour |
| Brand mix | Unbranded, competitor-inclusive, branded | Separates discovery from validation |
| Engines | The two or three that matter to the audience | Avoid measuring tools nobody uses |
| Locale | Match the target market and language | Answers vary by region and language |
| Runs per prompt | 3 or more per engine per cycle | AI answers are non-deterministic |
| Cadence | Monthly or quarterly, same prompts | Trend requires a stable panel |
| Capture | Exact prompt, date, engine, locale, answer excerpt, citations, mention, accuracy, sentiment | Makes the result auditable |

### What to record

| Field | Definition | Example |
|---|---|---|
| Citation present | The answer cites a brand-owned URL | Yes or no |
| Brand mention | The answer names the brand, cited or not | Yes or no |
| Citation share | Brand citations divided by all citations in the answer | 2 of 7 |
| Source type | Owned, earned, directory, review, forum, competitor, UGC | Earned |
| Accuracy | Whether the answer's claims about the brand are correct | Correct, partial, wrong |
| Sentiment | How the brand is characterised | Positive, neutral, negative |
| Prominence | Whether the brand is named first, in a list or only in sources | List |
| Competitor presence | Which competitors appear in the same answer | Names |

### Metrics

- **Observed citation rate:** runs citing a brand-owned URL divided by total runs.
- **Observed mention rate:** runs naming the brand divided by total runs.
- **Citation share:** brand citations divided by all citations in the sampled answers.
- **Accuracy rate:** correct brand claims divided by all brand claims observed.
- **Source mix:** distribution of cited source types.
- **Prompt coverage:** prompts where the brand appears at least once.

Report `n`, date, engine, locale and method. Do not call these rankings. Do not compare panels with different prompts, engines or run counts as if they were one time series.

### Competitor citation analysis

For each prompt cluster, list the domains cited most often and classify them:

| Source class | What it tells you | Action |
|---|---|---|
| Competitor-owned pages | The competitor has a clear, extractable answer | Study the format, not the copy |
| Earned media and industry publications | The citation path runs through third parties | Build a digital PR and expert-commentary plan |
| Review and directory sites | The answer relies on structured third-party proof | Improve genuine listings and review quality |
| Forums and communities | The model values practitioner experience | Participate honestly; never astroturf |
| Documentation and standards | The answer needs a authoritative reference | Publish precise, maintained documentation |
| Your own pages | The source is accessible and trusted | Protect, refresh and measure |

Gaps become hypotheses: "competitors are cited through review sites" is a reason to improve review presence, not a reason to buy reviews.

### Reporting uncertainty

Every GEO report should state:

- engines, models, locales, dates and prompt count;
- runs per prompt and total observations;
- that answers vary between runs and can change without a site change;
- which results are observed versus inferred;
- the commercial meaning of a citation gap;
- what the team will do next and how it will re-measure.

Use language such as "observed in 9 of 30 runs", "the brand was cited in 3 of 12 comparison prompts", "the panel cannot establish causation". Never write "ranking in ChatGPT" or "guaranteed AI visibility".

## Operating workflow

1. **Scope the policy.** Decide which crawlers are allowed for training, retrieval and user-initiated access. Write the rationale and the owner.
2. **Audit access.** Check robots.txt, edge rules, HTML reachability, sitemaps and markdown alternates. Record failures with evidence.
3. **Audit content.** Select the 20–40 pages that should be cited. Score each against CITE. Find the pages with no answer, no proof or no extractable structure.
4. **Fix access first.** Remove accidental blocks, publish an accurate llms.txt, add markdown where it helps.
5. **Fix extractability.** Rewrite the answer, add tables, definitions and sources, and align schema with visible content.
6. **Fix proof.** Clarify the entity, author and about pages. Replace unsupported claims with primary sources.
7. **Baseline the panel.** Run the prompt panel before major changes and store the raw observations.
8. **Re-measure after 4–8 weeks.** Use the same prompts and runs. Compare rates, not single answers.
9. **Report honestly.** Show the method, the uncertainty and the next action.

## Readiness checklist

- [ ] AI crawler policy is explicit and reviewed by legal or brand where needed.
- [ ] robots.txt and edge rules agree.
- [ ] Key templates return 200 to the intended crawlers without a challenge.
- [ ] Primary content is present without JavaScript or has a documented rendering exception.
- [ ] `llms.txt` exists, is accurate and links only canonical, current pages.
- [ ] Markdown alternates, if used, match the HTML answer and sources.
- [ ] The entity has one name, one description and consistent schema.
- [ ] About, contact and author pages are real, linked and current.
- [ ] The top pages answer their question in the first screen.
- [ ] Claims link to primary sources with dates.
- [ ] Tables and definitions are in the DOM, not only in images.
- [ ] The prompt panel has a baseline, a fixed method and a review date.
- [ ] Reports use observed rates and state uncertainty.
- [ ] No one has promised a citation, ranking or revenue outcome.

## Boundaries

- No guaranteed citations or "AI rankings".
- No fake reviews, fake experts, fake Wikipedia entries or purchased mentions.
- No scraping AI answers in violation of provider terms.
- No mass-produced pages designed only to capture prompts.
- No cloaking or content that differs between humans and crawlers.
- No claim that an `llms.txt` file or schema change caused a citation without evidence.
