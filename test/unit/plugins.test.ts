import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..", "..");

const manifests = [
  ".claude-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
  ".plugin/plugin.json",
  ".agents/plugins/another-seo/plugin.json",
];

function manifestBase(manifestPath: string): string {
  return manifestPath.startsWith(".agents/")
    ? path.join(root, path.dirname(manifestPath))
    : root;
}

async function readJson(relative: string): Promise<Record<string, unknown>> {
  return JSON.parse(await readFile(path.join(root, relative), "utf8")) as Record<
    string,
    unknown
  >;
}

describe("plugin manifests", () => {
  it("share the package name and version", async () => {
    const pack = await readJson("package.json");
    for (const manifestPath of manifests) {
      const manifest = await readJson(manifestPath);
      expect(manifest.name, manifestPath).toBe(pack.name);
      expect(manifest.version, manifestPath).toBe(pack.version);
      expect(manifest.license, manifestPath).toBe("MIT");
    }
  });

  it("keeps every manifest on the same 30-skill catalogue", async () => {
    const skills = (await readdir(path.join(root, "skills"), { withFileTypes: true }))
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
    expect(skills).toHaveLength(30);
    for (const manifestPath of manifests) {
      const manifest = await readJson(manifestPath);
      const skillsPath =
        typeof manifest.skills === "string"
          ? manifest.skills
          : (manifest.entrypoints as { skills?: string } | undefined)?.skills;
      expect(skillsPath, manifestPath).toBeTruthy();
      const resolved = path.resolve(manifestBase(manifestPath), skillsPath!);
      expect((await stat(resolved)).isDirectory(), `${manifestPath} -> ${resolved}`).toBe(
        true,
      );
    }
  });

  it("advertises the five requested host integrations", async () => {
    const manifest = await readJson(".agents/plugins/another-seo/plugin.json");
    expect(manifest.hosts).toEqual([
      "codex",
      "claude-desktop",
      "cursor",
      "deepseek-harness",
      "agent-harness",
    ]);
  });

  it("exposes the 30-skill pack as a Pi package", async () => {
    const pack = await readJson("package.json");
    expect(
      Array.isArray(pack.keywords) && pack.keywords.includes("pi-package"),
    ).toBe(true);
    const pi = pack.pi as { skills?: unknown } | undefined;
    expect(Array.isArray(pi?.skills)).toBe(true);
    const skillPaths = (pi?.skills as string[]).map((entry) => path.resolve(root, entry));
    expect(skillPaths.length).toBeGreaterThan(0);
    for (const skillsPath of skillPaths) {
      expect((await stat(skillsPath)).isDirectory()).toBe(true);
      const skills = (await readdir(skillsPath, { withFileTypes: true })).filter(
        (entry) => entry.isDirectory(),
      );
      expect(skills).toHaveLength(30);
    }
  });

  it("resolves the cross-runtime plugin paths inside the repository", async () => {
    const manifest = await readJson(".agents/plugins/another-seo/plugin.json");
    const base = manifestBase(".agents/plugins/another-seo/plugin.json");
    for (const key of ["skills", "roles"]) {
      const value = manifest[key];
      expect(typeof value, key).toBe("string");
      const resolved = path.resolve(base, value as string);
      expect((await stat(resolved)).isDirectory(), `${key} -> ${resolved}`).toBe(true);
    }
    const router = manifest.router;
    expect(typeof router).toBe("string");
    expect((await stat(path.resolve(base, router as string))).isFile()).toBe(true);
  });
});
