---
name: seo-agentic
description: Use when a site must be ready for AI agents to discover, understand and complete tasks, when MCP, OpenAPI, WebMCP, llms.txt or agent action surfaces are discussed, or when agent access, authentication, task success and safety need an ACT assessment without automating real transactions unapproved.
---

# Agent Readiness (ACT)

Agent readiness asks whether an autonomous or semi-autonomous agent can complete a real task on the site safely. This skill applies the ACT framework: Access, Clarity, Task completion. It is not a ranking score and does not guarantee agent adoption.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Agent discovery and access boundaries | Guaranteed inclusion in AI products |
| MCP, OpenAPI and action-surface documentation | Submitting real orders without approval |
| Task contracts, inputs and confirmation states | Bypassing authentication or consent |
| Agent testing with safe test data | Autonomously completing regulated transactions |
| Ability to cancel, recover and escalate | Pretending a surface exists when it does not |
| Agent analytics and error monitoring | Scraping agent traffic or private prompts |
| llms.txt and machine-readable summaries | Treating llms.txt as a ranking factor |

Related skills: `seo-geo`, `seo-technical`, `seo-schema`, `seo-publish`, `seo-posthog`.

## 2. ACT assessment

| Letter | Question | Evidence |
|---|---|---|
| **A - Access** | Can the agent reach the page or surface and understand what is available? | Status, robots, auth requirements, discovery docs, stable URLs |
| **C - Clarity** | Are the contract, inputs, limits and outcomes unambiguous? | Labels, schemas, examples, error messages, confirmation copy |
| **T - Task completion** | Can the agent finish, cancel and recover safely? | Test transaction, confirmation, cancellation, retry, escalation |

A site can be crawlable and still agent-hostile: unclear forms, hidden fees, no cancellation, CAPTCHAs at the final step or no machine-readable contract.

## 3. Workflow

1. **Choose one real task.** Book a demo, check availability, request a quote, cancel a subscription or update an address. Start with a low-risk read-only task.
2. **Map the discovery path.** How does an agent find the capability: page, docs, `llms.txt`, OpenAPI, MCP server or plugin manifest?
3. **Check access.** Confirm authentication, authorization, rate limits, terms and whether the task is permitted for automated access.
4. **Read the contract.** Identify required inputs, formats, constraints, success state, error states and confirmation.
5. **Test safely.** Use test accounts, sandbox environments and synthetic data. Never submit a real payment or personal data without approval.
6. **Record friction.** Missing labels, ambiguous choices, unexpected redirects, CAPTCHAs, timeouts, silent failures and unclear recovery.
7. **Check cancellation and recovery.** Can the agent undo, retry, ask for help or hand off to a human?
8. **Check observability.** Are agent-originated actions distinguishable from human actions without collecting unnecessary data?
9. **Write findings by ACT layer.** Separate access failures from clarity and completion failures.
10. **Recommend the smallest fix.** Documentation, schema, error copy, an action endpoint or a human handoff.

## 4. Agent surface types

| Surface | What it provides | Minimum contract |
|---|---|---|
| HTML page | Information and human actions | Semantic structure, labels, status messages |
| Form | Structured input | Field names, validation, success and error states |
| OpenAPI | Machine-readable HTTP actions | Auth, schemas, errors, examples, versioning |
| MCP server | Tools and resources for agents | Tool names, inputs, outputs, scopes, rate limits |
| WebMCP | In-page agent actions | Capability declaration, permissions, confirmation |
| `llms.txt` | Curated context for language models | Honest summary, canonical links, date |
| Plugin manifest | Packaged capabilities | Name, version, entry points, permissions |

Do not claim support for a protocol you have not implemented and tested. A static `llms.txt` is not an action surface.

## 5. Safety test matrix

| Test | Safe method | Pass condition |
|---|---|---|
| Discover a task | Read-only browse and docs | Capability is findable without guessing |
| Fill a form | Test account and synthetic data | Validation is clear; no hidden fields |
| Complete a booking | Sandbox or staging only | Confirmation states the exact outcome |
| Cancel | Sandbox or test subscription | Cancellation succeeds and is confirmed |
| Error recovery | Invalid input in test | Error explains the fix without leaking data |
| Auth boundary | Test role with limited scope | Agent cannot exceed granted permissions |
| Human handoff | Test escalation path | Contact and expected response are clear |
| Rate limit | Bounded test | Clear response, no lockout or data leak |

Never test destructive actions, real payments, real customer accounts or production inventory holds without explicit approval.

## 6. Output contract

```text
## Task and scope
Task, surface, environment, permissions, test data

## ACT findings
Access, clarity and completion with evidence

## Contract gaps
Inputs, outputs, errors, confirmation, cancellation

## Safety results
Auth, permissions, rate limits, human handoff

## Recommendations
Fix, owner, effort, verification

## Observability
How agent actions are detected without invasive tracking

## Limits
Tasks not tested, sandbox differences, policy constraints

## Next check
Date, task, pass condition
```

## 7. Safety and boundaries

- Do not automate real purchases, bookings, cancellations or account changes without explicit approval and a rollback path.
- Do not use real customer accounts, payment data or personal data in tests.
- Do not bypass authentication, CAPTCHAs, rate limits or access controls.
- Do not publish an MCP, OpenAPI or action surface that grants broader permissions than documented.
- Do not claim an agent integration exists without a working, tested endpoint.
- Do not treat agent traffic as permission to collect prompts or personal data.
- Do not promise agent adoption, citations or task volume.
- Stop testing if a site behaves unexpectedly or exposes data.

## 8. Quality gates

- [ ] One real task and its permissions are defined.
- [ ] Discovery, access, contract and completion were tested in a safe environment.
- [ ] Inputs, outputs, errors, confirmation and cancellation are documented.
- [ ] Auth boundaries and rate limits were verified.
- [ ] Human handoff and recovery paths work.
- [ ] Findings are separated by ACT layer.
- [ ] No real transaction or personal data was used.
- [ ] No adoption or citation guarantee appears.
