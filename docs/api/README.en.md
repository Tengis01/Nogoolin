---
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-26
next_review: 2027-01-09
lang: en
translation_of: docs/api/README.md
source_commit: 21a6d7d5c3a39a913360af4ba6c07dc45095eccb
translation_tier: raw
---

# API documentation

| Document | Content | Status |
|---|---|---|
| Public REST API ([Монгол](../mn/reference/public-api.md), [English](../en/reference/public-api.md)) | Seven public operations | Checked against source |
| [openapi.yaml](openapi.yaml) | Product listing, guest inquiry submission and two admin inquiry operations | Partial OpenAPI 3.0.3 draft |
| Code reference (TypeDoc) | JSDoc of `backend/api/src/services`; the «Modules» section of the `pnpm run docs` site | generated automatically |
| [Phase 0 OpenAPI](../phase-0/06-api-spec.yaml) | Initial full contract | legacy |

Only admins sign in on the web; there are no customer accounts in the storefront (D-16, D-35). The backend still registers `/cart` and `/inquiries/mine` and can link an inquiry to `customer_id` using a token. These are not supported storefront flows; backend cleanup is tracked in [#15](https://github.com/Tengis01/Nogoolin/issues/15). The API registers no ordering or delivery routes. The OpenAPI document is not a complete admin reference.
