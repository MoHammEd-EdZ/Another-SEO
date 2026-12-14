import { createServer, type Server } from "node:http";
import { readFile, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { auditSite } from "../../src/core/audit";

const here = path.dirname(fileURLToPath(import.meta.url));
const fixtureRoot = path.resolve(here, "..", "fixtures", "site");
const tmpRoot = path.resolve(here, "..", "tmp", "golden");

let server: Server;
let origin: string;

const contentTypes: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".png": "image/png",
};

beforeAll(async () => {
  server = createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    if (url.pathname === "/old") {
      res.writeHead(301, { Location: "/about.html" });
      res.end();
      return;
    }
    const relative = url.pathname === "/" ? "index.html" : url.pathname.replace(/^\//, "");
    const file = path.join(fixtureRoot, relative);
    try {
      const raw = await readFile(file);
      const extension = path.extname(file);
      const body = [".html", ".txt", ".xml"].includes(extension)
        ? Buffer.from(
            raw.toString("utf8").replaceAll("http://127.0.0.1", origin),
            "utf8",
          )
        : raw;
      res.writeHead(200, {
        "content-type": contentTypes[extension] ?? "application/octet-stream",
      });
      res.end(body);
    } catch {
      res.writeHead(404, { "content-type": "text/html; charset=utf-8" });
      res.end("<html><body><h1>Not found</h1></body></html>");
    }
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("no server address");
  origin = `http://127.0.0.1:${address.port}`;
});

afterAll(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

describe("auditSite golden path", () => {
  it("crawls, finds issues, scores and writes reports deterministically", async () => {
    await rm(tmpRoot, { recursive: true, force: true });

    const first = await auditSite({
      url: `${origin}/`,
      maxPages: 10,
      outDir: path.join(tmpRoot, "run-1"),
      stateDir: path.join(tmpRoot, "state"),
      saveBaseline: true,
      allowPrivate: true,
      fieldData: false,
      checkExternal: false,
    });

    expect(first.pages.length).toBeGreaterThanOrEqual(4);
    expect(first.findings.some((finding) => finding.ruleId === "ST-009")).toBe(true);
    expect(first.findings.some((finding) => finding.ruleId === "ST-013")).toBe(true);
    expect(first.findings.some((finding) => finding.ruleId === "RE-001")).toBe(true);
    expect(first.score.pillars.structure.score).not.toBeNull();
    expect(first.score.pillarsScored).toBeGreaterThanOrEqual(4);
    expect(first.score.siteScore).not.toBeNull();

    for (const file of ["findings.json", "summary.json", "report.md", "report.html"]) {
      await expect(stat(path.join(first.outDir, file))).resolves.toBeTruthy();
    }

    const second = await auditSite({
      url: `${origin}/`,
      maxPages: 10,
      outDir: path.join(tmpRoot, "run-2"),
      stateDir: path.join(tmpRoot, "state"),
      allowPrivate: true,
      fieldData: false,
      checkExternal: false,
    });

    expect(ids(second)).toEqual(ids(first));
    expect(second.score.siteScore).toBe(first.score.siteScore);
    expect(second.drift).toBeDefined();
    expect(second.drift?.newCount).toBe(0);
    expect(second.drift?.fixedCount).toBe(0);
    expect(second.drift?.persistingCount).toBe(first.findings.length);
    await expect(
      stat(path.join(tmpRoot, "state", "baseline.json")),
    ).resolves.toBeTruthy();
  });

  it("reports insufficient evidence instead of inventing a score", async () => {
    const result = await auditSite({
      url: `${origin}/noindex.html`,
      maxPages: 1,
      outDir: path.join(tmpRoot, "single"),
      stateDir: path.join(tmpRoot, "state-single"),
      allowPrivate: true,
      fieldData: false,
      checkExternal: false,
    });
    expect(result.pages).toHaveLength(1);
    expect(result.score.suppressed).toBe(true);
    expect(result.score.siteScore).toBeNull();
  });
});

function ids(result: { findings: Array<{ id: string }> }): string[] {
  return result.findings.map((finding) => finding.id).sort();
}
