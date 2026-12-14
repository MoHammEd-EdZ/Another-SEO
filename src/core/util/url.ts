import { lookup } from "node:dns/promises";

const ALLOWED_PROTOCOLS = new Set(["http:", "https:"]);

export function normalizeUrl(input: string): string {
  const url = new URL(input.trim());
  if (!ALLOWED_PROTOCOLS.has(url.protocol)) {
    throw new Error(`Unsupported protocol: ${url.protocol}`);
  }
  url.hash = "";
  if (url.pathname !== "/" && url.pathname.endsWith("/")) {
    url.pathname = url.pathname.replace(/\/+$/, "");
  }
  return url.toString();
}

export function absoluteUrl(base: string, href: string): string | null {
  const trimmed = href.trim();
  if (!trimmed || trimmed.startsWith("#")) return null;
  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith("mailto:") ||
    lower.startsWith("tel:") ||
    lower.startsWith("javascript:") ||
    lower.startsWith("data:") ||
    lower.startsWith("blob:")
  ) {
    return null;
  }
  try {
    const url = new URL(trimmed, base);
    if (!ALLOWED_PROTOCOLS.has(url.protocol)) return null;
    url.hash = "";
    // A bare host in an href means the origin, while an explicit "/" is a
    // meaningful root URL (for example a canonical).
    if (
      url.pathname === "/" &&
      !url.search &&
      !trimmed.endsWith("/") &&
      /^[a-z][a-z0-9+.-]*:\/\/[^/]+$/i.test(trimmed)
    ) {
      return url.origin;
    }
    return url.toString();
  } catch {
    return null;
  }
}

/**
 * A crawl identity for a URL. It collapses /index.html onto the directory URL
 * so the same document is not audited twice and canonical self-references are
 * compared consistently.
 */
export function pageKey(input: string): string {
  const normalized = normalizeUrl(input);
  const url = new URL(normalized);
  url.pathname = url.pathname.replace(/\/index\.html?$/i, "/");
  return url.toString();
}

export function isSameOrigin(a: string, b: string): boolean {
  try {
    const left = new URL(a);
    const right = new URL(b);
    return (
      left.protocol === right.protocol &&
      left.hostname === right.hostname &&
      left.port === right.port
    );
  } catch {
    return false;
  }
}

export function isPrivateHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (host === "localhost" || host.endsWith(".localhost")) return true;
  if (host === "::1" || host === "0.0.0.0") return true;
  if (host.startsWith("::ffff:")) return isPrivateHost(host.slice(7));
  if (host.endsWith(".local") || host.endsWith(".internal")) return true;
  if (host === "127.0.0.1" || host.startsWith("127.")) return true;
  if (host.startsWith("10.")) return true;
  if (host.startsWith("192.168.")) return true;
  if (host.startsWith("169.254.")) return true;
  const match = /^172\.(\d{1,3})\./.exec(host);
  if (match) {
    const second = Number(match[1]);
    if (second >= 16 && second <= 31) return true;
  }
  if (host.startsWith("fc") || host.startsWith("fd")) return true;
  if (host.startsWith("fe80:")) return true;
  return false;
}

export function assertPublicUrl(input: string, allowPrivate = false): URL {
  const url = new URL(input);
  if (!ALLOWED_PROTOCOLS.has(url.protocol)) {
    throw new Error(`Unsupported protocol: ${url.protocol}`);
  }
  if (!allowPrivate && isPrivateHost(url.hostname)) {
    throw new Error(
      `Refusing to crawl a private or loopback host: ${url.hostname}. Pass --allow-private for local development.`,
    );
  }
  return url;
}

/**
 * SSRF defence in depth: validate the hostname and every address it resolves
 * to. This blocks a public hostname that resolves to a private address and
 * applies to every redirect hop.
 */
export async function assertResolvedPublic(
  input: string,
  allowPrivate = false,
): Promise<URL> {
  const url = assertPublicUrl(input, allowPrivate);
  if (allowPrivate) return url;
  const records = await lookup(url.hostname, { all: true, verbatim: true });
  if (!records.length) {
    throw new Error(`Could not resolve host: ${url.hostname}`);
  }
  for (const record of records) {
    if (isPrivateHost(record.address)) {
      throw new Error(
        `Refusing to crawl ${url.hostname}: it resolves to a private address (${record.address}).`,
      );
    }
  }
  return url;
}
