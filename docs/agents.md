# Agent Installation

Another SEO supports fifteen installer targets. The deterministic engine is the same everywhere; what differs is how each host loads skills and role prompts.

Pi and Hermes Agent have verified project and user skill directories. DeepSeek Harness uses its native `.dsh/skills` project root ahead of `.agents/skills`. T3 Code is a provider orchestrator rather than a direct target: install the pack for the provider T3 Code drives, such as Claude Code, Codex CLI, OpenCode or Pi. Claude Desktop remains a manual import bundle.

## Supported agents

| Agent | ID | Project skills | Project roles | Native subagents |
|---|---|---|---|---|
| Claude Code | `claude-code` | `.claude/skills` | `.claude/agents` | yes |
| Claude Desktop | `claude-desktop` | `.another-seo/exports/claude-desktop/skills` | `.another-seo/exports/claude-desktop/roles` | no (manual import) |
| Cursor | `cursor` | `.cursor/skills` | `.cursor/agents` | no |
| Codex CLI | `codex` | `.agents/skills` | `.agents/roles` | no |
| DeepSeek Harness | `deepseek-harness` | `.dsh/skills` | `.dsh/roles` | no |
| Agent Harness | `agent-harness` | `.agents/skills` | `.agents/roles` | no |
| Pi | `pi` | `.agents/skills` | `.agents/roles` | no |
| Hermes Agent | `hermes-agent` | `.hermes/skills` | `.hermes/roles` | no |
| Gemini CLI | `gemini-cli` | `.agents/skills` | `.agents/roles` | no |
| Antigravity 2.0 | `antigravity2.0` | `.antigravity/skills` | `.antigravity/agents` | no |
| Antigravity CLI | `antigravity-cli` | `.antigravity/skills` | `.antigravity/roles` | no |
| GitHub Copilot | `github-copilot` | `.github/skills` | `.github/agents` | yes |
| Kiro CLI | `kiro-cli` | `.kiro/skills` | `.kiro/agents` | no |
| OpenCode | `opencode` | `.agents/skills` | `.opencode/agent` | yes |
| AdaL | `adal` | `.adal/skills` | `.adal/roles` | no |

Global scope resolves the same relative paths under the user's home directory. For example, Claude Code global skills are `~/.claude/skills`, Pi global skills are `~/.agents/skills`, Hermes Agent global skills are `~/.hermes/skills`, DeepSeek Harness global skills are `~/.dsh/skills`, and Claude Desktop exports to `~/.another-seo/exports/claude-desktop/skills`.

Codex CLI, Agent Harness, Gemini CLI, OpenCode and Pi share the `.agents/skills` alias. The manifest tracks each target separately. Uninstall skips files still owned by another installed target, so removing one alias does not break the others; shared skill files are removed with the last owner. DeepSeek Harness and Hermes Agent use their own native skill roots.

Run project installs from the repository root. DeepSeek Harness and Hermes Agent resolve the project root from the nearest `.git` ancestor, and Pi discovers `.agents/skills` from the working directory through its ancestors up to the repository root.

## DeepSeek Harness

The installer writes project skills to `.dsh/skills` and roles to `.dsh/roles`. Global installs use `~/.dsh/skills` and `~/.dsh/roles`.

DeepSeek Harness scans local skill roots in this order:

| Rank | Source | Root |
|---:|---|---|
| 100 | project DSH | `<project-root>/.dsh/skills` |
| 200 | project agents | `<project-root>/.agents/skills` |
| 300 | custom | `Config.customSkillDirs` |
| 400 | user DSH | `~/.dsh/skills` |
| 500 | user agents | `~/.agents/skills` |

The native `.dsh/skills` path ranks above the shared `.agents/skills` alias. Directory bundles with `<name>/SKILL.md` and flat `<name>.md` files are supported; recursive `**/SKILL.md` discovery is not. The installed skill folders use the supported directory-bundle form.

DeepSeek Harness is in developer preview. Verify discovery in the installed version before promising native support. Roles are installed as sequential prompt files; the pack does not claim a native DeepSeek role adapter.

