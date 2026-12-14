import { describe, expect, it } from "vitest";
import { RULES } from "../../src/core/rules/catalog";
import { PILLARS } from "../../src/core/score";

describe("rule catalogue", () => {
  it("has unique, well-formed IDs", () => {
    const ids = RULES.map((rule) => rule.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) {
      expect(id).toMatch(/^[A-Z]{2}-\d{3}$/);
    }
  });

  it("covers every SEARCH pillar", () => {
    for (const pillar of PILLARS) {
      expect(RULES.some((rule) => rule.pillar === pillar)).toBe(true);
    }
  });

  it("gives every rule evidence, a fix and a verification step", () => {
    for (const rule of RULES) {
      expect(rule.weight).toBeGreaterThan(0);
      expect(rule.confidence).toBeGreaterThan(0);
      expect(rule.fix.steps.length).toBeGreaterThanOrEqual(2);
      expect(rule.verify.method.length).toBeGreaterThan(10);
      expect(rule.verify.expected.length).toBeGreaterThan(10);
      expect(rule.references.length).toBeGreaterThan(0);
      expect(rule.whyItMatters.length).toBeGreaterThan(30);
    }
  });

  it("keeps the measured authority rules honest about missing data", () => {
    const backlinks = RULES.find((rule) => rule.id === "AU-007");
    expect(backlinks?.evaluate({} as never).status).toBe("unknown");
  });
});
