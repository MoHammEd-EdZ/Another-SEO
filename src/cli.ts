import { Command } from "commander";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { auditSite } from "./core/audit";
import { RULES } from "./core/rules/catalog";
import { rankFindings } from "./core/findings";
import { PILLARS, type BusinessModel } from "./core/score";
import { AGENTS, detectAgents, isAgentId, resolveAgentTarget } from "./installer/agents";
import { installPack, uninstallPack } from "./installer/install";
import type { AuditResult } from "./core/types";

const VERSION = "0.2.0";
const BUSINESS_MODELS: BusinessModel[] = [
  "saas",
  "local",
  "ecommerce",
  "publisher",
  "agency",
  "marketplace",
  "default",
];

const program = new Command();

program
  .name("aseo")
  .description("Another SEO — open SEO, GEO and AEO operating system for coding agents")
  .version(VERSION, "-v, --version", "print the version");

program
  .command("audit")
  .description("Audit a site and write JSON, Markdown and HTML reports")
  .argument("<url>", "start URL, for example https://example.com")
  .option("-n, --max-pages <number>", "maximum pages to audit", "50")
  .option("-o, --out <dir>", "output directory")
  .option("-m, --model <model>", `business model: ${BUSINESS_MODELS.join(", ")}`, "default")
  .option("-l, --lang <lang>", "report language tag, for example en or ar", "en")
  .option("--allow-private", "allow localhost and private addresses (local development only)", false)
  .option("--check-external", "check outbound links (opt-in network access)", false)
  .option("--field-data", "fetch PageSpeed/CrUX field data (opt-in network access)", false)
  .option("--delay <ms>", "delay between page fetches in milliseconds", "100")
  .option("--state <dir>", "project memory directory", ".seo")
  .option("--save-baseline", "store this run as the project baseline", false)
  .option("--json", "print the summary as JSON", false)
  .option("--quiet", "only print the output directory", false)
  .action(async (url: string, options: Record<string, unknown>) => {
    await runAudit(url, options, 50);
  });

program
  .command("crawl")
  .description("Run a deeper crawl and audit (default 500 pages)")
  .argument("<url>", "start URL")
  .option("-n, --max-pages <number>", "maximum pages to audit", "500")
  .option("-o, --out <dir>", "output directory")
  .option("-m, --model <model>", "business model", "default")
  .option("-l, --lang <lang>", "report language tag", "en")
  .option("--allow-private", "allow localhost and private addresses", false)
  .option("--check-external", "check outbound links", false)
  .option("--field-data", "fetch PageSpeed/CrUX field data", false)
  .option("--delay <ms>", "delay between page fetches in milliseconds", "100")
  .option("--state <dir>", "project memory directory", ".seo")
  .option("--save-baseline", "store this run as the project baseline", false)
  .option("--json", "print the summary as JSON", false)
  .option("--quiet", "only print the output directory", false)
  .action(async (url: string, options: Record<string, unknown>) => {
    await runAudit(url, options, 500);
  });

program
  .command("page")
  .description("Audit one URL; a single page cannot produce a site score")
  .argument("<url>", "page URL")
  .option("-o, --out <dir>", "output directory")
  .option("-m, --model <model>", "business model", "default")
  .option("-l, --lang <lang>", "report language tag", "en")
  .option("--allow-private", "allow localhost and private addresses", false)
  .option("--check-external", "check outbound links", false)
  .option("--field-data", "fetch PageSpeed/CrUX field data", false)
  .option("--delay <ms>", "delay between page fetches in milliseconds", "100")
  .option("--json", "print the summary as JSON", false)
  .option("--quiet", "only print the output directory", false)
  .action(async (url: string, options: Record<string, unknown>) => {
    await runAudit(url, { ...options, maxPages: 1 }, 1);
  });

program
  .command("rules")
  .description("List the deterministic rule catalogue")
  .option("-p, --pillar <pillar>", "filter by pillar")
  .option("--json", "print JSON", false)
  .action((options: Record<string, unknown>) => {
    const pillar = String(options.pillar ?? "").toLowerCase();
    const rules = pillar
      ? RULES.filter((rule) => rule.pillar === pillar)
      : RULES;
    if (!rules.length) {
      console.error(`No rules for pillar "${pillar}". Pillars: ${PILLARS.join(", ")}.`);
      process.exitCode = 2;
      return;
    }
    if (options.json) {
      console.log(
        JSON.stringify(
          rules.map((rule) => ({
            id: rule.id,
            title: rule.title,
            pillar: rule.pillar,
            scope: rule.scope,
            weight: rule.weight,
            severity: rule.severity,
            tags: rule.tags,
          })),
          null,
          2,
        ),
      );
      return;
    }
    console.log(`Another SEO rules (${rules.length})\n`);
    for (const rule of rules) {
      console.log(
        `${rule.id.padEnd(7)} ${rule.pillar.padEnd(11)} ${rule.scope.padEnd(5)} ${rule.severity.padEnd(8)} w=${rule.weight}  ${rule.title}`,
      );
    }
  });

