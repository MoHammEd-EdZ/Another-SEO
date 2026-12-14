import { assertResolvedPublic } from "../util/url";

export const DEFAULT_USER_AGENT =
  "AnotherSEO/0.1 (+https://github.com/another-seo/another-seo; respectful crawler)";

export interface FetchOptions {
  method?: "GET" | "HEAD";
  timeoutMs?: number;
  userAgent?: string;
  maxBytes?: number;
  allowPrivate?: boolean;
  maxRedirects?: number;
  headers?: Record<string, string>;
}

export interface FetchResult {
  url: string;
  finalUrl: string;
  status: number;
  ok: boolean;
  headers: Record<string, string>;
  body: string;
  bytes: number;
  ttfbMs: number;
  totalMs: number;
  redirects: string[];
  contentType?: string;
  error?: string;
}

export async function fetchText(
  input: string,
  options: FetchOptions = {},
): Promise<FetchResult> {
  const {
    method = "GET",
    timeoutMs = 15000,
    userAgent = DEFAULT_USER_AGENT,
    maxBytes = 8 * 1024 * 1024,
    allowPrivate = false,
    maxRedirects = 5,
    headers = {},
  } = options;

  const started = Date.now();
  const redirects: string[] = [];
  let current: URL;

  try {
    current = await assertResolvedPublic(input, allowPrivate);
  } catch (error) {
    return failed(input, error, started);
  }

  let response: Response | undefined;
  let ttfbMs = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;

  for (let hop = 0; hop <= maxRedirects; hop += 1) {
    const controller = new AbortController();
    timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      response = await fetch(current.toString(), {
        method,
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "user-agent": userAgent,
          accept: "text/html,application/xhtml+xml,application/xml,text/plain;q=0.9,*/*;q=0.8",
          "accept-encoding": "gzip, deflate, br",
          ...headers,
        },
      });
      if (ttfbMs === 0) ttfbMs = Date.now() - started;
    } catch (error) {
      clearTimeout(timer);
      return failed(current.toString(), error, started);
    }

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      clearTimeout(timer);
      await response.body?.cancel();
      if (!location) break;
      const next = new URL(location, current);
      try {
        await assertResolvedPublic(next.toString(), allowPrivate);
      } catch (error) {
        return failed(current.toString(), error, started, redirects);
      }
      redirects.push(next.toString());
      current = next;
      continue;
    }
    break;
  }

  if (!response) {
    if (timer) clearTimeout(timer);
    return failed(current.toString(), new Error("No response"), started);
  }

  const responseHeaders: Record<string, string> = {};
  response.headers.forEach((value, key) => {
    responseHeaders[key] = value;
  });
  const contentType = responseHeaders["content-type"];
  let body = "";
  let bytes = 0;

  if (method === "GET" && response.body) {
    try {
      const reader = response.body.getReader();
      const chunks: Uint8Array[] = [];
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value) continue;
        bytes += value.byteLength;
        if (bytes > maxBytes) {
          chunks.push(value.subarray(0, Math.max(0, value.byteLength - (bytes - maxBytes))));
          await reader.cancel();
          break;
        }
        chunks.push(value);
      }
      const buffer = Buffer.concat(chunks.map((chunk) => Buffer.from(chunk)));
      body = buffer.toString("utf8");
      bytes = buffer.byteLength;
    } catch (error) {
      if (timer) clearTimeout(timer);
      return failed(current.toString(), error, started, redirects, response.status);
    }
  } else {
    const length = Number(response.headers.get("content-length") ?? "0");
    if (Number.isFinite(length)) bytes = length;
    await response.body?.cancel();
  }
  if (timer) clearTimeout(timer);

  return {
    url: input,
    finalUrl: current.toString(),
    status: response.status,
    ok: response.ok,
    headers: responseHeaders,
    body,
    bytes,
    ttfbMs,
    totalMs: Date.now() - started,
    redirects,
    contentType,
  };
}

function failed(
  url: string,
  error: unknown,
  started: number,
  redirects: string[] = [],
  status = 0,
): FetchResult {
  return {
    url,
    finalUrl: redirects.at(-1) ?? url,
    status,
    ok: false,
    headers: {},
    body: "",
    bytes: 0,
    ttfbMs: 0,
    totalMs: Date.now() - started,
    redirects,
    error: error instanceof Error ? error.message : String(error),
  };
}

export function isHtml(result: FetchResult): boolean {
  const type = result.contentType ?? "";
  if (type.includes("text/html") || type.includes("application/xhtml+xml")) {
    return true;
  }
  // Some servers omit the header; only treat as HTML when the body looks like a page.
  return !type && /<html[\s>]/i.test(result.body.slice(0, 500));
}
