import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import type { AuditResult } from "../types";
import type { Finding } from "../rules/types";
import { PILLARS } from "../score";
import { rankFindings } from "../findings";

const LABELS = {
  en: {
    report: "SEO Audit Report",
    generated: "Generated",
    scope: "Scope and limitations",
    scorecard: "SEARCH scorecard",
    overall: "Overall score",
    coverage: "Evidence coverage",
    confidence: "Confidence",
    pages: "Pages audited",
    crawlCoverage: "Crawl coverage",
    pillarsScored: "Pillars scored",
    insufficient: "Insufficient evidence",
    baseline: "Baseline incomplete",
    pillar: "Pillar",
    score: "Score",
    weight: "Weight",
    rules: "Rules",
    topRisks: "Top risks",
    drift: "Changes since baseline",
    baselineAt: "Compared with baseline",
    newFindings: "New",
    fixedFindings: "Fixed",
    persisting: "Persisting",
    findings: "Findings",
    noFindings: "No engine findings in this pillar.",
    evidence: "Evidence",
    why: "Why it matters",
    fix: "How to fix it",
    verify: "How to verify",
    owner: "Owner",
    methodology: "Methodology",
    network: "Network origins contacted",
    limitationsNote:
      "The measured score uses deterministic engine rules only. Expert assessment is separate and cannot change it.",
    roadmap: "Suggested sequencing",
    immediate: "Now (critical and high)",
    next: "Next (medium)",
    later: "Later (low)",
    none: "None.",
    page: "Page",
    site: "Site",
    languageNote:
      "Phase 1 engine text is English with stable i18n keys; translate the narrative into the client's language.",
  },
  ar: {
    report: "تقرير تدقيق SEO",
    generated: "تاريخ التوليد",
    scope: "النطاق والقيود",
    scorecard: "بطاقة منهجية SEARCH",
    overall: "الدرجة الكلية",
    coverage: "تغطية الأدلة",
    confidence: "الثقة",
    pages: "الصفحات المدققة",
    crawlCoverage: "تغطية الزحف",
    pillarsScored: "الركائز المُقيَّمة",
    insufficient: "أدلة غير كافية",
    baseline: "خط أساس غير مكتمل",
    pillar: "الركيزة",
    score: "الدرجة",
    weight: "الوزن",
    rules: "القواعد",
    topRisks: "أهم المخاطر",
    drift: "التغييرات منذ خط الأساس",
    baselineAt: "مقارنة بخط الأساس",
    newFindings: "جديدة",
    fixedFindings: "تم إصلاحها",
    persisting: "مستمرة",
    findings: "الملاحظات",
    noFindings: "لا توجد ملاحظات من المحرك في هذه الركيزة.",
    evidence: "الدليل",
    why: "لماذا يهم",
    fix: "طريقة الإصلاح",
    verify: "طريقة التحقق",
    owner: "المسؤول",
    methodology: "المنهجية",
    network: "النطاقات التي تم الاتصال بها",
    limitationsNote:
      "الدرجة المقاسة تعتمد على قواعد المحرك الحتمية فقط. تقييم الخبراء منفصل ولا يغيّرها.",
    roadmap: "التسلسل المقترح",
    immediate: "الآن (حرج ومرتفع)",
    next: "التالي (متوسط)",
    later: "لاحقًا (منخفض)",
    none: "لا يوجد.",
    page: "صفحة",
    site: "الموقع",
    languageNote:
      "نصوص المحرك في المرحلة الأولى بالإنجليزية مع مفاتيح ترجمة ثابتة؛ يُترجم السرد إلى لغة العميل.",
  },
} as const;

type Labels = { [K in keyof typeof LABELS.en]: string };

export async function writeReports(result: AuditResult): Promise<string[]> {
  const labels = labelsFor(result.lang);
  const written: string[] = [];

  await mkdir(result.outDir, { recursive: true });

  const findingsPath = path.join(result.outDir, "findings.json");
  await writeFile(
    findingsPath,
    `${JSON.stringify(result.findings, null, 2)}\n`,
    "utf8",
  );
  written.push(findingsPath);

  const summary = buildSummary(result);
  const summaryPath = path.join(result.outDir, "summary.json");
  await writeFile(summaryPath, `${JSON.stringify(summary, null, 2)}\n`, "utf8");
  written.push(summaryPath);

  const markdownPath = path.join(result.outDir, "report.md");
  await writeFile(markdownPath, renderMarkdown(result, labels), "utf8");
  written.push(markdownPath);

  const htmlPath = path.join(result.outDir, "report.html");
  await writeFile(htmlPath, renderHtml(result, labels), "utf8");
  written.push(htmlPath);

  return written;
}

