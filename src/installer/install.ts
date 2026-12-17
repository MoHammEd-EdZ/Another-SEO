import { createHash } from "node:crypto";
import {
  cp,
  copyFile,
  mkdir,
  readFile,
  readdir,
  rename,
  rm,
  rmdir,
  stat,
  writeFile,
} from "node:fs/promises";
import path from "node:path";
import {
  resolveAgentTarget,
  type AgentId,
  type AgentTarget,
  type InstallScope,
} from "./agents";

export interface InstallOptions {
  packRoot: string;
  agent: AgentId;
  scope: InstallScope;
  cwd: string;
  home: string;
  dryRun?: boolean;
}

export interface InstallResult {
  installed: string[];
  backups: string[];
  skipped: string[];
  dryRun: boolean;
  target: AgentTarget;
  stateRoot: string;
  packTarget: string;
  version: string;
}

export interface UninstallOptions {
  agent: AgentId;
  scope: InstallScope;
  cwd: string;
  home: string;
}

interface ManifestFile {
  path: string;
  hash: string;
}

interface ManifestAgent {
  id: AgentId;
  scope: InstallScope;
  skillsDir: string;
  rolesDir: string;
  files: ManifestFile[];
}

interface Manifest {
  packageName: string;
  version: string;
  installedAt: string;
  agents: ManifestAgent[];
}

const STATE_DIR = ".another-seo";
const PACK_MARKER = ".aseo-owned";
const ROOT_MARKER = ".aseo-root";
const PACK_EXCLUDES = new Set([
  ".git",
  ".another-seo",
  ".seo",
  "node_modules",
  "dist",
  "coverage",
  "test",
]);

export async function installPack(
  options: InstallOptions,
): Promise<InstallResult> {
  const target = resolveAgentTarget(
    options.agent,
    options.scope,
    options.cwd,
    options.home,
  );
  const stateRoot = path.resolve(target.root, STATE_DIR);
  const packTarget = path.join(stateRoot, "pack");
  const manifestPath = path.join(stateRoot, "manifest.json");
  const version = await readPackageVersion(options.packRoot);
  const packageName = await readPackageName(options.packRoot);

  const skills = await listSkillNames(options.packRoot);
  const roles = await listRoleFiles(options.packRoot);

  const installed: string[] = [];
  const skipped: string[] = [];
  const backups: string[] = [];

  if (skills.length === 0) {
    throw new Error(
      `No skills found in ${path.join(options.packRoot, "skills")}. Is this a valid Another SEO pack?`,
    );
  }

  if (options.dryRun) {
    installed.push(packTarget);
    for (const skill of skills) {
      installed.push(path.join(target.skillsDir, skill));
    }
    for (const role of roles) {
      installed.push(path.join(target.rolesDir, role));
    }
    return {
      installed,
      backups,
      skipped,
      dryRun: true,
      target,
      stateRoot,
      packTarget,
      version,
    };
  }

  await mkdir(stateRoot, { recursive: true });

  // Copy the canonical pack once per scope, replacing only a pack we own.
  if (await exists(packTarget)) {
    if (await exists(path.join(packTarget, PACK_MARKER))) {
      await rm(packTarget, { recursive: true, force: true });
    } else {
      backups.push(
        ...(await backupTree(packTarget, stateRoot, "pack", "backup")),
      );
      await rm(packTarget, { recursive: true, force: true });
    }
  }
  await copyPack(options.packRoot, packTarget);
  await writeFile(path.join(packTarget, PACK_MARKER), "another-seo pack\n", "utf8");
  installed.push(packTarget);

  const manifest = await readManifest(manifestPath);
  const nextManifest: Manifest = manifest ?? {
    packageName,
    version,
    installedAt: new Date().toISOString(),
    agents: [],
  };
  nextManifest.packageName = packageName;
  nextManifest.version = version;
  nextManifest.installedAt = new Date().toISOString();

  const files: string[] = [];

  // Skills are copied into the agent's native skill directory. The canonical
  // pack remains the source of truth; the .aseo-root marker makes uninstalls safe.
  for (const skill of skills) {
    const source = path.join(options.packRoot, "skills", skill);
    const destination = path.join(target.skillsDir, skill);
    const sourceSkill = await readFile(path.join(source, "SKILL.md"), "utf8");

    if (await exists(destination)) {
      const owned = await isOwnedSkill(destination, packTarget);
      if (owned) {
        const installedSkill = await readFile(
          path.join(destination, "SKILL.md"),
          "utf8",
        ).catch(() => "");
        if (installedSkill === sourceSkill) {
          skipped.push(destination);
          files.push(...(await listFiles(destination)));
          continue;
        }
        await rm(destination, { recursive: true, force: true });
      } else {
        backups.push(
          ...(await backupTree(destination, stateRoot, skill, "user")),
        );
        await rm(destination, { recursive: true, force: true });
      }
    }

    await mkdir(path.dirname(destination), { recursive: true });
    await copyDir(source, destination);
    await writeFile(path.join(destination, ROOT_MARKER), `${packTarget}\n`, "utf8");
    installed.push(destination);
    files.push(...(await listFiles(destination)));
  }

  for (const role of roles) {
    const source = path.join(options.packRoot, "roles", role);
    const destination = path.join(target.rolesDir, role);
    const content = await readFile(source);
    if (await exists(destination)) {
      const existing = await readFile(destination).catch(() => Buffer.from(""));
      if (existing.equals(content)) {
        skipped.push(destination);
        files.push(destination);
        continue;
      }
      const backup = await backupFile(destination, stateRoot, "roles", "user");
      backups.push(backup);
    }
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, content);
    installed.push(destination);
    files.push(destination);
  }

  const entry: ManifestAgent = {
    id: options.agent,
    scope: options.scope,
    skillsDir: target.skillsDir,
    rolesDir: target.rolesDir,
    files: await hashFiles([...new Set(files)]),
  };
  nextManifest.agents = [
    ...nextManifest.agents.filter(
      (agent) =>
        !(
          agent.id === options.agent &&
          agent.scope === options.scope &&
          agent.skillsDir === target.skillsDir
        ),
    ),
    entry,
  ];
  await writeManifest(manifestPath, nextManifest);

  return {
    installed,
    backups,
    skipped,
    dryRun: false,
    target,
    stateRoot,
    packTarget,
    version,
  };
}

