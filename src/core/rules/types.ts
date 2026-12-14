import type { AuditedPage, SiteContext } from "../crawl/crawler";
import type { Pillar, Severity } from "../score";

export type RuleStatus =
  | "pass"
  | "fail"
  | "warn"
  | "unknown"
  | "not_applicable";

export interface RuleEvaluation {
  status: RuleStatus;
  evidence?: Record<string, unknown>;
  evidenceKey?: string;
  message?: string;
}

export interface RuleContext {
  site: SiteContext;
  pages: AuditedPage[];
  origin: string;
  page?: AuditedPage;
}

export interface RuleDefinition {
  id: string;
  title: string;
  pillar: Pillar;
  scope: "page" | "site";
  weight: number;
  severity: Severity;
  confidence: number;
  whyItMatters: string;
  fix: {
    summary: string;
    steps: string[];
    owner: "developer" | "content" | "marketer" | "designer" | "analyst";
  };
  verify: { method: string; expected: string };
  references: string[];
  tags: string[];
  since: string;
  evaluate(ctx: RuleContext): RuleEvaluation;
}

export interface Finding {
  id: string;
  ruleId: string;
  source: "engine";
  judgment: false;
  title: string;
  pillar: Pillar;
  severity: Severity;
  confidence: number;
  scope: { type: "page" | "site"; url: string };
  evidence: Record<string, unknown>;
  impact: {
    traffic: "high" | "medium" | "low";
    conversion: "high" | "medium" | "low";
    effort: "high" | "medium" | "low";
  };
  whyItMatters: string;
  fix: RuleDefinition["fix"];
  verify: RuleDefinition["verify"];
  references: string[];
  tags: string[];
  i18nKey: string;
  status: "open";
  firstSeen?: string;
  lastSeen?: string;
}

export interface RuleOutcomeRecord {
  url: string;
  status: RuleStatus;
  evidenceKey?: string;
}

export interface RuleResult {
  rule: RuleDefinition;
  status: RuleStatus;
  passed: number;
  applicable: number;
  outcomes: RuleOutcomeRecord[];
  findings: Finding[];
}

export function pass(evidence?: Record<string, unknown>): RuleEvaluation {
  return { status: "pass", evidence };
}

export function fail(
  message: string,
  evidence: Record<string, unknown> = {},
  evidenceKey?: string,
): RuleEvaluation {
  return { status: "fail", message, evidence, evidenceKey };
}

export function warn(
  message: string,
  evidence: Record<string, unknown> = {},
  evidenceKey?: string,
): RuleEvaluation {
  return { status: "warn", message, evidence, evidenceKey };
}

export function unknown(message: string): RuleEvaluation {
  return { status: "unknown", message };
}

export function notApplicable(message: string): RuleEvaluation {
  return { status: "not_applicable", message };
}