export function buildSummary(result: AuditResult): Record<string, unknown> {
  return {
    tool: "another-seo",
    version: "0.1.0",
    mode: result.mode,
    language: result.lang,
    startedAt: result.startedAt,
    finishedAt: result.finishedAt,
    durationMs: result.durationMs,
    site: {
      startUrl: result.site.startUrl,
      origin: result.site.origin,
      pagesAudited: result.site.pages.length,
      crawlCoverage: result.site.crawlCoverage,
      robotsStatus: result.site.robotsStatus,
      sitemaps: result.site.sitemaps,
      fieldData: result.site.fieldData,
      networkOrigins: result.site.networkOrigins,
      externalChecks: result.findings.some((finding) =>
        finding.tags.includes("broken-links"),
      ),
    },
    score: result.score,
    drift: result.drift ?? null,
    counts: result.counts,
    limitations: result.limitations,
    topFindings: rankFindings(result.findings).slice(0, 15).map((finding) => ({
      id: finding.id,
      ruleId: finding.ruleId,
      title: finding.title,
      severity: finding.severity,
      pillar: finding.pillar,
      scope: finding.scope,
    })),
  };
}

export function renderMarkdown(result: AuditResult, labels = labelsFor(result.lang)): string {
  const lines: string[] = [];
  const score = result.score;

  lines.push(`# ${labels.report}: ${result.site.startUrl}`);
  lines.push("");
  lines.push(`**${labels.generated}:** ${result.finishedAt}`);
  lines.push("");

  lines.push(`## ${labels.scorecard}`);
  lines.push("");
  lines.push(`| ${labels.pillar} | ${labels.score} | ${labels.weight} | ${labels.rules} |`);
  lines.push("|---|---:|---:|---:|");
  for (const pillar of PILLARS) {
    const item = score.pillars[pillar];
    lines.push(
      `| ${pillarLabel(pillar)} | ${item.score === null ? labels.insufficient : `${item.score}/100`} | ${item.applicableWeight} | ${item.evidencedRules}/${item.rules} |`,
    );
  }
  lines.push("");
  lines.push(
    `- **${labels.overall}:** ${score.siteScore === null ? `**${labels.baseline}**` : `**${score.siteScore}/100**`}`,
  );
  lines.push(`- **${labels.coverage}:** ${Math.round(score.evidenceCoverage * 100)}%`);
  lines.push(`- **${labels.confidence}:** ${score.confidence}`);
  lines.push(`- **${labels.pages}:** ${result.site.pages.length}`);
  lines.push(
    `- **${labels.crawlCoverage}:** ${Math.round(result.site.crawlCoverage * 100)}%`,
  );
  lines.push(`- **${labels.pillarsScored}:** ${score.pillarsScored}/6`);
  if (score.suppressed) {
    lines.push("");
    lines.push(`> ${labels.baseline}`);
    for (const reason of score.suppressionReasons) lines.push(`> - ${reason}`);
  }
  lines.push("");

  lines.push(`## ${labels.topRisks}`);
  lines.push("");
  const top = rankFindings(result.findings).slice(0, 10);
  if (!top.length) {
    lines.push(labels.none);
  } else {
    top.forEach((finding, index) => {
      lines.push(
        `${index + 1}. **${finding.severity.toUpperCase()}** — ${finding.title} (${finding.scope.url})`,
      );
    });
  }
  lines.push("");

  if (result.drift) {
    const drift = result.drift;
    lines.push(`## ${labels.drift}`);
    lines.push("");
    lines.push(`**${labels.baselineAt}:** ${drift.baselineAt}`);
    lines.push("");
    lines.push(
      `| ${labels.newFindings} | ${labels.fixedFindings} | ${labels.persisting} |`,
    );
    lines.push("|---|---|---|");
    lines.push(
      `| ${drift.newCount} | ${drift.fixedCount} | ${drift.persistingCount} |`,
    );
    lines.push("");
    if (drift.newFindings.length) {
      lines.push(`### ${labels.newFindings}`);
      lines.push("");
      for (const finding of drift.newFindings) {
        lines.push(`- **${finding.ruleId}** ${finding.title}`);
      }
      lines.push("");
    }
    if (drift.fixedFindings.length) {
      lines.push(`### ${labels.fixedFindings}`);
      lines.push("");
      for (const finding of drift.fixedFindings) {
        lines.push(`- **${finding.ruleId}** ${finding.title}`);
      }
      lines.push("");
    }
  }

  lines.push(`## ${labels.findings}`);
  lines.push("");
  for (const pillar of PILLARS) {
    const items = result.findings.filter((finding) => finding.pillar === pillar);
    if (!items.length) continue;
    lines.push(`### ${pillarLabel(pillar)} (${items.length})`);
    lines.push("");
    for (const finding of items) {
      lines.push(...renderFindingMarkdown(finding, labels));
    }
  }
  if (!result.findings.length) lines.push(labels.none);
  lines.push("");

  lines.push(`## ${labels.roadmap}`);
  lines.push("");
  lines.push(`### ${labels.immediate}`);
  lines.push("");
  const immediate = result.findings.filter(
    (finding) => finding.severity === "critical" || finding.severity === "high",
  );
  lines.push(
    immediate.length
      ? immediate
          .slice(0, 20)
          .map((finding) => `- ${finding.title} — ${finding.scope.url}`)
          .join("\n")
      : labels.none,
  );
  lines.push("");
  lines.push(`### ${labels.next}`);
  lines.push("");
  const medium = result.findings.filter((finding) => finding.severity === "medium");
  lines.push(
    medium.length
      ? medium
          .slice(0, 20)
          .map((finding) => `- ${finding.title} — ${finding.scope.url}`)
          .join("\n")
      : labels.none,
  );
  lines.push("");
  lines.push(`### ${labels.later}`);
  lines.push("");
  const low = result.findings.filter((finding) => finding.severity === "low");
  lines.push(
    low.length
      ? low
          .slice(0, 20)
          .map((finding) => `- ${finding.title} — ${finding.scope.url}`)
          .join("\n")
      : labels.none,
  );
  lines.push("");

  lines.push(`## ${labels.scope}`);
  lines.push("");
  lines.push(labels.limitationsNote);
  lines.push("");
  for (const limitation of result.limitations) lines.push(`- ${limitation}`);
  lines.push("");
  lines.push(`**${labels.network}:** ${result.site.networkOrigins.join(", ") || "none"}`);
  lines.push("");

  lines.push(`## ${labels.methodology}`);
  lines.push("");
  lines.push(
    `- Methodology version: ${score.methodology}`,
    `- Business model: ${score.model}`,
    `- Engine: deterministic rules only; expert assessment is stored separately.`,
    `- ${labels.languageNote}`,
  );
  lines.push("");
  return lines.join("\n");
}

