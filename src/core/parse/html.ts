import * as cheerio from "cheerio";
import { absoluteUrl, isSameOrigin } from "../util/url";

export interface Heading {
  level: number;
  text: string;
}

export interface LinkData {
  href: string;
  rawHref: string;
  text: string;
  internal: boolean;
  nofollow: boolean;
}

export interface ImageData {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  loading?: string;
  hasAlt: boolean;
}

export interface HreflangEntry {
  lang: string;
  href: string;
}

export interface FormData {
  action?: string;
  method: string;
  labels: string[];
  inputs: number;
  hasSubmit: boolean;
}

export interface ParsedPage {
  url: string;
  title?: string;
  metaDescription?: string;
  canonical?: string;
  robotsMeta?: string;
  hasNoindex: boolean;
  lang?: string;
  hasViewport: boolean;
  h1: string[];
  headings: Heading[];
  links: LinkData[];
  images: ImageData[];
  hreflang: HreflangEntry[];
  jsonLd: unknown[];
  jsonLdErrors: string[];
  forms: FormData[];
  og: Record<string, string>;
  twitter: Record<string, string>;
  wordCount: number;
  text: string;
  scripts: string[];
  stylesheets: string[];
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  hasAuthorLink: boolean;
  hasDate: boolean;
  externalLinkCount: number;
}