program
  .command("install")
  .description("Install the skill pack into one or more coding agents")
  .option("-a, --agent <agent>", `agent id or "all" (${Object.keys(AGENTS).join(", ")})`)
  .option("-s, --scope <scope>", "project or global", "project")
  .option("--pack <dir>", "pack root containing skills/ and roles/")
  .option("--dry-run", "print planned writes without touching the filesystem", false)
  .option("--json", "print JSON", false)
  .action(async (options: Record<string, unknown>) => {
    const cwd = process.cwd();
    const home = os.homedir();
    const scope = parseScope(String(options.scope ?? "project"));
    const packRoot = resolvePackRoot(options.pack ? String(options.pack) : undefined);
    const agentOption = options.agent ? String(options.agent) : "";
    if (!agentOption) {
      console.error("Choose an agent with --agent or use --agent all.");
      process.exitCode = 2;
      return;
    }

    const targets: string[] =
      agentOption === "all"
        ? detectAgents(cwd, home)
            .filter((entry) => entry.scope === scope)
            .map((entry) => entry.id)
        : [agentOption];

    if (!targets.length) {
      console.error(`No supported agent detected for scope "${scope}". Pass --agent explicitly.`);
      process.exitCode = 2;
      return;
    }

    const results = [];
    for (const agent of targets) {
      if (!isAgentId(agent)) {
        console.error(`Unknown agent "${agent}". Supported: ${Object.keys(AGENTS).join(", ")}.`);
        process.exitCode = 2;
        return;
      }
      const result = await installPack({
        packRoot,
        agent,
        scope,
        cwd,
        home,
        dryRun: Boolean(options.dryRun),
      });
      results.push(result);
    }

    if (options.json) {
      console.log(JSON.stringify(results, null, 2));
      return;
    }

    for (const result of results) {
      console.log(
        `${result.dryRun ? "Would install" : "Installed"} for ${result.target.name} (${result.target.scope})`,
      );
      console.log(`  pack: ${result.packTarget}`);
      console.log(`  skills: ${result.target.skillsDir}`);
      console.log(`  roles: ${result.target.rolesDir}`);
      console.log(`  files: ${result.installed.length}`);
      if (result.backups.length) {
        console.log(`  backups: ${result.backups.length} (see ${result.stateRoot}/backups)`);
      }
      if (result.skipped.length) {
        console.log(`  unchanged: ${result.skipped.length}`);
      }
      console.log(`  ${result.target.notes}`);
    }
  });

program
  .command("uninstall")
  .description("Remove only files installed by Another SEO")
  .option("-a, --agent <agent>", "agent id")
  .option("-s, --scope <scope>", "project or global", "project")
  .option("--json", "print JSON", false)
  .action(async (options: Record<string, unknown>) => {
    const agent = String(options.agent ?? "");
    if (!isAgentId(agent)) {
      console.error(`Choose a supported agent: ${Object.keys(AGENTS).join(", ")}.`);
      process.exitCode = 2;
      return;
    }
    const removed = await uninstallPack({
      agent,
      scope: parseScope(String(options.scope ?? "project")),
      cwd: process.cwd(),
      home: os.homedir(),
    });
    if (options.json) {
      console.log(JSON.stringify({ removed }, null, 2));
      return;
    }
    console.log(
      removed.length
        ? `Removed ${removed.length} installed file(s).`
        : "Nothing installed for that agent and scope.",
    );
    for (const item of removed) console.log(`  ${item}`);
  });

