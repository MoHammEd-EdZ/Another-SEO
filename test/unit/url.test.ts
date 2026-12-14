import { describe, expect, it } from "vitest";
import {
  absoluteUrl,
  isPrivateHost,
  isSameOrigin,
  normalizeUrl,
  pageKey,
} from "../../src/core/util/url";

describe("normalizeUrl", () => {
  it("lowercases the host and removes the hash", () => {
    expect(normalizeUrl("HTTPS://Example.COM/Path/#section")).toBe(
      "https://example.com/Path",
    );
  });

  it("removes a trailing slash except on the root", () => {
    expect(normalizeUrl("https://example.com/")).toBe("https://example.com/");
    expect(normalizeUrl("https://example.com/path/")).toBe(
      "https://example.com/path",
    );
  });

  it("removes default ports and preserves query order", () => {
    expect(normalizeUrl("https://example.com:443/a?b=2&a=1")).toBe(
      "https://example.com/a?b=2&a=1",
    );
  });
});

describe("absoluteUrl", () => {
  it("resolves relative links against the page URL", () => {
    expect(absoluteUrl("https://example.com/blog/post", "../about")).toBe(
      "https://example.com/about",
    );
  });

  it("rejects non-http protocols", () => {
    expect(absoluteUrl("https://example.com/", "mailto:hi@example.com")).toBeNull();
    expect(absoluteUrl("https://example.com/", "javascript:alert(1)")).toBeNull();
  });
});

describe("isSameOrigin", () => {
  it("compares protocol, host and port", () => {
    expect(isSameOrigin("https://example.com/a", "https://example.com/b")).toBe(
      true,
    );
    expect(isSameOrigin("https://example.com/a", "http://example.com/b")).toBe(
      false,
    );
  });
});

describe("isPrivateHost", () => {
  it("detects private and loopback hosts", () => {
    expect(isPrivateHost("localhost")).toBe(true);
    expect(isPrivateHost("127.0.0.1")).toBe(true);
    expect(isPrivateHost("10.0.0.4")).toBe(true);
    expect(isPrivateHost("192.168.1.10")).toBe(true);
    expect(isPrivateHost("172.20.1.1")).toBe(true);
    expect(isPrivateHost("example.com")).toBe(false);
  });

  it("detects IPv4-mapped IPv6 loopback addresses", () => {
    expect(isPrivateHost("::ffff:127.0.0.1")).toBe(true);
  });
});

describe("pageKey", () => {
  it("collapses index.html onto the directory URL", () => {
    expect(pageKey("https://example.com/index.html")).toBe("https://example.com/");
    expect(pageKey("https://example.com/docs/index.htm")).toBe(
      "https://example.com/docs/",
    );
    expect(pageKey("https://example.com/docs/index.html?x=1")).toBe(
      "https://example.com/docs/?x=1",
    );
  });
});
