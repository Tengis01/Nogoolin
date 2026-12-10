---
title: Project goals (SMART)
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
lang: en
translation_of: docs/project/project-goals.md
source_commit: b12e7426eb577a771c5787ae830c605f67d9e28d
translation_tier: raw
---

# Project goals (SMART)

**Doc ID:** PRJ-01 · **Type:** Process · **Reader:** owner/developer, course instructor · **Version:** v0.4 draft · **Date:** 2026-12-07 · **Owner:** Tengis

**Change history** (earlier versions in Git):

| Version | Date | Change | Source |
|---|---|---|---|
| v0.4 | 2026-12-07 | Removed customer accounts and wishlist, added guest store-pickup orders to the segments; removed the «Previous» sections | D-16, D-17, D-12/D-13; Sem13 audit #12 |
| v0.3 | 2026-10-30 | Added G7 PWA, made G6 a native mobile future gate | D-11 |
| v0.2 | 2026-10-27 | D-09 photography standard in G1 | D-09 |
| v0.1 | 2026-10-18 | Initial version | — |

> This is the source of the project's other plans. The phases of [Roadmap v2](roadmap.md), the priorities of [SRS v2](../requirements/srs-v2.md) and the test scope all derive from the goals set here. Numbers and dates are **proposals**. It becomes «approved» after the owner approves it.

## 1. Brief problem analysis

