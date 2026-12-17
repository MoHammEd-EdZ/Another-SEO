# Quickstart

From a clone to a first report in about five minutes.

## 1. Requirements

| Requirement | Check | Notes |
|---|---|---|
| Node.js 20 or later | `node --version` | The engine uses modern ESM and fetch. |
| npm | `npm --version` | Bundled with Node. |
| Git | `git --version` | For cloning and contributing. |
| A shell | PowerShell, bash or zsh | Needed for the measured engine. |
| Network access to the target | `curl -I https://example.com` | Only the audited origin is contacted by default. |

If Node is unavailable, skip to manual mode at the end. The reports cannot be produced without the engine.

## 2. Clone, install and build

```bash
git clone <repository-url> another-seo
cd another-seo
npm install
npm run build
node dist/cli.js version
```

Expected:

```text
another-seo 0.2.0
```

The build writes `dist/cli.js`. The package also declares an `aseo` binary, so a global or local install exposes the shorter command.

## 3. Run the tests (optional, recommended)

```bash
npm test
```

The golden test starts a local fixture site, crawls it, evaluates rules, computes a score and writes reports to `test/tmp/golden`. It is the fastest way to confirm the engine works on your machine.

To inspect the golden outputs:

```bash
npx vitest run test/golden/audit.test.ts
```

## 4. Audit a public site

Start with a small cap:

```bash
node dist/cli.js audit https://example.com --max-pages 20 --out .seo/runs/first --model default --lang en
```

Read the terminal summary. The shape looks like this; the numbers below are illustrative and will differ for your site:

```text
Pages 20 · findings 34 · model default · 4210 ms
Score 67.2/100 · coverage 84% · confidence high · pillars 6/6

Pillars:
  structure   71/100  (12/14 rules)
  ...
```

Open the reports:

```text
.seo/runs/first/report.html
.seo/runs/first/report.md
.seo/runs/first/findings.json
.seo/runs/first/summary.json
```

Read `summary.json` first. Confirm:

- `score.siteScore` is a number or deliberately `null`.
- `score.suppressed` explains whether the baseline is complete.
- `score.evidenceCoverage` is at least 0.6 for a site score.
- `site.pagesAudited` is at least 3.
- `site.networkOrigins` contains only the origin you intended.

Then read `report.md`. The report groups findings by pillar and prioritises critical and high severity items for immediate action.

## 5. Audit one page

A single URL never produces a site score:

```bash
node dist/cli.js page https://example.com/pricing --out .seo/runs/pricing --model saas --lang en
```

Use the page-level findings and report the absence of a site score explicitly.

## 6. Use a business model

Pillar weights change with the model:

```bash
node dist/cli.js audit https://example.com --max-pages 50 --model saas
node dist/cli.js audit https://example.com --max-pages 50 --model local
```

Supported models: `saas`, `local`, `ecommerce`, `publisher`, `agency`, `marketplace`, `default`. Playbooks cover SaaS and Local; other models use generic weights until their playbook ships.

## 7. Audit a local development site

`--allow-private` is for local development only:

```bash
node dist/cli.js audit http://localhost:3000 --max-pages 20 --allow-private --out .seo/runs/local
```

Never use it against production or an arbitrary internal network.

## 8. Optional network checks

These flags contact external services and are logged in the report:

```bash
node dist/cli.js audit https://example.com \
  --max-pages 50 \
  --check-external \
  --field-data
```

- `--check-external` checks outbound links.
- `--field-data` fetches PageSpeed/CrUX field data.
- Both are opt-in because they expand the network scope beyond the audited origin.

## 9. Save a baseline

`--save-baseline` stores the accepted run in `.seo/baseline.json`. The next run reads it and reports new, fixed and persisting findings:

```bash
node dist/cli.js audit https://example.com --max-pages 50 --save-baseline
node dist/cli.js audit https://example.com --max-pages 50
```

Read `drift` in `summary.json` or the "Changes since baseline" section in the report.

## 10. Install the skills into your agent

```bash
node dist/cli.js install --agent claude-code --scope project --dry-run
node dist/cli.js install --agent claude-code --scope project
```

Then reload or restart the agent and ask it to use the `seo` skill. See [agents.md](agents.md) for all fifteen agent targets, the T3 Code provider bridge, plugin manifests and paths.

## 11. Arabic reports

```bash
node dist/cli.js audit https://example.com --max-pages 50 --lang ar
```

The HTML report sets `dir="rtl"`. Engine strings remain English in this release with stable `i18nKey` values; translate the narrative around the measured facts.

## 12. Manual mode

If Node or a shell is unavailable:

1. Use the agent's web and file tools to fetch the page, `robots.txt`, `sitemap.xml` and a sample of templates.
2. Record title, meta description, headings, canonical, robots, schema, links and visible content with URLs.
3. Mark the result `engine: unavailable`, `score: null`, findings `source: manual`.
4. State which checks could not be performed.

Manual mode is a legitimate review. It is not a SEARCH score.

## Next steps

- Read [cli.md](cli.md) for every flag.
- Read [methodology.md](methodology.md) to interpret coverage and suppression.
- Read [docs/rules.md](rules.md) for the catalogue.
- Read [strategy/README.md](../strategy/README.md) to turn findings into a plan.
