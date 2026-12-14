import type { AuditedPage, SiteContext } from "../crawl/crawler";
import { pageKey } from "../util/url";
import { isPathAllowed } from "../crawl/robots";
import type { RuleContext, RuleDefinition } from "./types";
import {
  fail,
  notApplicable,
  pass,
  unknown,
  warn,
} from "./types";

function fix(
  summary: string,
  steps: string[],
  owner: RuleDefinition["fix"]["owner"],
): RuleDefinition["fix"] {
  return { summary, steps, owner };
}

function verify(method: string, expected: string): RuleDefinition["verify"] {
  return { method, expected };
}

function schemaNodes(page: AuditedPage): Record<string, unknown>[] {
  const nodes: Record<string, unknown>[] = [];
  const walk = (value: unknown): void => {
    if (Array.isArray(value)) {
      value.forEach(walk);
      return;
    }
    if (!value || typeof value !== "object") return;
    const record = value as Record<string, unknown>;
    nodes.push(record);
    if (record["@graph"]) walk(record["@graph"]);
  };
  page.parsed.jsonLd.forEach(walk);
  return nodes;
}

function schemaTypes(page: AuditedPage): string[] {
  return schemaNodes(page).flatMap((node) => {
    const type = node["@type"];
    if (typeof type === "string") return [type];
    if (Array.isArray(type)) return type.filter((item): item is string => typeof item === "string");
    return [];
  });
}

function hasSchemaType(page: AuditedPage, types: string[]): boolean {
  const found = schemaTypes(page);
  return types.some((type) => found.includes(type));
}

function hasResolvedLinkTo(
  site: SiteContext,
  pattern: RegExp,
): { found: boolean; target?: string } {
  const targets = new Set(site.pages.map((page) => pageKey(page.url)));
  for (const page of site.pages) {
    for (const link of page.parsed.links) {
      if (!link.internal) continue;
      if (!pattern.test(link.href) && !pattern.test(link.text)) continue;
      try {
        if (targets.has(pageKey(link.href))) {
          return { found: true, target: link.href };
        }
      } catch {
        // ignore malformed links
      }
    }
  }
  return { found: false };
}