| Question | Answer | Source |
|---|---|---|
| Whose problem is it? | Mongolian users who buy or are interested in religious products (mainly women aged 25–60, visiting on mobile). Also the owner of the physical store. | [01-vision §3](../phase-0/01-vision.md#3-target-users) |
| What is missing? | An online catalog, usage instructions, a trustworthy brand experience, a channel for sending inquiries. Currently the store operates only physically. | [01-vision §2.2](../phase-0/01-vision.md#22-the-gap) |
| Current actual state | The catalog, admin and inquiry API and web are done (2026-10-18). The home page is a placeholder; there is no real GLB and no real photos (2026-10-18). Customer login, wishlist and profile code are being removed by D-16 (2026-12-07). Native mobile is frozen (D-11). Design direction C ([D-08](../../agent-context/DECISIONS.md)). | [PROGRESS](../../agent-context/PROGRESS.md), [TASKS](../../agent-context/TASKS.md) |
| Owner's decisions | A physical store exists. This release is web + PWA; native mobile comes after G7. No user accounts: only the admin logs in. The launch date is not set; it is proposed based on the workload. | Owner's answers (2026-10-14), [D-11, D-16](../../agent-context/DECISIONS.md) |
| Two goals | (1) A product that works for a real business; (2) a portfolio showing engineering skills. | [01-vision §11](../phase-0/01-vision.md#11-project-constraints) |

**Conclusion.** The MVP of Vision v1.4 put web, mobile, the 360° viewer and the ordering structure all in one place. For a single developer this is too broad. Therefore the revised goal focuses on **web catalog + inquiry**. Native mobile (D-11) and the 360° viewer (D-07) move to a later release.

## 2. Main project goal

> **By 2027-01-29, open the physical store's catalog on a public domain as a Mongolian-language website with design C, and run the flow in which a guest finds the item they want, sends an inquiry without errors, and the store answers it within 1 working day. Do this work documented and with quality linked from requirements to tests.**

## 3. SMART sub-goals

Each goal has three parts:
- **outcome:** the result for users;
- **launch criterion:** a number for the output;
- **measure:** how it is measured.

Nothing unmeasured is written as measured. Until a measurement is made, the status is «target — not measured».

### G1 — Catalog launch

- **Outcome:** A guest finds the physical store's items online and sees their price, images and usage instructions without going to the store.

| | |
|---|---|
| **S** | Publish the physical store's products in an MN-language responsive web catalog. |
| **M** | Launch criterion: ≥ 30 published products. Each with ≥ 3 real photos, description, usage instructions and price. Opened on a public domain over HTTPS. Outcome measure: completion rate of the usability task «find item X» ≥ 80%, median time ≤ 60 s (`docs/quality/usability-protocol.md`, planned). |
| **A** | The catalog and admin CRUD are done (PH3). The remaining work is the admin edit page and content entry. Real photos depend on the owner; the photography standard is set by D-09 (D-03 closed). |
| **R** | The main gap in the Vision is «no online catalog» ([01-vision §2.2](../phase-0/01-vision.md#22-the-gap)). |
| **T** | 2027-01-29 (proposal). Product content fully entered by 2027-01-15. |

### G2 — Value of inquiries

- **Outcome:** An interested guest sends an inquiry without registering and gets a confirmation that it was received. The store sees and answers every inquiry without missing any.

| | |
|---|---|
| **S** | Send an inquiry from the product page. View it and change its status from the admin inbox. |
| **M** | Usability task «send an inquiry»: completion ≥ 90%, median ≤ 2 min, 0 cases of failing to recover from a validation error. For 4 weeks after launch, measure the number of inquiries and the share answered within 1 working day (target ≥ 90%) from the inbox statuses. |
| **A** | The API and web flow are done (PH4). Answering is done by store staff. |
| **R** | The «inquiry customer» persona of the Vision ([§3.2](../phase-0/01-vision.md#32-secondary-user--the-inquiry-customer-phase-4)). The only sales channel while ordering/payment are not enabled. |
| **T** | Flow on staging by the end of PH5. Measurement launch + 4 weeks (≈ 2027-02-26). |

### G3 — Premium experience and performance

- **Outcome:** A guest perceives the site as fast, trustworthy and culturally respectful. The intro does not block reaching the catalog.

| | |
|---|---|
| **S** | Bring design C (D-08) into the production web and use the real Green Tara GLB in the intro. |
| **M** | GLB ≤ 5 MB. Production build, Lighthouse mobile preset (lab) on the home, list and detail pages: Performance ≥ 90, Accessibility ≥ 90, SEO ≥ 90, LCP < 2.5 s, CLS ≤ 0.1. Measurement condition is 1 warm-up + 5 samples, median. Thresholds are finalised after the PH2 baseline measurement. Intro: skip appears in ≤ 1 s, no motion with reduced-motion. |
| **A** | Prototype C confirmed the flow. The GLB and photos must come from the owner; this is the main risk. |
| **R** | The «Trust / Premium Experience» value of the Vision. |
| **T** | 2027-01-15 (proposal, end of PH5). |

### G4 — Quality and traceability {#g4--чанар-ба-traceability}

- **Outcome:** After launch, users do not meet critical defects in the main flows. The developer knows which requirement every change relates to.

| | |
|---|---|
| **S** | Link every Must requirement to a test and protect it with a CI gate. |
| **M** | In [Traceability](../requirements/traceability-v2.md), 100% of Must requirements have verification (test or inspection). In CI, the required integration tests run without skipping (closing the SRS v1.0 NFR-03 gap). 0 open **S1** defects before launch. Defect severities S1–S4 are defined in `docs/quality/test-plan.md` (QA-01, planned). |
| **A** | A test foundation exists (Sem6 unit, integration). The strategy will be adjusted when the QA course content arrives. |
| **R** | Portfolio goal: «production-quality engineering» ([01-vision §11](../phase-0/01-vision.md#11-project-constraints)). |
| **T** | 2027-01-22 (end of PH6). |

### G5 — Documentation and portfolio

- **Outcome:** A new developer or reviewer finds any project document from one register and gets information that matches the actual code.

| | |
|---|---|
| **S** | Make every ICSI438 work an official project document and register it in the [Document Register](../README.md). Publish a docs site. |
| **M** | The MVP documents in the register have «approved» status. 0 broken internal links (lychee or script). Every ICSI438 seminar output points to one registered document. |
| **A** | The course work is already done. The work is consolidating and updating. |
| **R** | Portfolio goal. Course W10 (docs CI) and W14–W15 (final pitch). |
| **T** | Semester W15 (≈ week of 2026-12-14; calendar not confirmed). |

### G6 — Native mobile (future, D-11 gate)

- **Outcome:** A native mobile app user browses the catalog and sends inquiries.
- **Gate (D-11):** the G7 measures are met after launch, and the owner has decided to start native mobile. Until then `apps/mobile` is frozen.
- **T:** Not set (depends on the gate).

### G7 — PWA (this release)

- **Outcome:** A mobile guest installs the site on the phone's home screen like an app and sees the previously viewed catalog even on a weak or intermittent network.

| | |
|---|---|
| **S** | Give the Next.js web app a manifest, service worker, offline page, offline cache of the viewed catalog, and an «Апп суулгах» (Install app) button (FR-PWA-1xx/2xx). |
| **M** | Launch criterion: installs and opens standalone on Android Chrome and iOS Safari 16.4+; 0 DevTools installability errors; offline, `/offline` and 3 previously opened products open; 0 cached protected pages (NFR-SEC-260). The PWA category was removed from Lighthouse 12, so it is measured with DevTools, Playwright and real devices. |
| **A** | One web codebase, no extra store account needed. `manifest.ts` of the Next.js App Router. |
| **R** | Users mainly visit on mobile ([01-vision §9](../phase-0/01-vision.md#9-constraints-and-assumptions)). Gives an app feel without the cost of a native app. |
| **T** | Implemented in PH5 (2027-01-15), checked in PH6, at launch (2027-01-29) together with HTTPS. |

## 4. Segment × goal × proving UI {#4-сегмент--зорилго--нотлох-ui}

| Segment | Main goal | Related G | Proving UI / flow |
|---|---|---|---|
| Catalog guest | Find items, get information; use it like an app on the phone | G1, G3, G7 | Intro → home → list/search → detail (images, price, instructions) |
| Inquiry customer (unregistered) | Ask without registering, get a confirmation | G2 | Inquiry form on the detail page → confirmation |
| Admin (store owner) | Manage items, answer inquiries | G1, G2 | `/admin` product CRUD, images; inquiry inbox, status |
| Developer / reviewer | Understand and check the system and documentation | G4, G5 | Document Register, SRS v2, traceability, CI |
| Order customer (unregistered) | Store-pickup order: phone + SMS code | — (Should, [SRS §4.14](../requirements/srs-v2.md#414-захиалга-fr-ord)) | Through the admin `ordering_enabled` setting (default `false`, D-14); delivery `delivery_enabled=false` |

## 5. Linking to phases and requirement groups

| G | Serving phase ([roadmap](roadmap.md)) | SRS v2 area |
|---|---|---|
| G1 | PH3, PH5, PH7 | CAT, PROD, MEDIA, PUB, ADM, SET, NFR-PERF/COMP(SEO) |
| G2 | PH4, PH7 | INQ, AUTH (admin only), NFR-SEC/REL |
| G3 | PH2, PH5 | INTRO, NFR-PERF, NFR-USE |
| G4 | PH1, PH6 (DoD of every phase) | NFR-MAINT, all Must requirements |
| G5 | PH1, PH2 (DoD of every phase) | — (documentation; not a requirement) |
| G6 | Future (D-11 gate) | MOB |
| G7 | PH5, PH6, PH7 | PWA, NFR-SEC-260, NFR-PERF-350, NFR-COMP-600 |

## 6. Out of scope (this release)

| Non-goal | Reason |
|---|---|
| Native mobile, store release | D-11: G6 comes after G7 PWA succeeds. This release has web + PWA. |
| User registration, login, wishlist, profile | [D-16](../../agent-context/DECISIONS.md): users ask and order without registering |
| Delivery, online payment | `delivery_enabled=false` ([ADR-002](../../agent-context/DECISIONS.md)), PH8 |
| 360° viewer for every product | [D-07](../../agent-context/DECISIONS.md), post-MVP |
| Search by image (pgvector) | The catalog must fill up first, PH8 |
| MN/EN bilingual | [D-05](../../agent-context/DECISIONS.md), the i18n-ready structure is kept |
| Marketplace, chat, review | Non-goal of Vision §7 |

## 7. Assumptions and risks {#7-таамаг-ба-эрсдэл}

| # | Assumption / risk | Impact | Response |
|---|---|---|---|
| R1 | Real photos and the GLB are late | G1 and G3 dates slip | Agree with the owner on 2026-12-15 as the deadline for photos and the GLB. If late, move the launch; do not lower the quality. |
| R2 | The semester workload reduces development time | All dates | Personal Kanban WIP ≤ 2; weekly review every Sunday |
| R3 | Lighthouse ≥ 90 is hard to reach with the three.js intro | G3 | Dynamic import of 3D, make the LCP text/image. Decide the thresholds again after the baseline measurement. |
| R4 | No participants found for usability tests | G1/G2 measures | 3–5 store customers. If not done, leave it as «not measured». |
| R5 | The cloud Supabase/Vercel free tier is not enough | G1 | Estimate usage before launch (PH7) |

## 8. Date proposal (owner approves)

Estimate of the remaining workload: SRS ~2 weeks, design/arch ~2, C + assets + admin ~5, QA ~2–3, launch ~1–2. Total ≈ 12–14 weeks.

| Milestone | Date (proposal) |
|---|---|
| PH1 Requirements baseline approved | 2026-11-01 |
| PH2 Architecture & design baseline | 2026-11-15 |
| Staging web demo (W14 FinalPitch) | ≈ week of 2026-12-07 |
| Real photos + GLB arrive from the owner | 2026-12-15 |
| PH5 Experience & content finished | 2027-01-15 |
| PH6 QA finished | 2027-01-22 |
| **Public launch** | **2027-01-29** |
