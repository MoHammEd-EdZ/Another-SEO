# Installation

Another SEO ships as an npm package and as a repository you can run locally. The skill pack is installed into coding agents by the same CLI.

## Requirements

| Requirement | Minimum | Notes |
|---|---|---|
| Node.js | 20 | Required for the deterministic engine. |
| npm | 9 | Bundled with current Node. |
| Disk | A few MB | Pack, reports and dependencies. |
| Network | Target origin only by default | External checks are opt-in. |

## Install options

### 1. Run with npx (after npm publication)

```bash
npx another-seo audit https://example.com --max-pages 50
```

This runs the CLI without a persistent global install. The first invocation downloads the package.

### 2. Global CLI

```bash
npm install -g another-seo
aseo version
aseo audit https://example.com --max-pages 50
```

### 3. Local package

```bash
npm install another-seo
npx aseo version
```

### 4. From a clone

```bash
git clone <repository-url> another-seo
cd another-seo
npm install
npm run build
node dist/cli.js version
```

Use this path for development, contribution or inspecting the engine source.

## Verify the installation

```bash
aseo doctor
```

`doctor` checks:

- Node major version.
- Pack presence and `package.json`.
- Skill and role counts.
- Detected agent configuration directories.
- Manifest state for the current project.

Use `--json` for machine-readable output and `--pack <dir>` to check a specific pack.

## Install the skills into an agent

```bash
aseo install --agent <id> --scope <project|global>
```

Supported agents and project skill directories:

| Agent | ID | Project skills | Roles directory | Native subagents |
|---|---|---|---|---|
| Claude Code | `claude-code` | `.claude/skills` | `.claude/agents` | yes |
| Cursor | `cursor` | `.cursor/skills` | `.cursor/agents` | no |
| Gemini CLI | `gemini-cli` | `.agents/skills` | `.agents/roles` | no |
| Codex | `codex` | `.agents/skills` | `.agents/roles` | no |
| Antigravity 2.0 | `antigravity2.0` | `.antigravity/skills` | `.antigravity/agents` | no |
| Antigravity CLI | `antigravity-cli` | `.antigravity/skills` | `.antigravity/roles` | no |
| GitHub Copilot | `github-copilot` | `.github/skills` | `.github/agents` | yes |
| Kiro CLI | `kiro-cli` | `.kiro/skills` | `.kiro/agents` | no |
| OpenCode | `opencode` | `.agents/skills` | `.opencode/agent` | yes |
| AdaL | `adal` | `.adal/skills` | `.adal/roles` | no |

### Project scope

```bash
aseo install --agent opencode --scope project
```

Installs into the current project:

```text
<project>/.another-seo/pack              canonical pack
<project>/.another-seo/manifest.json     installation record
<project>/.agents/skills/<skill>/        native skill folders
<project>/.opencode/agent/<role>.md      role prompts where supported
```

Project scope is the default and is usually the right choice. It keeps skills versioned with the project and avoids surprising other projects.

### Global scope

```bash
aseo install --agent claude-code --scope global
```

Installs under the user's home directory:

```text
~/.another-seo/pack
~/.another-seo/manifest.json
~/.claude/skills/<skill>/
~/.claude/agents/<role>.md
```

Global scope makes the skills available to every project using that agent. Use it when you want one shared install.

### Dry run

```bash
aseo install --agent cursor --scope project --dry-run
```

Prints the planned writes without changing the filesystem. Always dry-run before installing into an existing agent configuration.

### Install for all detected agents

```bash
aseo install --agent all --scope project
```

`all` installs only for agents whose configuration directory is detected in the chosen scope. If nothing is detected, pass an explicit `--agent`.

## What the installer does

1. Resolves the agent and scope.
2. Copies the canonical pack to `.another-seo/pack` or `~/.another-seo/pack`.
3. Copies each skill folder into the agent's native skills directory.
4. Writes an `.aseo-root` marker containing the absolute pack path.
5. Copies role prompts where the agent supports them.
6. Backs up a conflicting user file or folder under `.another-seo/backups/<timestamp>/`.
7. Records installed files and hashes in `manifest.json`.
8. Skips unchanged files on reinstall.

The marker is how uninstall knows which folders the installer owns. A manually installed skill without a marker is treated as user-owned and is not deleted.

## Uninstall

```bash
aseo uninstall --agent claude-code --scope project
```

Uninstall reads the manifest and removes only tracked files inside the agent's skills and roles directories. Empty directories are pruned. When the last agent is removed, the manifest and canonical pack are removed as well.

User files and backups are not deleted. Remove `.another-seo/backups` manually after reviewing it.

## Upgrades

Re-run the same install command after updating the package:

```bash
npm install -g another-seo@latest
aseo install --agent claude-code --scope project
```

The installer replaces owned skills, keeps unchanged files, and backs up conflicts. Check `manifest.json` for the installed version.

## Migrating between scopes

Project and global installs are independent. To move from global to project:

1. `aseo uninstall --agent <id> --scope global`
2. `aseo install --agent <id> --scope project`

Review the global backups before deleting them.

## Doctor and troubleshooting

| Symptom | Check | Fix |
|---|---|---|
| `Unknown agent` | `aseo agents` | Use a supported ID exactly. |
| No skills found | `aseo doctor --pack <dir>` | Point `--pack` at the repository or installed package root. |
| Pack installs but agent cannot see skills | Agent settings and reload | Restart or reload the agent; confirm the skills directory. |
| Reinstall duplicates files | `manifest.json` | Uninstall, inspect leftovers, reinstall. |
| Permission denied on global install | Directory ownership | Use project scope or fix permissions; avoid `sudo` with npm. |
| Old skill text persists | `.aseo-root` marker and manifest | Uninstall and reinstall; check backups. |
| Doctor warns about Node | `node --version` | Install Node 20 or later. Manual mode still works for skills. |

## Degraded and manual mode

The installer can still copy skill files when Node is old or a shell is unavailable. The skills then operate in manual mode:

- `engine: unavailable`
- `score: null`
- findings `source: manual`

Deterministic scoring and report generation require Node 20 or later. Do not represent a manual review as a SEARCH score.

## Security notes

- Do not install with `sudo`.
- Review `--dry-run` output before writing into a shared agent configuration.
- Keep credentials in environment variables, never in the pack or manifest.
- Backups may contain user files; handle and delete them according to your data policy.
