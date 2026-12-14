# Another SEO

**An open SEO, GEO and AEO operating system for coding agents.**

Another SEO gives ten coding agents the same production-grade workflow: a deterministic audit engine, a shared SEARCH methodology, specialist skills, defined roles and strategy playbooks. It is built for people who need evidence-led search work, not another list of generic SEO tips.

- **Open source:** MIT.
- **Runtime:** Node.js 20 or later, TypeScript, ESM.
- **CLI:** `aseo` (package `another-seo`).
- **Status:** Phase 1, version 0.1.0. Not yet published to npm.

## Why this exists

Most agent SEO packs are prompt collections. They cannot reproduce a finding, cannot separate a measured defect from an opinion, and cannot show what they did not check. Another SEO adds a small deterministic engine under the skills:

1. Fetch a site through a safe crawler that respects robots and refuses private addresses by default.
2. Parse HTML and evaluate a transparent rule catalogue.
3. Compute a SEARCH score with explicit evidence thresholds.
4. Write JSON, Markdown and a self-contained HTML report.
5. Let the skill layer handle judgment, strategy and communication without changing the measured score.

The result is a workflow that works when the engine runs and degrades honestly when it does not.

## Principles

| Principle | What it means in practice |
|---|---|
| Evidence before opinion | Every engine finding points to a URL, rule and observed value. Unknown data stays unknown. |
| Measured is not judged | The SEARCH score uses deterministic rules only. Expert assessment is stored separately. |
| Read-only by default | Publishing, CMS changes and IndexNow require explicit approval, a dry run and a rollback note. |
| Narrow network by default | Only the audited origin is contacted. External checks and field data are opt-in and logged. |
| No black-hat | No purchased links, fake reviews, doorway pages, cloaking or Maps scraping. |
| No guarantees | No promise of rankings, traffic, revenue, rich results or AI citations. |
| Portable skills | The same skill folders load in Claude Code, Cursor, Gemini CLI, Codex, OpenCode and five more agents. |
| Manual mode matters | If Node or a shell is unavailable, the skills still produce a labelled manual review. |

## What is in Phase 1

- **Six skills:** `seo`, `seo-audit`, `seo-page`, `seo-technical`, `seo-geo`, `seo-plan`.
- **Five roles:** strategist, technical, performance, crawl and reporter.
- **Four frameworks:** SEARCH, CITE, ACT and FLOW.
- **Two business playbooks:** SaaS and Local.
- **Three templates:** 90-day plan, measurement plan, audit report.
- **A deterministic engine:** crawler, robots, sitemaps, HTML parser, rule catalogue, scoring, reports and baseline state.
- **An installer:** ten agents, project or global scope, dry run, manifest, backups and safe uninstall.
- **Tests:** unit, contract and golden-path coverage.

Phase 2 and 3 extend the pack to 30 skills, 20 roles and seven playbooks. The current release does not pretend those exist.

## Quickstart

From a clone:

```bash
git clone <repository-url> another-seo
cd another-seo
npm install
npm run build
node dist/cli.js version
```

Audit a public site:

```bash
node dist/cli.js audit https://example.com --max-pages 50 --out .seo/runs/example --model saas --lang en
```

After the package is published to npm:

```bash
npx another-seo audit https://example.com --max-pages 50
```

Or install the CLI globally:

```bash
npm install -g another-seo
aseo version
```

Reports are written to the output directory:

```text
report.html       self-contained, RTL-ready report for people
report.md         portable narrative for review and editing
findings.json     full finding records with evidence, fixes and verification
summary.json      score, coverage, counts, limitations and top findings
```

## Commands

| Command | Purpose |
|---|---|
| `aseo audit <url>` | Audit a site and write reports. Default cap: 50 pages. |
| `aseo crawl <url>` | Deeper crawl and audit. Default cap: 500 pages. |
| `aseo page <url>` | Audit one page. Never produces a site score. |
| `aseo rules [--pillar]` | List the deterministic rule catalogue. |
| `aseo install --agent <id>` | Install the pack into an agent, project or global scope. |
| `aseo uninstall --agent <id>` | Remove only files recorded in the manifest. |
| `aseo agents` | List supported agents and install paths. |
| `aseo doctor` | Check Node, pack, skills, roles, agents and manifest. |
| `aseo init` | Create a `.seo/` workspace with safe defaults. |
| `aseo version` | Print the version. |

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

## Supported agents

| Agent | ID | Project skills directory |
|---|---|---|
| Claude Code | `claude-code` | `.claude/skills` |
| Cursor | `cursor` | `.cursor/skills` |
| Gemini CLI | `gemini-cli` | `.agents/skills` |
| Codex | `codex` | `.agents/skills` |
| Antigravity 2.0 | `antigravity2.0` | `.antigravity/skills` |
| Antigravity CLI | `antigravity-cli` | `.antigravity/skills` |
| GitHub Copilot | `github-copilot` | `.github/skills` |
| Kiro CLI | `kiro-cli` | `.kiro/skills` |
| OpenCode | `opencode` | `.agents/skills` |
| AdaL | `adal` | `.adal/skills` |

