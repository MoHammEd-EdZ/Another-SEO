# Changelog

All notable changes to Another SEO are recorded here. The format follows a keep-a-changelog style with added, changed and security sections. The project uses semantic versioning once it reaches 1.0.

## 0.2.0 - 2026-12-14

Catalogue release: the pack now ships all 30 skills. Not published to npm at the time of writing.

### Added

- Twenty-four specialist skills: `seo-agentic`, `seo-backlinks`, `seo-bing`, `seo-cluster`, `seo-competitor-pages`, `seo-content`, `seo-content-brief`, `seo-dataforseo`, `seo-drift`, `seo-ecommerce`, `seo-flow`, `seo-google`, `seo-hreflang`, `seo-image-gen`, `seo-images`, `seo-local`, `seo-maps`, `seo-posthog`, `seo-programmatic`, `seo-publish`, `seo-schema`, `seo-shopify`, `seo-sitemap` and `seo-sxo`.
- Full 30-skill routing in `skills/seo/SKILL.md`, including object-based routing, evidence classes, ambiguity handling, safety gates and agent/plugin discovery.
- Agent targets `claude-desktop`, `deepseek-harness`, `agent-harness`, `pi` and `hermes-agent`; Codex is labelled Codex CLI. The registry now covers fifteen targets.
- DeepSeek Harness writes its native `.dsh/skills` and `.dsh/roles` roots; Pi writes `.agents/skills` and `.agents/roles`; Hermes Agent writes `.hermes/skills` and `.hermes/roles`.
- Pi package metadata in `package.json`: `pi.skills` points at `./skills` and the `pi-package` keyword is set.
- T3 Code provider bridge documentation: install the target for the Claude Code, Codex CLI, OpenCode or Pi provider; no `t3-code` target is claimed.
- Claude Desktop manual import bundle under `.another-seo/exports/claude-desktop/`, with explicit instructions instead of an unverified native discovery claim.
- Plugin manifests in `.claude-plugin/`, `.codex-plugin/`, `.cursor-plugin/`, `.plugin/` and `.agents/plugins/another-seo/`.
- Plugin-manifest tests and installer coverage for the Claude Desktop export path.

### Changed

- The existing six skills (`seo`, `seo-audit`, `seo-page`, `seo-technical`, `seo-geo`, `seo-plan`) now cross-reference the full specialist catalogue and no longer describe Phase 1 as the installed scope.
- `seo-audit` and `seo-plan` hand off to backlink, drift, publishing and specialist skills instead of deferring them to a future phase.
- `seo-page` hands deep schema and content work to the matching specialists.
- Shared `.agents/skills` installs are reference-safe: uninstalling one alias keeps files that another installed target still owns, and removes them with the last owner.
- README, Arabic README, agent, CLI, installation and quickstart documentation now describe 30 skills, fifteen agent targets, the T3 Code provider bridge and plugin manifests.
- The English and Arabic READMEs now provide beginner and professional install paths, host and plugin matrices and ten local SVG diagrams in `assets/readme/`.
- Package version is `0.2.0`; the CLI, installer fixture and lockfile use the same version.
- The package file list includes the five plugin directories and the README visual assets.

### Security

- The 30-skill catalogue keeps read-only defaults, opt-in network access, approval gates for writes and explicit evidence provenance.
- Provider skills work in readiness, import or manual mode; no live Google, Bing, PostHog, DataForSEO, Shopify or Maps connector is shipped.
- Claude Desktop instructions require manual import and do not claim automatic project discovery.
- Pi project skills require project trust, and Hermes Agent project skills require `hermes skills trust`; the docs tell the user to review the repository before granting either.
- No purchased links, fake reviews, Maps scraping, cloaking, doorway pages or ranking/citation guarantees were added.

### Known limits

- Connectors are not shipped; provider data must be imported, observed or supplied by the user.
- The role catalogue remains five and the playbook catalogue remains SaaS and Local.
- Engine strings remain English with stable translation keys; narrative output follows the user's language.
- Claude Desktop import steps depend on the current app UI and format.
- DeepSeek Harness is in developer preview; `.dsh` paths follow its published documentation and may change.
- Pi and Hermes Agent may require project trust before loading project skills; T3 Code's `disabledSkills` applies only to Claude, Codex and OpenCode.
- The package is not yet published to npm.

## 0.1.0 - 2026-12-13

First Phase 1 release. Not yet published to npm at the time of writing.

### Added

- Deterministic audit engine: safe fetcher, robots parser, sitemap parser, HTML extraction, internal link crawl, external link checks, `llms.txt` probe and optional PageSpeed/CrUX field data.
- SEARCH methodology with six pillars, model-specific weights, rule outcomes, evidence thresholds, critical caps, coverage, confidence and baseline suppression.
- Deterministic rule catalogue across Structure, Experience, Authority, Relevance, Conversion and Horizon, including stable finding IDs, evidence, fixes, owners and verification.
- Baseline state: `.seo/baseline.json`, last-run record, drift comparison for new, fixed and persisting findings.
- Report writers: `findings.json`, `summary.json`, `report.md` and self-contained RTL-ready `report.html`.
- CLI commands: `audit`, `crawl`, `page`, `rules`, `install`, `uninstall`, `doctor`, `agents`, `init` and `version`.
- Agent installer for `claude-code`, `cursor`, `gemini-cli`, `codex`, `antigravity2.0`, `antigravity-cli`, `github-copilot`, `kiro-cli`, `opencode` and `adal`.
- Project and global install scopes, dry run, canonical pack, manifest, conflict backups, idempotent reinstall and safe uninstall.
- Six Phase 1 skills: `seo`, `seo-audit`, `seo-page`, `seo-technical`, `seo-geo` and `seo-plan`.
- Five roles: strategist, technical, performance, crawl and reporter.
- Four frameworks: SEARCH, CITE, ACT and FLOW.
- SaaS and Local playbooks.
- 90-day plan, measurement plan and audit report templates.
- English and Arabic project documentation.
- Unit, contract and golden-path tests; TypeScript typecheck; skill and role linter.

### Changed

- The design document clarifies that a critical cap never raises a lower measured score and that the score is suppressed below four scored pillars, 60% evidence coverage or three audited pages.
- The scoring test fixture now models a fully evidenced pillar correctly.
- The golden fixture site rewrites its own origin so links resolve under the test server.

### Security

- SSRF protection validates protocol, hostname and resolved addresses, and repeats the checks on every redirect hop.
- The crawler respects robots, caps response size, redirects and timeouts, and spaces requests.
- External link checks, field data and connectors are opt-in and recorded in reports.
- No backlink index, Maps scraping, authentication bypass or ranking guarantees.
- Report HTML escapes untrusted content; crawled content is treated as data, never instructions.
- Installer backs up conflicting user files and uninstalls only manifest-tracked files.
- Writes remain gated behind explicit approval, dry run and rollback.

### Known limits

- Engine strings are English with stable translation keys; full Arabic catalogues are planned for Phase 2.
- Backlinks, SERP data, search volume and AI citations are not measured.
- JavaScript is detected but not executed.
- Phases 2 and 3 skills, roles and playbooks are not included.
- The package is not yet published to npm.