program
  .command("doctor")
  .description("Check Node, pack, skills and agent installation health")
  .option("--pack <dir>", "pack root")
  .option("--json", "print JSON", false)
  .action(async (options: Record<string, unknown>) => {
    const packRoot = resolvePackRoot(options.pack ? String(options.pack) : undefined);
    const checks: Array<{ id: string; ok: boolean; detail: string }> = [];
    const major = Number(process.versions.node.split(".")[0]);
    checks.push({
      id: "node",
      ok: major >= 20,
      detail: `Node ${process.versions.node} (requires >= 20)`,
    });
    const packagePath = path.join(packRoot, "package.json");
    checks.push({
      id: "package",
      ok: existsSync(packagePath),
      detail: packagePath,
    });
    const skillNames = await readSkillNames(packRoot);
    checks.push({
      id: "skills",
      ok: skillNames.length >= 1,
      detail: `${skillNames.length} skill(s): ${skillNames.join(", ") || "none"}`,
    });
    const roles = await readRoleNames(packRoot);
    checks.push({
      id: "roles",
      ok: roles.length >= 1,
      detail: `${roles.length} role(s)`,
    });
    const cwd = process.cwd();
    const home = os.homedir();
    const detected = detectAgents(cwd, home);
    checks.push({
      id: "agents",
      ok: detected.length > 0,
      detail: detected.length
        ? detected
            .map((entry) => `${entry.id}:${entry.scope}`)
            .join(", ")
        : "no agent config directory detected; pass --agent explicitly",
    });
    const stateRoot = path.resolve(cwd, ".another-seo");
    checks.push({
      id: "manifest",
      ok: existsSync(path.join(stateRoot, "manifest.json")),
      detail: existsSync(path.join(stateRoot, "manifest.json"))
        ? path.join(stateRoot, "manifest.json")
        : "not installed in this project yet",
    });

    if (options.json) {
      console.log(JSON.stringify({ packRoot, checks }, null, 2));
    } else {
      console.log(`Another SEO doctor\n  pack: ${packRoot}\n`);
      for (const check of checks) {
        console.log(`  ${check.ok ? "OK  " : "WARN"} ${check.id.padEnd(9)} ${check.detail}`);
      }
    }
    if (checks.some((check) => !check.ok && check.id === "node")) {
      process.exitCode = 2;
    }
  });

program
  .command("agents")
  .description("List supported agents and their install paths")
  .option("--json", "print JSON", false)
  .action((options: Record<string, unknown>) => {
    const cwd = process.cwd();
    const home = os.homedir();
    const rows = (Object.keys(AGENTS) as Array<keyof typeof AGENTS>).map((id) => {
      const project = resolveAgentTarget(id, "project", cwd, home);
      const global = resolveAgentTarget(id, "global", cwd, home);
      return {
        id,
        name: AGENTS[id].name,
        projectSkills: project.skillsDir,
        globalSkills: global.skillsDir,
        nativeSubagents: AGENTS[id].nativeSubagents,
      };
    });
    if (options.json) {
      console.log(JSON.stringify(rows, null, 2));
      return;
    }
    console.log("Supported agents\n");
    for (const row of rows) {
      console.log(`${row.id.padEnd(18)} ${row.name}`);
      console.log(`  project: ${row.projectSkills}`);
      console.log(`  global:  ${row.globalSkills}`);
      console.log(`  subagents: ${row.nativeSubagents ? "native" : "prompt mode"}`);
    }
  });

program
  .command("init")
  .description("Create a .seo/ workspace with safe defaults")
  .option("--force", "overwrite an existing config", false)
  .action(async (options: Record<string, unknown>) => {
    const stateRoot = path.resolve(process.cwd(), ".seo");
    const configPath = path.join(stateRoot, "config.json");
    if (existsSync(configPath) && !options.force) {
      console.log(`Config already exists: ${configPath}`);
      return;
    }
    await mkdir(stateRoot, { recursive: true });
    const config = {
      version: 1,
      model: "default",
      lang: "en",
      maxPages: 50,
      network: {
        fieldData: false,
        checkExternal: false,
        connectors: [],
      },
      safety: {
        readOnlyByDefault: true,
        requireApprovalForWrites: true,
        maxPagesPerRun: 500,
      },
    };
    await writeFile(configPath, `${JSON.stringify(config, null, 2)}\n`, "utf8");
    await writeFile(
      path.join(stateRoot, "README.md"),
      "# Another SEO workspace\n\nThis folder stores run reports, baselines and configuration.\nDo not commit it if it contains client data.\n",
      "utf8",
    );
    console.log(`Created ${configPath}`);
  });

program
  .command("version")
  .description("Print the version")
  .action(() => {
    console.log(`another-seo ${VERSION}`);
  });

process.stdout.on("error", (error: NodeJS.ErrnoException) => {
  if (error.code === "EPIPE") process.exit(0);
});

program.parseAsync(process.argv).catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});

