---
status: archived
cadence: frozen
lang: en
translation_of: docs/requirements/scope-charter.md
source_commit: b12e7426eb577a771c5787ae830c605f67d9e28d
translation_tier: raw
---

# SRS Scope Charter

> **Archived (frozen).** This document is a historical source and is not updated. Current source: [SRS v2](srs-v2.md).

**Nogoolin · ICSI438 / M2 / UE-2 · Tengis · 2026-09-21 · v0.2, review draft**

## Decision to change the project

I did my Seminar 1 work on the Document RAG Chatbot project from my summer internship and submitted it. From Week 2 I chose Nogoolin, my own real product and portfolio, as the main case. This project needs its requirements, architecture, API and deployment documents aligned with the current code, so I can continue the M4, M5, M8 and M9 work on my real project. Seminar 1 is not redone; the transferred persona link is noted openly in the M2 addendum.

**Public repository:** [github.com/Tengis01/Nogoolin](https://github.com/Tengis01/Nogoolin)

## Purpose and readers

This defines the ability of a catalog user to send an inquiry about a product and to view saved products again. The main reader is Tengis, the developer who implements and checks it; the secondary reader is the course instructor. The Phase 0 documents are used as source material; technology choices go into the SDD, and testable outcomes into the SRS.

## Included — in this scope

- **Inquiry + wishlist:** inquiries from guests and logged-in users, and the received confirmation; the save/view/remove flow for logged-in users. The admin inbox is the end point for checking that an inquiry arrived.
- **Data isolation:** a user can read/change only their own wishlist and inquiry history; admin rights are checked separately.
- **Hero fallback:** a placeholder when the 3D asset is not ready, a static version without WebGL and with the reduced-motion setting; the catalog stays reachable.
- **Check and build scope:** local Docker build of the API, a mandatory test gate before deploy. The Docker choice is in the SDD; the success/failure criteria are in NFR-03.

## Excluded — removed from this M2/M3 set

**360° viewer for every product:** preparing a 3D asset for each product is too much for an MVP built by one developer, so a simple image gallery is used (D-07). This is not a decision to remove the 3D intro on the home page. The viewer will be reconsidered post-MVP; this set creates no obligation to implement or test it.

## Postponed — to do later

**Phase 5:** ordering, payment/checkout and delivery operations; the decision `delivery_enabled=false` is currently in force. **Phase 6:** connecting cloud Supabase, confirming the production deployment, publishing to the App Store/Play Store. Mobile inquiry/wishlist, real GLB/.riv assets, and all catalog/admin requirements are not fully covered by these five requirements; they stay in the product backlog.

## Rationale for the scope and completion condition

From the method on pp. 53–55 of Chinchilla: **who expects what?** — the user expects a confirmation, the developer expects repeatable check conditions; **what hidden assumptions are there?** — being logged in does not mean the right to see all data; assets and cloud are not assumed to be ready; **what to document first?** — the inquiry/wishlist flow from start to result. These are questions from applying the book's method to my project, not verbatim quotes.

The ready M2 set: SRS/SDD templates, 5 requirements, 8-column traceability, persona link, review draft. No interview was conducted; sending the peer review and the publishing/submission step were skipped on the user's instruction. The link that transferred the W1 persona to the new project needs to be confirmed by a reviewer.

**Sources:** [Vision](../phase-0/01-vision.md), [Roadmap](../phase-0/10-roadmap.md), [D-07 / ADR-011](../../agent-context/DECISIONS.md), W2 handout (private course material, not published); Chinchilla, chapter 5, printed pp. 53–55 (local book PDF pp. 74–76).
