export interface RobotsRule {
  type: "allow" | "disallow";
  path: string;
}

export interface RobotsGroup {
  agents: string[];
  rules: RobotsRule[];
  crawlDelay?: number;
}

export interface RobotsFile {
  groups: RobotsGroup[];
  sitemaps: string[];
}

const EMPTY: RobotsFile = { groups: [], sitemaps: [] };

export function parseRobots(text: string): RobotsFile {
  const groups: RobotsGroup[] = [];
  const sitemaps: string[] = [];
  let current: RobotsGroup | null = null;
  let lastWasUserAgent = false;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    const separator = line.indexOf(":");
    if (separator === -1) continue;
    const field = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();

    if (field === "sitemap") {
      if (value) sitemaps.push(value);
      continue;
    }

    if (field === "user-agent") {
      if (!current || !lastWasUserAgent) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      if (value) current.agents.push(value.toLowerCase());
      lastWasUserAgent = true;
      continue;
    }

    if (!current) continue;
    lastWasUserAgent = false;

    if (field === "allow" || field === "disallow") {
      current.rules.push({ type: field, path: value });
    } else if (field === "crawl-delay") {
      const delay = Number(value);
      if (Number.isFinite(delay)) current.crawlDelay = delay;
    }
  }

  return { groups, sitemaps };
}

export function isPathAllowed(
  robots: RobotsFile,
  bot: string,
  requestPath: string,
): boolean {
  if (!robots.groups.length) return true;
  const botToken = bot.toLowerCase();
  const specific = robots.groups.filter((group) =>
    group.agents.some(
      (agent) => agent !== "*" && (botToken === agent || botToken.startsWith(agent)),
    ),
  );
  const wildcard = robots.groups.filter((group) => group.agents.includes("*"));
  const groups = specific.length ? specific : wildcard;
  if (!groups.length) return true;

  const fullPath = requestPath.startsWith("/") ? requestPath : `/${requestPath}`;
  let pathname = fullPath;
  try {
    pathname = new URL(fullPath, "https://example.invalid").pathname;
  } catch {
    // keep fullPath
  }

  let best: { length: number; allow: boolean } | null = null;

  for (const group of groups) {
    for (const rule of group.rules) {
      if (rule.type === "disallow" && rule.path === "") {
        best = pick(best, { length: 0, allow: true });
        continue;
      }
      if (matches(rule.path, fullPath) || matches(rule.path, pathname)) {
        best = pick(best, {
          length: rule.path.replace(/\*|\$$/g, "").length,
          allow: rule.type === "allow",
        });
      }
    }
  }

  if (!best) return true;
  return best.allow;
}

function pick(
  current: { length: number; allow: boolean } | null,
  candidate: { length: number; allow: boolean },
): { length: number; allow: boolean } {
  if (!current) return candidate;
  if (candidate.length > current.length) return candidate;
  if (candidate.length === current.length && candidate.allow) return candidate;
  return current;
}

function matches(pattern: string, path: string): boolean {
  if (!pattern) return false;
  let source = "^";
  for (const char of pattern) {
    if (char === "*") source += ".*";
    else if (char === "$") source += "$";
    else source += char.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  try {
    return new RegExp(source).test(path);
  } catch {
    return false;
  }
}

export const EMPTY_ROBOTS = EMPTY;
