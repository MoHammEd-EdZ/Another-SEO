import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  compareWithBaseline,
  readBaseline,
  writeBaseline,
} from "../../src/core/state/baseline";
import type { AuditResult } from "../../src/core/types";
import type { Finding } from "../../src/core/rules/types";

const tempDirs: string[] = [];

afterEach(async () => {
  for (const dir of tempDirs.splice(0)) {
    await rm(dir, { recursive: true, force: true });
  }
});

describe("baseline state", () => {
  it("writes and reads a baseline snapshot atomically", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "aseo-baseline-"));
    tempDirs.push(dir);
    const result = makeResult([makeFinding("ST-001", "https://example.com/")]);

    await writeBaseline(dir, result);

    const baseline = await readBaseline(dir);
    expect(baseline?.version).toBe(1);
    expect(baseline?.site).toBe("https://example.com");
    expect(baseline?.score).toBe(72);
    expect(baseline?.findings).toHaveLength(1);
    expect(baseline?.findings[0]?.id).toBe("ST-001:aaaa");
  });

  it("classifies new, fixed and persisting findings and keeps firstSeen", () => {
    const baseline = {
      version: 1 as const,
      savedAt: "2026-12-01T00:00:00.000Z",
      site: "https://example.com",
      score: 60,
      suppressed: false,
      findings: [
        {
          id: "ST-001:aaaa",
          ruleId: "ST-001",
          title: "Old",
          pillar: "structure",
          severity: "high",
          scope: { type: "page" as const, url: "https://example.com/" },
          firstSeen: "2026-11-01T00:00:00.000Z",
        },
        {
          id: "ST-002:bbbb",
          ruleId: "ST-002",
          title: "Fixed",
          pillar: "structure",
          severity: "medium",
          scope: { type: "page" as const, url: "https://example.com/" },
          firstSeen: "2026-11-01T00:00:00.000Z",
        },
      ],
    };
    const persisting = makeFinding("ST-001", "https://example.com/");
    persisting.id = "ST-001:aaaa";
    const added = makeFinding("ST-003", "https://example.com/new");

    const drift = compareWithBaseline(baseline, [persisting, added]);

    expect(drift.baselineAt).toBe("2026-12-01T00:00:00.000Z");
    expect(drift.newCount).toBe(1);
    expect(drift.fixedCount).toBe(1);
    expect(drift.persistingCount).toBe(1);
    expect(drift.newFindings[0]?.ruleId).toBe("ST-003");
    expect(drift.fixedFindings[0]?.ruleId).toBe("ST-002");
    expect(persisting.firstSeen).toBe("2026-11-01T00:00:00.000Z");
  });

  it("returns null for a missing or invalid baseline", async () => {
    const dir = await mkdtemp(path.join(os.tmpdir(), "aseo-baseline-"));
    tempDirs.push(dir);
    expect(await readBaseline(dir)).toBeNull();
  });
});

function makeFinding(ruleId: string, url: string): Finding {
  return {
    id: `${ruleId}:aaaa`,
    ruleId,
    source: "engine",
    judgment: false,
    title: `Finding ${ruleId}`,
    pillar: "structure",
    severity: "high",
    confidence: 0.9,
    scope: { type: "page", url },
    evidence: {},
    impact: { traffic: "high", conversion: "medium", effort: "low" },
    whyItMatters: "Because it matters.",
    fix: { summary: "Fix it.", steps: ["Step one."], owner: "developer" },
    verify: { method: "Re-run the audit.", expected: "The rule passes." },
    references: ["https://example.com/reference"],
    tags: ["test"],
    i18nKey: "test.finding",
    status: "open",
  };
}

function makeResult(findings: Finding[]): AuditResult {
  return {
    outDir: "out",
    startedAt: "2026-12-13T00:00:00.000Z",
    finishedAt: "2026-12-13T00:01:00.000Z",
    durationMs: 60000,
    mode: "engine",
    lang: "en",
    site: {
      startUrl: "https://example.com/",
      origin: "https://example.com",
    } as AuditResult["site"],
    pages: [],
    findings,
    score: {
      model: "default",
      methodology: "1.0.0",
      siteScore: 72,
      suppressed: false,
      suppressionReasons: [],
      pillarsScored: 6,
      evidenceCoverage: 0.9,
      confidence: "high",
      pillars: {} as never,
    },
    counts: {
      pages: 0,
      findings: findings.length,
      bySeverity: {},
      byPillar: {},
    },
    limitations: [],
  };
}
