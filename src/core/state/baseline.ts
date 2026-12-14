import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { AuditResult } from "../types";
import type { Finding } from "../rules/types";

export interface BaselineFinding {
  id: string;
  ruleId: string;
  title: string;
  pillar: string;
  severity: string;
  scope: Finding["scope"];
  firstSeen: string;
}

export interface Baseline {
  version: 1;
  savedAt: string;
  site: string;
  score: number | null;
  suppressed: boolean;
  findings: BaselineFinding[];
}

export interface Drift {
  baselineAt: string;
  newCount: number;
  fixedCount: number;
  persistingCount: number;
  newFindings: Array<{ id: string; ruleId: string; title: string; severity: string }>;
  fixedFindings: Array<{ id: string; ruleId: string; title: string; severity: string }>;
}

export async function readBaseline(stateDir: string): Promise<Baseline | null> {
  try {
    const parsed = JSON.parse(
      await readFile(path.join(stateDir, "baseline.json"), "utf8"),
    ) as Baseline;
    if (parsed.version !== 1 || !Array.isArray(parsed.findings)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function writeBaseline(
  stateDir: string,
  result: AuditResult,
): Promise<void> {
  await mkdir(stateDir, { recursive: true });
  const baseline: Baseline = {
    version: 1,
    savedAt: result.finishedAt,
    site: result.site.origin,
    score: result.score.siteScore,
    suppressed: result.score.suppressed,
    findings: result.findings.map((finding) => ({
      id: finding.id,
      ruleId: finding.ruleId,
      title: finding.title,
      pillar: finding.pillar,
      severity: finding.severity,
      scope: finding.scope,
      firstSeen: finding.firstSeen ?? result.finishedAt,
    })),
  };
  await writeJsonAtomic(path.join(stateDir, "baseline.json"), baseline);
  await writeJsonAtomic(path.join(stateDir, "last-run.json"), {
    savedAt: result.finishedAt,
    site: result.site.startUrl,
    score: result.score.siteScore,
    outDir: result.outDir,
  });
}

export function compareWithBaseline(
  baseline: Baseline,
  current: Finding[],
): Drift {
  const previous = new Map(baseline.findings.map((finding) => [finding.id, finding]));
  const currentIds = new Set(current.map((finding) => finding.id));
  const added: Finding[] = [];
  for (const finding of current) {
    const old = previous.get(finding.id);
    if (old) {
      finding.firstSeen = old.firstSeen;
    } else {
      added.push(finding);
    }
  }
  const fixed = baseline.findings.filter((finding) => !currentIds.has(finding.id));
  return {
    baselineAt: baseline.savedAt,
    newCount: added.length,
    fixedCount: fixed.length,
    persistingCount: current.length - added.length,
    newFindings: added.slice(0, 50).map((finding) => ({
      id: finding.id,
      ruleId: finding.ruleId,
      title: finding.title,
      severity: finding.severity,
    })),
    fixedFindings: fixed.slice(0, 50).map((finding) => ({
      id: finding.id,
      ruleId: finding.ruleId,
      title: finding.title,
      severity: finding.severity,
    })),
  };
}

async function writeJsonAtomic(file: string, value: unknown): Promise<void> {
  const temporary = `${file}.tmp`;
  await writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, "utf8");
  await rename(temporary, file);
}
