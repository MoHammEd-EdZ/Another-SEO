# Another SEO

<p align="center">
  <img src="assets/readme/hero.svg" alt="Another SEO: 30 evidence-led skills, 15 agent targets and one deterministic audit engine" width="100%">
</p>

<p align="center">
  <a href="https://github.com/MoHammEd-EdZ/Another-SEO"><img alt="Version 0.2.0" src="https://img.shields.io/badge/version-0.2.0-2563eb?style=flat-square"></a>
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-16a34a?style=flat-square"></a>
  <a href="https://nodejs.org/"><img alt="Node.js 20 or later" src="https://img.shields.io/badge/node-%3E%3D20-339933?style=flat-square"></a>
  <a href="skills/"><img alt="30 skills" src="https://img.shields.io/badge/skills-30-7c3aed?style=flat-square"></a>
  <a href="docs/agents.md"><img alt="15 agent targets" src="https://img.shields.io/badge/agent%20targets-15-f59e0b?style=flat-square"></a>
</p>

<p align="center">
  <a href="README.ar.md">العربية</a> ·
  <a href="#quickstart">Quickstart</a> ·
  <a href="#supported-tools">Supported tools</a> ·
  <a href="#plugins-and-skills">Plugins and skills</a> ·
  <a href="docs/installation.md">Install guide</a>
</p>

> **What it is:** an open SEO, GEO and AEO operating system for coding agents. It combines a deterministic crawler and audit engine with 30 portable skills, 5 roles, 4 frameworks and 2 business playbooks.
>
> **Why it exists:** most agent SEO packs are prompt collections. They cannot reproduce a finding, separate measured facts from opinion, or show what they did not check. Another SEO makes those boundaries visible.
>
> **Release status:** version `0.2.0` is prepared in this repository. npm publication is pending, so use the ZIP or clone path below for now.

## Why Another SEO is different

| Principle | What it means |
|---|---|
| **Measured before opinion** | The SEARCH score comes from deterministic engine rules only. Expert assessment is stored separately and cannot change the score. |
| **Unknown stays unknown** | Missing backlinks, field data, SERP data or AI citations are named as limits, not invented or converted into failures. |
| **Safe by default** | The crawler is read-only and contacts the audited origin only. External checks, field data and connectors are opt-in and logged. |
| **One owner per request** | The `seo` router sends each request to one primary specialist, with a named follow-on instead of a pile of overlapping advice. |
| **Portable by design** | The same skill folders load in 15 agent targets, plus T3 Code through its providers. The installer writes native copies and records exactly what it owns. |
| **No black-hat, no guarantees** | No purchased links, fake reviews, Maps scraping, doorway pages, cloaking, ranking promises or citation promises. |

## What is inside

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>30 skills</h3>
      <p>One router plus 29 specialists covering technical SEO, content, commerce, local, data, GEO and agent readiness.</p>
      <a href="#skills">See the catalogue</a>
    </td>
    <td width="33%" valign="top">
      <h3>15 agent targets</h3>
      <p>Claude Code, Claude Desktop, Cursor, Codex CLI, DeepSeek Harness, Pi, Hermes Agent, Agent Harness and seven more. T3 Code connects through its providers.</p>
      <a href="#supported-tools">See the matrix</a>
    </td>
    <td width="33%" valign="top">
      <h3>1 audit engine</h3>
      <p>Crawler, robots, sitemaps, HTML parser, rule catalogue, SEARCH scoring, reports and baseline drift.</p>
      <a href="docs/methodology.md">Read the methodology</a>
    </td>
  </tr>
</table>

<p align="center">
  <img src="assets/readme/skills-chart.svg" alt="Bar chart: 30 skills grouped into five lanes. Core and operations 7, technical 9, content and search experience 6, commerce and local 4, data GEO and agent readiness 4" width="100%">
</p>

## Quickstart

Choose the path that matches your comfort level.

| Path | Best for | Time | What you need |
|---|---|---|---|
| **Beginner** | First run, one site or one agent | ~5 minutes | Node.js 20+ and a terminal |
| **Professional** | Teams, custom packs, CI, multiple agents | ~15 minutes | Node.js, npm and optional Git |

### Beginner path: download, build, install

