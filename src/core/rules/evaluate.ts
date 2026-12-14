import { createHash } from "node:crypto";
import type { SiteContext } from "../crawl/crawler";
import type { Pillar, Severity } from "../score";
import { PILLARS } from "../score";
import { RULES } from "./catalog";
import type {
  Finding,
  RuleContext,
  RuleDefinition,
  RuleEvaluation,
  RuleResult,
  RuleStatus,
} from "./types";

export interface RuleEngineResult {
  findings: Finding[];
  results: RuleResult[];
  scoreInputs: Array<{
    ruleId: string;
    pillar: Pillar;
    weight: number;
    scope: "page" | "site";
    severity: Severity;
    outcome: "scored" | "unknown" | "not_applicable";
    passed: number;
    applicable: number;
    criticalFailure?: boolean;
  }>;
}

export function evaluateRules(site: SiteContext): RuleEngineResult {
  const findings: Finding[] = [];
  const results: RuleResult[] = [];
  const scoreInputs: RuleEngineResult["scoreInputs"] = [];

  for (const rule of RULES) {
    const contexts: RuleContext[] =
      rule.scope === "page"
        ? site.pages.map((page) => ({
            site,
            pages: site.pages,
            origin: site.origin,
            page,
          }))
        : [{ site, pages: site.pages, origin: site.origin }];

    const outcomes: RuleResult["outcomes"] = [];
    let passed = 0;
    let applicable = 0;
    let failed = 0;
    let warned = 0;
    let unknownCount = 0;

    for (const context of contexts) {
      const evaluation = safeEvaluate(rule, context);
      const url = context.page?.url ?? site.origin;
      outcomes.push({
        url,
        status: evaluation.status,
        evidenceKey: evaluation.evidenceKey,
      });

      if (evaluation.status === "pass") {
        passed += 1;
        applicable += 1;
      } else if (evaluation.status === "warn") {
        passed += 0.5;
        applicable += 1;
        warned += 1;
      } else if (evaluation.status === "fail") {
        applicable += 1;
        failed += 1;
      } else if (evaluation.status === "unknown") {
        unknownCount += 1;
      }

      if (evaluation.status === "fail" || evaluation.status === "warn") {
        findings.push(
          toFinding(rule, context, evaluation, rule.scope === "site" ? site.origin : url),
        );
      }
    }

    const status: RuleStatus =
      applicable === 0
        ? "unknown"
        : passed >= applicable
          ? "pass"
          : failed > 0
            ? "fail"
            : "warn";

    results.push({
      rule,
      status,
      passed,
      applicable,
      outcomes,
      findings: findings.filter((finding) => finding.ruleId === rule.id),
    });

    scoreInputs.push({
      ruleId: rule.id,
      pillar: rule.pillar,
      weight: rule.weight,
      scope: rule.scope,
      severity: rule.severity,
      outcome:
        applicable > 0 ? "scored" : unknownCount > 0 ? "unknown" : "not_applicable",
      passed,
      applicable,
      criticalFailure:
        rule.severity === "critical" && rule.scope === "site" && failed > 0,
    });
  }

  findings.sort(compareFindings);

  return { findings, results, scoreInputs };
}

function safeEvaluate(
  rule: RuleDefinition,
  context: RuleContext,
): RuleEvaluation {
  try {
    return rule.evaluate(context);
  } catch (error) {
    return {
      status: "unknown",
      message: error instanceof Error ? error.message : String(error),
    };
  }
}

function toFinding(
  rule: RuleDefinition,
  context: RuleContext,
  evaluation: RuleEvaluation,
  url: string,
): Finding {
  const evidenceKey = evaluation.evidenceKey ?? "";
  const id = `${rule.id}:${hash(`${rule.id}|${url}|${evidenceKey}`)}`;
  return {
    id,
    ruleId: rule.id,
    source: "engine",
    judgment: false,
    title: rule.title,
    pillar: rule.pillar,
    severity: rule.severity,
    confidence: rule.confidence,
    scope: { type: rule.scope, url },
    evidence: {
      ...evaluation.evidence,
      outcome: evaluation.status,
      message: evaluation.message ?? null,
      page: context.page?.url ?? null,
    },
    impact: impactFor(rule),
    whyItMatters: rule.whyItMatters,
    fix: rule.fix,
    verify: rule.verify,
    references: rule.references,
    tags: rule.tags,
    i18nKey: `rules.${rule.id.toLowerCase().replace(/-/g, "_")}`,
    status: "open",
  };
}

function impactFor(rule: RuleDefinition): Finding["impact"] {
  const severityRank: Record<Severity, number> = {
    critical: 3,
    high: 2,
    medium: 1,
    low: 0,
  };
  const rank = severityRank[rule.severity];
  const traffic =
    rule.pillar === "structure" || rule.pillar === "relevance"
      ? rank >= 2
        ? "high"
        : "medium"
      : rank >= 2
        ? "medium"
        : "low";
  const conversion =
    rule.pillar === "conversion" || rule.pillar === "experience"
      ? rank >= 2
        ? "high"
        : "medium"
      : "low";
  const effort =
    rule.fix.owner === "developer"
      ? "medium"
      : rule.fix.owner === "content"
        ? "low"
        : "low";
  return { traffic, conversion, effort };
}

function hash(value: string): string {
  return createHash("sha256").update(value).digest("hex").slice(0, 12);
}

function compareFindings(a: Finding, b: Finding): number {
  const pillarDiff = PILLARS.indexOf(a.pillar) - PILLARS.indexOf(b.pillar);
  if (pillarDiff !== 0) return pillarDiff;
  const severityRank: Record<Severity, number> = {
    critical: 0,
    high: 1,
    medium: 2,
    low: 3,
  };
  const severityDiff = severityRank[a.severity] - severityRank[b.severity];
  if (severityDiff !== 0) return severityDiff;
  const ruleDiff = a.ruleId.localeCompare(b.ruleId);
  if (ruleDiff !== 0) return ruleDiff;
  return a.scope.url.localeCompare(b.scope.url);
}
