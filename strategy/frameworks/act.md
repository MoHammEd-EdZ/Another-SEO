# ACT

ACT is Another SEO's framework for agent readiness. It asks: **can an AI agent reach the site, understand what it can do, and complete a real task without guessing?**

| Letter | Criterion | Question | Typical evidence |
|---|---|---|---|
| A | Access | Can an agent reach the content and actions it needs? | robots.txt, terms, auth model, stable URLs, llms.txt, rate limits |
| C | Clarity | Can it understand the page, the offer and the available actions? | Semantic HTML, schema, OpenAPI, WebMCP, labels, states |
| T | Task completion | Can it finish the task and confirm the outcome? | Working forms, validation, confirmation, receipts, recovery |

ACT is not a score and not a certification. It is a readiness review with a task-level pass or fail. A site can be readable and still fail ACT because the booking form cannot be completed by an agent.

## Why this matters

Agents increasingly browse, compare, fill forms and transact on behalf of users. The same properties that make a site usable for agents also make it more usable for people using assistive technology, slow connections or unfamiliar interfaces: clear structure, explicit labels, stable state and a confirmable outcome.

Do not build a separate "agent site" with different content. Build one site whose public tasks are legible and operable.

## A — Access

### Access questions

| Question | Pass condition | Failure pattern |
|---|---|---|
| Is the page public and reachable? | 200 HTML for public content; no login for public tasks | Auth wall on pricing, docs or contact |
| Are crawlers and agents permitted? | robots.txt and terms are explicit; policy is intentional | Blanket block with no rationale |
| Is the content server-rendered? | Primary content in the initial HTML | Content appears only after client-side hydration |
| Is there a machine-readable map? | Accurate `llms.txt`, sitemap and markdown where useful | Stale or noindex URLs in the map |
| Are URLs stable? | Canonical, durable paths | Session IDs, volatile query strings |
| Are rate limits humane? | Agents can fetch at a reasonable rate | Aggressive 429s or bot challenges |
| Is auth usable? | Documented OAuth, API key or agent-safe login | CAPTCHA with no accessible alternative |
| Is consent clear? | Consent does not hide the primary content | Full-screen consent gate on every fetch |

### Access levels

| Level | Examples | Agent expectation |
|---|---|---|
| Public content | Marketing pages, docs, pricing, help centre | Readable without auth, stable URLs, no challenge |
| Public task | Contact, search, booking, newsletter | Completable without an account where policy allows |
| Authenticated task | Account, order, subscription | Documented auth, scoped permissions, clear session state |
| Regulated or sensitive | Payments, health, financial advice | Explicit human confirmation and strong auth; do not automate blindly |

### Access decision rules

- If the content should be cited, it must be reachable without a bot challenge.
- If a task requires auth, document the flow and provide a test account or sandbox.
- If CAPTCHA is required, provide an accessible fallback and do not break keyboard or screen-reader use.
- If the site blocks AI agents by policy, say so and stop. Do not bypass the control.

## C — Clarity

Clarity is the bridge between access and action. An agent should be able to tell what the page is, who it is for, what it costs, what is available and what happens next.

### Semantic foundation

- One H1 that names the page.
- Heading order that reflects the content hierarchy.
- Landmarks: header, nav, main, footer.
- Links with descriptive text, not "click here".
- Buttons that describe the action, not "submit".
- Forms with visible labels and grouped fields.
- Tables with headers and units.
- Language attribute and readable date, currency and measurement formats.
- Status messages announced in the accessibility tree.

### Structured contracts

| Contract | Use when | What good looks like | Limit |
|---|---|---|---|
| HTML semantics | Every page | Labels, headings, landmarks, states | Ambiguity remains for complex tasks |
| Schema.org JSON-LD | Content and offers | Organization, Product, Offer, Service, LocalBusiness, Article, FAQ where visible | Describes content; does not execute actions |
| OpenAPI | A public or partner API | OpenAPI 3.1, stable operation IDs, schemas, errors, auth | Only covers the API, not the UI |
| WebMCP | Browser-based agent tools where supported | Tool name, description, input schema, handler; UI fallback | Emerging; support varies |
| MCP server | Reusable tools and resources for agents | Clear tool descriptions, scoped auth, safe defaults | Requires distribution and trust |
| `llms.txt` | A map for language models | Short, accurate, canonical links | Not universally consumed |

