---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-25
next_review: 2027-01-31
lang: en
translation_of: docs/project/roadmap.md
source_commit: f1cea91c64909671c2de00ec5eb6f8b149ae595b
translation_tier: raw
---

# Roadmap v2

**Doc ID:** PRJ-02 · **Type:** Process · **Reader:** owner/developer, course instructor · **Version:** v0.4 draft · **Date:** 2026-12-25 · **Owner:** Tengis

> This document replaces [10-roadmap](../phase-0/10-roadmap.md) (Phase 0–6, 2026-07). The old one remains as a legacy source.
> Each phase serves G1–G6 of the [project goals](project-goals.md). The dates are proposals; the SMART «T» is finalised after the owner approves.

## Change history

| Version | Date | Change |
|---|---|---|
| v0.4 | 2026-12-25 | Public website, PWA, deployment, and ordering and delivery at launch (D-18, D-28, D-33, D-35). |
| v0.3 | 2026-10-30 | D-11: PWA in this release (G7). Added a «5. PWA» step to PH5, PWA tests to PH6, and HTTPS as a PWA condition to PH7. Added G7 to the G of PH5/PH6/PH7 in the overview table. PH8: «Mobile release (G6)» → «Native mobile (G6) — D-11 gate: after G7 succeeds»; table PH8 «G6 + future» → «G6 (gate) + future». |
| v0.2 | 2026-10-27 | Applied D-09 to the phases. Added size, weight and material fields (FR-PROD-190) to the PH3 remainder. Added the D-09 photography standard and FR-PUB-250/260 to step 4 of PH5. PH8: «360° viewer for every product (D-07)» → «360° photo spin for selected (Tier A) products (D-07, D-09; not 3D GLB)». |
| v0.1 | 2026-10-18 | Initial version: replaced Phase 0–6 with PH0–PH8. |

## Naming rules

