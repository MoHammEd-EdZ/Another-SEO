import type { Severity } from "./score";
import type { Finding } from "./rules/types";

export const SEVERITY_ORDER: Severity[] = [
  "critical",
  "high",
  "medium",
  "low",
];

export function severityRank(severity: Severity): number {
  return SEVERITY_ORDER.indexOf(severity);
}

/**
 * Risk-first ordering for executive summaries. The report body stays grouped
 * by pillar; this ordering is only for "top risks" and terminal output.
 */
export function rankFindings(findings: Finding[]): Finding[] {
  return [...findings].sort((a, b) => {
    const severity = severityRank(a.severity) - severityRank(b.severity);
    if (severity !== 0) return severity;
    const confidence = b.confidence - a.confidence;
    if (confidence !== 0) return confidence;
    const rule = a.ruleId.localeCompare(b.ruleId);
    if (rule !== 0) return rule;
    return a.scope.url.localeCompare(b.scope.url);
  });
}
