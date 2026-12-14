export type Pillar =
  | "structure"
  | "experience"
  | "authority"
  | "relevance"
  | "conversion"
  | "horizon";

export type BusinessModel =
  | "saas"
  | "local"
  | "ecommerce"
  | "publisher"
  | "agency"
  | "marketplace"
  | "default";

export type Severity = "critical" | "high" | "medium" | "low";

export type RuleOutcome = "scored" | "unknown" | "not_applicable";

export interface RuleScoreInput {
  ruleId: string;
  pillar: Pillar;
  weight: number;
  scope: "page" | "site";
  severity: Severity;
  outcome: RuleOutcome;
  passed: number;
  applicable: number;
  criticalFailure?: boolean;
}

export interface PillarScore {
  pillar: Pillar;
  score: number | null;
  rawScore: number | null;
  capped: boolean;
  rules: number;
  evidencedRules: number;
  evidencedWeight: number;
  applicableWeight: number;
  coverage: number;
  reasons: string[];
}

export interface ScoreResult {
  model: BusinessModel;
  methodology: string;
  siteScore: number | null;
  suppressed: boolean;
  suppressionReasons: string[];
  pillarsScored: number;
  evidenceCoverage: number;
  confidence: "high" | "medium" | "low";
  pagesAudited?: number;
  pillars: Record<Pillar, PillarScore>;
}

export const METHODOLOGY_VERSION = "1.0.0";

export const PILLAR_WEIGHTS: Record<
  BusinessModel,
  Record<Pillar, number>
> = {
  saas: {
    structure: 15,
    experience: 15,
    authority: 20,
    relevance: 25,
    conversion: 15,
    horizon: 10,
  },
  local: {
    structure: 10,
    experience: 10,
    authority: 15,
    relevance: 20,
    conversion: 25,
    horizon: 20,
  },
  ecommerce: {
    structure: 20,
    experience: 15,
    authority: 10,
    relevance: 20,
    conversion: 20,
    horizon: 15,
  },
  publisher: {
    structure: 15,
    experience: 10,
    authority: 20,
    relevance: 30,
    conversion: 10,
    horizon: 15,
  },
  agency: {
    structure: 15,
    experience: 15,
    authority: 20,
    relevance: 20,
    conversion: 20,
    horizon: 10,
  },
  marketplace: {
    structure: 20,
    experience: 15,
    authority: 10,
    relevance: 25,
    conversion: 15,
    horizon: 15,
  },
  default: {
    structure: 20,
    experience: 15,
    authority: 15,
    relevance: 25,
    conversion: 10,
    horizon: 15,
  },
};

export const PILLARS: Pillar[] = [
  "structure",
  "experience",
  "authority",
  "relevance",
  "conversion",
  "horizon",
];

const MIN_EVIDENCED_RULES = 3;
const MIN_RULE_COVERAGE = 0.5;
const MIN_SCORED_PILLARS = 4;
const MIN_SITE_COVERAGE = 0.6;
const MIN_BASELINE_PAGES = 3;
const CRITICAL_CAP = 60;

