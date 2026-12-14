import { parseHtmlPage, type ParsedPage } from "../parse/html";
import { isPathAllowed, parseRobots, type RobotsFile } from "./robots";
import { parseSitemap } from "./sitemap";
import { fetchText, isHtml, type FetchResult } from "./fetcher";
import { isSameOrigin, normalizeUrl, pageKey } from "../util/url";

export interface AuditedPage {
  url: string;
  key: string;
  finalUrl: string;
  status: number;
  headers: Record<string, string>;
  ttfbMs: number;
  totalMs: number;
  bytes: number;
  htmlBytes: number;
  contentType?: string;
  redirects: string[];
  html: string;
  parsed: ParsedPage;
}

export interface CrawlFailure {
  url: string;
  status: number;
  error?: string;
  referencedBy: string[];
  external: boolean;
}

export interface FieldDataResult {
  available: boolean;
  strategy?: "mobile" | "desktop";
  lcpMs?: number;
  cls?: number;
  inpMs?: number;
  performance?: number;
  source: string;
  reason?: string;
}

export interface SiteContext {
  startUrl: string;
  origin: string;
  hostname: string;
  robots: RobotsFile | null;
  robotsStatus: number;
  robotsUrl: string;
  robotsBlocked: string[];
  sitemaps: Array<{ url: string; status: number; type: string; count: number }>;
  sitemapUrls: string[];
  pages: AuditedPage[];
  failures: CrawlFailure[];
  blockedByRobots: Array<{ url: string; referencedBy: string[] }>;
  externalLinks: Array<{ href: string; foundOn: string[] }>;
  externalFailures: CrawlFailure[];
  llmsTxt: { url: string; status: number; bytes: number } | null;
  fieldData: FieldDataResult | null;
  networkOrigins: string[];
  crawlCoverage: number;
}

export interface CrawlOptions {
  url: string;
  maxPages?: number;
  allowPrivate?: boolean;
  checkExternal?: boolean;
  fieldData?: boolean;
  userAgent?: string;
  timeoutMs?: number;
  delayMs?: number;
}

