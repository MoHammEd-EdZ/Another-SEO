---
name: seo-images
description: Use when a site has image discovery, indexing or performance problems, when alt text, filenames, captions, responsive sources, formats, dimensions, lazy loading, image sitemaps, CDN delivery or visual-search readiness need review, or when image assets are large, blocked, duplicated or missing from search results.
---

# Image SEO and Visual Discovery

Images are content, evidence and performance weight. This skill covers discovery, accessibility, extraction and delivery. It does not promise image-pack rankings, visual-search placement or traffic.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Image crawling, indexing and discovery | Guaranteed image search rankings |
| Alt text, captions, filenames and surrounding context | Keyword-stuffed alt text |
| Formats, compression, responsive `srcset` and dimensions | Editing original creative without rights |
| Lazy loading, LCP image priority and CLS | Using CSS to hide text or deceptive overlays |
| Image sitemaps and metadata | Scraping or reusing licensed images |
| CDN, caching and hotlink controls | Bypassing image licensing or paywalls |
| Visual-search and product-image readiness | Inventing product photos or reviews |

Related skills: `seo-page`, `seo-technical`, `seo-image-gen`, `seo-ecommerce`, `seo-sitemap`.

## 2. Required inputs

| Input | Why |
|---|---|
| Representative page URLs by template | One page cannot represent every image pattern |
| Image inventory or CMS export | Shows formats, dimensions, weights and duplicates |
| Rights and licensing notes | Prevents recommending reuse of unlicensed assets |
| LCP element for key templates | Prioritising the wrong image hurts performance |
| CDN and transformation rules | Determines feasible format and sizing changes |
| Image sitemap status | Discovery differs from on-page indexing |
| Brand guidance for alt text | Accessibility tone and terminology |

## 3. Workflow

1. **Inventory images per template.** Capture URL, format, intrinsic dimensions, displayed dimensions, file size, `alt`, caption, `loading`, `fetchpriority`, `srcset` and response headers.
2. **Check discovery.** Confirm images are not blocked by robots, CDN rules, authentication or `noimageindex`. Verify the canonical page is indexable.
3. **Audit alt text.** Every meaningful image needs concise alternative text that conveys its purpose in context. Decorative images use empty `alt=""`. Linked images need alt text describing the destination.
4. **Audit context.** Filenames, captions, adjacent headings and page copy should describe the subject honestly. Do not repeat the same keyword in every field.
5. **Check performance.** Measure the LCP image, total image bytes, format, compression, responsive sources and layout reservation. Use field data only when enabled or imported.
6. **Check lazy loading.** Do not lazy-load the LCP image. Do lazy-load below-the-fold images and verify no layout shift.
7. **Check delivery.** Confirm modern formats, cache headers, CDN resizing, content negotiation and no accidental upscaling. Serve dimensions close to display size.
8. **Validate image sitemaps.** Include canonical page URLs, image `loc` values, captions and titles only when accurate. Exclude blocked or irrelevant images.
9. **Test extraction.** Ask what a search engine or assistant can learn from the image and its surrounding text without seeing the pixels. If the answer depends on the image alone, add context.
10. **Record and verify.** Re-crawl after changes and compare discovery, weight and rendering.

Useful engine checks:

```bash
aseo rules --pillar experience
aseo audit https://example.com --max-pages 50 --model default --out .seo/runs/images
```

## 4. Decision rules

| Situation | Decision |
|---|---|
| Decorative background or spacer | `alt=""`, exclude from image sitemap |
| Informative chart or diagram | Alt summarises the takeaway; long description nearby |
| Product image | Alt names the product and relevant variant, not a keyword list |
| Linked logo | Alt names the destination, not "logo" |
| Text inside an image | Repeat the text in accessible HTML; do not rely on OCR |
| Multiple near-identical images | Keep the best, remove duplicates, avoid variant spam |
| LCP hero image | Preload or prioritise appropriately, serve responsive sizes, never lazy-load |
| Offscreen gallery | Lazy-load with reserved dimensions |
| User-generated images | Moderate, attribute, respect rights and privacy |
| AI-generated image | Disclose where required; never present it as a real photo or customer |

## 5. Performance and markup reference

```html
<img
  src="/images/hero-800.avif"
  srcset="/images/hero-480.avif 480w, /images/hero-800.avif 800w, /images/hero-1200.avif 1200w"
  sizes="(max-width: 600px) 100vw, 800px"
  width="800"
  height="450"
  alt="Dashboard showing weekly organic conversions"
  loading="eager"
  fetchpriority="high"
  decoding="async"
/>
```

Rules:

- Always set intrinsic `width` and `height` or an aspect ratio to prevent layout shift.
- Use AVIF or WebP with a fallback when browser support requires it.
- Do not serve a 3000 px image into a 600 px slot.
- Do not use `loading="lazy"` on the LCP image.
- Keep alt text under roughly 125 characters when possible; be specific, not padded.
- Use `<picture>` only when art direction or format fallbacks genuinely need it.

## 6. Output contract

```text
## Scope and templates
Pages, image types, inventory source, rights notes

## Discovery and indexing
Robots, canonical, sitemap, blocked assets

## Accessibility and context
Alt quality, captions, filenames, surrounding text

## Performance
LCP image, total bytes, formats, dimensions, lazy loading, CLS

## Delivery
CDN, cache, responsive sources, transformations

## Findings
URL, issue, evidence, fix, owner, verification

## Limits
Rights not confirmed, field data unavailable, sample size

## Next check
Date, pages, expected weight and discovery state
```

## 7. Safety and boundaries

- Do not reuse, scrape or generate images that infringe rights, trademarks or likeness.
- Do not add alt text that misrepresents the image or stuffs keywords.
- Do not hide text in images to deceive users or search engines.
- Do not present AI-generated images as real customers, products, events or evidence.
- Do not remove licensing metadata or watermarks.
- Do not change CDN, image pipeline or template behavior without approval, a dry run and a rollback note.
- Do not claim image-search ranking, visual-search placement or traffic guarantees.
- Treat customer photos and user-generated content as personal data.

## 8. Quality gates

- [ ] Every meaningful image has purposeful alt text; decorative images have empty alt.
- [ ] Filenames and captions describe the subject honestly.
- [ ] The LCP image is prioritised and not lazy-loaded.
- [ ] Responsive sizes and dimensions prevent unnecessary bytes and layout shift.
- [ ] Modern formats and cache headers are verified in production.
- [ ] Image sitemap entries are accurate and canonical.
- [ ] Rights, privacy and AI disclosure are addressed.
- [ ] No ranking or traffic guarantee appears.