function renderFindingMarkdown(finding: Finding, labels: Labels): string[] {
  const lines: string[] = [];
  lines.push(
    `#### ${finding.severity.toUpperCase()} · ${finding.ruleId} · ${finding.title}`,
  );
  lines.push("");
  lines.push(
    `**${finding.scope.type === "page" ? labels.page : labels.site}:** ${finding.scope.url}`,
  );
  if (finding.evidence.message) {
    lines.push("");
    lines.push(String(finding.evidence.message));
  }
  lines.push("");
  lines.push(`**${labels.why}**`);
  lines.push("");
  lines.push(finding.whyItMatters);
  lines.push("");
  lines.push(`**${labels.fix}**`);
  lines.push("");
  lines.push(finding.fix.summary);
  lines.push("");
  finding.fix.steps.forEach((step, index) => {
    lines.push(`${index + 1}. ${step}`);
  });
  lines.push("");
  lines.push(`**${labels.verify}:** ${finding.verify.method} → ${finding.verify.expected}`);
  lines.push("");
  if (Object.keys(finding.evidence).length) {
    lines.push(`<details><summary>${labels.evidence}</summary>`);
    lines.push("");
    lines.push("```json");
    lines.push(JSON.stringify(finding.evidence, null, 2));
    lines.push("```");
    lines.push("");
    lines.push("</details>");
    lines.push("");
  }
  return lines;
}

