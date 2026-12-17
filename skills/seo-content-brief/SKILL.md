---
name: seo-content-brief
description: Use when a writer, editor, subject expert or agent needs a search content brief before drafting, when a page must target a specific intent and query set, when briefs are vague or keyword-stuffed, or when content production needs acceptance criteria, sources, internal links and a measurable quality bar.
---

# Search Content Briefs

A brief is a decision document, not a keyword list. It tells the writer what job the page does, what evidence it must contain and how the result will be judged. This skill produces briefs that survive editorial and legal review.

## 1. Scope

| In scope | Out of scope |
|---|---|
| One-page briefs for new or refreshed content | Writing the final article |
| Intent, audience and query mapping | Keyword volume guarantees |
| Outline, evidence requirements and sources | Copying the top-ranking outline |
| Internal links, assets and schema needs | Publishing without approval |
| Acceptance criteria and reviewer roles | Ranking or traffic promises |
| SERP format observation with date and locale | Inventing SERP features or volumes |

Related skills: `seo-content`, `seo-cluster`, `seo-sxo`, `seo-page`, `seo-schema`, `seo-publish`.

## 2. Required inputs

| Input | Required | Default |
|---|---|---|
| Target URL or new page slug | Yes | None |
| Primary query and intent | Yes | Infer from the request and confirm |
| Audience and decision stage | Yes | Ask one question |
| Business action | Recommended | Identify from the page type |
| Current page performance | For refreshes | Mark unknown |
| Competitor or reference set | Recommended | 3-5 manually reviewed pages |
| Expert or source access | For factual depth | Mark missing |
| Brand and legal constraints | Recommended | Ask if regulated |
| Locale and currency | Yes for local/e-commerce | User's locale; state it |

## 3. Brief structure

```markdown
# Brief: [working title]

## 1. Decision
- Primary job:
- Audience:
- Intent:
- Primary action:
- Success metric:

## 2. Query set
| Query | Intent | Role | Priority | Evidence |
|---|---|---|---|---|

## 3. What the page must answer
1.
2.
3.

## 4. Information gain
- Original data or experience:
- Expert input:
- Tool, template or comparison:
- Why this beats current results:

## 5. Outline
- H1:
- H2/H3:
- Required tables, examples, images or calculators:

## 6. Evidence and sources
| Claim | Source | Date | Owner |
|---|---|---|---|

## 7. Internal links
| From | To | Anchor | Reason |
|---|---|---|---|

## 8. Metadata and markup
- Title:
- Meta description:
- Canonical:
- Schema type:
- Image requirements:

## 9. Acceptance criteria
- [ ] Answers the primary question before the first scroll
- [ ] Every claim is sourced or labelled as opinion
- [ ] No fabricated experience or data
- [ ] Internal links and assets are ready
- [ ] Expert review completed
- [ ] Passes the editorial checklist

## 10. Limits and open questions
```

## 4. Workflow

1. **Confirm the job.** Write the decision sentence. If it contains "and" for two unrelated jobs, split the brief.
2. **Check the live SERP.** Record date, locale, device and the dominant page types, features and freshness. Do not use a screenshot as a permanent truth.
3. **Map queries to one page.** Group variants by intent. Flag queries that belong to a different page or cluster.
4. **Define the answer.** List the questions the page must answer, in order, before outlining headings.
5. **Specify information gain.** Name the original evidence, expert input or utility the page will add. "More comprehensive" is not a plan.
6. **Build the outline.** Headings should follow the reader's decisions, not the alphabet or a competitor's table of contents.
7. **Assign sources.** Every factual claim needs a source, date and owner. Mark unverifiable claims as removed or as opinion.
8. **Plan links and assets.** Name source and destination pages, anchors, images, tables and schema. Check that destinations exist.
9. **Write acceptance criteria.** Criteria must be observable by an editor, not "high quality".
10. **Hand off with constraints.** Include word-count guidance only as a range, plus reading level, tone, locale and legal notes.

## 5. Decision rules

| Situation | Brief decision |
|---|---|
| Existing page already targets the query | Brief a refresh, not a new URL |
| Two pages compete | Choose the canonical owner and plan consolidation |
| SERP is dominated by tools | Plan a useful tool or a page that supports the tool, not a long article |
| SERP is dominated by official docs | Add implementation detail, examples or troubleshooting, or do not compete |
| Query is brand-navigational | Do not build a separate page; improve the destination |
| Topic needs first-hand testing | Name the test, sample, method and disclosure |
| Regulated claim | Require qualified review before drafting |
| No expert or data access | Reduce scope; do not invent credibility |

## 6. Output contract

Deliver the brief in Markdown with all ten sections. If a section is not applicable, keep the heading and write `Not applicable` plus one reason. The writer should not need a meeting to start.

Quality bar:

- The primary question and action are unambiguous.
- The query set has one owner page.
- The information-gain requirement is concrete.
- Sources and reviewers are named or marked missing.
- Internal links are validated, not guessed.
- Acceptance criteria are testable.
- Limits are visible.

## 7. Safety and boundaries

- Do not invent search volume, difficulty, rankings, SERP features or competitor metrics.
- Do not instruct writers to copy competitor structure, copy or examples.
- Do not require keyword density or exact word counts.
- Do not ask for fabricated reviews, credentials, case studies or first-hand claims.
- Do not brief regulated content without a named qualified reviewer.
- Do not include client-confidential data in a public brief.
- Do not publish from the brief; publication follows `seo-publish` with approval.
- Do not promise rankings, traffic, leads or revenue.

## 8. Quality gates

- [ ] The brief names one job, audience, intent and action.
- [ ] The SERP observation is dated and localised.
- [ ] Queries are mapped to one owner page.
- [ ] Information gain is concrete and producible.
- [ ] Every factual claim has a source and owner.
- [ ] Internal links and assets are real and checked.
- [ ] Acceptance criteria are observable.
- [ ] Missing evidence and review gaps are explicit.
