# Contributing

Thank you for considering a contribution. Another SEO is MIT-licensed and aims to be a durable public tool, not a collection of tactics.

## Before you start

- Read [README.md](README.md), [docs/methodology.md](docs/methodology.md) and [docs/security.md](docs/security.md).
- Search existing issues and pull requests.
- For a large change, open an issue with the problem, the evidence and the proposed design before writing code.
- Security issues must follow [SECURITY.md](SECURITY.md), not the public issue tracker.

## Development setup

```bash
git clone <repository-url> another-seo
cd another-seo
npm install
npm run build
npm test
npx tsc --noEmit
node scripts/lint-skills.mjs
```

Useful scripts:

| Command | Purpose |
|---|---|
| `npm run dev -- <args>` | Run the CLI from TypeScript. |
| `npm test` | Run unit, contract and golden tests. |
| `npm run test:watch` | Watch mode. |
| `npm run typecheck` | TypeScript without emitting. |
| `npm run build` | Bundle `dist/cli.js`. |
| `npm run lint:skills` | Validate skill and role frontmatter. |

## Test-driven development

The engine uses TDD. The expected loop:

1. Write or update a failing test that describes the behavior.
2. Run it and confirm it fails for the expected reason.
3. Implement the smallest change that passes.
4. Refactor with tests green.
5. Run the full suite and typecheck.

Do not open a pull request with a new behavior and no test. Golden tests cover deterministic output; judgment content is reviewed against the quality bar in the skill.

## Adding a rule

1. Add a failing test with a fixture and expected status.
2. Add the rule to `src/core/rules/catalog.ts`.
3. Use only the rule context; do not fetch the network inside a rule.
4. Return `unknown` when evidence is unavailable and `not_applicable` only by design.
5. Include evidence, why it matters, a fix with owner type, verification, references and tags.
6. Update `docs/rules.md`.
7. Run the full suite.

Rule IDs use the pillar prefix and the next available number. Never reuse a retired ID for a different meaning.

## Adding or editing a skill

- One directory per skill under `skills/<name>/SKILL.md`.
- Frontmatter has exactly `name` and `description`.
- The description starts with "Use when" and describes triggering conditions, not a summary.
- Keep the body operational: scope, inputs, workflow, decision rules, output contract, safety and completion checklist.
- Do not claim capabilities the engine does not have.
- Do not add guarantees, invented metrics or black-hat tactics.
- Run `npm run lint:skills`.
- If the skill changes a documented command or threshold, update the matching docs.

Skills should be useful in manual mode. A skill that only works with the engine is incomplete.

## Adding an agent adapter

1. Add the definition to `src/installer/agents.ts`.
2. Add a contract test in `test/unit/installer.test.ts` covering paths, dry run, reinstall, backup and uninstall.
3. Verify project and global resolution.
4. Update the agent tables in `README.md`, `README.ar.md` and `docs/agents.md`.
5. Test against a temporary home and project directory; never write into your real agent config in a test.

## Documentation

- Keep English and Arabic documentation aligned on facts, not on wording.
- Commands, flags and file names are written the same way in both languages.
- Do not add badges, download counts or endorsements that cannot be verified.
- Use relative links that work on the repository host.

## Commit and pull request conventions

- One logical change per pull request.
- Commit messages in the imperative mood: `add canonical rule`, `fix sitemap parser`.
- Describe the problem, the change and the verification in the pull request.
- Include the commands you ran and their result.
- Link related issues.
- Do not include generated reports, client data, credentials or large binaries.

## Code style

- TypeScript, ESM, strict mode.
- Match the surrounding structure and naming.
- Prefer small pure functions for parsing and scoring.
- Keep network access in the crawler and fetcher.
- Add comments only for non-obvious decisions.
- Avoid new dependencies unless the benefit is clear and the package is maintained.

## Review bar

A change is ready when:

- Tests pass and cover the new behavior.
- Typecheck passes.
- The change is documented where users will look.
- Security and privacy implications are considered.
- Failure modes return honest `unknown` or errors, not invented data.
- No guarantee, black-hat tactic or fabricated metric is introduced.

## Prohibited contributions

The following will be rejected:

- Purchased or exchanged links, PBNs, doorway pages, cloaking or scraped content.
- Fake reviews, fake ratings, fake author identities or fabricated data.
- Map scraping, private-data access or authentication bypass.
- Ranking, traffic, revenue or AI-citation guarantees.
- Mass-generated pages with no unique value.
- Code that evades robots, rate limits or access controls.
- Telemetry or network calls that are not documented and opt-in.

## License

By contributing, you agree that your contribution is licensed under the MIT license in [LICENSE](LICENSE).