Official reference: [DeepSeek Harness skills documentation](https://github.com/deepseek-ai/deepseek-harness/blob/master/docs/subsystems/skills.md).

## Pi

The installer writes project skills to `.agents/skills` and global skills to `~/.agents/skills`. Pi supports the Agent Skills locations `~/.agents/skills/` and `.agents/skills/`; project `.agents/skills/` directories are discovered from the working directory through its ancestors, stopping at the repository root.

After install, use `/skill:seo` when you need to force a skill to load. Run `/reload` after editing skills during an active session. Pi may ask you to trust a project before project skills, extensions or MCP servers are enabled; review the repository first. T3 Code's Pi provider documents Pi 0.84.3+ with Node.js 22.19+. Another SEO's engine and installer require Node.js 20+.

Pi can also install the pack as a Pi package. `package.json` declares `pi.skills` pointing at `./skills` and the `pi-package` keyword. After npm publication:

```bash
pi install npm:another-seo@0.2.0
```

For a local checkout, from its parent directory:

```bash
pi install ./Another-SEO
```

Pi packages can execute extension code, so review the package and trust the project before installing. The installer target `pi` remains the direct project or global skill path.

Official references: [Pi skills](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/skills.md) and [Pi packages](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/packages.md).

## Hermes Agent

The installer writes project skills to `.hermes/skills` and roles to `.hermes/roles`. Global installs use `~/.hermes/skills` and `~/.hermes/roles`.

Hermes uses `~/.hermes/skills/` as its primary local directory and scans project-local skills in:

```text
<project-root>/.hermes/skills/    # Hermes-native location
<project-root>/.agents/skills/    # cross-tool convention
```

Project skills do not load automatically. Run this once inside the repository:

```bash
hermes skills trust
```

Revoke trust with `hermes skills untrust`. The precedence order is project, local `~/.hermes/skills/`, `skills.create_dir`, then `skills.external_dirs`. Hermes also supports shared `.agents/skills` through `skills.external_dirs` in `~/.hermes/config.yaml`, but this installer writes the native `.hermes/skills` root instead.

Use `/reload skills` to refresh slash commands after changing installed skills. Open conversations are told about new skills on their next message. Roles are sequential prompt files; do not claim they run as native Hermes subagents.

Official reference: [Hermes Agent skills](https://hermesagent.com/docs/user-guide/features/skills).

## T3 Code (provider bridge)

T3 Code is an orchestrator that drives installed coding agents. It is not a separate skill-loading harness, so Another SEO does not expose a `t3-code` installer target and does not write into T3 Code's own repository skill folders.

Install for the provider you enable in T3 Code:

| T3 Code provider | Installer target | Project skill path | Notes |
|---|---|---|---|
| Claude (Claude Code) | `claude-code` | `.claude/skills` | T3 Code also reads `<CLAUDE_CONFIG_DIR>/skills` and enabled Claude plugins. |
| Codex | `codex` | `.agents/skills` | Uses the shared cross-runtime alias. |
| OpenCode | `opencode` | `.agents/skills` | Roles are written to `.opencode/agent`. |
| Pi | `pi` | `.agents/skills` | The project folder must be trusted; Pi user and trusted project skills appear in T3 Code. |

Example project installs:

```bash
node dist/cli.js install --pack . --agent claude-code --scope project
node dist/cli.js install --pack . --agent codex --scope project
node dist/cli.js install --pack . --agent opencode --scope project
node dist/cli.js install --pack . --agent pi --scope project
```

Then enable and authenticate the provider in T3 Code **Settings → Providers**, start a new thread and ask it to use the `seo` skill. For an untrusted Pi project folder, run `pi` in that folder on the server, execute `/trust`, then start a new thread in the worktree.

Other T3 Code providers such as Kiro, Antigravity and ACP agents use their own agent targets where available. Verify the provider's current skill documentation before claiming a path.

T3 Code **Settings → Tools** can hide exact skill names from agents through `disabledSkills`:

```json
{
  "disabledSkills": ["seo-publish"]
}
```

Only Claude, Codex and OpenCode apply this setting; other providers, including Pi, have no way to hide one skill. T3 Code reads the settings file when saved, and agent sessions get the change when they next start. The environment settings file is `~/.t3/userdata/settings.json` by default, with optional per-project overrides.

T3 Code's own `.agents/skills` and `skills/t3-workflows/SKILL.md` paths are for T3 Code development and workflow authoring, not an Another SEO installation target.

Official references: [T3 Code tools and skills](https://github.com/pingdotgg/t3code/blob/main/docs/user/tools.md), [T3 Code providers](https://github.com/pingdotgg/t3code/blob/main/docs/user/install.md), [Claude provider](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-claude.md) and [Pi provider](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-pi.md).

## Claude Desktop import

Claude Desktop does not expose a verified project-level skill auto-discovery path. Do not tell a user that `.claude/skills` or a plugin manifest is read automatically by the desktop app.

The installer writes a portable bundle:

```text
.another-seo/exports/claude-desktop/
  skills/<skill>/SKILL.md
  roles/<role>.md
```

Import steps:

1. Run `aseo install --agent claude-desktop --scope project`.
2. Open Claude Desktop's Skills or capabilities settings.
3. Import or upload the skill folders from `.another-seo/exports/claude-desktop/skills/`.
4. Start a new conversation and ask it to use the `seo` skill.
5. If the app requires a single archive, compress the `skills/` folder contents and import that archive; follow the app's current import format.

The exact menu label and archive format can change between desktop releases. Verify the current app documentation instead of promising a fixed path. The bundle is a manual handoff, not a native installation claim.

## Plugin manifests

The repository ships five manifest entry points:

| Path | Purpose |
|---|---|
| `.claude-plugin/plugin.json` | Claude Code plugin metadata; skills under `./skills`. |
| `.codex-plugin/plugin.json` | Codex CLI plugin metadata and router entry. |
| `.cursor-plugin/plugin.json` | Cursor plugin metadata, skills and rule entry. |
| `.plugin/plugin.json` | Generic agent-plugin manifest with capabilities and safety flags. |
| `.agents/plugins/another-seo/plugin.json` | Cross-runtime plugin manifest pointing at the repository skill and role folders. |

Manifests describe the same pack; they do not replace `aseo install`. A host that cannot load the plugin format can still use the installer. Do not claim a host auto-loads a manifest until you have verified it in that host version.

The Pi package metadata in `package.json` is separate from these manifests. It exposes the conventional `skills/` folder and the `pi-package` keyword to `pi install`; see [Pi](#pi) above.

## Native subagents vs prompt mode

| Mode | Agents | Behavior |
|---|---|---|
| Native subagents | Claude Code, GitHub Copilot, OpenCode | Role files can be loaded as separate agents with their own context. |
| Prompt mode | Cursor, Codex CLI, Gemini CLI, Antigravity 2.0, Antigravity CLI, Kiro CLI, AdaL, DeepSeek Harness, Agent Harness, Pi, Hermes Agent | Roles are sequential prompts; the primary agent adopts a role for a phase of work. |
| Manual import | Claude Desktop | The installer writes a bundle; you import it through the app's Skills settings. |
| Provider bridge | T3 Code | Install for the Claude Code, Codex CLI, OpenCode, Pi or other provider you enable in T3 Code. |

Prompt mode is not inferior for single-threaded work. It simply means the host does not spawn a separate context for a role. Do not claim a role ran in parallel when it did not.

## Install

Project scope:

```bash
aseo install --agent <id> --scope project
```

Global scope:

```bash
aseo install --agent <id> --scope global
```

Dry run first when the agent configuration already contains custom skills:

```bash
aseo install --agent <id> --scope project --dry-run
```

All detected agents in the chosen scope:

```bash
aseo install --agent all --scope project
```

Claude Desktop is not auto-detected before its bundle exists. Install it explicitly:

```bash
aseo install --agent claude-desktop --scope project
```

Hermes Agent project installs need one trust step after the copy:

```bash
hermes skills trust
```

## What gets installed

```text
<project>/.another-seo/pack/               canonical pack copy
<project>/.another-seo/manifest.json       installation record
<project>/.another-seo/backups/            conflicts, timestamped
<project>/.another-seo/exports/            Claude Desktop import bundles
<project>/<skills dir>/<skill>/SKILL.md    native skill copy
<project>/<skills dir>/<skill>/.aseo-root  absolute pack path marker
<project>/<roles dir>/<role>.md            role prompt where supported
```

The canonical pack is the source of truth for upgrades. The `.aseo-root` marker tells uninstall which folders are installer-owned.

## Reloading the agent

Skills are usually read at session start. After installing:

| Agent | Reload action |
|---|---|
| Claude Code | Restart the session or reload the project. |
| Claude Desktop | Import the bundle, then start a new conversation. |
| Cursor | Reload the window and confirm the skills directory in settings. |
| Codex CLI | Start a new session in the project directory. |
| DeepSeek Harness | Start a new session or reload the workspace; confirm `.dsh/skills`. |
| Agent Harness | Start a new session or reload the workspace; confirm the `.agents/skills` path. |
| Pi | Run `/reload` in an active session, then `/skill:seo` to force loading; trust the project if prompted. |
| Hermes Agent | Run `hermes skills trust` once, then `/reload skills` to refresh slash commands. |
| Gemini CLI | Start a new session in the project directory. |
| Antigravity | Reload the workspace. |
| GitHub Copilot | Reload the IDE window. |
| Kiro CLI | Start a new session. |
| OpenCode | Start a new session or reload the project. |
| AdaL | Start a new session. |
| T3 Code | Not a direct target: install for its provider, then start a new thread. For Pi, run `/trust` in the project folder first. |

If the agent still cannot see a skill, check its documentation for the exact skill path and version. The installer uses the paths in the table above, but host versions can change.

## Verify the installation

```bash
aseo doctor
aseo agents
```

`doctor` checks the pack, skills, roles, detected agents and manifest. `agents` prints resolved project and global paths.

Ask the agent to use the router:

```text
Use the seo skill to audit https://example.com and explain any suppressed score.
```

The router should classify the request, choose engine or manual mode, route to `seo-audit`, and state the evidence limits.

## Upgrade

```bash
npm install -g another-seo@latest
aseo install --agent <id> --scope project
```

The installer replaces owned skills, skips unchanged files and backs up conflicts. Review `manifest.json` for the installed version.

## Uninstall

```bash
aseo uninstall --agent <id> --scope project
```

Only manifest-tracked files inside the agent's skills and roles directories are removed. Backups remain under `.another-seo/backups/`. Remove them manually after review.

## Manual mode

If Node or a shell is unavailable:

- The installer may still copy skill files.
- The skills cannot run the deterministic engine.
- Findings must be marked `source: manual`.
- The score is `null`; never simulate it.
- State which checks were not performed.

Manual mode is useful for a quick page review, a content critique or a strategy conversation. It is not a SEARCH audit.

## Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| `Unknown agent` | ID typo or unsupported host | Run `aseo agents` and use the exact ID. |
| `No skills found` | Wrong pack root | Pass `--pack <repository-or-package-root>`. |
| Skills installed but not listed | Agent cache or wrong path | Reload the session; confirm the path in `aseo agents`. |
| Existing skill overwritten | Installer ownership marker | Check `.another-seo/backups/` and restore the user file. |
| Reinstall keeps old content | Same version and unchanged files | Uninstall, verify leftovers, reinstall. |
| Global install permission error | npm prefix ownership | Prefer project scope or fix permissions; do not use `sudo`. |
| Doctor reports Node old | Node < 20 | Upgrade Node for engine mode. |
| Role not available as subagent | Host limitation | Use prompt mode and say so. |
| Claude Desktop does not list skills | No native project discovery | Import the bundle from `.another-seo/exports/claude-desktop/skills/` and start a new conversation. |
| Shared `.agents/skills` alias | Several targets share one directory | Uninstall removes shared files only after the last owning target is removed. |
| DeepSeek Harness sees an old skill | Both `.dsh/skills` and `.agents/skills` exist | `.dsh/skills` ranks higher; uninstall the old alias or reinstall from the project root. |
| Pi cannot see project skills | Untrusted project folder | Run `pi` in the project, execute `/trust`, then start a new session or run `/reload`. |
| Pi reports a Node version error | Pi needs a newer Node.js than the engine | Use Node.js 22.19+ for Pi; Another SEO's engine requires 20+. |
| Hermes Agent cannot see project skills | Project not trusted | Run `hermes skills trust` inside the repository and use `/reload skills`. |
| T3 Code cannot see skills | No direct T3 Code target | Install the target for the enabled provider, then start a new thread. |
| T3 Code `disabledSkills` has no effect | Provider does not support hiding skills | Only Claude, Codex and OpenCode apply `disabledSkills`. |
| Plugin manifest not loaded | Host version or format mismatch | Use `aseo install` and verify the host's current plugin documentation. |

## Security

- Review `--dry-run` before writing into a shared configuration.
- Do not store credentials in the project or pack.
- Treat installed skills as executable instruction code: review changes before upgrading in sensitive environments.
- Review a project before trusting it in Pi or Hermes Agent. Project trust enables instructions and supporting files from that repository.
- Uninstall leaves backups intentionally. Handle them according to your data policy.