- **Phase:** `PH0`…`PH8`.
- **Defect severity:** `S1`–`S4`.
- **Requirement priority:** MoSCoW (Must / Should / Could / Won't).

The name «P1» was confused because it had three different meanings: priority in the old roadmap, phase, and defect severity. Therefore it is not used.

## Overview

| Phase | Name | Serves G | Status (2026-10-18) | Date (proposal) |
|---|---|---|---|---|
| PH0 | Inception | G5 | ✅ finished (2026-07-05) | — |
| PH1 | Requirements baseline | G4, G5 | 🔜 now | 2026-10-19 → 11-01 |
| PH2 | Architecture & design baseline | G3, G4, G5 | later | 11-02 → 11-15 |
| PH3 | Core platform | G1 | ✅ code, missing: admin edit page | remainder in parallel with PH5 |
| PH4 | Engagement | G2 | 🟡 web done | remainder in parallel with PH5 |
| PH5 | Experience & content | G1, G3, G7 | 🟡 intro with placeholder | 11-16 → 2027-01-15 |
| PH6 | Quality assurance | G4, G7 | later | 2027-01-04 → 01-22 |
| PH7 | Launch | G1, G2, G7 | later | 01-18 → **01-29** |
| PH8 | Post-launch | G6 (gate) + future | future | not set |

```
PH0 ✅ → PH1 → PH2 → [PH3/PH4 үлдэгдэл + PH5] → PH6 → PH7 → PH8
                       └─ Staging demo ≈ W14 (2026-12-07 долоо хоног)
```

**Cross-cutting rule.** Tests and documentation are part of the Definition of Done of every phase. PH6 is the final hardening, not a «write the tests at the end» phase.

**Working rules.** The rules in §10 of the old roadmap stay in force:
- Personal Kanban, WIP ≤ 2;
- a 30-minute review every Sunday;
- delivery is closed;
- the intro always has skip and fallback.

## PH0 — Inception ✅

- **Output:** `docs/phase-0/` 01–10 (EN/MN), vision, requirements v0, use cases, ER, sequence, API, wireframes, security, deployment.
- **Old:** Phase 0.

## PH1 — Requirements baseline

- **Serves G:** G4, G5.
- **SMART:** by 2026-11-01, meet the following:
  - all MVP and future FR/NFR are registered in [SRS v2](../requirements/srs-v2.md) with new hierarchical IDs, MoSCoW, phase, verification method, acceptance criteria and implementation status;
  - 100% of the Phase 0 and v1.0 IDs have a mapping to new IDs;
  - 0 open «Consistent» violations in the review against the 5 quality criteria.
- **Output:**
  - [project-goals](project-goals.md), this roadmap;
  - [Document Register](../README.md);
  - SRS v2, [traceability v2](../requirements/traceability-v2.md), [ID mapping](../requirements/id-mapping.md).
- **Exit criteria:**
  - the owner has approved G1–G6 and the dates;
  - SRS v2 «approved»;
  - the names of the course's «5 ways to check requirements» are aligned.

## PH2 — Architecture & design baseline

- **Serves G:** G3, G4, G5.
- **SMART:** by 2026-11-15, meet the following:
  - arc42 and the ADRs are consistent with D-08 and SRS v2;
  - the C design system is written in DESIGN.md with a token hierarchy: primitive → semantic → component → brand, in Tailwind v4 `@theme` and our own CSS `@layer`;
  - wireframe v2 has replaced WF-INTRO-02/WF-MO-03 with the C intro;
  - OpenAPI is 100% consistent with the actual routes;
  - the **perf baseline** measurement of the home, list and detail pages is recorded in `docs/quality/perf-baseline.md`.
- **Output:** `docs/architecture/` update, `docs/design/` (DESIGN.md, components.md, wireframe v2), `docs/api/openapi.yaml`, perf baseline.
- **Exit criteria:** the NFR-PERF thresholds are finalised based on the baseline. The component contract (props, callback, children) is documented.
- **Old:** new phase. Overlaps with course Sem4–Sem6 and W07–W10.

## PH3 — Core platform ✅ (with remainder)

- **Serves G:** G1.
- **Done:** monorepo, CI, Supabase local, admin login (email), RBAC, category CRUD, product list/create, images, list/detail pages, SEO (sitemap, robots), multi-script search. From [PROGRESS](../../agent-context/PROGRESS.md).
- **R5.1:** The static home page, catalog, product detail pages, JSON-LD protection, FAQ, and `/learn` are implemented locally. Next: review the ADMIN-01 flow, add the product edit page, and add size, weight, and material fields (FR-PROD-190, D-09) in the migration, Zod schema, and admin form.
- **Exit criteria:** the Must requirements of FR-ADM and FR-PROD are «implemented», with tests.
- **Old:** Phase 1, Phase 2.

## PH4 — Engagement 🟡

- **Serves G:** G2.
- **Done:** inquiry API and web form, admin inbox.
- **D-16, D-35:** Customer accounts, wishlists, and profiles were removed from the public website. The remaining API and permissions will be checked separately.
- **Remainder:** integration tests run on CI without skipping (SRS v1.0 NFR-03 gap). Mobile inquiry moved to G6.
- **SMART:** by the end of PH5 (2027-01-15), the Must requirements of FR-INQ are confirmed by tests on CI without skipping.
- **Old:** Phase 4.

## PH5 — Experience & content

- **Serves G:** G1, G3, G7.
- **SMART:** by 2027-01-15, meet the following:
  - design C is in place on all public pages of the production web;
  - the real Green Tara GLB (≤ 5 MB) works in the intro;
  - ≥ 30 real products with full content;
  - the home page has no placeholder.
- **Work order (not converted all at once):**
  1. **Token refactor:** move the current v4 tokens (`apps/web/src/app/globals.css`) into the hierarchy. The criterion is a 0px screenshot difference.
  2. **C brand mapping** page by page: intro → home → list → detail → inquiry → admin login → admin. Screenshot, a11y and perf checks for every page.
  3. Click-intro (4 steps) on production R3F. Tune D-04 on the real GLB.
  4. Enter real photos and content. Photography follows the [D-09 standard](../../agent-context/ASSET_SPECS.md#3-product-photography-standard-d-09): Tier A (intricate) 4–5 images, Tier B (simple) 2 images. Enter size and weight into the fields. On the detail page, FR-PUB-250 (size row), and if possible FR-PUB-260 (dimension line overlay).
  5. **PWA (D-11, G7):** `app/manifest.ts` and C brand icons (FR-PWA-110/120), production-only service worker (FR-PWA-210, NFR-SEC-260), `/offline` (FR-PWA-220), cache of the viewed catalog (FR-PWA-230/240), offline inquiry message (FR-PWA-250), «Апп суулгах» (Install app) button (FR-PWA-130). After the C pages and real icons are ready; do not merge without tests of the cache boundary.
- **Output:** production web with design C, GLB, content.
- **Exit criteria:** the G3 measures are measured on staging. The FR-INTRO accessibility requirements pass tests.
- **Old:** Phase 3 (the 360° viewer moved to PH8 and became a photo spin through D-09; mobile Rive moved to G6).

## PH6 — Quality assurance

- **Serves G:** G4.
- **SMART:** by 2027-01-22, meet the following:
  - 100% of Must requirements have a test or inspection in traceability;
  - CI gate without skips;
  - PWA: installed and checked on Android Chrome (iOS installation is not tested, D-33); offline and cache-boundary Playwright tests pass (G7, NFR-COMP-600, NFR-SEC-260);
  - 0 open S1 defects;
  - the 5 tasks of the usability protocol are measured, or recorded with a reason as «not measured».
- **Output:**
  - `docs/quality/`: test strategy, plan, S1–S4 definitions, usability protocol, a11y/perf/security reports;
  - the §7 checklist of `00-Vault/ADVANCED-WEB-GUIDE.md` in the owner's vault (outside the repo) becomes the review checklist.
- **Note:** when the Software Quality & Testing course content arrives, this phase and the NFRs will be adjusted.
- **Old:** the performance and security review part of Phase 6.

## PH7 — Launch

- **Serves G:** G1, G2.
- **SMART:** by 2027-01-29, meet the following:
  - the web is opened on a public domain over HTTPS (the PWA service worker requires HTTPS — G7);
  - the API runs in production;
  - guest ordering, SMS, delivery terms, and the workflow for delivery to an address are verified; the owner enables `ordering_enabled` and `delivery_enabled` at launch (D-18, D-19, D-35);
  - migrations, privileges, and RLS are verified in the selected PostgreSQL environment; restoration of data and images from a backup stored separately from the server is tested;
  - the launch checklist is 100% complete.
- **Deployment (D-28):** First evaluate running Next.js, Fastify, and PostgreSQL on a single cloud VM for the first 1–3 months. Use the ARCH-01 cost, load, and recovery tests to choose a provider. Cloud work can continue regardless of when the cash register is purchased.
- **Output:** DNS/WAF, web and API deployment, production env (keep secrets out of the repo), and operations and recovery instructions (`docs/operations/`).
- **Old:** the deploy part of Phase 6. Store release work moved to G6.

## PH8 — Post-launch

- **Serves G:** G6 and future scope.
- **Content:**
  - Native mobile (G6) — D-11 gate: starts only when the G7 measures are met after launch; `apps/mobile` is frozen until then;
  - expansion of delivery services and additional online payment options;
  - 360° photo spin for selected (Tier A) products (D-07, D-09; not 3D GLB);
  - search by image (pgvector);
  - MN/EN languages (D-05);
  - post-launch measurement of G2.
- **Old:** Phase 5, §9 Post-launch.

## Old → new mapping {#хуучин--шинэ-mapping}

| Old (10-roadmap) | New | Note |
|---|---|---|
| Phase 0 Documentation & Planning | PH0 | Unchanged |
| Phase 1 Foundation | PH3 | Merged into Core platform |
| Phase 2 Product System | PH3 | Mobile listing/detail moved to G6 |
| Phase 3 Premium Experience | PH5 | 360° viewer → PH8; Rive → G6 |
| Phase 4 Inquiry | PH4 | Mobile inquiry → G6 |
| Phase 5 Delivery-Ready | PH8 | Schema/toggle structure unchanged, enabling it is in PH8 |
| Phase 6 Launch Preparation | PH6 + PH7 | QA and launch separated |
| §9 Post-launch | PH8 | — |
| (new) | PH1, PH2 | Requirements and architecture/design baseline |
