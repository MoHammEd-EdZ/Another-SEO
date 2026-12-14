# Changelog

All notable changes to Another SEO are recorded here. The format follows a keep-a-changelog style with added, changed and security sections. The project uses semantic versioning once it reaches 1.0.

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
