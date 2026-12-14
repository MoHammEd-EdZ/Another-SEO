import * as cheerio from "cheerio";

export interface SitemapUrl {
  loc: string;
  lastmod?: string;
}

export interface ParsedSitemap {
  type: "urlset" | "sitemapindex" | "invalid";
  urls: SitemapUrl[];
  sitemaps: string[];
}

export function parseSitemap(xml: string): ParsedSitemap {
  if (!xml || !xml.includes("<")) {
    return { type: "invalid", urls: [], sitemaps: [] };
  }
  const $ = cheerio.load(xml, { xmlMode: true });
  const urls: SitemapUrl[] = [];
  const sitemaps: string[] = [];

  $("urlset url").each((_, element) => {
    const loc = $(element).find("loc").first().text().trim();
    if (!loc) return;
    const lastmod = $(element).find("lastmod").first().text().trim();
    urls.push({ loc, lastmod: lastmod || undefined });
  });

  $("sitemapindex sitemap").each((_, element) => {
    const loc = $(element).find("loc").first().text().trim();
    if (loc) sitemaps.push(loc);
  });

  if (urls.length || $("urlset").length) {
    return { type: "urlset", urls, sitemaps: [] };
  }
  if (sitemaps.length || $("sitemapindex").length) {
    return { type: "sitemapindex", urls: [], sitemaps };
  }
  return { type: "invalid", urls: [], sitemaps: [] };
}