export async function uninstallPack(
  options: UninstallOptions,
): Promise<string[]> {
  const target = resolveAgentTarget(
    options.agent,
    options.scope,
    options.cwd,
    options.home,
  );
  const stateRoot = path.resolve(target.root, STATE_DIR);
  const manifestPath = path.join(stateRoot, "manifest.json");
  const manifest = await readManifest(manifestPath);
  if (!manifest) return [];

  const entry = manifest.agents.find(
    (agent) =>
      agent.id === options.agent &&
      agent.scope === options.scope &&
      agent.skillsDir === target.skillsDir,
  );
  if (!entry) return [];

  const removed: string[] = [];
  const allowedRoots = [target.skillsDir, target.rolesDir];
  const sharedPaths = new Set(
    manifest.agents
      .filter((agent) => agent !== entry)
      .flatMap((agent) => agent.files.map((file) => path.resolve(file.path))),
  );
  const directories = new Set<string>();
  for (const file of entry.files) {
    if (!isWithinAny(file.path, allowedRoots)) continue;
    if (sharedPaths.has(path.resolve(file.path))) continue;
    if (await exists(file.path)) {
      await rm(file.path, { force: true });
      removed.push(file.path);
      directories.add(path.dirname(file.path));
    }
  }

  for (const directory of directories) await pruneEmpty(directory);
  await pruneEmpty(target.skillsDir);
  await pruneEmpty(target.rolesDir);

  manifest.agents = manifest.agents.filter((agent) => agent !== entry);
  if (manifest.agents.length === 0) {
    await rm(manifestPath, { force: true });
    const packTarget = path.join(stateRoot, "pack");
    if (await exists(path.join(packTarget, PACK_MARKER))) {
      await rm(packTarget, { recursive: true, force: true });
      removed.push(packTarget);
    }
    const remaining = await readdir(stateRoot).catch(() => [] as string[]);
    if (remaining.every((name) => name === "backups" || name === "runs")) {
      await rm(manifestPath, { force: true });
    }
  } else {
    await writeManifest(manifestPath, manifest);
  }

  return removed;
}

async function listSkillNames(packRoot: string): Promise<string[]> {
  const skillsDir = path.join(packRoot, "skills");
  const entries = await readdir(skillsDir, { withFileTypes: true }).catch(
    () => [],
  );
  const names: string[] = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    if (await exists(path.join(skillsDir, entry.name, "SKILL.md"))) {
      names.push(entry.name);
    }
  }
  return names.sort();
}

async function listRoleFiles(packRoot: string): Promise<string[]> {
  const rolesDir = path.join(packRoot, "roles");
  const entries = await readdir(rolesDir, { withFileTypes: true }).catch(
    () => [],
  );
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => entry.name)
    .sort();
}