export async function crawlSite(options: CrawlOptions): Promise<SiteContext> {
  const maxPages = Math.max(1, options.maxPages ?? 50);
  const startUrl = normalizeUrl(options.url);
  const start = new URL(startUrl);
  const origin = start.origin;
  const networkOrigins = new Set<string>([origin]);

  const robotsUrl = new URL("/robots.txt", origin).toString();
  const robotsFetch = await fetchText(robotsUrl, {
    allowPrivate: options.allowPrivate,
    timeoutMs: options.timeoutMs ?? 15000,
    userAgent: options.userAgent,
  });
  const robots =
    robotsFetch.status === 200 && robotsFetch.body
      ? parseRobots(robotsFetch.body)
      : null;

  const llmsUrl = new URL("/llms.txt", origin).toString();
  const llmsFetch = await fetchText(llmsUrl, {
    allowPrivate: options.allowPrivate,
    timeoutMs: options.timeoutMs ?? 15000,
    userAgent: options.userAgent,
  });

  const sitemapCandidates = new Set<string>(
    (robots?.sitemaps ?? []).map(safeNormalize).filter(Boolean) as string[],
  );
  sitemapCandidates.add(new URL("/sitemap.xml", origin).toString());

  const sitemaps: SiteContext["sitemaps"] = [];
  const sitemapUrls: string[] = [];
  const seenSitemaps = new Set<string>();

  async function readSitemap(url: string, depth: number): Promise<void> {
    if (depth > 2 || seenSitemaps.has(url) || seenSitemaps.size >= 8) return;
    seenSitemaps.add(url);
    const result = await fetchText(url, {
      allowPrivate: options.allowPrivate,
      timeoutMs: options.timeoutMs ?? 15000,
      userAgent: options.userAgent,
    });
    networkOrigins.add(new URL(url).origin);
    const parsed = result.status === 200 ? parseSitemap(result.body) : null;
    sitemaps.push({
      url,
      status: result.status,
      type: parsed?.type ?? (result.status === 200 ? "invalid" : "unreachable"),
      count: parsed ? parsed.urls.length + parsed.sitemaps.length : 0,
    });
    if (!parsed) return;
    for (const loc of parsed.urls) {
      try {
        const normalized = pageKey(loc.loc);
        if (isSameOrigin(normalized, startUrl)) sitemapUrls.push(normalized);
      } catch {
        // Invalid sitemap entries are ignored here; a dedicated rule can report them.
      }
    }
    for (const child of parsed.sitemaps) {
      if (isSameOrigin(child, startUrl)) {
        await readSitemap(child, depth + 1);
      }
    }
  }

  for (const candidate of sitemapCandidates) {
    if (isSameOrigin(candidate, startUrl)) await readSitemap(candidate, 0);
  }

  const pages: AuditedPage[] = [];
  const failures: CrawlFailure[] = [];
  const blockedByRobots: SiteContext["blockedByRobots"] = [];
  const externalMap = new Map<string, string[]>();
  const seen = new Set<string>();
  const queue: Array<{ url: string; referencedBy: string[] }> = [
    { url: startUrl, referencedBy: [] },
  ];
  for (const url of sitemapUrls) {
    if (!seen.has(pageKey(url))) {
      queue.push({ url, referencedBy: ["sitemap"] });
    }
  }

  const robotsAllows = (url: string): boolean => {
    if (!robots) return true;
    const parsed = new URL(url);
    if (!isSameOrigin(url, startUrl)) return false;
    return isPathAllowed(robots, "Googlebot", parsed.pathname + parsed.search);
  };

  let attempts = 0;
  const maxAttempts = Math.max(maxPages * 4, maxPages + 12);
  const crawlDelay = robots?.groups.find((group) => group.crawlDelay !== undefined)
    ?.crawlDelay;
  const delayMs = Math.max(
    0,
    options.delayMs ?? 100,
    Math.min(2000, (crawlDelay ?? 0) * 1000),
  );

  while (queue.length > 0 && pages.length < maxPages && attempts < maxAttempts) {
    const next = queue.shift()!;
    const key = pageKey(next.url);
    if (seen.has(key)) continue;
    seen.add(key);
    attempts += 1;

    if (!robotsAllows(next.url)) {
      blockedByRobots.push({ url: key, referencedBy: next.referencedBy });
      continue;
    }

    const result = await fetchText(key, {
      allowPrivate: options.allowPrivate,
      timeoutMs: options.timeoutMs ?? 15000,
      userAgent: options.userAgent,
    });
    networkOrigins.add(new URL(key).origin);
    if (delayMs > 0) await sleep(delayMs);

    if (result.status === 200 && isHtml(result)) {
      const parsed = parseHtmlPage(result.body, result.finalUrl);
      const page: AuditedPage = {
        url: key,
        key,
        finalUrl: pageKey(result.finalUrl),
        status: result.status,
        headers: result.headers,
        ttfbMs: result.ttfbMs,
        totalMs: result.totalMs,
        bytes: result.bytes,
        htmlBytes: Buffer.byteLength(result.body, "utf8"),
        contentType: result.contentType,
        redirects: result.redirects,
        html: result.body,
        parsed,
      };
      pages.push(page);

      for (const link of parsed.links) {
        if (link.internal) {
          const linkKey = safePageKey(link.href);
          if (!linkKey || seen.has(linkKey)) continue;
          const path = new URL(linkKey).pathname;
          if (isAssetPath(path)) {
            seen.add(linkKey);
            continue;
          }
          queue.push({ url: linkKey, referencedBy: [key] });
        } else {
          const existing = externalMap.get(link.href) ?? [];
          if (!existing.includes(key)) existing.push(key);
          externalMap.set(link.href, existing);
        }
      }
    } else {
      failures.push({
        url: key,
        status: result.status,
        error: result.error,
        referencedBy: next.referencedBy,
        external: false,
      });
    }
  }

  // Links discovered after the page budget is reached still need status checks,
  // otherwise broken-link findings would depend on crawl order.
  const linkChecks = new Set<string>();
  for (const page of pages) {
    for (const link of page.parsed.links) {
      if (link.internal) {
        const key = safePageKey(link.href);
        if (!key || seen.has(key) || isAssetPath(new URL(key).pathname)) continue;
        linkChecks.add(key);
      }
    }
  }
  for (const url of [...linkChecks].slice(0, Math.max(25, maxPages * 5))) {
    if (seen.has(url) || !robotsAllows(url)) continue;
    seen.add(url);
    const head = await fetchText(url, {
      method: "HEAD",
      allowPrivate: options.allowPrivate,
      timeoutMs: options.timeoutMs ?? 15000,
      userAgent: options.userAgent,
    });
    networkOrigins.add(new URL(url).origin);
    if (head.status === 405 || head.status === 501 || head.status === 0) {
      const get = await fetchText(url, {
        allowPrivate: options.allowPrivate,
        timeoutMs: options.timeoutMs ?? 15000,
        userAgent: options.userAgent,
      });
      if (get.status !== 200) {
        failures.push({
          url,
          status: get.status,
          error: get.error,
          referencedBy: pages
            .filter((page) => page.parsed.links.some((link) => safePageKey(link.href) === url))
            .map((page) => page.key),
          external: false,
        });
      }
    } else if (head.status !== 200) {
      failures.push({
        url,
        status: head.status,
        error: head.error,
        referencedBy: pages
          .filter((page) => page.parsed.links.some((link) => safePageKey(link.href) === url))
          .map((page) => page.key),
        external: false,
      });
    }
  }

  const externalFailures: CrawlFailure[] = [];
  if (options.checkExternal) {
    const externalUrls = [...externalMap.keys()].slice(0, 25);
    for (const url of externalUrls) {
      const head = await fetchText(url, {
        method: "HEAD",
        allowPrivate: options.allowPrivate,
        timeoutMs: options.timeoutMs ?? 15000,
        userAgent: options.userAgent,
      });
      networkOrigins.add(new URL(url).origin);
      if (head.status === 405 || head.status === 501) continue;
      if (head.status === 0 || head.status >= 400) {
        externalFailures.push({
          url,
          status: head.status,
          error: head.error,
          referencedBy: externalMap.get(url) ?? [],
          external: true,
        });
      }
    }
  }

  let fieldData: FieldDataResult | null = null;
  if (options.fieldData) {
    fieldData = await fetchFieldData(startUrl, options);
    networkOrigins.add("https://www.googleapis.com");
  }

  const discovered = new Set<string>([...sitemapUrls, ...pages.map((page) => page.key)]);
  const crawlCoverage = discovered.size > 0 ? pages.length / discovered.size : 0;

  return {
    startUrl,
    origin,
    hostname: start.hostname,
    robots,
    robotsStatus: robotsFetch.status,
    robotsUrl,
    robotsBlocked: [],
    sitemaps,
    sitemapUrls: [...new Set(sitemapUrls)],
    pages,
    failures,
    blockedByRobots,
    externalLinks: [...externalMap.entries()].map(([href, foundOn]) => ({
      href,
      foundOn,
    })),
    externalFailures,
    llmsTxt: {
      url: llmsUrl,
      status: llmsFetch.status,
      bytes: llmsFetch.bytes,
    },
    fieldData,
    networkOrigins: [...networkOrigins].sort(),
    crawlCoverage: Math.round(crawlCoverage * 100) / 100,
  };
}

