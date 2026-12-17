# CLI Reference

The command is `aseo`, provided by the `another-seo` package. Node.js 20 or later is required for engine commands.

```bash
aseo <command> [options]
```

Global options:

| Option | Meaning |
|---|---|
| `-v, --version` | Print the CLI version and exit. |
| `-h, --help` | Print help for the program or a command. |

## `aseo audit <url>`

Full-site audit with a default cap of 50 pages. Writes four report files.

```bash
aseo audit https://example.com \
  --max-pages 50 \
  --out .seo/runs/example \
  --model saas \
  --lang en \
  --state .seo \
  --save-baseline
```

| Option | Default | Meaning |
|---|---|---|
| `-n, --max-pages <number>` | `50` | Maximum pages to crawl and audit. |
| `-o, --out <dir>` | `.seo/runs/<timestamp>` | Report output directory. |
| `-m, --model <model>` | `default` | Pillar weights: `saas`, `local`, `ecommerce`, `publisher`, `agency`, `marketplace`, `default`. |
| `-l, --lang <lang>` | `en` | Report language tag. Use `ar` for an RTL HTML report. |
| `--allow-private` | off | Allow localhost and private addresses. Local development only. |
| `--check-external` | off | Check outbound links. Contacts external origins. |
| `--field-data` | off | Fetch PageSpeed/CrUX field data. Contacts external services. |
| `--delay <ms>` | `100` | Delay between page fetches. Heavier delays are more polite. |
| `--state <dir>` | `.seo` | Project memory directory for baseline and last-run state. |
| `--save-baseline` | off | Store this run as the project baseline. |
| `--json` | off | Print a compact JSON summary instead of the human summary. |
| `--quiet` | off | Print only the output directory. |

Behavior:

- Crawls from the start URL, respecting `robots.txt` and same-origin scope.
- Reads sitemaps to improve discovery.
- Evaluates all deterministic rules.
- Writes `report.html`, `report.md`, `findings.json` and `summary.json`.
- If a baseline exists in `--state`, compares findings and reports drift.
- Exits with code 2 when zero HTML pages could be fetched.

## `aseo crawl <url>`

Deeper crawl with a default cap of 500 pages. Flags are the same as `audit`.

```bash
aseo crawl https://example.com --max-pages 500 --model publisher --out .seo/runs/deep
```

Use it when the site is large or the first audit hit the page cap. Document the sample and segment by template; do not imply full coverage.

## `aseo page <url>`

Single-page audit. Supports `--out`, `--model`, `--lang`, the network opt-ins, `--delay`, `--json` and `--quiet`; it does not accept `--max-pages`, `--state` or `--save-baseline`.

```bash
aseo page https://example.com/pricing --model saas --out .seo/runs/pricing
```

A single URL can never produce a site score. The score is suppressed and the report should be read at the page level. Do not copy a site score from another run.

## `aseo rules`

List the deterministic rule catalogue.

```bash
aseo rules
aseo rules --pillar structure
aseo rules --pillar horizon --json
```

| Option | Meaning |
|---|---|
| `-p, --pillar <pillar>` | Filter by `structure`, `experience`, `authority`, `relevance`, `conversion` or `horizon`. |
| `--json` | Print JSON records with rule ID, title, pillar, scope, weight, severity and tags. |

An unknown pillar exits with code 2 and prints the valid values.

## `aseo install`

Install the skill pack into an agent.

```bash
aseo install --agent claude-code --scope project
aseo install --agent all --scope project --dry-run
aseo install --agent opencode --scope project --json
```

| Option | Default | Meaning |
|---|---|---|
| `-a, --agent <id>` | none | Agent ID or `all`. Required. |
| `-s, --scope <scope>` | `project` | `project` or `global`. |
| `--pack <dir>` | resolved from the CLI or cwd | Pack root containing `skills/` and `roles/`. |
| `--dry-run` | off | Print planned writes without changing the filesystem. |
| `--json` | off | Print JSON results. |

Agent IDs: `claude-code`, `claude-desktop`, `cursor`, `codex`, `deepseek-harness`, `agent-harness`, `gemini-cli`, `antigravity2.0`, `antigravity-cli`, `github-copilot`, `kiro-cli`, `opencode`, `adal`.

