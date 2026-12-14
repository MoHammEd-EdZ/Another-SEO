import { describe, expect, it } from "vitest";
import { parseSitemap } from "../../src/core/crawl/sitemap";

describe("parseSitemap", () => {
  it("parses a urlset with lastmod", () => {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
        <url><loc>https://example.com/</loc><lastmod>2026-01-01</lastmod></url>
        <url><loc>https://example.com/about</loc></url>
      </urlset>`;
    const result = parseSitemap(xml);
    expect(result.type).toBe("urlset");
    expect(result.urls).toEqual([
      { loc: "https://example.com/", lastmod: "2026-01-01" },
      { loc: "https://example.com/about", lastmod: undefined },
    ]);
  });

  it("parses a sitemap index", () => {
    const xml = `<?xml version="1.0"?>
      <sitemapindex>
        <sitemap><loc>https://example.com/sitemap-pages.xml</loc></sitemap>
      </sitemapindex>`;
    const result = parseSitemap(xml);
    expect(result.type).toBe("sitemapindex");
    expect(result.sitemaps).toEqual(["https://example.com/sitemap-pages.xml"]);
  });

  it("returns invalid for non-XML content", () => {
    expect(parseSitemap("not xml").type).toBe("invalid");
  });
});
