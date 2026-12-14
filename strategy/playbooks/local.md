# Local Business Search Playbook

How organic and map-surface search creates calls, bookings, direction requests and visits for a local business. This playbook covers the public web and business-profile surfaces. It does not scrape Maps, invent reviews or promise map-pack positions.

## 1. When this playbook fits

Use it when:

- Revenue comes from calls, bookings, walk-ins or service-area jobs.
- Customers search with local intent ("near me", city, neighbourhood, service).
- The business has one or more physical or service-area locations.

It fits less well for national SaaS or pure e-commerce. Use the closest playbook and state the adaptation.

## 2. Commercial diagnosis

| Question | Why it matters | Source |
|---|---|---|
| What is the primary action? | Call, booking, quote, visit | Owner interview |
| Which services produce margin? | Prevents optimising low-value demand | Finance |
| What is the service radius? | Defines location and service-area pages | Operations |
| How are calls and forms handled? | Determines tracking and lead quality | Front desk, CRM |
| Which locations are profitable? | Prioritises local work | POS, CRM |
| What proof exists? | Reviews, certifications, photos, guarantees | Owner |
| Who are the real competitors? | Map surface and organic results | Manual SERP review |

The binding constraint is often proof, proximity or offer, not page count. More location pages will not fix a weak review profile or a broken booking flow.

## 3. Business profile foundations

| Element | Standard | Owner | Check |
|---|---|---|---|
| Business name | Real-world name, no keyword stuffing | owner | matches signage and legal name |
| Categories | Primary category plus relevant secondary | owner | matches services |
| Address / service area | Accurate and consistent | operations | verified, no fake locations |
| Hours | Current, including holidays | operations | updated weekly |
| Phone | Local or tracked number used consistently | marketing | call tracking documented |
| Website | Canonical location URL | marketing | resolves, mobile-friendly |
| Services | Named services with descriptions | owner | matches site pages |
| Photos | Real, recent, geotagged only if genuine | owner | no stock imagery passed as real |
| Reviews | Requested from real customers | owner | no incentives for positive reviews |
| Q&A | Monitored and answered factually | marketing | no seeded questions |

Rules:

- Never create fake listings, virtual offices or keyword-stuffed business names.
- Never buy reviews, gate reviews by sentiment or threaten customers.
- Use the platform's official API or a user-provided export for profile data. Do not scrape Maps.
- Keep the site's name, address and phone consistent with the profile and major directories.

## 4. NAP and entity consistency

NAP means name, address and phone. Consistency is a trust signal, not a ranking lever by itself.

- Define one canonical format for each location: legal name, display name, street format, unit, postcode, phone.
- Audit the site, profile, major directories and invoices for mismatches.
- Fix duplicate listings through the platform's process; do not create a second listing to "start clean".
- Mark up the organization or local business with matching visible data.
- Link each location page to the profile and the profile to the correct page.
- For service-area businesses without a storefront, be explicit about the service area and do not publish a fake address.

## 5. Page architecture

| Page type | Job | Required evidence | Common failure |
|---|---|---|---|
| Homepage | Brand, service area, primary action | services, areas, proof, phone | no location clarity |
| Service page | Explain one service and outcome | process, pricing or range, proof, FAQ | generic copy duplicated across services |
| Location page | Serve one real location | address, hours, staff, reviews, directions | doorway clone with swapped city |
| Service-area page | Cover a nearby area honestly | travel or service proof, local jobs | no unique evidence |
| About / team | Build trust | real people, credentials, photos | stock photos and vague claims |
| Reviews / testimonials | Reduce risk | real quotes, source, date | invented or cherry-picked claims |
| Contact / booking | Convert | phone, form, map, hours | buried action |

Location page rule: if two location pages differ only by city name, do not index both. Either add real local evidence or consolidate into one service-area page.

## 6. Service and location page template

```text
H1: [Service] in [Location]
Opening: what the service solves, who it is for, and the service area
Proof: years, certifications, guarantees, real reviews
Process: what happens from enquiry to completion
Pricing: range or factors, or a clear quote process
Local context: neighbourhoods served, response times, local jobs
FAQ: three to six real questions
CTA: call, book or request a quote
NAP block: address, hours, phone, map link
```

Do not add a keyword-stuffed "areas we serve" list with no corresponding pages or evidence.

## 7. Reviews and reputation

Reviews influence trust and the map surface, but they are not a score you can guarantee.

Operating rules:

