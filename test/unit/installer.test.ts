import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { AGENTS, resolveAgentTarget } from "../../src/installer/agents";
import { installPack, uninstallPack } from "../../src/installer/install";

let workspace: string;
let packRoot: string;
let project: string;
let home: string;

async function write(relative: string, content: string): Promise<void> {
  const target = path.join(workspace, relative);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content, "utf8");
}

beforeEach(async () => {
  workspace = await mkdtemp(path.join(tmpdir(), "aseo-installer-"));
  packRoot = path.join(workspace, "pack");
  project = path.join(workspace, "project");
  home = path.join(workspace, "home");
  await mkdir(project, { recursive: true });
  await mkdir(home, { recursive: true });
  await write("pack/package.json", JSON.stringify({ name: "fake-pack", version: "0.1.0" }));
  await write("pack/skills/seo/SKILL.md", "---\nname: seo\ndescription: Use when testing.\n---\n# seo\n");
  await write("pack/skills/seo-audit/SKILL.md", "---\nname: seo-audit\ndescription: Use when auditing.\n---\n# seo-audit\n");
  await write("pack/roles/seo-technical.md", "---\nname: seo-technical\ndescription: Technical role.\n---\n# technical\n");
  await write("pack/strategy/frameworks/search.md", "# SEARCH\n");
});

afterEach(async () => {
  await rm(workspace, { recursive: true, force: true });
});

describe("agent registry", () => {
  it("contains the ten required agents", () => {
    expect(Object.keys(AGENTS).sort()).toEqual(
      [
        "adal",
        "antigravity-cli",
        "antigravity2.0",
        "claude-code",
        "codex",
        "cursor",
        "gemini-cli",
        "github-copilot",
        "kiro-cli",
        "opencode",
      ].sort(),
    );
  });

  it("resolves project and global skill directories", () => {
    const opencode = resolveAgentTarget("opencode", "project", project, home);
    expect(opencode.skillsDir).toBe(path.join(project, ".agents", "skills"));

    const claude = resolveAgentTarget("claude-code", "global", project, home);
    expect(claude.skillsDir).toBe(path.join(home, ".claude", "skills"));
  });
});

describe("installPack", () => {
  it("installs a canonical pack, skill wrappers and a manifest", async () => {
    const result = await installPack({
      packRoot,
      agent: "opencode",
      scope: "project",
      cwd: project,
      home,
    });

    const pack = path.join(project, ".another-seo", "pack");
    const skill = path.join(project, ".agents", "skills", "seo");
    expect(result.installed.length).toBeGreaterThan(0);
    expect(await readFile(path.join(pack, "skills", "seo", "SKILL.md"), "utf8")).toContain("# seo");
    expect(await readFile(path.join(skill, "SKILL.md"), "utf8")).toContain("# seo");
    expect((await readFile(path.join(skill, ".aseo-root"), "utf8")).trim()).toBe(pack);
    const manifest = JSON.parse(
      await readFile(path.join(project, ".another-seo", "manifest.json"), "utf8"),
    );
    expect(manifest.agents[0].id).toBe("opencode");
    expect(manifest.version).toBe("0.1.0");
  });

  it("is idempotent on reinstall", async () => {
    await installPack({ packRoot, agent: "opencode", scope: "project", cwd: project, home });
    const second = await installPack({
      packRoot,
      agent: "opencode",
      scope: "project",
      cwd: project,
      home,
    });
    expect(second.backups).toEqual([]);
  });

  it("backs up a user file that conflicts with an installed skill", async () => {
    const target = path.join(project, ".agents", "skills", "seo");
    await mkdir(target, { recursive: true });
    await writeFile(path.join(target, "SKILL.md"), "user content", "utf8");

    const result = await installPack({
      packRoot,
      agent: "opencode",
      scope: "project",
      cwd: project,
      home,
    });

    expect(result.backups).toHaveLength(1);
    expect(await readFile(result.backups[0]!, "utf8")).toBe("user content");
    expect(await readFile(path.join(target, "SKILL.md"), "utf8")).toContain("# seo");
  });

  it("does not write in dry-run mode", async () => {
    const result = await installPack({
      packRoot,
      agent: "opencode",
      scope: "project",
      cwd: project,
      home,
      dryRun: true,
    });
    expect(result.dryRun).toBe(true);
    expect(result.installed.length).toBeGreaterThan(0);
    await expect(
      readFile(path.join(project, ".another-seo", "manifest.json"), "utf8"),
    ).rejects.toThrow();
  });

  it("uninstalls only files owned by the install", async () => {
    await installPack({ packRoot, agent: "opencode", scope: "project", cwd: project, home });
    const removed = await uninstallPack({
      agent: "opencode",
      scope: "project",
      cwd: project,
      home,
    });
    expect(removed.length).toBeGreaterThan(0);
    await expect(
      readFile(path.join(project, ".agents", "skills", "seo", "SKILL.md"), "utf8"),
    ).rejects.toThrow();
    await expect(
      readFile(path.join(project, ".another-seo", "manifest.json"), "utf8"),
    ).rejects.toThrow();
  });
});