WebMCP is an emerging browser capability, not a universal standard. Treat it as progressive enhancement: register a tool only when the same action is available through the normal interface, validate inputs on the server, and keep a human-usable fallback. Do not make a WebMCP-only checkout or booking path.

### Clarity for money and availability

An agent should not have to infer:

- the price, currency, billing period and tax treatment;
- what is included, what is metered and what is excluded;
- whether a plan is available in the target region;
- the difference between a free trial, a demo and a paid plan;
- the cancellation, refund and support terms;
- the delivery time or appointment availability;
- the identity of the seller and the contact path.

Put these in text, not only in an image or a pricing calculator that requires interaction.

### Clarity checklist

- [ ] The page states what it offers in the first screen.
- [ ] The primary action has one unambiguous label.
- [ ] Prices and units are visible and machine-readable.
- [ ] Availability and region limits are stated.
- [ ] Form fields have visible labels and expected formats.
- [ ] Errors say what went wrong and how to fix it.
- [ ] Success states are explicit and confirmed.
- [ ] The same facts appear in HTML, schema and any API description.
- [ ] The page works without JavaScript for reading and basic navigation.
- [ ] The page works with keyboard and screen reader.

## T — Task completion

### Task states

A task is not complete because a button was clicked. Model the states explicitly:

| State | What the agent needs | What the site must expose |
|---|---|---|
| Discover | Find the task and its entry point | Clear link or button, stable URL |
| Start | Understand requirements | Fields, constraints, price, availability |
| Input | Provide valid data | Labels, formats, validation rules |
| Validate | Know what failed | Specific, adjacent error message |
| Confirm | Review before commitment | Summary, total, date, cancellation path |
| Complete | Finish and receive proof | Confirmation page, reference, email |
| Recover | Retry or exit safely | Back, edit, cancel, support path |
| Reconcile | Check the outcome later | Order, booking or ticket lookup |

### Forms

- One purpose per form. Do not mix newsletter signup with a sales enquiry.
- Visible labels, not placeholder-only labels.
- Correct input types and `autocomplete` values.
- Required fields marked in text, not only by colour.
- Inline validation that does not erase input.
- An error summary at the top for screen readers.
- A confirmation screen with a reference number and next step.
- A copy of the confirmation sent by email or available in the account.
- Idempotency for payments and bookings to prevent duplicate submissions.
- Session timeout that warns before losing data.
- No dark patterns, pre-checked upsells or hidden fees.

### Confirmation and safety

| Task | Confirmation requirement | Safety rule |
|---|---|---|
| Contact or quote | Reference and expected response time | Do not imply a contract was formed |
| Demo booking | Date, time, timezone, attendees, cancellation link | Respect calendar and consent |
| Purchase | Item, quantity, price, tax, total, delivery, refund policy | Explicit confirmation before charge |
| Subscription | Plan, billing period, renewal, cancellation | Clear recurring charge disclosure |
| Account change | Summary of change and reversal path | Re-authenticate for sensitive changes |
| Data deletion | Scope, timing and confirmation | Verify identity and legal requirements |

### Accessibility

Agent readiness without accessibility is fragile. Test:

- keyboard-only completion of the primary task;
- screen-reader announcement of labels, errors and confirmation;
- visible focus states;
- colour contrast and non-colour error cues;
- target sizes that work on mobile;
- reduced-motion support for animated transitions;
- captions and transcripts for media that carries task information;
- language attributes and readable date, currency and phone formats.

WCAG 2.2 AA is a reasonable target for public journeys. Do not claim conformance without an audit.

## Agent task scripts

A task script is a short, testable description of a real job. Write one for every task the business wants an agent to complete.

| Field | Meaning |
|---|---|
| ID | Stable identifier, for example `AT-01` |
| Goal | The user outcome in one sentence |
| Start URL | Where the agent begins |
| Preconditions | Auth, region, stock, appointment availability |
| Steps | Ordered actions with expected state after each |
| Success signal | Observable proof that the task completed |
| Failure modes | Validation, timeout, payment, availability, auth |
| Fallback | Human path, support contact or alternate task |
| Evidence | Screenshot, response, reference number or event |