export function parseHtmlPage(html: string, pageUrl: string): ParsedPage {
  const $ = cheerio.load(html);

  const title = clean($("title").first().text()) || undefined;
  const metaDescription =
    clean($('meta[name="description"]').attr("content") ?? "") || undefined;
  const canonicalRaw = $('link[rel="canonical"]').attr("href");
  const canonical = canonicalRaw ? absoluteUrl(pageUrl, canonicalRaw) ?? undefined : undefined;
  const robotsMeta = clean($('meta[name="robots"]').attr("content") ?? "") || undefined;
  const hasNoindex = Boolean(robotsMeta && /noindex/i.test(robotsMeta));
  const lang = clean($("html").attr("lang") ?? "") || undefined;
  const hasViewport = $('meta[name="viewport"]').length > 0;

  const headings: Heading[] = [];
  $("h1, h2, h3, h4, h5, h6").each((_, element) => {
    const tag = (element as { tagName?: string }).tagName ?? "h1";
    const level = Number(tag.replace(/[^0-9]/g, "")) || 1;
    const text = clean($(element).text());
    if (text) headings.push({ level, text });
  });
  const h1 = headings.filter((heading) => heading.level === 1).map((heading) => heading.text);

  const links: LinkData[] = [];
  $("a[href]").each((_, element) => {
    const rawHref = ($(element).attr("href") ?? "").trim();
    const href = absoluteUrl(pageUrl, rawHref);
    if (!href) return;
    const rel = ($(element).attr("rel") ?? "").toLowerCase();
    const text =
      clean($(element).text()) ||
      clean($(element).attr("aria-label") ?? "") ||
      clean($(element).attr("title") ?? "");
    links.push({
      href,
      rawHref,
      text,
      internal: isSameOrigin(pageUrl, href),
      nofollow: rel.split(/\s+/).includes("nofollow"),
    });
  });

  const images: ImageData[] = [];
  $("img[src]").each((_, element) => {
    const rawSrc = ($(element).attr("src") ?? "").trim();
    const src = absoluteUrl(pageUrl, rawSrc);
    if (!src) return;
    const altValue = $(element).attr("alt");
    const width = Number($(element).attr("width"));
    const height = Number($(element).attr("height"));
    images.push({
      src,
      alt: altValue?.trim() || undefined,
      width: Number.isFinite(width) && width > 0 ? width : undefined,
      height: Number.isFinite(height) && height > 0 ? height : undefined,
      loading: $(element).attr("loading")?.trim() || undefined,
      hasAlt: altValue !== undefined,
    });
  });

  const hreflang: HreflangEntry[] = [];
  $('link[rel="alternate"][hreflang]').each((_, element) => {
    const lang = ($(element).attr("hreflang") ?? "").trim();
    const hrefRaw = ($(element).attr("href") ?? "").trim();
    const href = hrefRaw ? absoluteUrl(pageUrl, hrefRaw) : null;
    if (lang && href) hreflang.push({ lang, href });
  });

  const jsonLd: unknown[] = [];
  const jsonLdErrors: string[] = [];
  $('script[type="application/ld+json"]').each((_, element) => {
    const raw = $(element).text().trim();
    if (!raw) return;
    try {
      jsonLd.push(JSON.parse(raw));
    } catch (error) {
      jsonLdErrors.push(error instanceof Error ? error.message : String(error));
    }
  });

  const forms: FormData[] = [];
  $("form").each((_, form) => {
    const labels: string[] = [];
    const $form = $(form);
    $form.find("input, select, textarea").each((_, input) => {
      const id = $(input).attr("id");
      let label = id ? clean($form.find(`label[for="${cssEscape(id)}"]`).first().text()) : "";
      if (!label) {
        const parent = $(input).closest("label");
        if (parent.length) label = clean(parent.text());
      }
      if (!label) label = clean($(input).attr("aria-label") ?? "");
      if (!label) label = clean($(input).attr("placeholder") ?? "");
      if (label) labels.push(label);
    });
    const actionRaw = $form.attr("action");
    const action = actionRaw ? absoluteUrl(pageUrl, actionRaw) ?? undefined : undefined;
    forms.push({
      action,
      method: ($form.attr("method") ?? "get").toLowerCase(),
      labels: [...new Set(labels)],
      inputs: $form.find("input, select, textarea").length,
      hasSubmit: $form.find('button[type="submit"], input[type="submit"], button:not([type])').length > 0,
    });
  });

  const og: Record<string, string> = {};
  $('meta[property^="og:"]').each((_, element) => {
    const key = ($(element).attr("property") ?? "").replace(/^og:/, "");
    const value = clean($(element).attr("content") ?? "");
    if (key && value) og[key] = value;
  });
  const twitter: Record<string, string> = {};
  $('meta[name^="twitter:"]').each((_, element) => {
    const key = ($(element).attr("name") ?? "").replace(/^twitter:/, "");
    const value = clean($(element).attr("content") ?? "");
    if (key && value) twitter[key] = value;
  });

  const scripts: string[] = [];
  $("script[src]").each((_, element) => {
    const src = absoluteUrl(pageUrl, $(element).attr("src") ?? "");
    if (src) scripts.push(src);
  });
  const stylesheets: string[] = [];
  $('link[rel="stylesheet"][href]').each((_, element) => {
    const href = absoluteUrl(pageUrl, $(element).attr("href") ?? "");
    if (href) stylesheets.push(href);
  });

  const author =
    clean($('meta[name="author"]').attr("content") ?? "") ||
    clean($('[rel="author"]').first().text()) ||
    clean($(".author").first().text()) ||
    undefined;
  const publishedTime =
    clean($('meta[property="article:published_time"]').attr("content") ?? "") || undefined;
  const modifiedTime =
    clean($('meta[property="article:modified_time"]').attr("content") ?? "") || undefined;

  const $body = $("body").clone();
  $body.find("script, style, noscript, svg, header, footer, nav").remove();
  const text = clean($body.text());
  const wordCount = text ? text.split(/\s+/).filter(Boolean).length : 0;
  const externalLinkCount = links.filter((link) => !link.internal).length;

  return {
    url: pageUrl,
    title,
    metaDescription,
    canonical,
    robotsMeta,
    hasNoindex,
    lang,
    hasViewport,
    h1,
    headings,
    links,
    images,
    hreflang,
    jsonLd,
    jsonLdErrors,
    forms,
    og,
    twitter,
    wordCount,
    text,
    scripts,
    stylesheets,
    author,
    publishedTime,
    modifiedTime,
    hasAuthorLink: $('[rel="author"], .author, .byline').length > 0,
    hasDate: Boolean(publishedTime || modifiedTime || $("time[datetime]").length),
    externalLinkCount,
  };
}

function clean(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

function cssEscape(value: string): string {
  return value.replace(/["\\]/g, "\\$&");
}
