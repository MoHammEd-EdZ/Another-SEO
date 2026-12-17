---
name: seo-maps
description: Use when a business needs visibility and accuracy across Google Maps, Apple Maps, Bing Places, OpenStreetMap or in-app map surfaces, when directions, pins, service areas, categories or duplicate listings are wrong, or when map data must be audited without scraping or faking locations.
---

# Map Surface Visibility

Map surfaces are separate products with their own data, policies and ranking behavior. This skill audits and improves the accuracy and completeness of map listings using official tools, exports and user-supplied data. It never scrapes Maps or promises map-pack placement.

## 1. Scope

| In scope | Out of scope |
|---|---|
| Google Business Profile, Apple Business Connect, Bing Places | Guaranteed map rankings |
| OpenStreetMap data contribution and correction | Scraping map interfaces or review counts |
| Pin accuracy, categories, hours and service areas | Creating fake or virtual locations |
| Directions, arrival, calls and bookings | Navigation or routing guarantees |
| Duplicate and inconsistent listings | Editing places you do not represent |
| Map-specific photo and accessibility data | Using map data in violation of terms |
| Multi-platform governance | GIS engineering beyond the listing layer |

Related skills: `seo-local`, `seo-schema`, `seo-images`, `seo-google`, `seo-bing`.

## 2. Platform map

| Platform | Primary use | Official control | Key data |
|---|---|---|---|
| Google Maps / Business Profile | Search and maps discovery | Business Profile | Name, category, address, hours, reviews, photos |
| Apple Maps / Business Connect | Apple ecosystem and Maps | Business Connect | Name, category, hours, photos, actions |
| Bing Places | Microsoft Maps and search | Bing Places | Name, category, address, hours, photos |
| OpenStreetMap | Open geodata used by apps | OSM community and editors | Tags, position, opening hours, access |
| In-app maps | Travel, delivery, automotive | Platform partner tools | Location, hours, contact, services |

Each platform has its own verification, categories and moderation. A change on one does not propagate automatically.

## 3. Audit inputs

| Input | Why |
|---|---|
| Canonical business name, address, phone and service area | Baseline for every platform |
| Location list with real operational status | Prevents listing closed or unstaffed sites |
| Category and service taxonomy | Aligns listings with actual services |
| Hours, holidays and seasonal rules | Prevents wrong visit decisions |
| Photo inventory with rights | Avoids stock imagery presented as real |
| Review policy and response owner | Compliance and reputation |
| Landing page per location | Correct destination for directions and calls |
| Access and verification owner | Enables fixes and recovery |

## 4. Workflow

1. **Build the canonical location record.** Name, address, unit, postcode, phone, hours, services, service area, coordinates, landing page, owner and status.
2. **Inventory every listing.** Find duplicates, unverified profiles, old addresses, wrong categories and missing locations through official dashboards and user reports.
3. **Check pin and address.** Confirm the marker lands on the real entrance and the address matches the canonical record. Use official tools to move a pin.
4. **Check categories and services.** Primary category should describe the core business. Secondary categories must be real and supported by the site.
5. **Check hours and special hours.** Update holidays, seasonal closures and temporary changes. Verify the timezone.
6. **Check media and actions.** Use real photos with rights. Confirm call, book, directions and website actions go to the correct page.
7. **Check service areas.** For service-area businesses, define real areas and do not publish a fake storefront.
8. **Check reviews.** Observe rating, count, velocity and themes. Respond through official tools. Never manipulate.
9. **Check landing pages.** Each listing should link to a location page with matching NAP, hours, services and directions.
10. **Record and monitor.** Log changes, owners, dates and platform responses. Set a monthly and holiday review.

## 5. Decision rules

| Situation | Decision |
|---|---|
| Closed location | Mark permanently closed through the platform; update site and redirect |
| Moving location | Update canonical record, profiles, site, citations and directions; keep the old address visible only as history where policy allows |
| Duplicate listing | Claim or report through the platform; do not create a third listing |
| Service-area business | Hide the address where policy requires; define real service areas |
| Multiple departments in one building | Separate listings only if genuinely distinct and permitted |
| No physical location | Use the correct online-only or service-area configuration; do not invent an address |
| Wrong pin | Move through official tools; verify entrance and routing |
| Old review platform data | Do not scrape; use the platform export or API |

## 6. Output contract

```text
## Locations and canonical data
Records, owners, status, coordinates, landing pages

## Platform inventory
Listings found, verified state, duplicates, gaps

## Accuracy findings
Name, address, pin, category, hours, phone, actions

## Media and proof
Photos, rights, recency, accessibility notes

## Reviews
Rating, count, themes, response state, policy risks

## Landing pages
NAP match, directions, hours, mobile action

## Change log
Platform, change, owner, date, response, rollback

## Limits
Unverified listings, platform delays, map personalisation

## Next check
Monthly audit and holiday review dates
```

## 7. Safety and boundaries

- Do not scrape Google Maps, Apple Maps, Bing Maps or review pages.
- Do not create fake locations, virtual offices, keyword-stuffed names or fake service areas.
- Do not review-gate, buy reviews or ask staff to post reviews.
- Do not edit listings you do not own or represent.
- Do not upload copyrighted or misleading photos.
- Do not promise map-pack rankings, directions, calls or visits.
- Do not change a pin, address or hours without owner approval and a rollback record.
- Follow each platform's terms and local consumer-protection rules.

## 8. Quality gates

- [ ] Every location has a canonical record and a real operational owner.
- [ ] Listings are verified and duplicates are resolved through official tools.
- [ ] Pin, address, categories, hours and phone match the record.
- [ ] Service-area and online-only configurations are honest.
- [ ] Photos are real and rights-cleared.
- [ ] Review responses follow policy and never manipulate sentiment.
- [ ] Landing pages match the listing data.
- [ ] Changes are logged with an owner and date.
- [ ] No scraping or placement guarantee appears.
