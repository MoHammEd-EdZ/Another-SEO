import { describe, expect, it } from "vitest";
import { computeScore, type RuleScoreInput } from "../../src/core/score";

function rule(
  id: string,
  pillar: RuleScoreInput["pillar"],
  weight: number,
  passed: number,
  applicable: number,
  options: Partial<RuleScoreInput> = {},
): RuleScoreInput {
  return {
    ruleId: id,
    pillar,
    weight,
    scope: "page",
    severity: "medium",
    outcome: "scored",
    passed,
    applicable,
    ...options,
  };
}

describe("computeScore", () => {
  it("scores a pillar from rule pass rates, not URL counts", () => {
    const result = computeScore({
      model: "default",
      rules: [
        rule("S1", "structure", 1, 1, 1),
        rule("S2", "structure", 1, 1, 1),
        rule("S3", "structure", 1, 0, 1),
      ],
    });
    expect(result.pillars.structure.score).toBeCloseTo(66.67, 1);
    expect(result.pillars.structure.rules).toBe(3);
  });

  it("excludes unknown rules from the denominator", () => {
    const result = computeScore({
      model: "default",
      rules: [
        rule("S1", "structure", 1, 1, 1),
        rule("S2", "structure", 1, 1, 1),
        rule("S3", "structure", 1, 1, 1),
        rule("S4", "structure", 1, 0, 1, { outcome: "unknown" }),
      ],
    });
    expect(result.pillars.structure.score).toBe(100);
    expect(result.pillars.structure.evidencedWeight).toBe(3);
  });

  it("marks a pillar with too little evidence as unscored", () => {
    const result = computeScore({
      model: "default",
      rules: [
        rule("S1", "structure", 1, 1, 1),
        rule("S2", "structure", 1, 0, 1),
      ],
    });
    expect(result.pillars.structure.score).toBeNull();
    expect(result.pillars.structure.reasons.join(" ")).toContain("evidence");
  });

  it("caps a pillar after a critical site-scoped failure", () => {
    const result = computeScore({
      model: "default",
      rules: [
        rule("S1", "structure", 10, 1, 1),
        rule("S2", "structure", 10, 1, 1),
        rule("S3", "structure", 10, 1, 1),
        rule("S4", "structure", 10, 0, 1, {
          scope: "site",
          severity: "critical",
          criticalFailure: true,
        }),
      ],
    });
    expect(result.pillars.structure.score).toBe(60);
    expect(result.pillars.structure.capped).toBe(true);
  });

  it("suppresses the overall score when fewer than four pillars are scored", () => {
    const result = computeScore({
      model: "default",
      rules: [
        rule("S1", "structure", 1, 1, 1),
        rule("S2", "structure", 1, 1, 1),
        rule("S3", "structure", 1, 1, 1),
        rule("E1", "experience", 1, 1, 1),
        rule("E2", "experience", 1, 1, 1),
        rule("E3", "experience", 1, 1, 1),
        rule("A1", "authority", 1, 1, 1),
        rule("A2", "authority", 1, 1, 1),
        rule("A3", "authority", 1, 1, 1),
        rule("R1", "relevance", 1, 1, 1),
        rule("R2", "relevance", 1, 1, 1),
        rule("R3", "relevance", 1, 1, 1),
      ],
    });
    expect(result.pillarsScored).toBe(4);
    expect(result.siteScore).not.toBeNull();
    expect(result.suppressed).toBe(false);
  });

  it("suppresses the overall score when coverage is below 60 percent", () => {
    const result = computeScore({
      model: "default",
      rules: [
        rule("S1", "structure", 1, 1, 1),
        rule("S2", "structure", 1, 1, 1),
        rule("S3", "structure", 1, 1, 1),
        rule("E1", "experience", 1, 1, 1, { outcome: "unknown" }),
        rule("E2", "experience", 1, 1, 1, { outcome: "unknown" }),
        rule("E3", "experience", 1, 1, 1, { outcome: "unknown" }),
        rule("A1", "authority", 1, 1, 1, { outcome: "unknown" }),
        rule("A2", "authority", 1, 1, 1, { outcome: "unknown" }),
        rule("A3", "authority", 1, 1, 1, { outcome: "unknown" }),
        rule("R1", "relevance", 1, 1, 1, { outcome: "unknown" }),
        rule("R2", "relevance", 1, 1, 1, { outcome: "unknown" }),
        rule("R3", "relevance", 1, 1, 1, { outcome: "unknown" }),
      ],
    });
    expect(result.evidenceCoverage).toBeLessThan(0.6);
    expect(result.siteScore).toBeNull();
    expect(result.suppressed).toBe(true);
  });
});