function blockingHeadScripts(html: string): number {
  const head = /<head[\s>][\s\S]*?<\/head>/i.exec(html)?.[0] ?? "";
  const scripts = head.match(/<script\b[^>]*\bsrc=[^>]*>/gi) ?? [];
  return scripts.filter(
    (tag) => !/\b(?:async|defer)\b/i.test(tag) && !/type=["']module["']/i.test(tag),
  ).length;
}

function ctaPresent(page: AuditedPage): boolean {
  const action =
    /(start|get started|try|book|buy|subscribe|contact|talk to|request|download|sign up|free trial|demo|quote|call)/i;
  const buttons = page.html.match(/<button\b[^>]*>([\s\S]*?)<\/button>/gi) ?? [];
  for (const button of buttons) {
    const text = button.replace(/<[^>]+>/g, " ");
    if (action.test(text)) return true;
  }
  return page.parsed.links.some(
    (link) => !link.internal || action.test(link.text),
  ) && page.parsed.links.some((link) => action.test(link.text));
}

function trustSignal(page: AuditedPage): boolean {
  return /(testimonial|case study|customer|trusted by|guarantee|review|rating|award|featured in)/i.test(
    page.parsed.text,
  );
}

function normalizeTitle(value: string | undefined): string {
  return (value ?? "").toLowerCase().replace(/\s+/g, " ").trim();
}

function shingles(text: string, size = 6): Set<string> {
  const words = text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .split(/\s+/)
    .filter(Boolean);
  const result = new Set<string>();
  for (let index = 0; index <= words.length - size; index += 1) {
    result.add(words.slice(index, index + size).join(" "));
  }
  return result;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0;
  let intersection = 0;
  for (const value of a) if (b.has(value)) intersection += 1;
  return intersection / (a.size + b.size - intersection);
}

function hasLinkMatching(page: AuditedPage, pattern: RegExp): boolean {
  return page.parsed.links.some(
    (link) => pattern.test(link.href) || pattern.test(link.text),
  );
}

const AI_BOTS = ["gptbot", "claudebot", "perplexitybot", "google-extended"];

export const RULES: RuleDefinition[] = [
  // ── Structure ────────────────────────────────────────────────────────────
  {
    id: "ST-001",
    title: "No server errors during the crawl",
    pillar: "structure",
    scope: "site",
    weight: 2,
    severity: "critical",
    confidence: 0.99,
    whyItMatters:
      "5xx responses waste crawl budget, hide content from search engines and break the paths users and agents follow.",
    fix: fix(
      "Find and fix the server-side cause of every 5xx response.",
      [
        "Group 5xx responses by route and application stack.",
        "Reproduce each failure in staging and inspect server logs.",
        "Add monitoring and an alert threshold for 5xx rates.",
      ],
      "developer",
    ),
    verify: verify(
      "Re-crawl the affected routes and confirm every response is below 500.",
      "No 5xx responses in two consecutive crawls.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/http-network-errors"],
    tags: ["status", "server", "availability"],
    since: "0.1.0",
    evaluate(ctx) {
      const broken = ctx.site.failures.filter((item) => item.status >= 500);
      if (!broken.length) return pass({ checked: ctx.site.pages.length });
      return fail(
        `${broken.length} URL(s) returned a server error.`,
        { count: broken.length, urls: broken.slice(0, 20) },
        String(broken.length),
      );
    },
  },
  {
    id: "ST-002",
    title: "Site is served over HTTPS",
    pillar: "structure",
    scope: "site",
    weight: 2,
    severity: "high",
    confidence: 1,
    whyItMatters:
      "HTTPS is a baseline trust and security signal. Mixed or plain-HTTP delivery weakens browser trust and can lose referral data.",
    fix: fix(
      "Serve every URL over HTTPS and redirect HTTP to the canonical HTTPS origin.",
      [
        "Install a valid certificate on every hostname in the canonical set.",
        "301 redirect HTTP and non-canonical hosts to the HTTPS canonical host.",
        "Update internal links, sitemaps and canonicals to HTTPS.",
      ],
      "developer",
    ),
    verify: verify(
      "Request the HTTP origin and every hostname variant.",
      "Each request ends on the HTTPS canonical origin with a 200 response.",
    ),
    references: ["https://developers.google.com/search/docs/appearance/security-hosts"],
    tags: ["https", "security", "canonical"],
    since: "0.1.0",
    evaluate(ctx) {
      if (
        ctx.site.hostname === "localhost" ||
        /^(?:127\.|10\.|192\.168\.|172\.(?:1[6-9]|2\d|3[01])\.)/.test(
          ctx.site.hostname,
        )
      ) {
        return notApplicable("Local development origin.");
      }
      return ctx.origin.startsWith("https://")
        ? pass({ origin: ctx.origin })
        : fail("The audited origin is HTTP.", { origin: ctx.origin });
    },
  },
  {
    id: "ST-003",
    title: "robots.txt is reachable and readable",
    pillar: "structure",
    scope: "site",
    weight: 2,
    severity: "medium",
    confidence: 0.98,
    whyItMatters:
      "robots.txt is the first control that crawlers read. A missing or broken file can expose private paths or confuse crawler directives.",
    fix: fix(
      "Publish a valid robots.txt at the origin root.",
      [
        "Return 200 with text/plain at /robots.txt.",
        "Declare the sitemap location.",
        "Review disallow rules affordably and test them with the live URL.",
      ],
      "developer",
    ),
    verify: verify(
      "Fetch /robots.txt and parse it.",
      "HTTP 200, parseable groups and the intended sitemap URL.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/robots/intro"],
    tags: ["robots", "crawl"],
    since: "0.1.0",
    evaluate(ctx) {
      if (ctx.site.robotsStatus !== 200) {
        return fail(`robots.txt returned HTTP ${ctx.site.robotsStatus}.`, {
          status: ctx.site.robotsStatus,
          url: ctx.site.robotsUrl,
        });
      }
      if (!ctx.site.robots || ctx.site.robots.groups.length === 0) {
        return warn("robots.txt is reachable but contains no user-agent groups.", {
          url: ctx.site.robotsUrl,
        });
      }
      return pass({ groups: ctx.site.robots.groups.length });
    },
  },
  {
    id: "ST-004",
    title: "A valid XML sitemap is declared",
    pillar: "structure",
    scope: "site",
    weight: 2,
    severity: "high",
    confidence: 0.98,
    whyItMatters:
      "A sitemap gives crawlers a canonical list of URLs and accelerates discovery of new or updated pages.",
    fix: fix(
      "Publish and declare a valid XML sitemap.",
      [
        "Generate a sitemap containing only canonical, indexable URLs.",
        "Reference it from robots.txt and submit it in Search Console.",
        "Remove non-200, noindex and redirected URLs.",
      ],
      "developer",
    ),
    verify: verify(
      "Fetch the sitemap and parse every entry.",
      "HTTP 200, valid XML, and every URL returns 200 and is indexable.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview"],
    tags: ["sitemap", "crawl"],
    since: "0.1.0",
    evaluate(ctx) {
      const valid = ctx.site.sitemaps.find(
        (item) =>
          item.status === 200 &&
          (item.type === "urlset" || item.type === "sitemapindex") &&
          item.count > 0,
      );
      if (!valid) {
        return fail("No valid XML sitemap was found.", {
          sitemaps: ctx.site.sitemaps,
        });
      }
      return pass({ url: valid.url, type: valid.type, count: valid.count });
    },
  },
  {
    id: "ST-005",
    title: "Canonical points to the page itself",
    pillar: "structure",
    scope: "page",
    weight: 2,
    severity: "high",
    confidence: 0.97,
    whyItMatters:
      "A self-referencing canonical consolidates signals on the intended URL and prevents duplicate versions from competing.",
    fix: fix(
      "Declare one absolute, self-referencing canonical per indexable page.",
      [
        "Use the preferred protocol, host and path.",
        "Remove conflicting canonical declarations from templates and components.",
        "Verify the canonical target returns 200 and is indexable.",
      ],
      "developer",
    ),
    verify: verify(
      "Compare each page's canonical with its normalized URL.",
      "Every indexable page has exactly one self-referencing canonical that returns 200.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"],
    tags: ["canonical", "indexation"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      if (!page.parsed.canonical) {
        return fail("No canonical link element.", { page: page.url });
      }
      try {
        if (pageKey(page.parsed.canonical) !== pageKey(page.url)) {
          return fail(
            "Canonical points to a different URL.",
            { page: page.url, canonical: page.parsed.canonical },
            page.parsed.canonical,
          );
        }
      } catch {
        return fail("Canonical is not a valid absolute URL.", {
          page: page.url,
          canonical: page.parsed.canonical,
        });
      }
      return pass({ canonical: page.parsed.canonical });
    },
  },
  {
    id: "ST-006",
    title: "Page is indexable",
    pillar: "structure",
    scope: "page",
    weight: 1,
    severity: "high",
    confidence: 0.99,
    whyItMatters:
      "A noindex page cannot rank or be cited, even when it is linked and useful.",
    fix: fix(
      "Remove noindex from pages that should appear in search.",
      [
        "Confirm the page's role in the funnel.",
        "Remove noindex from the robots meta tag or X-Robots-Tag header.",
        "Request validation after deployment.",
      ],
      "developer",
    ),
    verify: verify(
      "Fetch the URL and inspect robots directives.",
      "No noindex directive on pages intended for search.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/block-indexing"],
    tags: ["noindex", "indexation"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      return page.parsed.hasNoindex
        ? fail("Page declares noindex.", {
            page: page.url,
            robots: page.parsed.robotsMeta,
          })
        : pass({ robots: page.parsed.robotsMeta ?? "indexable" });
    },
  },
  {
    id: "ST-007",
    title: "Title is present and well sized",
    pillar: "structure",
    scope: "page",
    weight: 2,
    severity: "high",
    confidence: 1,
    whyItMatters:
      "The title is the strongest on-page relevance signal and the headline users see in search results.",
    fix: fix(
      "Write a unique title that names the page and its value.",
      [
        "Front-load the primary topic.",
        "Keep the rendered title roughly 10–65 characters.",
        "Avoid boilerplate-only or duplicate titles.",
      ],
      "content",
    ),
    verify: verify(
      "Extract the title element and render the page in a browser.",
      "One clear title, unique across the site, within the display limit.",
    ),
    references: ["https://developers.google.com/search/docs/appearance/title-link"],
    tags: ["title", "on-page"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      const title = page.parsed.title?.trim() ?? "";
      if (!title) return fail("Title is missing.", { page: page.url });
      if (title.length < 10) {
        return fail("Title is too short to describe the page.", {
          page: page.url,
          title,
          length: title.length,
        });
      }
      if (title.length > 65) {
        return warn("Title may be truncated in search results.", {
          page: page.url,
          title,
          length: title.length,
        });
      }
      return pass({ title, length: title.length });
    },
  },
  {
    id: "ST-008",
    title: "Titles are unique across the site",
    pillar: "structure",
    scope: "site",
    weight: 1,
    severity: "medium",
    confidence: 0.95,
    whyItMatters:
      "Duplicate titles make it harder for search engines and people to distinguish pages and can indicate templating defects.",
    fix: fix(
      "Give every indexable page a distinct title.",
      [
        "Group pages by normalized title.",
        "Rewrite duplicates around the page's specific topic.",
        "Remove or canonicalise pages that should not stand alone.",
      ],
      "content",
    ),
    verify: verify(
      "Group audited pages by title.",
      "No duplicate title group contains more than one indexable page.",
    ),
    references: ["https://developers.google.com/search/docs/appearance/title-link"],
    tags: ["title", "duplication"],
    since: "0.1.0",
    evaluate(ctx) {
      if (ctx.pages.length < 2) return notApplicable("Needs at least two pages.");
      const groups = new Map<string, string[]>();
      for (const page of ctx.pages) {
        const key = normalizeTitle(page.parsed.title);
        if (!key) continue;
        groups.set(key, [...(groups.get(key) ?? []), page.url]);
      }
      const duplicates = [...groups.entries()].filter(([, urls]) => urls.length > 1);
      if (!duplicates.length) return pass({ titles: groups.size });
      return fail(
        `${duplicates.length} duplicate title group(s).`,
        {
          groups: duplicates.slice(0, 10).map(([title, urls]) => ({ title, urls })),
        },
        String(duplicates.length),
      );
    },
  },
  {
    id: "ST-009",
    title: "Meta description is present and useful",
    pillar: "structure",
    scope: "page",
    weight: 2,
    severity: "medium",
    confidence: 0.98,
    whyItMatters:
      "A useful description improves click-through and gives search systems a concise summary of the page.",
    fix: fix(
      "Write a specific meta description for every important page.",
      [
        "State the page's promise and audience in one or two sentences.",
        "Keep it roughly 50–160 characters.",
        "Do not duplicate boilerplate across pages.",
      ],
      "content",
    ),
    verify: verify(
      "Extract the description meta tag.",
      "Unique, specific description between 50 and 160 characters.",
    ),
    references: ["https://developers.google.com/search/docs/appearance/snippet"],
    tags: ["meta-description", "on-page"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      const description = page.parsed.metaDescription?.trim() ?? "";
      if (!description) {
        return fail("Meta description is missing.", { page: page.url });
      }
      if (description.length < 50) {
        return warn("Meta description is short.", {
          page: page.url,
          description,
          length: description.length,
        });
      }
      if (description.length > 160) {
        return warn("Meta description may be truncated.", {
          page: page.url,
          description,
          length: description.length,
        });
      }
      return pass({ description, length: description.length });
    },
  },
  {
    id: "ST-010",
    title: "Page has exactly one H1",
    pillar: "structure",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.99,
    whyItMatters:
      "A single H1 gives the page one clear topic and helps assistive technology and extractive systems understand the document.",
    fix: fix(
      "Use one H1 that states the page's primary topic.",
      [
        "Keep a single H1 per page.",
        "Use H2 and H3 for sections, not for visual styling.",
        "Remove H1s from reusable components used more than once.",
      ],
      "developer",
    ),
    verify: verify(
      "Count H1 elements in the rendered DOM.",
      "Exactly one H1 containing the page's primary topic.",
    ),
    references: ["https://developers.google.com/search/docs/appearance/headings"],
    tags: ["headings", "accessibility"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      if (page.parsed.h1.length === 1) return pass({ h1: page.parsed.h1[0] });
      if (page.parsed.h1.length === 0) {
        return fail("H1 is missing.", { page: page.url });
      }
      return fail("Multiple H1 elements.", {
        page: page.url,
        count: page.parsed.h1.length,
        h1: page.parsed.h1,
      });
    },
  },
  {
    id: "ST-011",
    title: "Page links to related internal pages",
    pillar: "structure",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.96,
    whyItMatters:
      "Internal links spread authority, help crawlers discover pages and create paths for users and agents to continue.",
    fix: fix(
      "Add at least two useful internal links to each indexable page.",
      [
        "Link to the parent hub and the next logical step.",
        "Use descriptive anchor text.",
        "Avoid linking only to the homepage from every page.",
      ],
      "content",
    ),
    verify: verify(
      "Count internal anchors in the rendered page.",
      "At least two followable internal links to relevant pages.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/links-crawlable"],
    tags: ["internal-links", "architecture"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      const internal = page.parsed.links.filter((link) => link.internal && !link.nofollow);
      if (internal.length >= 2) return pass({ internal: internal.length });
      return fail("Fewer than two followable internal links.", {
        page: page.url,
        internal: internal.length,
      });
    },
  },
  {
    id: "ST-012",
    title: "URL is clean and stable",
    pillar: "structure",
    scope: "page",
    weight: 1,
    severity: "low",
    confidence: 0.9,
    whyItMatters:
      "Readable, lowercase URLs are easier to share, less likely to fracture into duplicates and clearer in reports.",
    fix: fix(
      "Use short, lowercase, hyphenated paths without spaces or underscores.",
      [
        "Normalise path casing and separators.",
        "301 redirect old variants to the canonical path.",
        "Keep query strings for state, not for content identity.",
      ],
      "developer",
    ),
    verify: verify(
      "Inspect every canonical path.",
      "Lowercase, hyphenated, no spaces, underscores or duplicated slashes.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/url-structure"],
    tags: ["url", "canonical"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      const path = new URL(page.url).pathname;
      const issues: string[] = [];
      if (/[A-Z]/.test(path)) issues.push("uppercase");
      if (/[_\s]/.test(path)) issues.push("underscore-or-space");
      if (/\/{2,}/.test(path)) issues.push("duplicate-slash");
      if (issues.length === 0) return pass({ path });
      return warn(`URL contains ${issues.join(", ")}.`, {
        page: page.url,
        path,
        issues,
      });
    },
  },
  {
    id: "ST-013",
    title: "No broken internal links",
    pillar: "structure",
    scope: "site",
    weight: 3,
    severity: "high",
    confidence: 0.99,
    whyItMatters:
      "Broken internal links waste crawl paths, frustrate users and leak authority to dead ends.",
    fix: fix(
      "Repair or remove every internal link that does not resolve to a 200 page.",
      [
        "Map each broken target to its current equivalent.",
        "Update links or add a permanent redirect.",
        "Add a link checker to CI or the release checklist.",
      ],
      "developer",
    ),
    verify: verify(
      "Re-crawl all internal links.",
      "Every internal link resolves to a 200 response without a redirect chain.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/links-crawlable"],
    tags: ["broken-links", "internal-links"],
    since: "0.1.0",
    evaluate(ctx) {
      const broken = ctx.site.failures.filter(
        (item) => !item.external && (item.status === 0 || item.status >= 400),
      );
      if (!broken.length) return pass({ checked: ctx.site.pages.length });
      return fail(
        `${broken.length} internal URL(s) did not resolve successfully.`,
        {
          count: broken.length,
          broken: broken.slice(0, 25).map((item) => ({
            url: item.url,
            status: item.status,
            referencedBy: item.referencedBy.slice(0, 5),
          })),
        },
        String(broken.length),
      );
    },
  },
  {
    id: "ST-014",
    title: "Sitemap URLs are indexable",
    pillar: "structure",
    scope: "site",
    weight: 1,
    severity: "medium",
    confidence: 0.94,
    whyItMatters:
      "Sitemaps should contain only canonical, indexable URLs; otherwise crawl signals and reporting are diluted.",
    fix: fix(
      "Remove noindex and non-canonical URLs from the sitemap.",
      [
        "Filter sitemap generation by indexability.",
        "Exclude parameter, preview and duplicate URLs.",
        "Regenerate the sitemap after content changes.",
      ],
      "developer",
    ),
    verify: verify(
      "Sample sitemap URLs and inspect robots directives.",
      "Every sampled sitemap URL is indexable and canonical.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap"],
    tags: ["sitemap", "indexation"],
    since: "0.1.0",
    evaluate(ctx) {
      if (!ctx.site.sitemapUrls.length) {
        return unknown("No sitemap URLs were available to verify.");
      }
      const keys = new Set(ctx.site.sitemapUrls.map((url) => pageKey(url)));
      const audited = ctx.pages.filter((page) => keys.has(pageKey(page.url)));
      if (!audited.length) return unknown("No sitemap URL was audited.");
      const blocked = audited.filter((page) => page.parsed.hasNoindex);
      if (blocked.length) {
        return fail(
          `${blocked.length} sitemap URL(s) are noindex.`,
          { urls: blocked.map((page) => page.url) },
          String(blocked.length),
        );
      }
      return pass({ audited: audited.length });
    },
  },
  {
    id: "ST-015",
    title: "Page declares a mobile viewport",
    pillar: "structure",
    scope: "page",
    weight: 1,
    severity: "high",
    confidence: 1,
    whyItMatters:
      "Without a viewport declaration, mobile browsers render a desktop layout and the page fails basic mobile usability.",
    fix: fix(
      "Add a responsive viewport meta tag to the document head.",
      [
        'Use `<meta name="viewport" content="width=device-width, initial-scale=1">`.',
        "Do not disable zoom.",
        "Verify the layout at 320px and 390px widths.",
      ],
      "developer",
    ),
    verify: verify(
      "Inspect the head element and render at mobile width.",
      "Viewport meta present and content remains usable without horizontal scrolling.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/mobile/mobile-sites-mobile-first-indexing"],
    tags: ["mobile", "viewport"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      return page.parsed.hasViewport
        ? pass()
        : fail("Viewport meta is missing.", { page: page.url });
    },
  },

  // ── Experience ───────────────────────────────────────────────────────────
  {
    id: "EX-001",
    title: "Server responds quickly",
    pillar: "experience",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.8,
    whyItMatters:
      "Time to first byte is the floor for every other performance metric and affects crawl efficiency.",
    fix: fix(
      "Reduce server response time for the audited route.",
      [
        "Measure the route with and without cache.",
        "Cache rendered HTML or expensive queries where safe.",
        "Move origin closer to the main audience or add a CDN.",
      ],
      "developer",
    ),
    verify: verify(
      "Measure TTFB from the target region on three runs.",
      "Median TTFB under 800 ms.",
    ),
    references: ["https://web.dev/articles/ttfb"],
    tags: ["performance", "ttfb"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      return page.ttfbMs <= 800
        ? pass({ ttfbMs: page.ttfbMs })
        : warn("Slow server response.", { page: page.url, ttfbMs: page.ttfbMs });
    },
  },
  {
    id: "EX-002",
    title: "HTML document stays within a reasonable size",
    pillar: "experience",
    scope: "page",
    weight: 1,
    severity: "low",
    confidence: 0.9,
    whyItMatters:
      "Oversized HTML delays parsing and often signals inline assets or content that should be split or cached.",
    fix: fix(
      "Reduce HTML weight and move embedded assets to cacheable files.",
      [
        "Remove unused inline CSS and JavaScript.",
        "Paginate or lazy-load long lists.",
        "Compress HTML at the edge.",
      ],
      "developer",
    ),
    verify: verify(
      "Measure the uncompressed and compressed HTML response.",
      "HTML under 100 KB uncompressed.",
    ),
    references: ["https://web.dev/articles/optimize-long-tasks"],
    tags: ["performance", "html"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      return page.htmlBytes <= 100 * 1024
        ? pass({ bytes: page.htmlBytes })
        : warn("HTML is larger than 100 KB.", {
            page: page.url,
            bytes: page.htmlBytes,
          });
    },
  },
  {
    id: "EX-003",
    title: "Images reserve layout space",
    pillar: "experience",
    scope: "page",
    weight: 2,
    severity: "high",
    confidence: 0.97,
    whyItMatters:
      "Images without width and height cause layout shifts, which hurt reading and count against visual stability.",
    fix: fix(
      "Set explicit dimensions or aspect ratios on every image.",
      [
        "Add width and height attributes that match the intrinsic ratio.",
        "Use CSS aspect-ratio for responsive media.",
        "Audit images injected by CMS components.",
      ],
      "developer",
    ),
    verify: verify(
      "Inspect image elements and measure CLS.",
      "Every image reserves space; CLS below 0.1.",
    ),
    references: ["https://web.dev/articles/cls"],
    tags: ["images", "cls"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      if (!page.parsed.images.length) return notApplicable("No images on the page.");
      const missing = page.parsed.images.filter(
        (image) => !image.width || !image.height,
      );
      if (!missing.length) return pass({ images: page.parsed.images.length });
      return fail(`${missing.length} image(s) lack dimensions.`, {
        page: page.url,
        images: missing.slice(0, 10).map((image) => image.src),
      });
    },
  },
  {
    id: "EX-004",
    title: "Images have alternative text",
    pillar: "experience",
    scope: "page",
    weight: 2,
    severity: "medium",
    confidence: 0.98,
    whyItMatters:
      "Alt text makes images understandable to screen readers and to systems that cannot see the image.",
    fix: fix(
      "Add meaningful alt text, or an empty alt for decorative images.",
      [
        "Describe the image's purpose, not its appearance.",
        "Use alt=\"\" for purely decorative images.",
        "Avoid keyword stuffing and filenames as descriptions.",
      ],
      "content",
    ),
    verify: verify(
      "Inspect every image element.",
      "Every informative image has descriptive alt text; decorative images use empty alt.",
    ),
    references: ["https://web.dev/articles/image-alt-text"],
    tags: ["accessibility", "images"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      if (!page.parsed.images.length) return notApplicable("No images on the page.");
      const missing = page.parsed.images.filter((image) => !image.hasAlt);
      if (!missing.length) return pass({ images: page.parsed.images.length });
      return fail(`${missing.length} image(s) lack alt text.`, {
        page: page.url,
        images: missing.slice(0, 10).map((image) => image.src),
      });
    },
  },
  {
    id: "EX-005",
    title: "Head scripts do not block rendering",
    pillar: "experience",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.85,
    whyItMatters:
      "Synchronous scripts in the head delay first paint and keep users and crawlers waiting on code they may not need.",
    fix: fix(
      "Defer non-critical scripts and remove blocking third parties from the head.",
      [
        "Add async or defer to non-critical tags.",
        "Move tags to the end of body or a tag manager after consent.",
        "Remove unused scripts and preconnect critical origins.",
      ],
      "developer",
    ),
    verify: verify(
      "Inspect the head and measure LCP.",
      "No synchronous third-party scripts in the head; LCP under 2.5 s.",
    ),
    references: ["https://web.dev/articles/render-blocking-resources"],
    tags: ["javascript", "performance"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      const blocking = blockingHeadScripts(page.html);
      return blocking === 0
        ? pass()
        : warn(`${blocking} blocking script(s) in the head.`, {
            page: page.url,
            blocking,
          });
    },
  },
  {
    id: "EX-006",
    title: "Form controls have labels",
    pillar: "experience",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.94,
    whyItMatters:
      "Labels make forms usable with assistive technology and reduce input errors in conversion flows.",
    fix: fix(
      "Associate a visible label with every form control.",
      [
        "Use label[for] or wrap the control in a label.",
        "Keep labels visible, not placeholder-only.",
        "Add accessible names for icon-only controls.",
      ],
      "designer",
    ),
    verify: verify(
      "Navigate the form with a keyboard and screen reader.",
      "Every control announces a clear label and purpose.",
    ),
    references: ["https://web.dev/articles/accessible-forms"],
    tags: ["forms", "accessibility", "conversion"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      if (!page.parsed.forms.length) return notApplicable("No forms on the page.");
      const unlabeled = page.parsed.forms.filter(
        (form) => form.labels.length < form.inputs,
      );
      return unlabeled.length === 0
        ? pass({ forms: page.parsed.forms.length })
        : fail(`${unlabeled.length} form(s) have unlabeled controls.`, {
            page: page.url,
            forms: unlabeled.map((form) => ({
              inputs: form.inputs,
              labels: form.labels,
            })),
          });
    },
  },
  {
    id: "EX-007",
    title: "Page exposes a main landmark",
    pillar: "experience",
    scope: "page",
    weight: 1,
    severity: "low",
    confidence: 0.96,
    whyItMatters:
      "A main landmark lets keyboard and screen-reader users skip navigation and reach the content directly.",
    fix: fix(
      "Wrap the primary content in a main element.",
      [
        "Use one main element per page.",
        "Keep navigation, headers and footers outside main.",
        "Do not put main inside another landmark.",
      ],
      "developer",
    ),
    verify: verify(
      "Inspect the accessibility tree.",
      "The page exposes exactly one main landmark containing the primary content.",
    ),
    references: ["https://web.dev/articles/use-landmarks"],
    tags: ["accessibility", "semantics"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      return /<main\b/i.test(page.html)
        ? pass()
        : fail("No main landmark.", { page: page.url });
    },
  },
  {
    id: "EX-008",
    title: "Core Web Vitals field data is good",
    pillar: "experience",
    scope: "page",
    weight: 3,
    severity: "high",
    confidence: 0.9,
    whyItMatters:
      "Field data reflects real users. Lab-only optimisation can miss the interaction and layout problems users actually experience.",
    fix: fix(
      "Measure and improve Core Web Vitals using real-user data.",
      [
        "Enable CrUX or a RUM tool for the page group.",
        "Fix the worst LCP element, layout shifts and long interactions.",
        "Re-measure after 28 days of traffic.",
      ],
      "developer",
    ),
    verify: verify(
      "Read the CrUX/PSI field data for mobile.",
      "LCP ≤ 2.5 s, CLS ≤ 0.1 and INP ≤ 200 ms at the 75th percentile.",
    ),
    references: ["https://web.dev/articles/vitals", "https://developer.chrome.com/docs/crux/"],
    tags: ["core-web-vitals", "field-data"],
    since: "0.1.0",
    evaluate(ctx) {
      const field = ctx.site.fieldData;
      if (!field?.available) {
        return unknown(
          "Core Web Vitals field data was not enabled (--field-data) or was unavailable.",
        );
      }
      const lcp = field.lcpMs;
      const cls = field.cls;
      if (lcp === undefined && cls === undefined) {
        return unknown("Field data did not include LCP or CLS.");
      }
      const good =
        (lcp === undefined || lcp <= 2500) &&
        (cls === undefined || cls <= 0.1) &&
        (field.inpMs === undefined || field.inpMs <= 200);
      return good
        ? pass({ lcpMs: lcp, cls })
        : fail("Field metrics exceed the good threshold.", {
            page: ctx.page!.url,
            lcpMs: lcp,
            cls,
            inpMs: field.inpMs,
          });
    },
  },
  {
    id: "EX-009",
    title: "No intrusive interstitial patterns",
    pillar: "experience",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.7,
    whyItMatters:
      "Full-screen interstitials obscure content, frustrate users and can be treated as a negative page experience signal.",
    fix: fix(
      "Replace intrusive overlays with unobtrusive banners or inline prompts.",
      [
        "Remove full-screen modals that block content on entry.",
        "Use a small banner for consent or announcements.",
        "Test the mobile first visit.",
      ],
      "designer",
    ),
    verify: verify(
      "Load the page on a mobile viewport with a cold cache.",
      "Content is readable without dismissing an overlay.",
    ),
    references: ["https://developers.google.com/search/docs/appearance/page-experience"],
    tags: ["interstitials", "mobile"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      const intrusive =
        /class=["'][^"']*(?:interstitial|fullscreen-modal|newsletter-popup|exit-intent)[^"']*["']/i.test(
          page.html,
        );
      return intrusive
        ? warn("Possible intrusive overlay markup detected.", { page: page.url })
        : pass();
    },
  },

  // ── Authority ────────────────────────────────────────────────────────────
  {
    id: "AU-001",
    title: "Content exposes author or byline signals",
    pillar: "authority",
    scope: "site",
    weight: 2,
    severity: "high",
    confidence: 0.9,
    whyItMatters:
      "Named authors with verifiable expertise help both people and search systems judge who is responsible for the content.",
    fix: fix(
      "Add a real author byline and author page to editorial content.",
      [
        "Show the author's name and role on the page.",
        "Link to a profile with credentials and other work.",
        "Add Person schema with sameAs profiles.",
      ],
      "content",
    ),
    verify: verify(
      "Inspect editorial templates.",
      "Every editorial page shows a named author linked to a real profile.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["e-e-a-t", "author"],
    since: "0.1.0",
    evaluate(ctx) {
      const withAuthor = ctx.pages.filter(
        (page) => page.parsed.author || page.parsed.hasAuthorLink,
      );
      return withAuthor.length > 0
        ? pass({ pages: withAuthor.length })
        : fail("No author or byline signal found.", {
            pages: ctx.pages.length,
          });
    },
  },
  {
    id: "AU-002",
    title: "An about page is linked from the site",
    pillar: "authority",
    scope: "site",
    weight: 2,
    severity: "medium",
    confidence: 0.93,
    whyItMatters:
      "An about page explains who is behind the site and gives trust signals a place to live.",
    fix: fix(
      "Publish an about page and link it from the primary navigation and footer.",
      [
        "Explain the team, mission and experience.",
        "Link to author profiles and contact details.",
        "Keep the page current.",
      ],
      "content",
    ),
    verify: verify(
      "Follow the about link from the homepage.",
      "The link resolves to a 200 about page with substantive trust information.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["trust", "about"],
    since: "0.1.0",
    evaluate(ctx) {
      const result = hasResolvedLinkTo(ctx.site, /about/i);
      return result.found
        ? pass({ target: result.target })
        : fail("No working about-page link found.", {
            pages: ctx.pages.length,
          });
    },
  },
  {
    id: "AU-003",
    title: "A contact path is linked from the site",
    pillar: "authority",
    scope: "site",
    weight: 2,
    severity: "medium",
    confidence: 0.92,
    whyItMatters:
      "A reachable contact path is a basic trust signal and supports entity verification.",
    fix: fix(
      "Publish a contact page with a working form or address and link it sitewide.",
      [
        "Include a real support or business contact method.",
        "Link it from the footer and relevant conversion pages.",
        "Keep response expectations clear.",
      ],
      "content",
    ),
    verify: verify(
      "Follow the contact link and submit a test message.",
      "The page returns 200 and the message reaches the intended inbox.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["trust", "contact"],
    since: "0.1.0",
    evaluate(ctx) {
      const result = hasResolvedLinkTo(ctx.site, /contact|support/i);
      return result.found
        ? pass({ target: result.target })
        : fail("No working contact-page link found.", {
            pages: ctx.pages.length,
          });
    },
  },
  {
    id: "AU-004",
    title: "Organization or person schema is present",
    pillar: "authority",
    scope: "site",
    weight: 2,
    severity: "medium",
    confidence: 0.97,
    whyItMatters:
      "Entity markup helps search and AI systems connect the site to a real organization or person.",
    fix: fix(
      "Add valid Organization or Person structured data.",
      [
        "Include name, url, logo and sameAs profiles.",
        "Use one stable @id for the entity.",
        "Validate the markup and keep it consistent across pages.",
      ],
      "developer",
    ),
    verify: verify(
      "Validate the JSON-LD with a schema validator.",
      "A valid Organization or Person node with a stable @id and sameAs links.",
    ),
    references: ["https://schema.org/Organization", "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data"],
    tags: ["schema", "entity"],
    since: "0.1.0",
    evaluate(ctx) {
      const found = ctx.pages.some((page) =>
        hasSchemaType(page, ["Organization", "Person", "LocalBusiness"]),
      );
      return found
        ? pass()
        : fail("No Organization, Person or LocalBusiness schema found.", {
            pages: ctx.pages.length,
          });
    },
  },
  {
    id: "AU-005",
    title: "Entity schema links to external profiles",
    pillar: "authority",
    scope: "site",
    weight: 1,
    severity: "low",
    confidence: 0.9,
    whyItMatters:
      "sameAs links connect the site's entity to established profiles and reduce ambiguity for knowledge systems.",
    fix: fix(
      "Add sameAs URLs to the primary entity schema.",
      [
        "Link the official LinkedIn, Crunchbase, Wikipedia or social profiles.",
        "Use only profiles that represent the same entity.",
        "Verify each URL returns 200.",
      ],
      "marketer",
    ),
    verify: verify(
      "Inspect the entity JSON-LD.",
      "At least one valid, official sameAs profile is present.",
    ),
    references: ["https://schema.org/sameAs"],
    tags: ["schema", "entity", "sameas"],
    since: "0.1.0",
    evaluate(ctx) {
      const found = ctx.pages.some((page) =>
        schemaNodes(page).some(
          (node) =>
            Array.isArray(node.sameAs) &&
            node.sameAs.some((value) => typeof value === "string"),
        ),
      );
      return found ? pass() : fail("No sameAs profile links found in schema.");
    },
  },
  {
    id: "AU-006",
    title: "Reviews and ratings are marked up where relevant",
    pillar: "authority",
    scope: "site",
    weight: 2,
    severity: "medium",
    confidence: 0.88,
    whyItMatters:
      "Verified review markup can produce rich results and gives buyers evidence of quality.",
    fix: fix(
      "Add genuine review or rating markup to commerce and service pages.",
      [
        "Collect reviews from real customers.",
        "Mark up only visible reviews.",
        "Do not invent ratings or self-serving reviews.",
      ],
      "developer",
    ),
    verify: verify(
      "Compare visible reviews with structured data.",
      "Markup matches visible, genuine reviews and passes validation.",
    ),
    references: ["https://developers.google.com/search/docs/appearance/structured-data/review-snippet"],
    tags: ["reviews", "schema", "commerce"],
    since: "0.1.0",
    evaluate(ctx) {
      const commercePages = ctx.pages.filter(
        (page) =>
          /\/(?:product|products|shop|pricing|plans?)\b/i.test(new URL(page.url).pathname) ||
          hasSchemaType(page, ["Product", "Offer", "AggregateRating"]),
      );
      if (!commercePages.length) {
        return unknown("No commerce or review page in this crawl.");
      }
      const marked = commercePages.filter((page) =>
        hasSchemaType(page, ["AggregateRating", "Review"]),
      );
      if (marked.length === commercePages.length) {
        return pass({ pages: marked.length });
      }
      return fail(
        `${commercePages.length - marked.length} commerce page(s) have no review markup.`,
        {
          pages: commercePages.map((page) => ({
            url: page.url,
            marked: marked.includes(page),
          })),
        },
      );
    },
  },
  {
    id: "AU-007",
    title: "Backlink profile is measured",
    pillar: "authority",
    scope: "site",
    weight: 6,
    severity: "high",
    confidence: 0.9,
    whyItMatters:
      "Referring domains and link quality are core authority evidence; on-page signals alone cannot show earned trust.",
    fix: fix(
      "Import a backlink export or connect a backlink provider.",
      [
        "Export referring domains from Search Console, Ahrefs, Semrush or Moz.",
        "Review growth, lost links and anchor distribution.",
        "Disavow only after a manual link audit.",
      ],
      "marketer",
    ),
    verify: verify(
      "Re-run the authority analysis with the imported file.",
      "Referring-domain trend and anchor distribution are reported with provenance.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["backlinks", "authority", "import"],
    since: "0.1.0",
    evaluate() {
      return unknown(
        "Backlink data requires an import or a live connector; no figure is invented.",
      );
    },
  },
  {
    id: "AU-008",
    title: "Content cites external sources",
    pillar: "authority",
    scope: "site",
    weight: 1,
    severity: "low",
    confidence: 0.85,
    whyItMatters:
      "Citing primary sources makes claims verifiable and is a practical expression of experience and trustworthiness.",
    fix: fix(
      "Link claims to primary sources and data.",
      [
        "Cite studies, documentation and official data.",
        "Link to the specific source, not a homepage.",
        "Keep links current.",
      ],
      "content",
    ),
    verify: verify(
      "Review substantive content pages.",
      "Claims that depend on external facts link to a primary source.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["citations", "e-e-a-t"],
    since: "0.1.0",
    evaluate(ctx) {
      const citing = ctx.pages.filter((page) => page.parsed.externalLinkCount > 0);
      return citing.length > 0
        ? pass({ pages: citing.length })
        : fail("No outbound source links found.");
    },
  },
  {
    id: "AU-009",
    title: "Content shows publication or update dates",
    pillar: "authority",
    scope: "site",
    weight: 1,
    severity: "low",
    confidence: 0.9,
    whyItMatters:
      "Dates help readers and search systems judge freshness and whether content is maintained.",
    fix: fix(
      "Show a visible publication and last-updated date on editorial content.",
      [
        "Use a real date, not a dynamic current date.",
        "Expose it in Article schema as datePublished/dateModified.",
        "Update the date only when the content meaningfully changes.",
      ],
      "content",
    ),
    verify: verify(
      "Inspect article templates and structured data.",
      "Visible dates match datePublished and dateModified.",
    ),
    references: ["https://developers.google.com/search/docs/appearance/publication-dates"],
    tags: ["dates", "freshness"],
    since: "0.1.0",
    evaluate(ctx) {
      const dated = ctx.pages.filter((page) => page.parsed.hasDate);
      return dated.length > 0
        ? pass({ pages: dated.length })
        : fail("No publication or update dates found.");
    },
  },
  {
    id: "AU-010",
    title: "Brand identity is consistent",
    pillar: "authority",
    scope: "site",
    weight: 1,
    severity: "low",
    confidence: 0.8,
    whyItMatters:
      "Consistent naming across titles and entity markup reduces ambiguity and strengthens brand recognition.",
    fix: fix(
      "Use one canonical brand name everywhere.",
      [
        "Match the Organization name to the public brand.",
        "Use the same name in titles and metadata.",
        "Remove legacy or alternate names unless they are aliases.",
      ],
      "marketer",
    ),
    verify: verify(
      "Compare schema names, titles and footer branding.",
      "One brand name is used consistently across the site.",
    ),
    references: ["https://schema.org/name"],
    tags: ["brand", "entity"],
    since: "0.1.0",
    evaluate(ctx) {
      const names = new Set<string>();
      for (const page of ctx.pages) {
        for (const node of schemaNodes(page)) {
          if (
            node["@type"] === "Organization" &&
            typeof node.name === "string"
          ) {
            names.add(node.name.trim());
          }
        }
      }
      if (!names.size) return fail("No Organization name found in schema.");
      const name = [...names][0]!;
      const consistent = ctx.pages.some((page) =>
        (page.parsed.title ?? "").toLowerCase().includes(name.toLowerCase()),
      );
      return consistent
        ? pass({ name })
        : fail("Organization name does not appear in page titles.", { name });
    },
  },

  // ── Relevance ────────────────────────────────────────────────────────────
  {
    id: "RE-001",
    title: "Page has enough substantive content",
    pillar: "relevance",
    scope: "page",
    weight: 2,
    severity: "high",
    confidence: 0.75,
    whyItMatters:
      "Thin pages struggle to satisfy intent or demonstrate expertise, and they dilute site quality at scale.",
    fix: fix(
      "Deepen thin pages or consolidate them into a stronger resource.",
      [
        "Identify the question the page must answer.",
        "Add original detail, examples and data.",
        "Merge overlapping thin pages and redirect.",
      ],
      "content",
    ),
    verify: verify(
      "Re-read the page against the target intent.",
      "The page answers the intent with specific, original detail rather than filler.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["thin-content", "quality"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      if (page.parsed.wordCount < 150) {
        return fail("Page is thin by the engine proxy.", {
          page: page.url,
          wordCount: page.parsed.wordCount,
        });
      }
      if (page.parsed.wordCount < 300) {
        return warn("Page is short; verify that it fully answers the intent.", {
          page: page.url,
          wordCount: page.parsed.wordCount,
        });
      }
      return pass({ wordCount: page.parsed.wordCount });
    },
  },
  {
    id: "RE-002",
    title: "Title communicates a specific value",
    pillar: "relevance",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.7,
    whyItMatters:
      "Generic titles fail to differentiate the page in search results and reduce click-through.",
    fix: fix(
      "Rewrite generic titles around the page's specific topic or outcome.",
      [
        "Name the topic and the audience or benefit.",
        "Avoid one-word or placeholder titles.",
        "Keep it readable, not keyword-stuffed.",
      ],
      "content",
    ),
    verify: verify(
      "Read the title without the brand.",
      "The remaining words describe a specific page topic.",
    ),
    references: ["https://developers.google.com/search/docs/appearance/title-link"],
    tags: ["title", "intent"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      const title = (page.parsed.title ?? "").trim();
      const generic = /^(home|guide|untitled|page|draft|about|pricing)$/i.test(title);
      if (!title || generic || title.length < 15) {
        return warn("Title is generic or too short to signal value.", {
          page: page.url,
          title,
        });
      }
      return pass({ title });
    },
  },
  {
    id: "RE-003",
    title: "Headings structure the answer",
    pillar: "relevance",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.8,
    whyItMatters:
      "Section headings make the page scannable, expose subtopics and help extractive systems identify answers.",
    fix: fix(
      "Break the content into meaningful H2 sections.",
      [
        "Use H2 for the main questions or subtopics.",
        "Use H3 for supporting detail.",
        "Keep headings descriptive, not decorative.",
      ],
      "content",
    ),
    verify: verify(
      "Inspect the heading outline.",
      "H1 states the page topic and H2s cover its major questions.",
    ),
    references: ["https://developers.google.com/search/docs/appearance/headings"],
    tags: ["headings", "structure"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      const h2 = page.parsed.headings.filter((heading) => heading.level === 2);
      if (!page.parsed.h1.length) {
        return fail("No H1 to anchor the outline.", { page: page.url });
      }
      if (!h2.length) {
        return warn("No H2 sections.", { page: page.url });
      }
      return pass({ sections: h2.length });
    },
  },
  {
    id: "RE-004",
    title: "Internal anchor text is descriptive",
    pillar: "relevance",
    scope: "page",
    weight: 1,
    severity: "low",
    confidence: 0.85,
    whyItMatters:
      "Descriptive anchors tell users and search systems what the destination is about.",
    fix: fix(
      "Replace generic anchors with destination-specific text.",
      [
        "Avoid 'click here' and 'read more'.",
        "Describe the destination or the next step.",
        "Keep anchors natural in context.",
      ],
      "content",
    ),
    verify: verify(
      "List every internal anchor on the page.",
      "Each anchor describes its destination without relying on surrounding text.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/links-crawlable"],
    tags: ["anchors", "internal-links"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      const internal = page.parsed.links.filter((link) => link.internal);
      if (!internal.length) return notApplicable("No internal links.");
      const weak = internal.filter(
        (link) => !link.text || /^(click here|read more|learn more|here|more)$/i.test(link.text),
      );
      return weak.length === 0
        ? pass({ links: internal.length })
        : warn(`${weak.length} weak anchor(s).`, {
            page: page.url,
            anchors: weak.slice(0, 10).map((link) => link.href),
          });
    },
  },
  {
    id: "RE-005",
    title: "No near-duplicate content cluster",
    pillar: "relevance",
    scope: "site",
    weight: 1,
    severity: "medium",
    confidence: 0.7,
    whyItMatters:
      "Near-duplicate pages compete for the same queries and make it harder to know which page should rank.",
    fix: fix(
      "Consolidate or differentiate near-duplicate pages.",
      [
        "Identify pages covering the same intent.",
        "Merge the strongest content and 301 the rest.",
        "If both must exist, differentiate the purpose clearly.",
      ],
      "content",
    ),
    verify: verify(
      "Compare text similarity across the cluster.",
      "No two indexable pages exceed a 0.75 content-similarity score.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"],
    tags: ["duplication", "content"],
    since: "0.1.0",
    evaluate(ctx) {
      if (ctx.pages.length < 2) return notApplicable("Needs at least two pages.");
      const sample = ctx.pages.slice(0, 100);
      const signatures = sample.map((page) => shingles(page.parsed.text));
      const pairs: Array<{ a: string; b: string; similarity: number }> = [];
      for (let i = 0; i < sample.length; i += 1) {
        for (let j = i + 1; j < sample.length; j += 1) {
          const similarity = jaccard(signatures[i]!, signatures[j]!);
          if (similarity > 0.75) {
            pairs.push({
              a: sample[i]!.url,
              b: sample[j]!.url,
              similarity: Math.round(similarity * 100) / 100,
            });
          }
        }
      }
      return pairs.length === 0
        ? pass({ pairs: sample.length })
        : fail(`${pairs.length} near-duplicate pair(s).`, {
            pairs: pairs.slice(0, 10),
          });
    },
  },
  {
    id: "RE-006",
    title: "Content shows freshness signals",
    pillar: "relevance",
    scope: "site",
    weight: 1,
    severity: "low",
    confidence: 0.7,
    whyItMatters:
      "Freshness signals help decide whether content is current, especially for changing topics.",
    fix: fix(
      "Show and maintain last-updated dates on time-sensitive content.",
      [
        "Update content when facts change.",
        "Change the date only with a substantive edit.",
        "Keep dateModified in Article schema aligned.",
      ],
      "content",
    ),
    verify: verify(
      "Compare visible dates with the actual revision history.",
      "Dates reflect real, substantive updates.",
    ),
    references: ["https://developers.google.com/search/docs/appearance/publication-dates"],
    tags: ["freshness", "dates"],
    since: "0.1.0",
    evaluate(ctx) {
      const dated = ctx.pages.filter((page) => page.parsed.hasDate);
      return dated.length > 0
        ? pass({ pages: dated.length })
        : fail("No freshness dates found.");
    },
  },
  {
    id: "RE-007",
    title: "Target keyword and entity coverage is measured",
    pillar: "relevance",
    scope: "site",
    weight: 2,
    severity: "medium",
    confidence: 0.8,
    whyItMatters:
      "Without a target query set, coverage cannot be measured and relevance work becomes guesswork.",
    fix: fix(
      "Supply a target keyword and entity list, then map it to pages.",
      [
        "Export queries and landing pages from Search Console.",
        "Group queries into intent clusters.",
        "Assign one primary target per page and document gaps.",
      ],
      "marketer",
    ),
    verify: verify(
      "Re-run relevance analysis with the target list.",
      "Every target cluster has an owner page and a documented coverage decision.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/seo-starter-guide"],
    tags: ["keywords", "coverage", "import"],
    since: "0.1.0",
    evaluate() {
      return unknown(
        "Target keyword coverage requires a supplied query map or Search Console import.",
      );
    },
  },
  {
    id: "RE-008",
    title: "Content is structured for extraction",
    pillar: "relevance",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.7,
    whyItMatters:
      "Clear sections and lists make it easier for AI answer systems to quote the page accurately.",
    fix: fix(
      "Add answer-first paragraphs and structured supporting detail.",
      [
        "Answer the primary question in the first 100 words.",
        "Use H2 sections, lists and tables where they aid comprehension.",
        "Keep claims specific and attributable.",
      ],
      "content",
    ),
    verify: verify(
      "Read only the headings and first paragraph.",
      "The page's answer and structure are clear without reading the full body.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["extractability", "aeo"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      const h2 = page.parsed.headings.some((heading) => heading.level === 2);
      const structured = /<(?:ul|ol|table|dl|details)\b/i.test(page.html);
      if (h2 && structured) return pass({ sections: "headings+structured" });
      if (h2) return warn("Sections exist but no list or table.", { page: page.url });
      return fail("No section or structured content.", { page: page.url });
    },
  },

  // ── Conversion ───────────────────────────────────────────────────────────
  {
    id: "CV-001",
    title: "Page presents a clear next action",
    pillar: "conversion",
    scope: "page",
    weight: 2,
    severity: "high",
    confidence: 0.7,
    whyItMatters:
      "Search traffic only creates value when the page makes the next step obvious and relevant.",
    fix: fix(
      "Add one primary call to action that matches the page's intent.",
      [
        "Name the action and the value in the button.",
        "Repeat the CTA after the main argument.",
        "Remove competing primary actions.",
      ],
      "designer",
    ),
    verify: verify(
      "Test the page with a first-time visitor.",
      "The next step is obvious within five seconds and the button works.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["cta", "conversion"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      return ctaPresent(page)
        ? pass()
        : fail("No clear call to action found.", { page: page.url });
    },
  },
  {
    id: "CV-002",
    title: "Forms are usable",
    pillar: "conversion",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.8,
    whyItMatters:
      "Form friction is one of the most direct causes of lost conversion after a click.",
    fix: fix(
      "Simplify the form and make every field accessible.",
      [
        "Ask only for what is needed at this step.",
        "Label every field and show validation inline.",
        "Provide a clear submit button and success state.",
      ],
      "designer",
    ),
    verify: verify(
      "Submit the form on mobile with a keyboard and screen reader.",
      "The form is completable, errors are clear and success is confirmed.",
    ),
    references: ["https://web.dev/articles/accessible-forms"],
    tags: ["forms", "friction"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      if (!page.parsed.forms.length) return notApplicable("No forms on the page.");
      const unusable = page.parsed.forms.filter(
        (form) => !form.hasSubmit || form.labels.length < form.inputs,
      );
      return unusable.length === 0
        ? pass({ forms: page.parsed.forms.length })
        : fail(`${unusable.length} form(s) need work.`, {
            page: page.url,
            forms: unusable.map((form) => ({
              inputs: form.inputs,
              labels: form.labels.length,
              hasSubmit: form.hasSubmit,
            })),
          });
    },
  },
  {
    id: "CV-003",
    title: "Trust and policy pages are linked",
    pillar: "conversion",
    scope: "site",
    weight: 1,
    severity: "medium",
    confidence: 0.9,
    whyItMatters:
      "Privacy, terms and contact links are expected trust signals, especially on pages that collect data.",
    fix: fix(
      "Link privacy, terms and contact pages from the footer.",
      [
        "Publish accurate policy pages.",
        "Link them sitewide.",
        "Keep the links working and visible.",
      ],
      "developer",
    ),
    verify: verify(
      "Follow each footer policy link.",
      "Every link resolves to a current, readable policy page.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["trust", "policy"],
    since: "0.1.0",
    evaluate(ctx) {
      const hasPrivacy = ctx.pages.some((page) =>
        hasLinkMatching(page, /privacy|legal|gdpr/i),
      );
      const hasTerms = ctx.pages.some((page) =>
        hasLinkMatching(page, /terms|conditions/i),
      );
      return hasPrivacy && hasTerms
        ? pass()
        : fail("Privacy and/or terms links are missing.", {
            privacy: hasPrivacy,
            terms: hasTerms,
          });
    },
  },
  {
    id: "CV-004",
    title: "Contact or pricing path is reachable",
    pillar: "conversion",
    scope: "site",
    weight: 1,
    severity: "medium",
    confidence: 0.9,
    whyItMatters:
      "High-intent visitors need a direct route to a human or a price without hunting through the site.",
    fix: fix(
      "Link contact and pricing from the primary navigation.",
      [
        "Expose the path in the header and footer.",
        "Keep the labels explicit.",
        "Make sure the destination works on mobile.",
      ],
      "designer",
    ),
    verify: verify(
      "Follow the contact or pricing link from the homepage.",
      "The path is reachable in one click and the destination loads.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["contact", "pricing", "conversion"],
    since: "0.1.0",
    evaluate(ctx) {
      const found = ctx.pages.some((page) =>
        hasLinkMatching(page, /contact|pricing|plans?|demo|sales/i),
      );
      return found
        ? pass()
        : fail("No contact or pricing link found.");
    },
  },
  {
    id: "CV-005",
    title: "Analytics is present",
    pillar: "conversion",
    scope: "site",
    weight: 1,
    severity: "medium",
    confidence: 0.85,
    whyItMatters:
      "Without analytics, SEO work cannot be tied to activation, revenue or experiments.",
    fix: fix(
      "Install consent-aware analytics and define key events.",
      [
        "Use one primary analytics tool.",
        "Track the conversion steps, not just pageviews.",
        "Respect consent and privacy requirements.",
      ],
      "analyst",
    ),
    verify: verify(
      "Trigger a test conversion in debug mode.",
      "The event appears in the analytics property with the expected parameters.",
    ),
    references: ["https://developers.google.com/analytics/devguides/collection/ga4"],
    tags: ["analytics", "measurement"],
    since: "0.1.0",
    evaluate(ctx) {
      const found = ctx.pages.some((page) =>
        /(googletagmanager|google-analytics|gtag\(|plausible|posthog|segment\.|matomo|fathom)/i.test(
          page.html,
        ),
      );
      return found ? pass() : fail("No analytics tag detected.");
    },
  },
  {
    id: "CV-006",
    title: "Funnel events are measured",
    pillar: "conversion",
    scope: "site",
    weight: 2,
    severity: "medium",
    confidence: 0.8,
    whyItMatters:
      "Pageviews are not enough to show whether organic traffic creates value; the funnel must be instrumented.",
    fix: fix(
      "Define and instrument the organic conversion funnel.",
      [
        "List the key steps from landing to value.",
        "Track each step with a stable event name.",
        "Join landing pages to activation and revenue reports.",
      ],
      "analyst",
    ),
    verify: verify(
      "Re-run the funnel analysis with an analytics export.",
      "Each organic landing-page group has step-by-step conversion data.",
    ),
    references: ["https://developers.google.com/analytics/devguides/collection/ga4"],
    tags: ["funnel", "import", "measurement"],
    since: "0.1.0",
    evaluate() {
      return unknown(
        "Funnel events require an analytics import or connector; no data is invented.",
      );
    },
  },
  {
    id: "CV-007",
    title: "Page shows trust evidence near the action",
    pillar: "conversion",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.7,
    whyItMatters:
      "Social proof and guarantees reduce perceived risk at the moment of conversion.",
    fix: fix(
      "Add specific, verifiable trust evidence near the primary CTA.",
      [
        "Use named customers or real case studies.",
        "Show ratings only when genuine and visible.",
        "Place the evidence next to the action, not only on a separate page.",
      ],
      "marketer",
    ),
    verify: verify(
      "Review the page with a skeptical first-time buyer.",
      "The page provides specific evidence that the offer is credible.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["trust", "social-proof"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      return trustSignal(page)
        ? pass()
        : warn("No visible trust evidence found.", { page: page.url });
    },
  },

  // ── Horizon ──────────────────────────────────────────────────────────────
  {
    id: "HZ-001",
    title: "AI crawlers are not blocked",
    pillar: "horizon",
    scope: "site",
    weight: 2,
    severity: "high",
    confidence: 0.9,
    whyItMatters:
      "AI answer systems can only cite pages their crawlers are allowed to access.",
    fix: fix(
      "Allow the AI crawlers you want citations from.",
      [
        "Review user-agent groups for GPTBot, ClaudeBot, PerplexityBot and Google-Extended.",
        "Remove blanket disallows that block the whole site.",
        "Keep private paths blocked deliberately.",
      ],
      "developer",
    ),
    verify: verify(
      "Test each AI crawler token against robots.txt.",
      "Intended AI crawlers can fetch canonical content pages.",
    ),
    references: ["https://platform.openai.com/docs/bots", "https://support.anthropic.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler"],
    tags: ["ai-crawlers", "robots", "geo"],
    since: "0.1.0",
    evaluate(ctx) {
      const robots = ctx.site.robots;
      if (!robots) return pass({ robots: "absent" });
      const blocked = AI_BOTS.filter((bot) => !isPathAllowed(robots, bot, "/"));
      return blocked.length === 0
        ? pass({ bots: AI_BOTS })
        : fail(`${blocked.length} AI crawler(s) blocked at the root.`, { blocked });
    },
  },
  {
    id: "HZ-002",
    title: "llms.txt is published",
    pillar: "horizon",
    scope: "site",
    weight: 2,
    severity: "medium",
    confidence: 0.8,
    whyItMatters:
      "llms.txt gives AI systems a concise, curated map of the site's most useful content.",
    fix: fix(
      "Publish a concise llms.txt with canonical links and short descriptions.",
      [
        "List the highest-value pages and docs.",
        "Use absolute URLs and one-line descriptions.",
        "Keep it current when key pages change.",
      ],
      "developer",
    ),
    verify: verify(
      "Fetch /llms.txt and follow its links.",
      "HTTP 200 with a short, accurate, current map of key content.",
    ),
    references: ["https://llmstxt.org/"],
    tags: ["llms-txt", "geo"],
    since: "0.1.0",
    evaluate(ctx) {
      const llms = ctx.site.llmsTxt;
      if (llms && llms.status === 200 && llms.bytes > 0) {
        return pass({ url: llms.url, bytes: llms.bytes });
      }
      return fail("llms.txt is missing or empty.", {
        url: llms?.url,
        status: llms?.status ?? 0,
      });
    },
  },
  {
    id: "HZ-003",
    title: "Markdown alternates are discoverable",
    pillar: "horizon",
    scope: "site",
    weight: 1,
    severity: "low",
    confidence: 0.75,
    whyItMatters:
      "A clean Markdown version makes it easier for agents to read content without parsing layout and scripts.",
    fix: fix(
      "Expose a Markdown alternate for key content pages.",
      [
        "Generate .md versions from the same source.",
        "Declare them with rel=alternate type=text/markdown.",
        "Keep them canonical and current.",
      ],
      "developer",
    ),
    verify: verify(
      "Fetch a page and its Markdown alternate.",
      "The alternate exists, matches the content and is linked from the page.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/links-crawlable"],
    tags: ["markdown", "agents", "aeo"],
    since: "0.1.0",
    evaluate(ctx) {
      const found = ctx.pages.some((page) => {
        const links = page.html.match(/<link\b[^>]*>/gi) ?? [];
        return links.some(
          (tag) =>
            /rel=["'][^"']*alternate/i.test(tag) &&
            (/type=["']text\/markdown/i.test(tag) || /href=["'][^"']+\.md(?:\?|["'])/i.test(tag)),
        );
      });
      return found
        ? pass()
        : fail("No Markdown alternate link found.");
    },
  },
  {
    id: "HZ-004",
    title: "Structured data describes the page entity",
    pillar: "horizon",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.9,
    whyItMatters:
      "Entity markup helps answer systems identify the page, its author and the facts it can trust.",
    fix: fix(
      "Add the most specific valid schema type for each page.",
      [
        "Use Organization/WebSite on the homepage.",
        "Use Article, Product, FAQPage or HowTo where they match.",
        "Validate and keep markup aligned with visible content.",
      ],
      "developer",
    ),
    verify: verify(
      "Validate the page's JSON-LD.",
      "A valid, page-appropriate entity with required properties.",
    ),
    references: ["https://schema.org/", "https://developers.google.com/search/docs/appearance/structured-data/search-gallery"],
    tags: ["schema", "entity", "geo"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      const types = schemaTypes(page);
      if (!types.length) {
        return fail("No JSON-LD entity found.", { page: page.url });
      }
      if (!page.parsed.jsonLdErrors.length) return pass({ types });
      return warn("JSON-LD exists but one block is invalid.", {
        page: page.url,
        types,
        errors: page.parsed.jsonLdErrors,
      });
    },
  },
  {
    id: "HZ-005",
    title: "Agent action surfaces are discoverable",
    pillar: "horizon",
    scope: "site",
    weight: 1,
    severity: "low",
    confidence: 0.6,
    whyItMatters:
      "Agents increasingly need machine-readable actions, not just pages, to complete tasks on a site's behalf.",
    fix: fix(
      "Document machine-readable actions where the site offers them.",
      [
        "Expose an OpenAPI or action catalog for supported tasks.",
        "Declare authentication and rate limits.",
        "Keep the contract versioned and tested.",
      ],
      "developer",
    ),
    verify: verify(
      "Inspect the action surface and call one read-only action.",
      "The contract is discoverable, documented and returns valid responses.",
    ),
    references: ["https://modelcontextprotocol.io/", "https://www.openapis.org/"],
    tags: ["agents", "actions", "aeo"],
    since: "0.1.0",
    evaluate(ctx) {
      const found = ctx.pages.some((page) =>
        /(navigator\.modelContext|webmcp|openapi|mcp-server|api-catalog)/i.test(
          page.html,
        ),
      );
      return found
        ? pass()
        : unknown("No agent action surface detected; this is optional at Phase 1.");
    },
  },
  {
    id: "HZ-006",
    title: "Agent task journeys are tested",
    pillar: "horizon",
    scope: "site",
    weight: 1,
    severity: "low",
    confidence: 0.6,
    whyItMatters:
      "A site can be readable and still fail when an agent tries to complete a real task such as booking or checking availability.",
    fix: fix(
      "Define and test the top agent tasks end to end.",
      [
        "Pick three high-value tasks (find, compare, act).",
        "Test them with an agent and a human baseline.",
        "Fix missing labels, state and confirmation steps.",
      ],
      "analyst",
    ),
    verify: verify(
      "Run the task script with an agent.",
      "Each task completes with a verifiable confirmation.",
    ),
    references: ["https://web.dev/articles/ai-agent-clarity"],
    tags: ["agents", "tasks", "aeo"],
    since: "0.1.0",
    evaluate() {
      return unknown(
        "Agent task journeys require a defined task script and a live agent run.",
      );
    },
  },
  {
    id: "HZ-007",
    title: "Page is shaped for citation",
    pillar: "horizon",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.65,
    whyItMatters:
      "Answer-first structure and clear sections increase the chance that an AI system quotes the page accurately and with context.",
    fix: fix(
      "Lead with a direct answer and support it with evidence.",
      [
        "State the answer in the first paragraph.",
        "Add definitions, steps or data in scannable sections.",
        "Attribute facts and name the entity clearly.",
      ],
      "content",
    ),
    verify: verify(
      "Ask the page's core question and compare the answer.",
      "The page answers directly, with enough context to be quoted without distortion.",
    ),
    references: ["https://developers.google.com/search/docs/fundamentals/creating-helpful-content"],
    tags: ["geo", "citations", "content"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      if (!page.parsed.h1.length) {
        return fail("No H1 to anchor the answer.", { page: page.url });
      }
      const hasH2 = page.parsed.headings.some((heading) => heading.level === 2);
      if (hasH2) return pass({ sections: "answer-first" });
      return warn("No H2 sections to support the answer.", { page: page.url });
    },
  },
  {
    id: "HZ-008",
    title: "A drift baseline exists",
    pillar: "horizon",
    scope: "site",
    weight: 1,
    severity: "low",
    confidence: 0.8,
    whyItMatters:
      "Without a saved baseline, teams cannot tell whether an AI-search or technical regression is new.",
    fix: fix(
      "Save a baseline and compare every future run.",
      [
        "Store the first audit in .seo/.",
        "Compare findings and scores on each run.",
        "Alert on new critical findings.",
      ],
      "analyst",
    ),
    verify: verify(
      "Run a second audit against the saved baseline.",
      "New, fixed and persisting findings are reported deterministically.",
    ),
    references: ["https://developers.google.com/search/docs/monitor-debug/security"],
    tags: ["drift", "monitoring"],
    since: "0.1.0",
    evaluate() {
      return unknown("First run: no saved baseline to compare against.");
    },
  },
  {
    id: "HZ-009",
    title: "Canonical page can be cited",
    pillar: "horizon",
    scope: "page",
    weight: 1,
    severity: "medium",
    confidence: 0.9,
    whyItMatters:
      "A noindex or canonicalised-away page is a poor citation target even if an AI system can read it.",
    fix: fix(
      "Point citations and canonical signals at one indexable URL.",
      [
        "Remove noindex from citable pages.",
        "Keep the canonical URL stable.",
        "Use the same URL in internal links and sitemaps.",
      ],
      "developer",
    ),
    verify: verify(
      "Check the URL's indexability and canonical.",
      "The URL is indexable, self-canonical and returns 200.",
    ),
    references: ["https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"],
    tags: ["citations", "indexation", "geo"],
    since: "0.1.0",
    evaluate(ctx) {
      const page = ctx.page!;
      if (page.parsed.hasNoindex) {
        return fail("Page is noindex and cannot be a strong citation target.", {
          page: page.url,
        });
      }
      return page.parsed.title && page.parsed.h1.length > 0
        ? pass()
        : warn("Page lacks a clear title or H1 for citation.", {
            page: page.url,
          });
    },
  },
];

export function getRule(id: string): RuleDefinition | undefined {
  return RULES.find((rule) => rule.id === id);
}

export function rulesByPillar(): Record<string, RuleDefinition[]> {
  const result: Record<string, RuleDefinition[]> = {};
  for (const rule of RULES) {
    (result[rule.pillar] ??= []).push(rule);
  }
  return result;
}
