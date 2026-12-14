import { describe, expect, it } from "vitest";
import { parseHtmlPage } from "../../src/core/parse/html";

const HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Example SaaS — Ship faster</title>
  <meta name="description" content="A clear description of the product.">
  <link rel="canonical" href="https://example.com/">
  <link rel="alternate" hreflang="ar" href="https://example.com/ar/">
  <meta property="og:title" content="Example SaaS">
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization","name":"Example"}</script>
  <script type="application/ld+json">{ invalid json</script>
</head>
<body>
  <h1>Ship faster</h1>
  <h2>Why it matters</h2>
  <p>We help teams launch reliable products with less busywork and clearer reporting.</p>
  <a href="/about">About us</a>
  <a href="https://external.example.org" rel="nofollow">Partner</a>
  <img src="/hero.png" alt="Product dashboard" width="800" height="600">
  <form><label for="email">Email</label><input id="email" type="email" name="email"></form>
</body>
</html>`;

describe("parseHtmlPage", () => {
  it("extracts metadata, headings, links, images and schema", () => {
    const page = parseHtmlPage(HTML, "https://example.com/");
    expect(page.title).toBe("Example SaaS — Ship faster");
    expect(page.metaDescription).toBe("A clear description of the product.");
    expect(page.canonical).toBe("https://example.com/");
    expect(page.lang).toBe("en");
    expect(page.hasViewport).toBe(true);
    expect(page.h1).toEqual(["Ship faster"]);
    expect(page.links).toContainEqual({
      href: "https://example.com/about",
      rawHref: "/about",
      text: "About us",
      internal: true,
      nofollow: false,
    });
    expect(page.links).toContainEqual({
      href: "https://external.example.org",
      rawHref: "https://external.example.org",
      text: "Partner",
      internal: false,
      nofollow: true,
    });
    expect(page.images[0]).toMatchObject({
      src: "https://example.com/hero.png",
      alt: "Product dashboard",
      width: 800,
      height: 600,
    });
    expect(page.hreflang).toEqual([
      { lang: "ar", href: "https://example.com/ar/" },
    ]);
    expect(page.jsonLd).toHaveLength(1);
    expect(page.jsonLdErrors).toHaveLength(1);
    expect(page.forms[0]?.labels).toContain("Email");
    expect(page.wordCount).toBeGreaterThan(10);
  });

  it("detects noindex and missing metadata without throwing", () => {
    const page = parseHtmlPage(
      `<html><head><meta name="robots" content="noindex,follow"></head><body></body></html>`,
      "https://example.com/empty",
    );
    expect(page.hasNoindex).toBe(true);
    expect(page.title).toBeUndefined();
    expect(page.h1).toEqual([]);
  });
});
