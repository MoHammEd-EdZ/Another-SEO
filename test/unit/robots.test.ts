import { describe, expect, it } from "vitest";
import { isPathAllowed, parseRobots } from "../../src/core/crawl/robots";

const ROBOTS = `
User-agent: *
Disallow: /private
Allow: /private/public
Disallow: /*.pdf$
Sitemap: https://example.com/sitemap.xml

User-agent: GPTBot
Disallow: /
`;

describe("parseRobots", () => {
  it("collects sitemaps and groups", () => {
    const robots = parseRobots(ROBOTS);
    expect(robots.sitemaps).toEqual(["https://example.com/sitemap.xml"]);
    expect(robots.groups).toHaveLength(2);
  });
});

describe("isPathAllowed", () => {
  it("uses the longest matching rule", () => {
    const robots = parseRobots(ROBOTS);
    expect(isPathAllowed(robots, "Googlebot", "/blog")).toBe(true);
    expect(isPathAllowed(robots, "Googlebot", "/private/secret")).toBe(false);
    expect(isPathAllowed(robots, "Googlebot", "/private/public/page")).toBe(true);
  });

  it("supports wildcard and end-anchor patterns", () => {
    const robots = parseRobots(ROBOTS);
    expect(isPathAllowed(robots, "Googlebot", "/files/report.pdf")).toBe(false);
    expect(isPathAllowed(robots, "Googlebot", "/files/report.pdf?x=1")).toBe(false);
  });

  it("honours a bot-specific group over the wildcard group", () => {
    const robots = parseRobots(ROBOTS);
    expect(isPathAllowed(robots, "GPTBot", "/blog")).toBe(false);
    expect(isPathAllowed(robots, "ClaudeBot", "/blog")).toBe(true);
  });

  it("treats an empty disallow as allow-all", () => {
    const robots = parseRobots("User-agent: *\nDisallow:\n");
    expect(isPathAllowed(robots, "Googlebot", "/anything")).toBe(true);
  });
});