export function computeScore(input: {
  model: BusinessModel;
  rules: RuleScoreInput[];
  pagesAudited?: number;
}): ScoreResult {
  const model = input.model;
  const weights = PILLAR_WEIGHTS[model];
  const pillars = {} as Record<Pillar, PillarScore>;

  for (const pillar of PILLARS) {
    const applicable = input.rules.filter(
      (rule) => rule.pillar === pillar && rule.outcome !== "not_applicable",
    );
    const evidenced = applicable.filter(
      (rule) =>
        rule.outcome === "scored" && rule.applicable > 0 && rule.weight > 0,
    );
    const applicableWeight = sum(applicable.map((rule) => rule.weight));
    const evidencedWeight = sum(evidenced.map((rule) => rule.weight));
    const coverage = applicableWeight > 0 ? evidencedWeight / applicableWeight : 0;
    const reasons: string[] = [];

    let score: number | null = null;
    let rawScore: number | null = null;
    let capped = false;

    if (evidenced.length < MIN_EVIDENCED_RULES) {
      reasons.push(
        `Only ${evidenced.length} evidenced rule${evidenced.length === 1 ? "" : "s"}; at least ${MIN_EVIDENCED_RULES} are required for a pillar score.`,
      );
    }
    if (coverage < MIN_RULE_COVERAGE) {
      reasons.push(
        `Only ${Math.round(coverage * 100)}% of applicable rule weight has evidence; 50% is required.`,
      );
    }

    if (evidenced.length >= MIN_EVIDENCED_RULES && coverage >= MIN_RULE_COVERAGE) {
      const passWeight = sum(
        evidenced.map(
          (rule) => rule.weight * clamp(rule.passed / rule.applicable, 0, 1),
        ),
      );
      rawScore = evidencedWeight > 0 ? (100 * passWeight) / evidencedWeight : 0;
      score = round1(rawScore);
      const criticalFailure = evidenced.some(
        (rule) =>
          rule.scope === "site" &&
          (rule.criticalFailure ||
            (rule.severity === "critical" && rule.passed < rule.applicable)),
      );
      if (criticalFailure && score > CRITICAL_CAP) {
        score = CRITICAL_CAP;
        capped = true;
        reasons.push(
          `Critical site-scoped failure caps this pillar at ${CRITICAL_CAP} until resolved.`,
        );
      }
    }

    pillars[pillar] = {
      pillar,
      score,
      rawScore: rawScore === null ? null : round1(rawScore),
      capped,
      rules: applicable.length,
      evidencedRules: evidenced.length,
      evidencedWeight: round1(evidencedWeight),
      applicableWeight: round1(applicableWeight),
      coverage: round2(coverage),
      reasons,
    };
  }

  const scoredPillars = PILLARS.filter((pillar) => pillars[pillar].score !== null);
  const totalApplicableWeight = sum(
    PILLARS.map((pillar) => pillars[pillar].applicableWeight),
  );
  const totalEvidencedWeight = sum(
    PILLARS.map((pillar) => pillars[pillar].evidencedWeight),
  );
  const evidenceCoverage =
    totalApplicableWeight > 0 ? totalEvidencedWeight / totalApplicableWeight : 0;

  const suppressionReasons: string[] = [];
  if (scoredPillars.length < MIN_SCORED_PILLARS) {
    suppressionReasons.push(
      `Only ${scoredPillars.length} of 6 pillars are scored; at least ${MIN_SCORED_PILLARS} are required.`,
    );
  }
  if (evidenceCoverage < MIN_SITE_COVERAGE) {
    suppressionReasons.push(
      `Evidence coverage is ${Math.round(evidenceCoverage * 100)}%; at least 60% is required.`,
    );
  }
  if (
    input.pagesAudited !== undefined &&
    input.pagesAudited < MIN_BASELINE_PAGES
  ) {
    suppressionReasons.push(
      `A site baseline needs at least ${MIN_BASELINE_PAGES} audited pages; ${input.pagesAudited} audited. Use the page audit for a single URL.`,
    );
  }

  const suppressed = suppressionReasons.length > 0;
  let siteScore: number | null = null;
  if (!suppressed && scoredPillars.length > 0) {
    const weighted = sum(
      scoredPillars.map(
        (pillar) => pillars[pillar].score! * weights[pillar],
      ),
    );
    const weightSum = sum(scoredPillars.map((pillar) => weights[pillar]));
    siteScore = weightSum > 0 ? round1(weighted / weightSum) : null;
  }

  const confidence: ScoreResult["confidence"] =
    evidenceCoverage >= 0.8 && scoredPillars.length >= 5
      ? "high"
      : evidenceCoverage >= 0.6 && scoredPillars.length >= 4
        ? "medium"
        : "low";

  return {
    model,
    methodology: METHODOLOGY_VERSION,
    siteScore,
    suppressed,
    suppressionReasons,
    pillarsScored: scoredPillars.length,
    evidenceCoverage: round2(evidenceCoverage),
    confidence,
    pagesAudited: input.pagesAudited,
    pillars,
  };
}

function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}
