---
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-07
next_review: 2026-12-21
lang: en
translation_of: docs/api/README.md
source_commit: b12e7426eb577a771c5787ae830c605f67d9e28d
translation_tier: raw
---

# API documentation

| Document | Content | Status |
|---|---|---|
| [public-api.md](../mn/reference/public-api.md) | Reference for the 11 non-admin routes (source: ICSI438 Sem7) | planned flow, checked against the code of `56b7c4e` |
| [openapi.yaml](openapi.yaml) | OpenAPI 3.0.3, 5 implemented operations (source: ICSI438 Sem5) | draft |
| Code reference (TypeDoc) | JSDoc of `backend/api/src/services`; the «Modules» section of the `pnpm run docs` site | generated automatically |
| [Phase 0 OpenAPI](../phase-0/06-api-spec.yaml) | Initial full contract | legacy |

`openapi.yaml` and `public-api.md` were copied from ICSI438 ([`c83be9e`](https://gitlab.com/Tengis01/icsi438-nogoolin/-/tree/c83be9e)) on 2026-11-24 as part of M9.

The `/cart` and `/inquiries/mine` routes and the inquiry `customer_id` still in the code will be removed by D-16; the removal PR updates `public-api.md` and `openapi.yaml` together ([#15](https://github.com/Tengis01/Nogoolin/issues/15)). The 12 admin routes have no reference (API-02 will be extended). [SDD §5](../architecture/sdd-template.md#5-интерфэйс-ба-ажиллах-урсгал) has a discrepancy. This is a plan; the contract is not considered updated.