`claude-desktop` writes a manual import bundle under `.another-seo/exports/claude-desktop/`; it is not a native project auto-discovery target. All other IDs write to the native skills directory printed by `aseo agents`.

Exit code 2 for an unknown agent, invalid scope, missing `--agent`, or no detected agents when `--agent all` is used with nothing detected.

## `aseo uninstall`

Remove files recorded in the manifest for one agent and scope.

```bash
aseo uninstall --agent claude-code --scope project
aseo uninstall --agent codex --scope project --json
```

Untracked files are never deleted. Backups remain until removed manually.

## `aseo doctor`

Check runtime and installation health.

```bash
aseo doctor
aseo doctor --pack . --json
```

| Check | Pass condition |
|---|---|
| Node | Major version >= 20. |
| Package | `package.json` exists in the pack. |
| Skills | At least one skill with `SKILL.md`. |
| Roles | At least one role file. |
| Agents | At least one agent configuration detected. |
| Manifest | A manifest exists for the current project. |

Exit code 2 when the Node check fails. Missing agents or manifest are warnings, not fatal.

## `aseo agents`

List supported agents and resolved paths.

```bash
aseo agents
aseo agents --json
```

Shows project and global skills directories plus whether the host supports native subagents.

## `aseo init`

Create a `.seo/` workspace with safe defaults.

```bash
aseo init
aseo init --force
```

Creates `.seo/config.json` and `.seo/README.md`. Without `--force`, an existing configuration is left untouched.

Default configuration:

```json
{
  "version": 1,
  "model": "default",
  "lang": "en",
  "maxPages": 50,
  "network": {
    "fieldData": false,
    "checkExternal": false,
    "connectors": []
  },
  "safety": {
    "readOnlyByDefault": true,
    "requireApprovalForWrites": true,
    "maxPagesPerRun": 500
  }
}
```

## `aseo version`

Print `another-seo <version>`.

## Output files

| File | Content |
|---|---|
| `findings.json` | Full finding array: ID, rule, title, pillar, severity, confidence, scope, evidence, impact, fix, verification, references, tags, status, first/last seen. |
| `summary.json` | Tool version, mode, language, timestamps, site scope, score, drift, counts, limitations and top findings. |
| `report.md` | Human-readable narrative grouped by pillar, with a scorecard, top risks, roadmap and scope. |
| `report.html` | Self-contained HTML with embedded CSS, light/dark scheme, RTL support and escaped content. |

`summary.json` key fields:

```text
score.siteScore             number or null
score.suppressed            true when the baseline is incomplete
score.suppressionReasons    why the score is withheld
score.evidenceCoverage      0..1
score.confidence            high, medium or low
score.pillarsScored         n of 6
score.pillars.<pillar>      score, evidenced rules, applicable weight, reasons
drift                       null or counts of new, fixed and persisting findings
site.pagesAudited           pages actually evaluated
site.crawlCoverage          crawled / discovered
site.networkOrigins         every origin contacted
limitations                 explicit constraints
```

## Exit codes

| Code | Meaning |
|---:|---|
| 0 | Command completed. A suppressed score is still a completed audit. |
| 1 | Unhandled error such as a crashed write or invalid runtime state. |
| 2 | Usage or scope error: invalid model, invalid option value, unknown agent, invalid scope, unknown pillar, or zero pages fetched. |

Check `summary.json` and the exit code separately. A zero-page result is a crawl failure, not an SEO score.

## Environment

| Variable | Effect |
|---|---|
| `ASEO_PACK_ROOT` | Overrides pack resolution for installer and doctor commands. |

No provider credentials are read by the core CLI. Connector skills operate in readiness, import or manual mode; no live provider connector is enabled in this release.

## Examples

Local SaaS audit with approved field data:

```bash
aseo audit http://localhost:3000 --max-pages 30 --allow-private --field-data --model saas --out .seo/runs/local-saas
```

Arabic report with a stored baseline:

```bash
aseo audit https://example.com --max-pages 100 --model local --lang ar --out .seo/runs/ar --save-baseline
```

Machine-readable audit summary:

```bash
aseo audit https://example.com --quiet --json > run.json
```

List Horizon rules:

```bash
aseo rules --pillar horizon
```