### Example scripts

**AT-01 — Find the price for a ten-seat plan**

- Start: `/pricing`
- Steps: read plan names, select ten seats, read the monthly total and billing period.
- Success: a total, currency and billing period are visible without a sales call.
- Failure: price hidden behind "contact us", calculator requires JavaScript and returns no text, or seat count changes the plan without explanation.
- Fallback: request a quote with a stated response time.
- Evidence: URL, total and timestamp.

**AT-02 — Book a product demo**

- Start: `/demo`
- Steps: choose a date and time, enter name, work email, company and timezone, confirm.
- Success: confirmation page with date, time, timezone and reference; calendar invite sent.
- Failure: no available slots, unclear timezone, validation that clears the form, no confirmation.
- Fallback: contact sales with the requested slot.
- Evidence: booking reference and confirmation email.

**AT-03 — Check service availability in a postcode**

- Start: `/coverage`
- Steps: enter a postcode, read the service result, read the next step.
- Success: a clear yes or no, the relevant service, and a booking or contact path.
- Failure: a map-only answer, a spinner with no text, or a generic "contact us" with no eligibility answer.
- Fallback: phone number and human hours.
- Evidence: postcode, result and timestamp.

**AT-04 — Start a free trial**

- Start: `/signup`
- Steps: choose plan, enter work email, verify, reach the product.
- Success: account created, plan and limits shown, activation step clear.
- Failure: unclear trial length, credit card required without disclosure, no verification path, no way back.
- Fallback: sales-assisted onboarding.
- Evidence: account ID and trial end date.

## Readiness levels

| Level | Definition | Release decision |
|---|---|---|
| Ready | Primary task completes end to end with confirmation; accessible; errors recoverable | Can expose to agents |
| Partial | Task completes but one state is ambiguous, inaccessible or unconfirmed | Fix before promotion; monitor |
| Blocked | Access, clarity or completion fails for the primary task | Do not claim agent readiness |

A site can be Ready for reading, Partial for contact and Blocked for purchase. Report per task, not as one badge.

## Testing protocol

1. Pick the five tasks that matter most to the business.
2. Write the task script before testing.
3. Test with JavaScript enabled and disabled where the task should work.
4. Test with keyboard only and with a screen reader.
5. Test a browser agent and a plain HTTP client where relevant.
6. Record the environment, model or agent version, date and result.
7. Capture the failure state, not only the success.
8. Re-test after any change to forms, auth, checkout or navigation.
9. Use Lighthouse Agentic Browsing only when available; never present an unavailable score as measured.

## Readiness checklist

- [ ] Public content is reachable without a challenge.
- [ ] robots.txt and terms state the agent policy.
- [ ] `llms.txt` and sitemap are accurate and current.
- [ ] Primary content is in the initial HTML or has a documented exception.
- [ ] Each primary task has a written task script and a success signal.
- [ ] Forms have labels, formats, validation and a confirmation state.
- [ ] Errors are specific, recoverable and announced to assistive technology.
- [ ] Payments and bookings have explicit confirmation and idempotency.
- [ ] Auth and session handling are documented and testable.
- [ ] Structured data matches visible content.
- [ ] OpenAPI or WebMCP descriptions exist where the action is exposed to agents.
- [ ] A human can complete the same task without the agent layer.
- [ ] The result is reported per task with evidence and a date.
- [ ] No one claims official certification or guaranteed agent visibility.

## Anti-patterns

- A separate "agent-only" page with different prices or availability.
- A WebMCP tool with no visible UI fallback.
- A form that validates only on the client and clears on error.
- A checkout that charges before a confirmation step.
- A booking that returns a reference but sends no confirmation.
- A CAPTCHA with no accessible alternative.
- Structured data that describes a product the page does not sell.
- Claiming "agent-ready" from a Lighthouse score alone.
- Automating a task that requires human judgement or regulated advice.

## Output contract

Every ACT review should state the task, the start URL, the access level, the contract used, the success signal, the failure evidence, the accessibility result, the readiness level and the next action. If a task was not tested, mark it `unknown`.