- Ask every customer through a neutral process, not only happy ones.
- Respond to positive and negative reviews within a defined window.
- Never offer incentives contingent on a positive review.
- Never write reviews on behalf of customers or staff.
- Never dispute a genuine negative review as fake without evidence.
- Track review velocity, average, response rate and themes, not just stars.
- Feed recurring complaints into service and content fixes.

## 8. Local links and citations

Priorities:

1. Local associations, chambers and licensing bodies.
2. Sponsorships and community events with real involvement.
3. Local news and expert commentary.
4. Supplier and partner directories.
5. Relevant trade directories, not bulk citation packages.

Avoid paid link networks, fake "awards", and directories that exist only to sell listings. Measure referral traffic and branded search, not just link counts.

## 9. Calls, forms and lead tracking

| Mechanism | Use | Caveats |
|---|---|---|
| Call tracking number | Attribute calls to pages or campaigns | Keep the real number visible where trust requires it |
| Click-to-call event | Mobile intent | Not a completed call |
| Form submission | Quote or booking request | Reconcile with CRM |
| Booking system | Completed appointment | Best source of truth |
| Direction request | Visit intent | Not a visit |
| Chat or messaging | Lead capture | Response time matters |

Define lead quality with the owner. A high volume of low-value calls is not success.

## 10. Multi-location governance

| Decision | Central | Local | Rule |
|---|---|---|---|
| Brand and templates | yes | input | one design system |
| Page content | framework | local proof | no mass duplicate pages |
| Reviews | policy | response | central monitoring |
| Profiles | standards | updates | one owner per location |
| Budget | allocation | requests | tied to performance |
| Reporting | consolidated | location view | same definitions |

Appoint a single owner for NAP, profile access and review policy. Shared logins and undocumented edits are a common source of drift.

## 11. Ninety-day plan

| Window | Focus | Key work | Exit check |
|---|---|---|---|
| Days 0-14 | Measurement | call tracking, form events, baseline audit, profile audit | lead definitions agreed |
| Days 15-30 | Foundations | NAP fixes, profile completion, core service pages | consistency verified |
| Days 31-60 | Location and service pages | real local evidence, internal links, booking flow | page quality bar met |
| Days 61-90 | Proof and reputation | review process, local PR, one conversion test | lead quality stable or better |

## 12. KPIs

| Layer | Metric | Source | Notes |
|---|---|---|---|
| Visibility | Local organic impressions | GSC | filter by location where possible |
| Profile | Calls, direction requests, bookings | profile export | platform-reported |
| Site | Organic sessions to location pages | GA4 | segment by location |
| Conversion | Calls, forms, bookings | CRM / call platform | reconcile |
| Quality | Qualified lead rate | CRM | define with owner |
| Reputation | Review count, average, response rate | profile | no incentives |
| Technical | Measured score and coverage | `summary.json` | floor, not a forecast |
| Consistency | NAP mismatch count | manual audit | drive to zero |

Never promise map-pack placement, a review rating or a call volume. State what the work can influence.

## 13. Budget model

| Line | Typical range | Notes |
|---|---|---|
| Local strategy and reporting | 10-15% | Includes profile governance |
| Content and location pages | 30-40% | Real local evidence required |
| Technical and tracking | 15-25% | Call tracking, events, speed |
| Reviews and community | 10-15% | Process, not purchased reviews |
| Local PR and links | 10-20% | Real involvement |
| Tools | 5-10% | Approved vendors only |

Percentages are planning aids. Adjust to the number of locations and the competitive density.

## 14. Risks

| Risk | Signal | Response |
|---|---|---|
| Fake or duplicate listings | Suspended profile | Clean up through official process |
| Review policy violation | Removed reviews or suspension | Stop incentives, document process |
| Doorway location pages | Thin indexed pages, no impressions | Consolidate or add evidence |
| Call tracking breaks trust | Complaints or mismatched numbers | Disclose tracking, keep primary number |
| Lead volume without quality | High calls, low jobs | Revisit targeting and qualification |
| Multi-location drift | Inconsistent hours and NAP | Central ownership and audit cadence |

## 15. Completion checklist

- [ ] Primary action and lead definitions are agreed.
- [ ] NAP format is canonical and consistent.
- [ ] Profiles are verified and completed without fake elements.
- [ ] Service and location pages have real local evidence.
- [ ] No doorway pages or mass location clones are indexed.
- [ ] Review process is neutral and complies with platform rules.
- [ ] Calls, forms and bookings are tracked and reconciled.
- [ ] Multi-location ownership is explicit.
- [ ] Targets are ranges, not guarantees.