async function readPackageVersion(packRoot: string): Promise<string> {
  const raw = await readFile(path.join(packRoot, "package.json"), "utf8");
  const parsed = JSON.parse(raw) as { version?: string };
  return parsed.version ?? "0.0.0";
}

async function readPackageName(packRoot: string): Promise<string> {
  const raw = await readFile(path.join(packRoot, "package.json"), "utf8");
  const parsed = JSON.parse(raw) as { name?: string };
  return parsed.name ?? "another-seo";
}

async function readManifest(manifestPath: string): Promise<Manifest | null> {
  try {
    return JSON.parse(await readFile(manifestPath, "utf8")) as Manifest;
  } catch {
    return null;
  }
}

async function writeManifest(
  manifestPath: string,
  manifest: Manifest,
): Promise<void> {
  await mkdir(path.dirname(manifestPath), { recursive: true });
  const temporary = `${manifestPath}.tmp`;
  await writeFile(temporary, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
  await rename(temporary, manifestPath);
}

async function isOwnedSkill(
  destination: string,
  packTarget: string,
): Promise<boolean> {
  try {
    const root = (await readFile(path.join(destination, ROOT_MARKER), "utf8")).trim();
    return path.resolve(root) === path.resolve(packTarget);
  } catch {
    return false;
  }
}

async function backupTree(
  source: string,
  stateRoot: string,
  label: string,
  kind: string,
): Promise<string[]> {
  const files = await listFiles(source);
  const stamp = timestamp();
  const backups: string[] = [];
  for (const file of files) {
    const relative = path.relative(source, file);
    const destination = path.join(
      stateRoot,
      "backups",
      stamp,
      `${kind}-${label}`,
      relative,
    );
    await mkdir(path.dirname(destination), { recursive: true });
    await cp(file, destination);
    backups.push(destination);
  }
  return backups;
}

async function backupFile(
  source: string,
  stateRoot: string,
  label: string,
  kind: string,
): Promise<string> {
  const destination = path.join(
    stateRoot,
    "backups",
    timestamp(),
    `${kind}-${label}`,
    path.basename(source),
  );
  await mkdir(path.dirname(destination), { recursive: true });
  await cp(source, destination);
  return destination;
}

function timestamp(): string {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

async function copyDir(source: string, target: string): Promise<void> {
  await mkdir(path.dirname(target), { recursive: true });
  await cp(source, target, { recursive: true, force: true });
}

async function copyPack(source: string, target: string): Promise<void> {
  const sourceRoot = path.resolve(source);
  const targetRoot = path.resolve(target);
  await mkdir(targetRoot, { recursive: true });
  await copyEntries(sourceRoot, targetRoot);

  async function copyEntries(fromDir: string, toDir: string): Promise<void> {
    const entries = await readdir(fromDir, { withFileTypes: true });
    for (const entry of entries) {
      const from = path.join(fromDir, entry.name);
      const to = path.join(toDir, entry.name);
      if (entry.isDirectory()) {
        if (PACK_EXCLUDES.has(entry.name)) continue;
        const resolved = path.resolve(from);
        if (resolved === targetRoot || resolved.startsWith(`${targetRoot}${path.sep}`)) {
          continue;
        }
        await mkdir(to, { recursive: true });
        await copyEntries(from, to);
      } else if (entry.isFile()) {
        await copyFile(from, to);
      } else if (entry.isSymbolicLink()) {
        await cp(from, to, { force: true });
      }
    }
  }
}

async function listFiles(root: string): Promise<string[]> {
  const result: string[] = [];
  async function walk(current: string): Promise<void> {
    let entries;
    try {
      entries = await readdir(current, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (entry.isFile()) result.push(full);
    }
  }
  await walk(root);
  return result.sort();
}

async function hashFiles(files: string[]): Promise<ManifestFile[]> {
  const result: ManifestFile[] = [];
  for (const file of files) {
    try {
      const content = await readFile(file);
      result.push({
        path: file,
        hash: createHash("sha256").update(content).digest("hex"),
      });
    } catch {
      // A skipped or vanished file is simply not tracked.
    }
  }
  return result;
}

async function pruneEmpty(dir: string): Promise<void> {
  try {
    const entries = await readdir(dir);
    if (entries.length > 0) return;
    await rmdir(dir);
  } catch {
    // A missing or non-empty directory is left alone.
  }
}

async function exists(target: string): Promise<boolean> {
  try {
    await stat(target);
    return true;
  } catch {
    return false;
  }
}

function isWithinAny(file: string, roots: string[]): boolean {
  const resolved = path.resolve(file);
  return roots.some((root) => {
    const base = path.resolve(root);
    return resolved === base || resolved.startsWith(`${base}${path.sep}`);
  });
}