async function runAudit(
  url: string,
  options: Record<string, unknown>,
  defaultMaxPages: number,
): Promise<void> {
  const model = String(options.model ?? "default") as BusinessModel;
  if (!BUSINESS_MODELS.includes(model)) {
    console.error(`Unknown model "${model}". Use: ${BUSINESS_MODELS.join(", ")}.`);
    process.exitCode = 2;
    return;
  }
  const maxPages = Math.max(1, Number(options.maxPages ?? defaultMaxPages) || defaultMaxPages);
  const stateDir = path.resolve(process.cwd(), String(options.state ?? ".seo"));
  const result = await auditSite({
    url,
    maxPages,
    outDir: options.out ? String(options.out) : undefined,
    stateDir,
    saveBaseline: Boolean(options.saveBaseline),
    model,
    lang: String(options.lang ?? "en"),
    allowPrivate: Boolean(options.allowPrivate),
    checkExternal: Boolean(options.checkExternal),
    fieldData: Boolean(options.fieldData),
    delayMs: Math.max(0, Number(options.delay ?? 100) || 0),
  });

  if (options.json) {
    console.log(JSON.stringify(buildCliSummary(result), null, 2));
  } else if (options.quiet) {
    console.log(result.outDir);
  } else {
    printSummary(result);
  }

  if (result.site.pages.length === 0) process.exitCode = 2;
}

function printSummary(result: AuditResult): void {
  const score = result.score;
  console.log(`\nAnother SEO audit: ${result.site.startUrl}`);
  console.log(
    `Pages ${result.site.pages.length} · findings ${result.findings.length} · model ${score.model} · ${result.durationMs} ms`,
  );
  console.log(
    `Score ${score.siteScore === null ? "BASELINE INCOMPLETE" : `${score.siteScore}/100`} · coverage ${Math.round(
      score.evidenceCoverage * 100,
    )}% · confidence ${score.confidence} · pillars ${score.pillarsScored}/6`,
  );
  if (score.suppressed) {
    for (const reason of score.suppressionReasons) console.log(`  ! ${reason}`);
  }
  if (result.drift) {
    console.log(
      `\nDrift since ${result.drift.baselineAt}: +${result.drift.newCount} new · ${result.drift.fixedCount} fixed · ${result.drift.persistingCount} persisting`,
    );
  }
  console.log("\nPillars:");
  for (const pillar of PILLARS) {
    const item = score.pillars[pillar];
    console.log(
      `  ${pillar.padEnd(11)} ${
        item.score === null ? "insufficient evidence" : `${item.score}/100`
      }  (${item.evidencedRules}/${item.rules} rules)`,
    );
  }
  console.log("\nTop findings:");
  for (const finding of rankFindings(result.findings).slice(0, 8)) {
    console.log(`  [${finding.severity}] ${finding.ruleId} ${finding.title} — ${finding.scope.url}`);
  }
  console.log(`\nReports: ${result.outDir}`);
  console.log("  report.html · report.md · findings.json · summary.json\n");
}

function buildCliSummary(result: AuditResult): Record<string, unknown> {
  return {
    site: result.site.startUrl,
    pages: result.site.pages.length,
    findings: result.findings.length,
    score: result.score.siteScore,
    suppressed: result.score.suppressed,
    coverage: result.score.evidenceCoverage,
    pillarsScored: result.score.pillarsScored,
    model: result.score.model,
    outDir: result.outDir,
    networkOrigins: result.site.networkOrigins,
    drift: result.drift ?? null,
  };
}

function parseScope(value: string): "project" | "global" {
  if (value !== "project" && value !== "global") {
    throw new Error(`Unknown scope "${value}". Use project or global.`);
  }
  return value;
}

function resolvePackRoot(explicit?: string): string {
  if (explicit) return path.resolve(explicit);
  if (process.env.ASEO_PACK_ROOT) return path.resolve(process.env.ASEO_PACK_ROOT);
  const candidate = path.resolve(process.cwd());
  if (existsSync(path.join(candidate, "skills"))) return candidate;
  const here = path.dirname(fileURLToPath(import.meta.url));
  const parent = path.resolve(here, "..");
  if (existsSync(path.join(parent, "skills"))) return parent;
  return candidate;
}

async function readSkillNames(packRoot: string): Promise<string[]> {
  const { readdir } = await import("node:fs/promises");
  const entries = await readdir(path.join(packRoot, "skills"), {
    withFileTypes: true,
  }).catch(() => []);
  return entries
    .filter(
      (entry) =>
        entry.isDirectory() &&
        existsSync(path.join(packRoot, "skills", entry.name, "SKILL.md")),
    )
    .map((entry) => entry.name)
    .sort();
}

async function readRoleNames(packRoot: string): Promise<string[]> {
  const { readdir } = await import("node:fs/promises");
  const entries = await readdir(path.join(packRoot, "roles"), {
    withFileTypes: true,
  }).catch(() => []);
  return entries.filter((entry) => entry.isFile() && entry.name.endsWith(".md")).map(
    (entry) => entry.name,
  );
}
