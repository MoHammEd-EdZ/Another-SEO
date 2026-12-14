# Agent Installation

Another SEO supports ten coding agents. The deterministic engine is the same everywhere; what differs is how each host loads skills and role prompts.

## Supported agents

| Agent | ID | Project skills | Project roles | Native subagents |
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

Global scope resolves the same relative paths under the user's home directory. For example, Claude Code global skills are `~/.claude/skills` and OpenCode global skills are `~/.agents/skills`.

## Native subagents vs prompt mode

| Mode | Agents | Behavior |
|---|---|---|
| Native subagents | Claude Code, GitHub Copilot, OpenCode | Role files can be loaded as separate agents with their own context. |
| Prompt mode | Cursor, Gemini CLI, Codex, Antigravity, Kiro, AdaL | Roles are sequential prompts; the primary agent adopts a role for a phase of work. |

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

## What gets installed

```text
<project>/.another-seo/pack/               canonical pack copy
<project>/.another-seo/manifest.json       installation record
<project>/.another-seo/backups/            conflicts, timestamped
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
| Cursor | Reload the window and confirm the skills directory in settings. |
| Gemini CLI | Start a new session in the project directory. |
| Codex | Start a new session in the project directory. |
| Antigravity | Reload the workspace. |
| GitHub Copilot | Reload the IDE window. |
| Kiro CLI | Start a new session. |
| OpenCode | Start a new session or reload the project. |
| AdaL | Start a new session. |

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

## Security

- Review `--dry-run` before writing into a shared configuration.
- Do not store credentials in the project or pack.
- Treat installed skills as executable instruction code: review changes before upgrading in sensitive environments.
- Uninstall leaves backups intentionally. Handle them according to your data policy.
