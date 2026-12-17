---
name: seo-image-gen
description: Use when a page or campaign needs original images generated for search, social, product, editorial or GEO use, when images must be planned for accessibility, performance and brand consistency, or when AI-generated visuals need disclosure, rights review and metadata before publishing.
---

# Image Generation for Search Content

Generated images can support explanation, engagement and linkability. They can also mislead, slow pages and create rights or disclosure problems. This skill plans and produces images as content assets, not as a ranking trick.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Image concepts for articles, guides, comparisons and social | Presenting AI images as real evidence |
| Prompt design, brand style and consistency | Generating logos, trademarks or celebrity likeness |
| Alt text, captions and surrounding context | Keyword-stuffed alt text |
| Format, dimensions, compression and responsive delivery | Publishing unreviewed medical, legal or safety visuals |
| Disclosure and licensing review | Deepfakes or deceptive product images |
| Cost and credit controls | Unbounded generation loops |

Related skills: `seo-images`, `seo-content`, `seo-publish`, `seo-schema`, `seo-geo`.

## 2. Decision: generate or not

Generate only when the image adds explanation, utility or brand value that a diagram, screenshot, photo or data visual cannot provide more truthfully.

| Need | Better choice |
|---|---|
| Show the real product | Real product photography |
| Show a real customer or team | Real photo with consent |
| Explain a process | Diagram, chart or screenshot |
| Prove a claim | Data visual from real data |
| Create abstract editorial art | Generated image with disclosure |
| Fill a generic blog header | Do not publish a generic page just to add an image |

Never generate fake reviews, fake before/after results, fake locations, fake credentials or fake product usage.

## 3. Planning inputs

| Input | Why |
|---|---|
| Page job and audience | Determines whether an image helps at all |
| Brand palette, typography and style | Visual consistency |
| Required dimensions and placements | Prevents cropping and layout shift |
| Rights and disclosure policy | Legal and trust requirements |
| Alt text owner | Accessibility from the start |
| Budget or credit limit | Prevents surprise cost |
| Tool capabilities and limitations | Honest expectations |

## 4. Prompt structure

```text
Subject: what is shown, specifically
Purpose: what the image explains or evokes
Composition: framing, angle, negative space, focal point
Style: brand-consistent visual language
Lighting and mood:
Color palette:
Text: none, or exact short text if the tool supports it reliably
Negative: no logos, no real people, no false data, no watermark
Aspect ratio and intended size:
Disclosure: label as AI-generated where required
```

Rules:

- Keep prompts specific and free of client secrets or personal data.
- Do not ask for a living artist's style, a trademark or a real person's likeness.
- Avoid text in images unless the tool renders it reliably; use HTML text for accessibility.
- Generate variants, select deliberately and record the chosen prompt and seed where available.
- Check hands, text, geometry, reflections and brand details before publishing.

## 5. Workflow

1. **Confirm the content need.** Write one sentence on what the image must communicate.
2. **Choose the honest format.** Generated art, diagram, screenshot, data visual or real photo.
3. **Get budget approval.** Name the number of images, cost or credits and the owner.
4. **Create the prompt.** Include purpose, composition, palette, negative constraints and aspect ratio.
5. **Generate a small set.** Do not run unbounded batches. Review each output at full size.
6. **Check accuracy and brand.** Reject misleading, distorted, unsafe or off-brand results.
7. **Edit and optimize.** Crop to placement, export AVIF/WebP, compress and keep a fallback if needed.
8. **Write alt text and caption.** Describe the meaningful content, not the prompt.
9. **Disclose.** Label AI-generated images where the audience, platform or law requires it.
10. **Publish with the page.** Follow `seo-publish`; verify layout, LCP, rights and metadata.

## 6. Output contract

```text
## Purpose
Page, audience, what the image must communicate

## Concept and format
Generated, diagram, screenshot or photo; why

## Prompt and variants
Final prompt, seed/tool, variants reviewed, selection reason

## Assets
Files, dimensions, format, weight, responsive sizes

## Accessibility
Alt text, caption, decorative or informative role

## Rights and disclosure
Ownership, licence, AI label, restrictions

## Performance
Placement, LCP impact, lazy loading, layout reservation

## Cost
Images generated, credits or spend, owner

## Limits
Tool limitations, unverified details, locale
```

## 7. Safety and boundaries

- Do not generate or publish deceptive images, fake evidence, fake reviews or fake before/after results.
- Do not use a real person's likeness, a trademark or a living artist's style without permission.
- Do not present AI-generated images as real photos, customers, locations or product usage.
- Do not include personal data, client secrets or confidential screenshots in prompts.
- Do not generate medical, legal or safety visuals without qualified review.
- Do not run paid generation without a budget and approval.
- Do not strip required disclosure or licensing metadata.
- Do not claim image-search, social or ranking benefits from generation alone.

## 8. Quality gates

- [ ] The image has a real communication job.
- [ ] A truthful format was chosen before generation.
- [ ] Prompt, tool, variants and selection are recorded.
- [ ] Accuracy, brand, hands, text and geometry were reviewed.
- [ ] Alt text and caption describe the content.
- [ ] Format, weight and dimensions fit the placement.
- [ ] Rights, disclosure and approval are documented.
- [ ] Cost stayed within the approved limit.