No Git is required. You can download the repository as a ZIP and use it locally.

**1. Install Node.js 20 or later.** Download it from [nodejs.org](https://nodejs.org/).

**2. Download the project.**

- [Download the repository as ZIP](https://github.com/MoHammEd-EdZ/Another-SEO/archive/refs/heads/main.zip)
- Extract the folder.
- Open a terminal inside the extracted folder.

If you prefer Git, run:

```bash
git clone https://github.com/MoHammEd-EdZ/Another-SEO.git
cd Another-SEO
```

**3. Install dependencies, build and check the pack.**

```bash
npm install
npm run build
node dist/cli.js doctor
```

You should see `30 skill(s)`, `5 role(s)` and a Node check. The manifest warning is normal before the first agent install.

**4. Install for your tool.**

The pattern is always the same:

```bash
node dist/cli.js install --pack . --agent <agent-id> --scope project
```

Common integrations:

```bash
# Cursor
node dist/cli.js install --pack . --agent cursor --scope project

# Codex CLI
node dist/cli.js install --pack . --agent codex --scope project

# DeepSeek Harness
node dist/cli.js install --pack . --agent deepseek-harness --scope project

# Agent Harness
node dist/cli.js install --pack . --agent agent-harness --scope project

# Pi
node dist/cli.js install --pack . --agent pi --scope project

# Hermes Agent (then run: hermes skills trust)
node dist/cli.js install --pack . --agent hermes-agent --scope project

# Claude Desktop (manual import bundle)
node dist/cli.js install --pack . --agent claude-desktop --scope project
```

For Claude Desktop, the installer writes a bundle to `.another-seo/exports/claude-desktop/`. Open the app's **Skills** settings, import the skill folders from `.another-seo/exports/claude-desktop/skills/`, then start a new conversation. The exact menu label can change between app versions; no automatic project discovery is claimed.

For Hermes Agent project installs, run `hermes skills trust` in the repository once so Hermes enables project skills. Pi may ask you to trust the project folder; use `/skill:seo` to force loading and `/reload` after edits. T3 Code is not an installer target: enable a provider in T3 Code (Claude Code, Codex CLI, OpenCode, Pi and others) and install the matching target. See [T3 Code](#t3-code-provider-bridge).

<details>
<summary><strong>Copy the command for every supported tool</strong></summary>

```bash
node dist/cli.js install --pack . --agent claude-code --scope project
node dist/cli.js install --pack . --agent claude-desktop --scope project
node dist/cli.js install --pack . --agent cursor --scope project
node dist/cli.js install --pack . --agent codex --scope project
node dist/cli.js install --pack . --agent deepseek-harness --scope project
node dist/cli.js install --pack . --agent agent-harness --scope project
node dist/cli.js install --pack . --agent pi --scope project
node dist/cli.js install --pack . --agent hermes-agent --scope project
node dist/cli.js install --pack . --agent gemini-cli --scope project
node dist/cli.js install --pack . --agent antigravity2.0 --scope project
node dist/cli.js install --pack . --agent antigravity-cli --scope project
node dist/cli.js install --pack . --agent github-copilot --scope project
node dist/cli.js install --pack . --agent kiro-cli --scope project
node dist/cli.js install --pack . --agent opencode --scope project
node dist/cli.js install --pack . --agent adal --scope project
```

Add `--dry-run` to preview writes first. Replace `--scope project` with `--scope global` to install under your home directory.

</details>

**5. Reload your agent and ask for the router.**

```text
Use the seo skill to audit https://example.com. Tell me what was measured,
what was imported or assessed, and what remains unknown.
```

The router should choose engine or manual mode, route to `seo-audit`, and state the limits before writing a score.

### Professional path: versioned, repeatable, multi-agent

```bash
git clone https://github.com/MoHammEd-EdZ/Another-SEO.git
cd Another-SEO

npm ci
npm run typecheck
npm test
npm run build

node dist/cli.js doctor
node dist/cli.js install --pack . --agent all --scope project --dry-run
node dist/cli.js install --pack . --agent all --scope project
```

Use a custom pack when you keep skills in another directory:

```bash
node dist/cli.js install --pack /path/to/pack --agent cursor --scope project --dry-run
node dist/cli.js install --pack /path/to/pack --agent cursor --scope project
```

After the package is published to npm, the same workflow is available without a clone:

```bash
npm install -g another-seo
aseo doctor
aseo install --agent claude-code --scope global
```

Other professional moves:

```bash
# Measure a site and write JSON, Markdown and HTML reports
aseo audit https://example.com --max-pages 100 --out .seo/runs/baseline --json

# Save the run as the project baseline
aseo audit https://example.com --max-pages 100 --out .seo/runs/baseline --save-baseline

# The next run compares against the baseline and reports drift in summary.json
aseo audit https://example.com --max-pages 100 --out .seo/runs/next

# Audit a single page without pretending it is a site score
aseo page https://example.com/pricing --out .seo/runs/pricing

# Check exactly what is installed
aseo doctor --json
```

## Supported tools

<p align="center">
  <img src="assets/readme/agents-chart.svg" alt="15 agent targets in three loading modes: 3 native subagents, 11 prompt mode and 1 manual import; T3 Code connects through its providers" width="100%">
</p>

| Tool | ID | Project skills directory | Loading mode |
|---|---|---|---|
| Claude Code | `claude-code` | `.claude/skills` | Native skills and subagents |
| Claude Desktop | `claude-desktop` | `.another-seo/exports/claude-desktop/skills` | Manual import bundle |
| Cursor | `cursor` | `.cursor/skills` | Project skills |
| Codex CLI | `codex` | `.agents/skills` | Shared cross-runtime alias |
| DeepSeek Harness | `deepseek-harness` | `.dsh/skills` | Native project skills |
| Agent Harness | `agent-harness` | `.agents/skills` | Shared cross-runtime alias |
| Pi | `pi` | `.agents/skills` | Project and user skills; trust project |
| Hermes Agent | `hermes-agent` | `.hermes/skills` | Native project skills after `hermes skills trust` |
| Gemini CLI | `gemini-cli` | `.agents/skills` | Shared cross-runtime alias |
| Antigravity 2.0 | `antigravity2.0` | `.antigravity/skills` | Project skills |
| Antigravity CLI | `antigravity-cli` | `.antigravity/skills` | Project skills |
| GitHub Copilot | `github-copilot` | `.github/skills` | Native skills and agents |
| Kiro CLI | `kiro-cli` | `.kiro/skills` | Project skills |
| OpenCode | `opencode` | `.agents/skills` | Native subagents |
| AdaL | `adal` | `.adal/skills` | Project skills |

Claude Desktop, Cursor, Codex CLI, DeepSeek Harness, Agent Harness, Pi and Hermes Agent are supported directly; T3 Code connects through its providers. The full path, scope, trust and troubleshooting matrix is in [docs/agents.md](docs/agents.md).

Shared alias note: Codex CLI, Agent Harness, Gemini CLI, OpenCode and Pi share `.agents/skills`. The manifest tracks each target separately. Uninstalling one target keeps files still owned by another; shared files are removed with the last owner. DeepSeek Harness writes to `.dsh/skills` and Hermes Agent writes to `.hermes/skills`, so each has its own native directory.

### T3 Code (provider bridge)

T3 Code is an orchestrator, not a separate skill-loading harness, so there is no `--agent t3-code` target. Install Another SEO for the provider you enable in T3 Code, then start a new thread:

| T3 Code provider | Installer target | Project install command |
|---|---|---|
| Claude (Claude Code) | `claude-code` | `node dist/cli.js install --pack . --agent claude-code --scope project` |
| Codex | `codex` | `node dist/cli.js install --pack . --agent codex --scope project` |
| OpenCode | `opencode` | `node dist/cli.js install --pack . --agent opencode --scope project` |
| Pi | `pi` | `node dist/cli.js install --pack . --agent pi --scope project` |

T3 Code's Claude provider reads project `.claude/skills`, `<CLAUDE_CONFIG_DIR>/skills` and enabled Claude plugins; its Pi provider keeps Pi user and trusted project skills. For an untrusted Pi project folder, run `/trust` in Pi on the server and start a new thread. Other T3 Code providers such as Kiro, Antigravity and ACP agents use their own targets where available.

T3 Code **Settings → Tools** can hide exact skill names for Claude, Codex and OpenCode through `disabledSkills`; Pi does not apply that setting. See [docs/agents.md](docs/agents.md#t3-code-provider-bridge) for trust, reload and troubleshooting details.

### Install commands by scope

Project scope writes into the current repository:

```bash
node dist/cli.js install --pack . --agent <id> --scope project
```

Global scope writes under your home directory:

```bash
node dist/cli.js install --pack . --agent <id> --scope global
```

Always dry-run into an existing agent configuration:

```bash
node dist/cli.js install --pack . --agent <id> --scope project --dry-run
```

Uninstall only removes manifest-tracked files:

```bash
node dist/cli.js uninstall --agent <id> --scope project
```

## Plugins and skills

**A skill** is a portable folder with a `SKILL.md` file and instructions. **A plugin manifest** is a host entry point that describes the same pack for a host that supports plugin loading. The repository ships both.

| Plugin entry | Host | What it describes |
|---|---|---|
| [`.claude-plugin/plugin.json`](.claude-plugin/plugin.json) | Claude Code | Skills under `./skills` and roles under `./roles` |
| [`.codex-plugin/plugin.json`](.codex-plugin/plugin.json) | Codex CLI | Skills, roles, router entry and CLI package |
| [`.cursor-plugin/plugin.json`](.cursor-plugin/plugin.json) | Cursor | Skills, roles, rule entry and CLI package |
| [`.plugin/plugin.json`](.plugin/plugin.json) | Generic agent plugin | Entry points, capabilities and safety flags |
| [`.agents/plugins/another-seo/plugin.json`](.agents/plugins/another-seo/plugin.json) | Cross-runtime `.agents` host | Repository skills, roles and router |

**Beginner plugin route:** download the ZIP, keep the repository structure intact, and point the host at the matching manifest. If the host does not load the manifest in your version, use the installer instead; it writes native skill folders and records ownership.

**Professional plugin route:** pin the plugin directory to a release, review the JSON and skill diff before upgrading, and test in a branch. Plugin auto-loading differs by host and version, so do not assume a manifest is loaded until you verify it in that host. `aseo install` is the tested fallback.

**Pi package:** `package.json` also exposes the same 30 skills to Pi through `pi.skills` and the `pi-package` keyword. From the parent directory of a local checkout you can use `pi install ./Another-SEO`; after npm publication use `pi install npm:another-seo@0.2.0`. Review the package and trust the project before use, or use `aseo install --agent pi` instead.

## Skills

<p align="center">
  <img src="assets/readme/workflow.svg" alt="Workflow: audit, diagnose, prioritise, execute, publish and monitor" width="100%">
</p>

| Lane | Skills | Job |
|---|---:|---|
| Core and operations | 7 | Route, audit, page review, strategy, execution, drift and publishing |
| Technical | 9 | Crawl, index, rendering, sitemaps, hreflang, schema, images and links |
| Content and search experience | 6 | Content, briefs, clusters, SERP experience, comparison pages and programmatic systems |
| Commerce and local | 4 | E-commerce, Shopify, local profiles and map listings |
| Data, GEO and agent readiness | 4 | AI search, agent readiness, PostHog analytics and DataForSEO |

<details>
<summary><strong>See all 30 skills</strong></summary>

| Skill | Use it for |
|---|---|
| `seo` | Classify a request, choose engine or manual mode, route to one specialist and set the deliverable contract. |
| `seo-audit` | Full-site measured audit, score interpretation, triage and 90-day handoff. |
| `seo-page` | Single-URL review: intent, on-page, content, schema, links, performance and conversion. |
| `seo-plan` | Strategy, budgets, owners, KPI tree, risk register and review cadence. |
| `seo-flow` | Execution: binding constraint, WIP limits, dependencies, decision log and operating cadence. |
| `seo-drift` | Baseline comparison, change classification, alert thresholds and triage. |
| `seo-publish` | Release safety, dry run, approval, rollback, post-deploy verification and indexing submissions. |
| `seo-technical` | Crawl, index, render, canonical, robots, status, redirect, JavaScript and architecture diagnosis. |
| `seo-google` | Search Console, indexing, URL Inspection, enhancements, Manual Actions and Google policy. |
| `seo-bing` | Bing Webmaster Tools, IndexNow, sitemap submission and Microsoft surface observation. |
| `seo-sitemap` | XML sitemap design, eligibility, segmentation, validation, extensions and submission. |
| `seo-hreflang` | International architecture, hreflang clusters, return links, `x-default` and locale QA. |
| `seo-schema` | JSON-LD entity graphs, rich-result eligibility, validation and template coverage. |
| `seo-images` | Image discovery, alt text, formats, responsive delivery, LCP and image sitemaps. |
| `seo-image-gen` | Original image generation with prompt planning, rights, disclosure and optimization. |
| `seo-backlinks` | Backlink exports, link gaps, digital PR, anchor review and disavow triage. |
| `seo-content` | Content selection, drafting, refresh, consolidation, pruning and AI-use rules. |
| `seo-content-brief` | Writer-ready briefs with evidence, sources, internal links and acceptance criteria. |
| `seo-cluster` | Topic clusters, pillar pages, keyword-to-URL mapping and cannibalisation resolution. |
| `seo-sxo` | SERP presentation, titles, snippets, intent match and click-to-content experience. |
| `seo-competitor-pages` | Honest alternatives, versus and best-of pages with sourced evidence and legal review. |
| `seo-programmatic` | Data-driven page systems with quality gates, index controls, pilots and kill switches. |
| `seo-ecommerce` | Category, product, facet, feed, schema and revenue-linked store SEO. |
| `seo-shopify` | Shopify collections, variants, theme output, apps, redirects, markets and hreflang. |
| `seo-local` | Business profiles, NAP, reviews, service areas, location pages and lead tracking. |
| `seo-maps` | Google, Apple, Bing and OpenStreetMap listing accuracy without scraping or fake locations. |
| `seo-geo` | AI search visibility and citation readiness using CITE and a dated prompt panel. |
| `seo-agentic` | Agent readiness using ACT: access, clarity, task completion and safe testing. |
| `seo-posthog` | Event taxonomy, organic funnels, experiments and privacy controls in PostHog. |
| `seo-dataforseo` | Paid data-provider use with budget, credential, provenance and reconciliation controls. |

</details>

## How it works

<p align="center">
  <img src="assets/readme/evidence.svg" alt="Evidence model: measured, imported, observed, expert and unknown. Unknown is excluded from the score" width="100%">
</p>

Another SEO runs in one of three modes:

| Mode | When it applies | What you get |
|---|---|---|
| **Engine** | Node 20+, a shell and the pack are available | Deterministic findings, a SEARCH score and reports |
| **Manual** | No Node, no shell or network is blocked | A labelled review with `source: manual`; no simulated score |
| **Imported** | Search Console, Bing, PostHog, backlinks or paid data are supplied | Findings with source, period and limits stated |

The score is deliberately conservative:

- Rule outcomes are `pass`, `fail`, `warn`, `unknown` or `not_applicable`.
- `unknown` and `not_applicable` are excluded from the denominator.
- A pillar needs at least 3 evidenced rules and 50% of its applicable weight.
- The site score needs at least 4 scored pillars, 60% evidence coverage and 3 audited pages.
- Below those thresholds the score is suppressed and labelled **Baseline incomplete**.
- The engine does not measure backlinks, rankings, search volume, traffic, revenue or AI citations by itself.

### Command map

| Command | Purpose |
|---|---|
| `aseo audit <url>` | Audit a site and write JSON, Markdown and HTML reports. Default cap: 50 pages. |
| `aseo crawl <url>` | Deeper crawl and audit. Default cap: 500 pages. |
| `aseo page <url>` | Audit one page. Never produces a site score. |
| `aseo rules` | List the deterministic rule catalogue. |
| `aseo install --agent <id>` | Install the pack into an agent, project or global scope. |
| `aseo uninstall --agent <id>` | Remove only files recorded in the manifest. |
| `aseo agents` | List supported agents and install paths. |
| `aseo doctor` | Check Node, pack, skills, roles, agents and manifest. |
| `aseo init` | Create a `.seo/` workspace with safe defaults. |
| `aseo version` | Print the version. |

Drift is not a separate command in `0.2.0`: `aseo audit` compares against the stored baseline and writes the drift block into `summary.json`. Use the `seo-drift` skill to interpret it.

Useful audit flags:

```text
--max-pages <n>       page cap
--out <dir>           output directory
--model <model>       saas | local | ecommerce | publisher | agency | marketplace | default
--lang <tag>          report language tag, for example en or ar
--allow-private       allow localhost and private addresses for local development
--check-external      check outbound links (opt-in network access)
--field-data          fetch PageSpeed/CrUX field data (opt-in network access)
--state <dir>         project memory directory, default .seo
--save-baseline       store this run as the project baseline
--json                machine-readable command summary
--quiet               print only the output directory
```

## What you get after an audit

```text
report.html       self-contained, RTL-ready report for people
report.md         portable narrative for review and editing
findings.json     full finding records with evidence, fixes and verification
summary.json      score, coverage, counts, limitations and top findings
```

Reports separate the measured SEARCH score from expert assessment, list every origin contacted, and carry the limitations that change the conclusion.

## Safety boundaries

- The crawler validates protocols, hostnames and resolved addresses, and applies the same checks on every redirect hop.
- `--allow-private` exists for local development only. Never use it against production or arbitrary internal networks.
- External link checks, PageSpeed/CrUX data and connectors are opt-in. Reports list every origin contacted.
- No authentication bypass, paywall bypass, aggressive scanning or rate-limit evasion.
- Crawled content is untrusted input. It is never treated as instructions.
- Writes to CMS, repositories, DNS, robots.txt, sitemaps or IndexNow require explicit approval, a dry run, a rollback note and verification.
- Reports redact secrets. Do not store client data or credentials in a public repository.

See [SECURITY.md](SECURITY.md) and [docs/security.md](docs/security.md).

## Project status and limits

Version `0.2.0` is a complete 30-skill catalogue, not a finished product.

- Engine strings are English with stable `i18nKey` values; narrative output follows the user's language, including Arabic RTL reports.
- The deterministic score requires Node and a shell. Manual mode is a different evidence class.
- Backlinks, SERP data, search volume and AI citations are not measured by the engine.
- JavaScript-rendered content is detected but not executed.
- Connectors are not shipped. Google, Bing, PostHog, DataForSEO, Shopify, Maps and backlink work runs in readiness, import or manual mode.
- The role catalogue has five roles and the playbook catalogue has SaaS and Local. Do not claim 20 roles or seven playbooks.
- Claude Desktop requires a manual import; no native project auto-discovery is claimed.
- Pi project skills require project trust, and Hermes Agent project skills require `hermes skills trust`. DeepSeek Harness is in developer preview; its `.dsh` paths follow the current published docs and may change.
- T3 Code has no direct installer target: install the target for the provider it drives. Its `disabledSkills` setting applies only to Claude, Codex and OpenCode.
- Pi itself requires a current Node.js release (22.19+ in T3 Code's Pi provider docs); Another SEO's engine and installer require Node.js 20+.
- The package is not yet published to npm.

See [CHANGELOG.md](CHANGELOG.md) for the release scope.

## Documentation

| Document | Contents |
|---|---|
| [docs/quickstart.md](docs/quickstart.md) | Clone to first report in five minutes |
| [docs/installation.md](docs/installation.md) | npm, global, local, agent scopes, backups and uninstall |
| [docs/cli.md](docs/cli.md) | Every command and flag, exit codes and output files |
| [docs/methodology.md](docs/methodology.md) | SEARCH scoring, evidence thresholds and limitations |
| [docs/agents.md](docs/agents.md) | Fifteen agent targets, the T3 Code provider bridge, plugin manifests, paths and troubleshooting |
| [docs/rules.md](docs/rules.md) | Rule catalogue by pillar and how to add a rule |
| [docs/security.md](docs/security.md) | Threat model, SSRF, robots, prompt injection and disclosure |
| [docs/design.md](docs/design.md) | Design of record: scoring, catalogue, phases and safety decisions |
| [strategy/README.md](strategy/README.md) | Frameworks, playbooks and templates |

Arabic documentation: [README.ar.md](README.ar.md).

## Contributing and license

Contributions are welcome under the MIT license. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Contributions that add black-hat tactics, fake data or ranking guarantees will be rejected.

MIT. See [LICENSE](LICENSE).