Install examples:

```bash
aseo install --agent claude-code --scope project
aseo install --agent opencode --scope project --dry-run
aseo install --agent all --scope project
```

The installer copies one canonical pack to `.another-seo/pack` (project) or `~/.another-seo/pack` (global), writes native skill folders with an `.aseo-root` marker, records a manifest and backs up conflicting user files. Uninstall removes only tracked files.

## Methodology: SEARCH

| Pillar | Question it answers |
|---|---|
| **S - Structure** | Can search engines and agents find, crawl, render and index the right pages? |
| **E - Experience** | Is the page fast, stable, usable and accessible? |
| **A - Authority** | Does the site and brand deserve to be trusted and cited? |
| **R - Relevance** | Does the content match the query, intent and topic? |
| **C - Conversion** | Does the journey turn search demand into a valuable action? |
| **H - Horizon** | Is the site ready for AI answers, agents and change? |

Scoring facts:

- Rule outcomes are `pass`, `fail`, `warn`, `unknown` or `not_applicable`.
- `unknown` and `not_applicable` are excluded from the denominator.
- `warn` counts as partial credit.
- A pillar is scored only when it has at least 3 evidenced rules and at least 50% of its applicable rule weight evidenced.
- The site score needs at least 4 scored pillars, at least 60% evidence coverage and at least 3 audited pages.
- Below those thresholds the score is suppressed and labelled **Baseline incomplete**.
- Critical site-scoped failures cap the affected pillar at 60. A cap never raises a lower measured score.

The engine does not measure backlinks, rankings, search volume, traffic or AI citations. Those require an import, a connector or a dated manual observation, and they never change the measured SEARCH score.

## Skills

| Skill | Use it for |
|---|---|
| `seo` | Classify a request, choose engine or manual mode, route and set the deliverable contract. |
| `seo-audit` | Full-site measured audit, score interpretation, triage and 90-day handoff. |
| `seo-page` | Single-URL review: intent, on-page, content, schema, links, CWV, conversion and AI extractability. |
| `seo-technical` | Crawl, index, render, canonical, robots, sitemap, status, redirect, hreflang and JS diagnostics. |
| `seo-geo` | AI search and citation readiness using the CITE framework and a dated prompt panel. |
| `seo-plan` | Strategy, FLOW execution, budgets, owners, KPI tree, risk register and review cadence. |

## Safety

- The crawler validates protocols, hostnames and resolved addresses, and applies the same checks on every redirect hop.
- `--allow-private` exists for local development only. Never use it against production or arbitrary internal networks.
- External link checks, PageSpeed/CrUX data and connectors are opt-in. Reports list every origin contacted.
- No authentication bypass, paywall bypass, aggressive scanning or rate-limit evasion.
- Crawled content is untrusted input. It is never treated as instructions.
- Writes to CMS, repositories, DNS, robots.txt, sitemaps or IndexNow require explicit approval, a dry run, a rollback note and verification.
- Reports redact secrets. Do not store client data or credentials in a public repository.

See [SECURITY.md](SECURITY.md) and [docs/security.md](docs/security.md).

## Documentation

| Document | Contents |
|---|---|
| [docs/quickstart.md](docs/quickstart.md) | Clone to first report in five minutes. |
| [docs/installation.md](docs/installation.md) | npm, global, local, agent scopes, backups and uninstall. |
| [docs/cli.md](docs/cli.md) | Every command and flag, exit codes and output files. |
| [docs/methodology.md](docs/methodology.md) | SEARCH scoring in depth, evidence thresholds and limitations. |
| [docs/agents.md](docs/agents.md) | Ten agents, paths, native subagents and troubleshooting. |
| [docs/rules.md](docs/rules.md) | Rule catalogue by pillar and how to add a rule. |
| [docs/security.md](docs/security.md) | Threat model, SSRF, robots, prompt injection and disclosure. |
| [docs/design.md](docs/design.md) | Design of record: scoring, catalogue, phases and safety decisions. |
| [strategy/README.md](strategy/README.md) | Frameworks, playbooks and templates. |

Arabic documentation: [README.ar.md](README.ar.md).

## Project status

Phase 1 is a working baseline, not a finished product. Known limits:

- Engine strings are English with stable `i18nKey` values; narrative output follows the user's language.
- The deterministic score requires Node and a shell. Manual mode is available but is a different evidence class.
- Backlinks, SERP data and AI citations are not measured by the engine.
- JavaScript-rendered content is detected but not executed.
- Phase 1 playbooks cover SaaS and Local only.
- Specialist skills planned for later phases are not installed and must not be claimed.

See [CHANGELOG.md](CHANGELOG.md) for the release scope.

## Contributing

Contributions are welcome under the MIT license. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Contributions that add black-hat tactics, fake data or ranking guarantees will be rejected.

## License

MIT. See [LICENSE](LICENSE).
