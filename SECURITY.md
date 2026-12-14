# Security Policy

## Supported versions

| Version | Supported |
|---|---|
| 0.1.x | Yes, current Phase 1 line |
| < 0.1 | No |

Security fixes are applied to the current line. There is no long-term support branch yet.

## Reporting a vulnerability

Do not open a public issue for a security vulnerability.

Use the repository host's private security advisory feature, or contact the maintainers through the private channel listed on the repository profile. If no private channel is available, open a minimal public issue asking for a private contact without disclosing the details.

Include:

- Affected version or commit.
- A minimal reproduction or proof of concept.
- Impact and preconditions.
- Component: crawler, parser, rules, scoring, reports, installer, skills or docs.
- Any suggested mitigation.

## What to expect

1. Acknowledgment within a reasonable time.
2. Triage and severity assessment.
3. A fix and regression test where applicable.
4. Coordinated disclosure after the fix is available.
5. Credit if you want it.

Please allow time for a fix before public disclosure. Do not test against systems you do not own or have permission to test.

## In scope

- SSRF or private-address bypass in the fetcher.
- Redirect validation bypass.
- Denial of service caused by crafted responses or crawl behavior.
- Path traversal or unsafe file writes in the installer or report writer.
- Secret or personal-data leakage in reports.
- Prompt-injection paths that can trigger unauthorized writes.
- Dependency vulnerabilities with a practical exploit path.
- Skill content that instructs unsafe or prohibited behavior.

## Out of scope

- Vulnerabilities in third-party sites being audited.
- Reports about missing security headers on a site the user asked to audit.
- Social engineering of maintainers.
- Denial of service from intentionally enormous page caps chosen by the user.
- Host agent sandbox escapes.
- npm registry or account compromise outside the project's control.

## Safe harbor

Good-faith research that follows this policy, avoids privacy violations and does not degrade services will not be pursued by the project. Test only against your own systems or with explicit permission.

## Security controls

See [docs/security.md](docs/security.md) for the threat model, SSRF controls, robots behavior, prompt-injection handling, installer safety and write approval rules.
