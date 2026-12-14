import path from "node:path";
import { crawlSite } from "./crawl/crawler";
import { evaluateRules } from "./rules/evaluate";
import { computeScore, type BusinessModel } from "./score";
import { writeReports } from "./report";
import {
  compareWithBaseline,
  readBaseline,
  writeBaseline,
} from "./state/baseline";
import type { AuditResult } from "./types";

export interface AuditOptions {
  url: string;
  maxPages?: number;
  outDir?: string;
  stateDir?: string;
  saveBaseline?: boolean;
  allowPrivate?: boolean;
  checkExternal?: boolean;
  fieldData?: boolean;
  model?: BusinessModel;
  lang?: string;
  userAgent?: string;
  timeoutMs?: number;
  delayMs?: number;
}

export async function auditSite(options: AuditOptions): Promise<AuditResult> {
  const startedAt = new Date();
  const lang = options.lang ?? "en";
  const model = options.model ?? "default";
  const maxPages = Math.max(1, options.maxPages ?? 50);
  const outDir =
    options.outDir ??
    path.resolve(
      process.cwd(),
      ".seo",
      "runs",
      startedAt.toISOString().replace(/[:.]/g, "-"),
    );

  const site = await crawlSite({
    url: options.url,
    maxPages,
    allowPrivate: options.allowPrivate,
    checkExternal: options.checkExternal,
    fieldData: options.fieldData,
    userAgent: options.userAgent,
    timeoutMs: options.timeoutMs,
    delayMs: options.delayMs,
  });

  const evaluation = evaluateRules(site);
  const score = computeScore({
    model,
    rules: evaluation.scoreInputs,
    pagesAudited: site.pages.length,
  });

  const finishedAt = new Date();
  const now = finishedAt.toISOString();
  const stateDir = options.stateDir ?? path.resolve(process.cwd(), ".seo");
  const baseline = await readBaseline(stateDir);
  const drift = baseline
    ? compareWithBaseline(baseline, evaluation.findings)
    : undefined;
  for (const finding of evaluation.findings) {
    if (!finding.firstSeen) finding.firstSeen = now;
    finding.lastSeen = now;
  }

  const counts = {
    pages: site.pages.length,
    findings: evaluation.findings.length,
    bySeverity: countBy(evaluation.findings, (finding) => finding.severity),
    byPillar: countBy(evaluation.findings, (finding) => finding.pillar),
  };

  const limitations: string[] = [];
  if (site.pages.length === 0) {
    limitations.push(
      "No HTML page could be fetched. Check the URL, network access and robots.txt, then re-run.",
    );
  }
  if (site.pages.length > 0 && site.pages.length < 3) {
    limitations.push(
      "Fewer than three pages were audited, so no site score is reported. Use the single-page audit for a page-level review.",
    );
  }
  if (score.suppressed && site.pages.length >= 3) {
    limitations.push(...score.suppressionReasons);
  }
  if (!options.fieldData) {
    limitations.push(
      "Core Web Vitals field data was not enabled. Experience uses server, HTML and lab-style evidence only.",
    );
  } else if (!site.fieldData?.available) {
    limitations.push(
      `Field data was requested but unavailable: ${site.fieldData?.reason ?? "unknown reason"}.`,
    );
  }
  if (!options.checkExternal) {
    limitations.push(
      "External links were not checked. Use --check-external to verify outbound destinations.",
    );
  }
  limitations.push(
    "Backlinks are not measured by the engine; import an export or connect a provider.",
    "The measured score is a rule-based baseline, not a ranking, traffic or revenue forecast.",
    `The crawl was capped at ${maxPages} page${maxPages === 1 ? "" : "s"}; coverage is reported above.`,
    `Network contact was limited to: ${site.networkOrigins.join(", ") || "none"}.`,
  );
  if (!baseline) {
    limitations.push(
      "No stored baseline was found, so this run cannot report drift. Run with --save-baseline to store one.",
    );
  }

  const result: AuditResult = {
    outDir,
    startedAt: startedAt.toISOString(),
    finishedAt: now,
    durationMs: finishedAt.getTime() - startedAt.getTime(),
    mode: "engine",
    lang,
    site,
    pages: site.pages,
    findings: evaluation.findings,
    score,
    drift,
    counts,
    limitations,
  };

  await writeReports(result);
  if (options.saveBaseline) await writeBaseline(stateDir, result);
  return result;
}

function countBy<T>(items: T[], key: (item: T) => string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const item of items) {
    const value = key(item);
    counts[value] = (counts[value] ?? 0) + 1;
  }
  return Object.fromEntries(
    Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)),
  );
}
