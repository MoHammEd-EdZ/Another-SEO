import type { SiteContext, AuditedPage } from "./crawl/crawler";
import type { Finding } from "./rules/types";
import type { ScoreResult } from "./score";
import type { Drift } from "./state/baseline";

export interface AuditResult {
  outDir: string;
  startedAt: string;
  finishedAt: string;
  durationMs: number;
  mode: "engine";
  lang: string;
  site: SiteContext;
  pages: AuditedPage[];
  findings: Finding[];
  score: ScoreResult;
  drift?: Drift;
  counts: {
    pages: number;
    findings: number;
    bySeverity: Record<string, number>;
    byPillar: Record<string, number>;
  };
  limitations: string[];
}