function renderHtml(result: AuditResult, labels: Labels): string {
  const rtl = result.lang.toLowerCase().startsWith("ar");
  const score = result.score;
  const rows = PILLARS.map((pillar) => {
    const item = score.pillars[pillar];
    return `<tr><td>${escapeHtml(pillarLabel(pillar))}</td><td class="num">${
      item.score === null ? escapeHtml(labels.insufficient) : `${item.score}/100`
    }</td><td class="num">${item.evidencedRules}/${item.rules}</td></tr>`;
  }).join("\n");

  const findings = PILLARS.map((pillar) => {
    const items = result.findings.filter((finding) => finding.pillar === pillar);
    if (!items.length) return "";
    return `<section><h2>${escapeHtml(pillarLabel(pillar))} <span class="muted">(${items.length})</span></h2>${items
      .map((finding) => renderFindingHtml(finding, labels))
      .join("\n")}</section>`;
  }).join("\n");

  const drift = result.drift
    ? `<h2>${escapeHtml(labels.drift)}</h2>
<p class="muted">${escapeHtml(labels.baselineAt)}: ${escapeHtml(result.drift.baselineAt)}</p>
<table><thead><tr><th class="num">${escapeHtml(labels.newFindings)}</th><th class="num">${escapeHtml(labels.fixedFindings)}</th><th class="num">${escapeHtml(labels.persisting)}</th></tr></thead><tbody><tr><td class="num">${result.drift.newCount}</td><td class="num">${result.drift.fixedCount}</td><td class="num">${result.drift.persistingCount}</td></tr></tbody></table>
${result.drift.newFindings.length ? `<h3>${escapeHtml(labels.newFindings)}</h3><ul>${result.drift.newFindings.map((finding) => `<li><strong>${escapeHtml(finding.ruleId)}</strong> ${escapeHtml(finding.title)}</li>`).join("")}</ul>` : ""}
${result.drift.fixedFindings.length ? `<h3>${escapeHtml(labels.fixedFindings)}</h3><ul>${result.drift.fixedFindings.map((finding) => `<li><strong>${escapeHtml(finding.ruleId)}</strong> ${escapeHtml(finding.title)}</li>`).join("")}</ul>` : ""}`
    : "";

  return `<!doctype html>
<html lang="${escapeHtml(result.lang)}" dir="${rtl ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(labels.report)} — ${escapeHtml(result.site.startUrl)}</title>
<style>
:root{color-scheme:light dark;--bg:#fff;--fg:#14181f;--muted:#5b6575;--line:#d9dee7;--card:#f7f9fc;--accent:#1456d8;--bad:#b42318;--warn:#9a6700;--good:#087443}
@media (prefers-color-scheme:dark){:root{--bg:#0f131a;--fg:#e8ebf0;--muted:#9aa5b8;--line:#28303d;--card:#151b25;--accent:#7aa8ff;--bad:#ff8a80;--warn:#f2c55c;--good:#66d9a3}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:16px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:1050px;margin:0 auto;padding:40px 20px 80px}h1{font-size:30px;line-height:1.25;margin:0 0 8px}h2{margin-top:40px;border-bottom:1px solid var(--line);padding-bottom:8px}h3{margin-top:28px}
.muted{color:var(--muted);font-weight:400}.badge{display:inline-block;padding:2px 8px;border-radius:999px;background:var(--card);border:1px solid var(--line);font-size:12px;text-transform:uppercase;letter-spacing:.04em}
.score{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin:24px 0}.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px}.card b{display:block;font-size:24px}
table{width:100%;border-collapse:collapse;margin:16px 0}th,td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:start}.num{text-align:end;font-variant-numeric:tabular-nums}
details{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 14px;margin:12px 0}pre{overflow:auto;font-size:13px}
.sev-critical{color:var(--bad);font-weight:700}.sev-high{color:var(--bad)}.sev-medium{color:var(--warn)}.sev-low{color:var(--muted)}
.finding{border:1px solid var(--line);border-radius:12px;padding:18px;margin:18px 0}.finding h3{margin:0 0 6px;font-size:18px}
code{background:var(--card);padding:1px 5px;border-radius:4px}footer{margin-top:48px;color:var(--muted);font-size:14px}
</style>
</head>
<body>
<main>
<h1>${escapeHtml(labels.report)}</h1>
<p class="muted">${escapeHtml(result.site.startUrl)} · ${escapeHtml(labels.generated)} ${escapeHtml(result.finishedAt)}</p>

<div class="score">
<div class="card"><span class="muted">${escapeHtml(labels.overall)}</span><b>${score.siteScore === null ? escapeHtml(labels.baseline) : `${score.siteScore}/100`}</b></div>
<div class="card"><span class="muted">${escapeHtml(labels.coverage)}</span><b>${Math.round(score.evidenceCoverage * 100)}%</b></div>
<div class="card"><span class="muted">${escapeHtml(labels.confidence)}</span><b>${escapeHtml(score.confidence)}</b></div>
<div class="card"><span class="muted">${escapeHtml(labels.pages)}</span><b>${result.site.pages.length}</b></div>
<div class="card"><span class="muted">${escapeHtml(labels.pillarsScored)}</span><b>${score.pillarsScored}/6</b></div>
</div>

${score.suppressed ? `<p><strong>${escapeHtml(labels.baseline)}.</strong> ${score.suppressionReasons.map((reason) => escapeHtml(reason)).join(" ")}</p>` : ""}

<h2>${escapeHtml(labels.scorecard)}</h2>
<table><thead><tr><th>${escapeHtml(labels.pillar)}</th><th class="num">${escapeHtml(labels.score)}</th><th class="num">${escapeHtml(labels.rules)}</th></tr></thead><tbody>${rows}</tbody></table>

<h2>${escapeHtml(labels.topRisks)}</h2>
<ol>${rankFindings(result.findings)
    .slice(0, 10)
    .map(
      (finding) =>
        `<li><span class="sev-${finding.severity}">${escapeHtml(finding.severity)}</span> — ${escapeHtml(finding.title)} <span class="muted">${escapeHtml(finding.scope.url)}</span></li>`,
    )
    .join("")}</ol>

${drift}

<h2>${escapeHtml(labels.findings)}</h2>
${findings || `<p>${escapeHtml(labels.none)}</p>`}

<h2>${escapeHtml(labels.scope)}</h2>
<p>${escapeHtml(labels.limitationsNote)}</p>
<ul>${result.limitations.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
<p><strong>${escapeHtml(labels.network)}:</strong> ${escapeHtml(result.site.networkOrigins.join(", ") || "none")}</p>

<footer>
<p>${escapeHtml(labels.methodology)} ${escapeHtml(score.methodology)} · ${escapeHtml(score.model)} · ${escapeHtml(labels.languageNote)}</p>
</footer>
</main>
</body>
</html>
`;
}