function safeNormalize(input: string): string | null {
  try {
    return normalizeUrl(input);
  } catch {
    return null;
  }
}

function safePageKey(input: string): string | null {
  try {
    return pageKey(input);
  } catch {
    return null;
  }
}

function isAssetPath(pathname: string): boolean {
  return /\.(?:png|jpe?g|gif|webp|avif|svg|ico|css|js|mjs|pdf|zip|gz|mp4|mp3|woff2?|ttf|otf|xml|txt|json)$/i.test(
    pathname,
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchFieldData(
  url: string,
  options: CrawlOptions,
): Promise<FieldDataResult> {
  const endpoint = new URL(
    "https://www.googleapis.com/pagespeedonline/v5/runPagespeed",
  );
  endpoint.searchParams.set("url", url);
  endpoint.searchParams.set("strategy", "mobile");
  endpoint.searchParams.append("category", "performance");
  try {
    const response = await fetch(endpoint, {
      signal: AbortSignal.timeout(Math.max(30000, options.timeoutMs ?? 15000)),
      headers: { "user-agent": options.userAgent ?? "AnotherSEO/0.1" },
    });
    if (!response.ok) {
      return {
        available: false,
        source: "pagespeed-insights",
        reason: `PSI returned HTTP ${response.status}`,
      };
    }
    const data = (await response.json()) as {
      lighthouseResult?: {
        categories?: { performance?: { score?: number } };
        audits?: Record<string, { numericValue?: number }>;
      };
      loadingExperience?: {
        metrics?: Record<string, { percentile?: number }>;
      };
    };
    const audits = data.lighthouseResult?.audits ?? {};
    return {
      available: true,
      source: "pagespeed-insights",
      strategy: "mobile",
      lcpMs:
        data.loadingExperience?.metrics?.LARGEST_CONTENTFUL_PAINT_MS?.percentile ??
        audits["largest-contentful-paint"]?.numericValue,
      cls:
        data.loadingExperience?.metrics?.CUMULATIVE_LAYOUT_SHIFT_SCORE?.percentile ??
        audits["cumulative-layout-shift"]?.numericValue,
      inpMs: data.loadingExperience?.metrics?.INTERACTION_TO_NEXT_PAINT?.percentile,
      performance: data.lighthouseResult?.categories?.performance?.score,
    };
  } catch (error) {
    return {
      available: false,
      source: "pagespeed-insights",
      reason: error instanceof Error ? error.message : String(error),
    };
  }
}