function renderFindingHtml(finding: Finding, labels: Labels): string {
  return `<article class="finding">
<h3><span class="sev-${finding.severity}">${escapeHtml(finding.severity.toUpperCase())}</span> · ${escapeHtml(finding.ruleId)} · ${escapeHtml(finding.title)}</h3>
<p class="muted">${escapeHtml(finding.scope.type === "page" ? labels.page : labels.site)}: ${escapeHtml(finding.scope.url)}</p>
${finding.evidence.message ? `<p>${escapeHtml(String(finding.evidence.message))}</p>` : ""}
<p><strong>${escapeHtml(labels.why)}</strong> ${escapeHtml(finding.whyItMatters)}</p>
<p><strong>${escapeHtml(labels.fix)}</strong> ${escapeHtml(finding.fix.summary)}</p>
<ol>${finding.fix.steps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ol>
<p><strong>${escapeHtml(labels.verify)}</strong> ${escapeHtml(finding.verify.method)} → ${escapeHtml(finding.verify.expected)}</p>
<details><summary>${escapeHtml(labels.evidence)}</summary><pre>${escapeHtml(JSON.stringify(finding.evidence, null, 2))}</pre></details>
</article>`;
}

function labelsFor(lang: string): Labels {
  return lang.toLowerCase().startsWith("ar") ? LABELS.ar : LABELS.en;
}

function pillarLabel(pillar: string): string {
  return pillar.charAt(0).toUpperCase() + pillar.slice(1);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
