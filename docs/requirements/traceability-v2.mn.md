---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-25
next_review: 2027-01-31
lang: mn-Cyrl
translation_of: docs/requirements/traceability-v2.md
source_commit: 65bbdbc22f04e02c0afee451d2fbfe00dd3a985b
translation_tier: raw
---

# Мөрдөх боломж (traceability) v2

**Баримтын ID:** REQ-02 · **Хувилбар:** v2.9 ноорог · **Огноо:** 2026-12-25 · **Хариуцагч (owner):** Тэнгис

Энэ хүснэгт [SRS v2](srs-v2.md)-ийн leaf шаардлага бүрийг эх, архитектур/ADR, код, тесттэй холбоно. Энэ нь G4-ийн суурь ([зорилго](../project/project-goals.md#g4--чанар-ба-traceability)).

Баганын утга:
- **Код:** 2026-10-18-нд уншсан файл.
- **Тест:** одоо байгаа тестийн файл, эсвэл `planned`.
- **Баталгаажуулалтын төлөв:** тест ажиллуулсан нотолгоо биш. Тест энэ ажлаар ажиллуулаагүй.

Хуучин хувилбар: [мөрдөх матриц v1.0](traceability-matrix-v1.0.md), [M2](traceability-matrix.md).

**Өөрчлөлтийн түүх** (өмнөх хувилбарууд Git-д; v2.7 нь tag `srs-v2.7`)

| Хувилбар | Огноо | Өөрчлөлт | Эх |
|---|---|---|---|
| v2.9 | 2026-12-25 | FR-INQ-350, онцлох барааны тест, нээлтийн захиалга ба хүргэлтийн холбоосууд | D-18, D-19, D-33, D-35 |
| v2.8 | 2026-12-07 | SRS v2.8: хасагдсан 42 leaf-ийн мөрийг хассан (Won't 29, D-16 13); FR-AUTH-150-ийн Код/Эх | D-16, D-17 |
| v2.7 | 2026-11-08 | SRS v2.7: FR-WISH ач холбогдол | D-14 |
| v2.6 | 2026-11-08 | SRS v2.6: FR-ORD, FR-SET-150…240, FR-ADM-350…640, FR-PUB-180…620 мөр | D-12, D-13 |
| v2.5 | 2026-10-30 | NFR-SEC-210, NFR-REL-210, NFR-MAINT-320-ийн Тест/төлөв | QA-05 |
| v2.4 | 2026-10-30 | NFR-SEC-350, FR-SET-220, FR-AUD-130: migration 0008, rls тест | C1 |
| v2.3 | 2026-10-30 | FR-PWA, NFR-PERF-350, NFR-SEC-260, NFR-COMP-600 мөр | D-11 |
| v2.2 | 2026-10-30 | FR-INQ-140-ийн Arch/ADR | D-10 |
| v2.1 | 2026-10-27 | FR-PROD-190, FR-PUB-250, FR-PUB-260 мөр | D-09 |
| v2.0 | 2026-10-18 | Анхны v2: SRS v2-ийн leaf шаардлага бүрт нэг мөр | — |

| ID | Ач холбогдол | Эх | Arch/ADR | Код | Тест | Баталгаажуулалтын төлөв |
|---|---|---|---|---|---|---|
| FR-AUTH-110 | Must | P0 FR-AUTH-001 | ADR-005 | apps/web/src/app/login/page.tsx | төлөвлөсөн | ажиллуулаагүй |
| FR-AUTH-150 | Must | код, D-16 | ADR-005 | apps/web/src/app/reset-password/page.tsx, update-password/page.tsx | төлөвлөсөн | ажиллуулаагүй |
| FR-AUTH-210 | Must | P0 FR-AUTH-005 | ADR-007 | backend/api/src/hooks/auth.ts | backend/api/tests/inquiry-cart.integration.test.ts | бичсэн, DB-гүй бол алгасна |
| FR-AUTH-220 | Must | P0 FR-AUTH-006 | ADR-005 | supabase/config.toml | төлөвлөсөн | ажиллуулаагүй |
| FR-AUTH-230 | Must | P0 FR-AUTH-011 | — | apps/web/src/components/auth/signout-button.tsx | төлөвлөсөн | ажиллуулаагүй |
| FR-AUTH-310 | Must | P0 FR-AUTH-008 | ADR-002, D-33 | supabase/migrations/20260716154417_init_schema.sql | төлөвлөсөн | ажиллуулаагүй |
| FR-AUTH-320 | Must | P0 FR-AUTH-009 | 08-security §5.5 | backend/api/src/hooks/auth.ts | backend/api/tests/api.integration.test.ts | бичсэн, DB-гүй бол алгасна |
| FR-AUTH-330 | Must | код | — | apps/web/src/app/admin/layout.tsx | төлөвлөсөн | ажиллуулаагүй |
| FR-AUTH-340 | Must | P0 FR-AUTH-010 | 08-security §6 | supabase/migrations/20260716154420_rls_policies.sql | төлөвлөсөн | ажиллуулаагүй |
| FR-USER-110 | Must | P0 FR-USER-001 | 04-er §3.1 | supabase/migrations/20260716154417_init_schema.sql | төлөвлөсөн | ажиллуулаагүй |
| FR-INQ-110 | Must | P0 FR-INQ-001/003; v1.0 FR-01; M2 FR-01 | ADR-007 | backend/api/src/controllers/inquiry.controller.ts | backend/api/tests/inquiry-cart.integration.test.ts | бичсэн, DB-гүй бол алгасна |
| FR-INQ-120 | Must | P0 FR-INQ-002 | — | packages/validation-schemas/src/inquiry.schema.ts | төлөвлөсөн (үзлэг) | ажиллуулаагүй |
| FR-INQ-140 | Must | v1.0 FR-03 | D-10, ADR-012 | apps/web/src/lib/inquiry-form-schema.ts | backend/api/tests/inquiry-cart.integration.test.ts (API); web төлөвлөсөн | хэсэгчлэн |
| FR-INQ-150 | Must | v1.0 FR-04 | — | apps/web/src/components/public/inquiry-form.tsx | төлөвлөсөн | ажиллуулаагүй |
| FR-INQ-160 | Must | P0 FR-INQ-007; v1.0 FR-05 | 08-security §4.3 | backend/api/src/controllers/inquiry.controller.ts | backend/api/tests/inquiry-cart.integration.test.ts | бичсэн, DB-гүй бол алгасна |
| FR-INQ-170 | Must | код | — | apps/web/src/components/public/inquiry-form.tsx | төлөвлөсөн | ажиллуулаагүй |
| FR-INQ-310 | Must | P0 FR-INQ-004; v1.0 FR-07 | — | backend/api/src/controllers/admin/inquiry.controller.ts | backend/api/tests/inquiry-cart.integration.test.ts | бичсэн, DB-гүй бол алгасна |
| FR-INQ-320 | Should | P0 FR-INQ-006; v1.0 FR-08 | — | backend/api/src/repositories/supabase/inquiry.repository.ts | backend/api/tests/inquiry-cart.integration.test.ts (огнооны шүүлтүүр төлөвлөсөн) | хэсэгчлэн |
| FR-INQ-330 | Must | P0 FR-INQ-005; v1.0 FR-09 | D-33 | backend/api/src/services/inquiry.service.ts | backend/api/tests/inquiry-cart.integration.test.ts | хэсэгчлэн |
| FR-INQ-340 | Could | project-goals G2 | — | — | төлөвлөсөн | ажиллуулаагүй |
| FR-INQ-350 | Should | D-33 | D-33 | — | төлөвлөсөн | төлөвлөсөн |
| FR-AUD-110 | Must | P0 FR-AUD-001 | D-13, D-33 | backend/api/src/services/product.service.ts | төлөвлөсөн | хэсэгчлэн |
| FR-AUD-120 | Must | P0 FR-AUD-002 | 04-er §3.11 | supabase/migrations/20260716154417_init_schema.sql | төлөвлөсөн (үзлэг) | ажиллуулаагүй |
| FR-AUD-130 | Must | P0 FR-AUD-003 | 08-security §6.12, D-33 | supabase/migrations/20260716154420_rls_policies.sql, 20261030120000_explicit_table_grants.sql | төлөвлөсөн (grant-ийн үзлэг хийсэн) | хэсэгчлэн |
| FR-AUD-140 | Should | P0 FR-AUD-004 | — | — | төлөвлөсөн | ажиллуулаагүй |
| FR-AUD-150 | Must | P0 FR-AUD-005 | ADR-002, D-13, D-18, D-35 | — | төлөвлөсөн | ажиллуулаагүй |
| FR-AUD-160 | Should | код (UC-ADM-011) | — | backend/api/src/hooks/auth.ts | төлөвлөсөн | ажиллуулаагүй |
| NFR-SEC-110 | Must | P0 NFR-SEC-001 | 09-deployment | backend/api/src/plugins/helmet.ts | төлөвлөсөн | ажиллуулаагүй |
| NFR-SEC-120 | Should | P0 NFR-SEC-012 | 08-security §3 | — | төлөвлөсөн | ажиллуулаагүй |
| NFR-SEC-130 | Must | P0 NFR-SEC-006 | 08-security §4.2 | backend/api/src/plugins/cors.ts | төлөвлөсөн | ажиллуулаагүй |
| NFR-SEC-140 | Must | P0 NFR-SEC-007 | 08-security §4.1 | backend/api/src/plugins/helmet.ts | төлөвлөсөн | ажиллуулаагүй |
| NFR-SEC-210 | Must | P0 NFR-SEC-003 | 08-security §7 | backend/api/src/hooks/validate.ts | backend/api/tests/api.integration.test.ts, inquiry-cart.integration.test.ts | тэнцсэн (локал, 2026-10-30) |
| NFR-SEC-220 | Must | P0 NFR-SEC-004 | ADR-007 | backend/api/src/repositories/supabase/ | төлөвлөсөн (үзлэг) | ажиллуулаагүй |
| NFR-SEC-230 | Must | P0 NFR-SEC-011 | — | backend/api/src/services/media.service.ts | backend/api/tests/api.integration.test.ts | бичсэн, DB-гүй бол алгасна |
| NFR-SEC-240 | Must | төлөвлөгөө F-05 | — | apps/web/src/app/products/[slug]/page.tsx | төлөвлөсөн | ажиллуулаагүй |
| NFR-SEC-251 | Must | P0 NFR-SEC-002 | 08-security §4.3 | backend/api/src/plugins/rate-limit.ts | төлөвлөсөн | ажиллуулаагүй |
| NFR-SEC-252 | Must | P0 NFR-SEC-002 | ADR-005 | supabase/config.toml | төлөвлөсөн | ажиллуулаагүй |
| NFR-SEC-253 | Must | D-13, D-14; NIST SP 800-63B-4, OWASP | D-13, D-14, NFR-SEC-250 | — | төлөвлөсөн | төлөвлөсөн |
| NFR-SEC-260 | Must | D-11 | D-11, D-13 | — | төлөвлөсөн | төлөвлөсөн |
| NFR-SEC-270 | Must | D-13, D-14; NIST SP 800-63B-4, OWASP | D-13, D-14 | — | төлөвлөсөн | төлөвлөсөн |
| NFR-SEC-310 | Must | P0 NFR-SEC-009 | 08-security §5.5 | backend/api/src/app.ts | backend/api/tests/api.integration.test.ts | бичсэн, DB-гүй бол алгасна |
| NFR-SEC-320 | Must | P0 NFR-SEC-010; v1.0 NFR-01; M2 NFR-01 | 08-security §9 | backend/api/src/repositories/supabase/cart.repository.ts | backend/api/tests/inquiry-cart.integration.test.ts (A/B матриц төлөвлөсөн) | хэсэгчлэн |
| NFR-SEC-330 | Must | P0 NFR-SEC-013 | ADR-005 | supabase/config.toml | төлөвлөсөн (үзлэг) | ажиллуулаагүй |
| NFR-SEC-340 | Must | P0 NFR-SEC-008 | 08-security §6 | supabase/migrations/20260716154420_rls_policies.sql | төлөвлөсөн | ажиллуулаагүй |
| NFR-SEC-350 | Must | review (шинэ) | 08-security §6.4 | supabase/migrations/20260716154420_rls_policies.sql, 20261030120000_explicit_table_grants.sql | backend/api/tests/rls.integration.test.ts | тэнцсэн (локал, 2026-10-30) |
| NFR-SEC-410 | Must | P0 NFR-SEC-005 | 08-security §11 | backend/api/src/config/env.ts | төлөвлөсөн (нууц мэдээллийн скан) | ажиллуулаагүй |
| NFR-SEC-420 | Must | v1.0 §6 | ADR-005 | backend/api/src/lib/supabase.ts | төлөвлөсөн (үзлэг) | ажиллуулаагүй |
| NFR-SEC-500 | Should | v1.0 §6 | D-13 | backend/api/src/app.ts | төлөвлөсөн (үзлэг) | ажиллуулаагүй |
| NFR-REL-110 | Should | P0 NFR-REL-001 | 09-deployment | — | төлөвлөсөн | ажиллуулаагүй |
| NFR-REL-120 | Should | P0 NFR-REL-002 | 09-deployment | backend/api/src/controllers/health.controller.ts | төлөвлөсөн | ажиллуулаагүй |
| NFR-REL-130 | Should | P0 NFR-REL-006 | 09-deployment | — | төлөвлөсөн | ажиллуулаагүй |
| NFR-REL-210 | Must | P0 NFR-REL-003 | 06-api-spec Error | backend/api/src/app.ts, src/lib/db-errors.ts | backend/api/tests/api.integration.test.ts, db-errors.test.ts | тэнцсэн (локал, 2026-10-30) |
| NFR-REL-220 | Must | P0 NFR-REL-004 | — | apps/web/src/app/products/[slug]/not-found.tsx | төлөвлөсөн | ажиллуулаагүй |
| NFR-REL-240 | Should | v1.0 NFR-05 | — | — | төлөвлөсөн | ажиллуулаагүй |
| FR-CAT-110 | Must | FR-CAT-001 | ADR-007 | `backend/api/src/services/category.service.ts` | `backend/api/tests/api.integration.test.ts` | тест байгаа (локал DB-гүй бол алгасна) |
| FR-CAT-120 | Must | FR-CAT-002 | ADR-007 | `backend/api/src/controllers/admin/category.controller.ts` | `api.integration.test.ts` | тест байгаа |
| FR-CAT-130 | Must | FR-CAT-003 | ADR-005 | `backend/api/src/repositories/supabase/category.repository.ts` | төлөвлөсөн | төлөвлөсөн |
| FR-CAT-131 | Should | FR-CAT-003 | D-33 | — | төлөвлөсөн | төлөвлөсөн |
| FR-CAT-140 | Should | FR-CAT-004 | — | `category.service.ts` | `api.integration.test.ts` | тест байгаа |
| FR-CAT-150 | Must | FR-CAT-005 | — | `backend/api/src/lib/slug.ts`, `packages/validation-schemas/src/common.ts` | `api.integration.test.ts` | тест байгаа |
| FR-CAT-160 | Should | FR-CAT-006 | — | `category.repository.ts` | төлөвлөсөн | төлөвлөсөн |
| FR-CAT-210 | Must | FR-CAT-007 | — | `backend/api/src/controllers/category.controller.ts` | `api.integration.test.ts` | тест байгаа |
| FR-CAT-220 | Should | код | — | `category.controller.ts` | `api.integration.test.ts` (зөвхөн 200) | хэсэгчлэн |
| FR-PROD-110 | Must | FR-PROD-001 | — | `packages/validation-schemas/src/product.schema.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-120 | Must | FR-PROD-008 | ADR-005 | `supabase/migrations/20260716154417_init_schema.sql` | төлөвлөсөн | үзлэг хүлээгдэж буй |
| FR-PROD-130 | Must | FR-PROD-003 | — | `common.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-140 | Must | FR-PROD-005 | — | `apps/web/src/app/products/[slug]/page.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-PROD-150 | Must | FR-PROD-007 | — | `backend/api/src/services/product.service.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-160 | Must | FR-PROD-009 | — | `product.repository.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-170 | Must | FR-PROD-010 | — | `apps/web/src/components/public/product-tabs.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-PROD-180 | Must | FR-PUB-013 | — | `supabase/migrations/20260719103322_product_search_vector.sql` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-190 | Should | D-09 | D-09 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PROD-210 | Must | FR-PROD-001 | ADR-007 | `product.service.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-220 | Must | FR-PROD-002 | — | `backend/api/src/controllers/admin/product.controller.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-230 | Must | FR-PROD-004 | — | `product.service.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-240 | Must | FR-PROD-006 | — | `product.repository.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-250 | Should | FR-PROD-011 | — | `product.service.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-260 | Should | FR-PROD-011 | D-13 | `product.service.ts` | `api.integration.test.ts` | хэсэгчлэн (409 төлөвлөсөн) |
| FR-PROD-310 | Must | FR-PROD-004 | ADR-005 | `product.repository.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-320 | Must | FR-PROD-012 | — | `product.schema.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-330 | Must | FR-PROD-013 | — | `product.schema.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PROD-340 | Should | код | — | `product.schema.ts` | төлөвлөсөн | төлөвлөсөн |
| FR-MEDIA-110 | Must | FR-MEDIA-001 | ADR-005 | `backend/api/src/services/media.service.ts` | `api.integration.test.ts` | тест байгаа |
| FR-MEDIA-120 | Must | FR-MEDIA-002/003 | — | `media.service.ts`, `backend/api/src/controllers/admin/media.controller.ts` | `api.integration.test.ts` | тест байгаа |
| FR-MEDIA-121 | Must | FR-MEDIA-003 | — | `apps/web/src/components/admin/product-form.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-MEDIA-130 | Must | FR-MEDIA-004 | — | `packages/validation-schemas/src/media.schema.ts` | төлөвлөсөн | үзлэг хүлээгдэж буй |
| FR-MEDIA-140 | Must | FR-MEDIA-005 | — | `media.controller.ts` | `api.integration.test.ts` | тест байгаа |
| FR-MEDIA-150 | Must | FR-MEDIA-006 | — | `media.controller.ts` | `api.integration.test.ts` | тест байгаа |
| FR-MEDIA-160 | Must | FR-MEDIA-009 | — | `media.service.ts` | төлөвлөсөн | үзлэг хүлээгдэж буй |
| FR-PUB-110 | Must | FR-PUB-001 | ADR-006 | `apps/web/src/app/products/(list)/page.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-120 | Must | FR-PUB-002/008 | D-12, D-33 | `apps/web/src/components/public/category-chips.tsx` | төлөвлөсөн | хэсэгчлэн |
| FR-PUB-130 | Must | FR-PUB-005 | D-12 | `category-chips.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-140 | Must | FR-PUB-014 | — | `product.service.ts` | `api.integration.test.ts` | тест байгаа |
| FR-PUB-150 | Must | WF-LIST-06 | — | `(list)/page.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-160 | Should | WF-LIST-07 | — | `(list)/page.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-170 | Should | код | — | `apps/web/src/components/public/pagination.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-180 | Should | D-12, D-13 | D-12 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-181 | Should | D-12, D-13 | D-13, D-14 (шугаман) | — | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-182 | Should | D-09, D-12, D-13 | D-09, D-12 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-190 | Should | D-12 | D-12 | — | төлөвлөсөн (үзүүлэх) | төлөвлөсөн |
| FR-PUB-210 | Must | FR-PUB-003/007 | ADR-006 | `apps/web/src/app/products/[slug]/page.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-220 | Must | FR-PUB-004 | — | `product-gallery.tsx`, `product-tabs.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-230 | Must | UC-G-004 | — | `apps/web/src/app/products/[slug]/not-found.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-250 | Should | D-09 | D-09 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-260 | Could | D-09 | D-09 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-310 | Must | FR-PUB-006 | D-08, D-33 | `apps/web/src/components/public/home-catalog.tsx` | `apps/web/tests/featured.test.mjs` | хэсэгчлэн |
| FR-PUB-320 | Should | WF-HOME-01 | D-01, D-08, D-33 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-410 | Must | FR-PUB-009 | ADR-002, D-13 | `backend/api/src/controllers/settings.controller.ts` | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-420 | Must | FR-PUB-010, FR-SET-005 | D-18, D-19, D-35 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-430 | Must | D-13 | D-13 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PUB-610 | Could | D-12, D-13 | D-12, WF-MO-01 | — | төлөвлөсөн (үзүүлэх) | төлөвлөсөн |
| FR-PUB-620 | Should | D-12, D-13 | D-12 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-110 | Must | FR-ADM-002 | — | `apps/web/src/app/admin/layout.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-120 | Must | FR-ADM-001 | — | `admin/layout.tsx`, `backend/api/src/hooks/auth.ts` | `api.integration.test.ts` (API 403) | хэсэгчлэн |
| FR-ADM-200 | Should | FR-ADM-003 | — | `apps/web/src/app/admin/page.tsx` (түр орлуулга) | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-310 | Must | FR-ADM-004 | — | `apps/web/src/components/admin/product-table.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-320 | Must | FR-ADM-004 | — | `product-form.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-330 | Must | FR-ADM-004, FR-PROD-002, FR-PUB-015 | — | — (байхгүй) | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-340 | Must | FR-ADM-004 | D-13 | `product-table.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-350 | Should | D-09, D-13 | D-09, D-13 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-400 | Must | FR-ADM-005 | — | `apps/web/src/components/admin/category-table.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-510 | Should | D-13 | D-13 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-520 | Should | D-18, D-35 | FR-SET-240 | — | төлөвлөсөн (үзлэг) | төлөвлөсөн |
| FR-ADM-610 | Should | D-13 | D-13 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-620 | Should | D-13 | D-13, D-14, NFR-SEC-500 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-630 | Should | D-13 | D-13 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-640 | Should | D-13 | D-13, D-14 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-710 | Must | FR-ADM-008, заавар F-02 | — | `product-table.tsx`, `category-table.tsx` | төлөвлөсөн (үзлэг) | хэсэгчлэн |
| FR-ADM-720 | Must | заавар §5 | — | `apps/web/src/components/admin/ui.tsx` | төлөвлөсөн | төлөвлөсөн |
| FR-ADM-730 | Should | FR-ADM-008 | — | `ui.tsx` | төлөвлөсөн (үзлэг) | үзлэг хүлээгдэж буй |
| FR-SET-110 | Must | FR-SET-001 | ADR-002, ADR-011 | `supabase/migrations/20260716154417_init_schema.sql` | төлөвлөсөн (үзлэг) | үзлэг хүлээгдэж буй |
| FR-SET-120 | Must | FR-SET-002 | ADR-002 | `supabase/migrations/20260716154422_seed_system_settings.sql` | төлөвлөсөн | төлөвлөсөн |
| FR-SET-130 | Must | FR-SET-003 | ADR-005, D-13 | `supabase/migrations/20260716154420_rls_policies.sql` | төлөвлөсөн | төлөвлөсөн |
| FR-SET-150 | Must | D-13 | D-13, D-14, D-18, D-35 | — | төлөвлөсөн | төлөвлөсөн |
| FR-SET-210 | Must | FR-SET-004, FR-ORD-008 | FR-SET-230, FR-SET-240 | (захиалгын route байхгүй) | төлөвлөсөн | төлөвлөсөн |
| FR-SET-220 | Must | RLS review | ADR-002, ADR-005 | `rls_policies.sql`, `20261030120000_explicit_table_grants.sql` | backend/api/tests/rls.integration.test.ts | тэнцсэн (локал, 2026-10-30) |
| FR-SET-230 | Must | D-13 | D-13, NFR-MAINT-110 | — | төлөвлөсөн | төлөвлөсөн |
| FR-SET-240 | Must | D-18, D-35 | FR-SET-210, FR-SET-230 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-110 | Should | D-16, D-18, D-35 | FR-SET-240 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-111 | Should | D-13, D-18 | FR-ORD-180, FR-ORD-310 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-120 | Should | FR-ORD-002; D-13 | D-16, D-18, D-19, D-35 | `init_schema.sql` (migration шаардлагатай) | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-130 | Should | FR-ORD-003; D-13 | FR-ORD-190 | `init_schema.sql` | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-140 | Should | FR-ORD-004; D-18 | D-19, D-35 | `init_schema.sql` (enum migration шаардлагатай) | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-150 | Should | D-12, D-13 | D-12, D-13 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-160 | Should | D-10, D-12, D-13 | D-18, FR-ORD-180 | `packages/validation-schemas/src/common.ts` (`phoneSchema`) | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-170 | Should | D-12, D-13, D-14; NIST SP 800-63B-4, OWASP | D-13, D-14 (SMS gateway шийдэгдээгүй; боломжит сонголт verify.mn) | — | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-171 | Should | D-13, D-14; NIST SP 800-63B-4, OWASP | D-13, D-14, D-33 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-180 | Must | D-18 | D-19, D-35 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-190 | Should | D-13, D-18 | FR-ORD-180 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-210 | Should | FR-ORD-005; D-13 | ADR-002, D-12, D-13 | `rls_policies.sql` | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-230 | Should | D-13 | D-14, D-19 (очиж авахыг батлаагүй; SMS gateway шийдэгдээгүй, нэр дэвшигч verify.mn) | — | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-240 | Should | D-13 | D-14, D-18, D-19, D-33 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-300 | Should | FR-ORD-007; D-13 | ADR-002, D-12, D-13 | `rls_policies.sql` | төлөвлөсөн | хэсэгчлэн |
| FR-ORD-310 | Should | D-12, D-13 | D-13, NFR-SEC-320 | — | төлөвлөсөн | төлөвлөсөн |
| FR-ORD-320 | Should | D-13 | D-14, D-18, D-33, FR-ORD-140 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PWA-110 | Must | D-11 | D-11 | — | төлөвлөсөн (үзлэг) | төлөвлөсөн |
| FR-PWA-120 | Should | D-11 | D-11 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PWA-130 | Could | D-11 | D-11 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PWA-210 | Must | D-11 | D-11 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PWA-220 | Must | D-11 | D-11 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PWA-230 | Should | D-11 | D-11, D-33 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PWA-240 | Should | D-11 | D-11 | — | төлөвлөсөн | төлөвлөсөн |
| FR-PWA-250 | Must | D-11, FR-INQ-170 | D-11 | — | төлөвлөсөн | төлөвлөсөн |
| NFR-SEO-110 | Must | NFR-SEO-001 | ADR-006 | `apps/web/src/app/products/[slug]/page.tsx` | төлөвлөсөн | төлөвлөсөн |
| NFR-SEO-120 | Must | NFR-SEO-002 | ADR-006 | `[slug]/page.tsx` | төлөвлөсөн | төлөвлөсөн |
| NFR-SEO-130 | Must | NFR-SEO-003 | ADR-006 | `[slug]/page.tsx` | төлөвлөсөн | төлөвлөсөн |
| NFR-SEO-140 | Must | NFR-SEO-004 | ADR-006, D-33 | `(list)/page.tsx`, `[slug]/page.tsx` | төлөвлөсөн | хэсэгчлэн |
| NFR-SEO-210 | Must | NFR-SEO-005 | ADR-006, D-33 | `apps/web/src/app/sitemap.ts` | төлөвлөсөн | хэсэгчлэн |
| NFR-SEO-220 | Must | NFR-SEO-006 | — | `apps/web/src/app/robots.ts` | төлөвлөсөн (үзлэг) | үзлэг хүлээгдэж буй |
| NFR-SEO-310 | Must | NFR-SEO-007 | ADR-006 | server component-ууд | төлөвлөсөн | төлөвлөсөн |
| NFR-SEO-320 | Must | NFR-SEO-008 | — | `slug.ts` | төлөвлөсөн (үзлэг) | үзлэг хүлээгдэж буй |
| NFR-SEO-330 | Must | NFR-SEO-009 | — | `product-gallery.tsx`, `product-card.tsx` | төлөвлөсөн | хэсэгчлэн |
| NFR-SEO-340 | Should | код, F-05 | — | `[slug]/page.tsx:83–86` | төлөвлөсөн | хэсэгчлэн |
| NFR-SEO-400 | Must | 01-vision §8, G3 | — | — | төлөвлөсөн (гүйцэтгэлийн протокол) | тодорхойгүй |
| FR-INTRO-110 | Must | FR-3D-001/008 | D-08, ADR-006 | `apps/web/src/components/intro/hero-intro.tsx` | төлөвлөсөн | гүйцэтгээгүй |
| FR-INTRO-120 | Must | FR-3D-002 | D-04, D-08 | `intro-scene.tsx`, `intro-config.ts` | төлөвлөсөн | гүйцэтгээгүй |
| FR-INTRO-130 | Must | FR-3D-003 | D-08 | `intro-config.ts` `ARC` | төлөвлөсөн | гүйцэтгээгүй |
| FR-INTRO-140 | Must | FR-3D-003, D-08 | D-08 | — (прототип C `intro.js`) | төлөвлөсөн | хэрэгжүүлээгүй |
| FR-INTRO-150 | Must | FR-3D-003, D-08 | D-08 | — (прототип C) | төлөвлөсөн | хэрэгжүүлээгүй |
| FR-INTRO-160 | Must | FR-3D-004 | D-08 | `hero-intro.tsx` | төлөвлөсөн | гүйцэтгээгүй |
| FR-INTRO-170 | Must | WF-HERO-05 | D-08 | `hero-intro.tsx` `goTo('morph')` | төлөвлөсөн | гүйцэтгээгүй |
| FR-INTRO-210 | Must | FR-3D-005, M2 NFR-02 | — | `hero-intro.tsx` | төлөвлөсөн | гүйцэтгээгүй |
| FR-INTRO-220 | Must | F-06, NFR-ACC-002 | — | — | төлөвлөсөн | хэрэгжүүлээгүй |
| FR-INTRO-230 | Must | FR-3D-007, NFR-ACC-004, v1.0 NFR-02, M2 NFR-02 | — | `hero-intro.tsx:72` | төлөвлөсөн | гүйцэтгээгүй |
| FR-INTRO-240 | Must | F-06 | — | — | төлөвлөсөн | хэрэгжүүлээгүй |
| FR-INTRO-250 | Should | F-06, WCAG 4.1.3 | — | — | төлөвлөсөн | хэрэгжүүлээгүй |
| FR-INTRO-260 | Must | WF-INTRO-09, v1.0 FR-15 | — | `hero-intro.tsx:118` | төлөвлөсөн | гүйцэтгээгүй |
| FR-INTRO-310 | Must | v1.0 FR-15, M2 NFR-02 | ADR-001 | `intro-config.ts:13`, `deity.tsx` | төлөвлөсөн | гүйцэтгээгүй |
| FR-INTRO-320 | Must | FR-3D-006, v1.0 FR-15 | — | `hero-intro.tsx:26`, `static-hero.tsx` | төлөвлөсөн | гүйцэтгээгүй |
| FR-INTRO-330 | Must | v1.0 FR-15 дутагдал | — | — | төлөвлөсөн | хэрэгжүүлээгүй |
| FR-INTRO-340 | Must | NFR-PERF-005 | — | `intro-config.ts` `LOADING_MS` | төлөвлөсөн | гүйцэтгээгүй |
| FR-INTRO-350 | Could | FR-3D-006 | — | — | төлөвлөсөн | хэрэгжүүлээгүй |
| NFR-PERF-110 | Must | F-08 | — | — | төлөвлөсөн | гүйцэтгээгүй |
| NFR-PERF-120 | Must | F-08 | — | — | төлөвлөсөн | гүйцэтгээгүй |
| NFR-PERF-130 | Must | F-08 | — | — | төлөвлөсөн | гүйцэтгээгүй |
| NFR-PERF-210 | Must | NFR-PERF-001/003, G3 | ADR-006 | — | төлөвлөсөн | хэмжээгүй |
| NFR-PERF-220 | Must | NFR-PERF-002, v1.0 NFR-04, G3 | ADR-006 | — | төлөвлөсөн | хэмжээгүй |
| NFR-PERF-230 | Must | F-09, G3 | — | — | төлөвлөсөн | хэмжээгүй |
| NFR-PERF-240 | Should | F-09 | — | — | төлөвлөсөн | хэмжээгүй |
| NFR-PERF-310 | Must | FR-3D-009, NFR-PERF-005 | ADR-001 | `intro-config.ts` | төлөвлөсөн | гүйцэтгээгүй |
| NFR-PERF-320 | Must | F-09 | — | `hero-intro.tsx:21` | төлөвлөсөн | гүйцэтгээгүй |
| NFR-PERF-330 | Must | F-09 | D-08 | `apps/web/src/app/layout.tsx` | төлөвлөсөн | хэрэгжүүлээгүй |
| NFR-PERF-340 | Could | заавар §4 | — | — | төлөвлөсөн | хэмжээгүй |
| NFR-PERF-350 | Should | D-11 | D-11 | — | төлөвлөсөн | хэмжээгүй |
| NFR-PERF-410 | Must | NFR-PERF-007, F-07 | — | `products/(list)/page.tsx:89`, `product-gallery.tsx:29` | төлөвлөсөн | гүйцэтгээгүй |
| NFR-PERF-420 | Must | NFR-PERF-007 | — | `product-card.tsx` | төлөвлөсөн | гүйцэтгээгүй |
| NFR-PERF-430 | Must | F-09 | — | `components/public/*` | төлөвлөсөн | гүйцэтгээгүй |
| NFR-PERF-440 | Should | NFR-PERF-006 | — | `next.config.ts` | төлөвлөсөн | гүйцэтгээгүй |
| NFR-PERF-450 | Must | NFR-SCA-004 | ADR-005 | `next.config.ts` | төлөвлөсөн | гүйцэтгээгүй |
| NFR-PERF-510 | Should | NFR-PERF-004 | ADR-003 | `backend/api/src/controllers` | төлөвлөсөн | хэмжээгүй |
| NFR-PERF-520 | Should | NFR-PERF-008 | — | — | төлөвлөсөн | хэрэгжүүлээгүй |
| NFR-PERF-610 | Must | NFR-SCA-001 | ADR-007 | `backend/api/src` | төлөвлөсөн (үзлэг) | гүйцэтгээгүй |
| NFR-USE-110 | Must | NFR-ACC-001 | — | `apps/web/src` | төлөвлөсөн | шалгаагүй |
| NFR-USE-120 | Must | NFR-ACC-002 | — | `apps/web/src` | төлөвлөсөн | шалгаагүй |
| NFR-USE-130 | Must | NFR-ACC-003 | D-08 | `globals.css` | төлөвлөсөн | шалгаагүй |
| NFR-USE-140 | Must | F-09, заавар L7 | — | — | төлөвлөсөн | хэрэгжүүлээгүй |
| NFR-USE-150 | Must | NFR-ACC-005 | — | `components/public/*` | төлөвлөсөн | шалгаагүй |
| NFR-USE-160 | Must | G3 | — | — | төлөвлөсөн | хэмжээгүй |
| NFR-USE-170 | Must | NFR-ACC-004 | — | `globals.css:67` | төлөвлөсөн | гүйцэтгээгүй |
| NFR-USE-180 | Should | заавар §3 | — | — | төлөвлөсөн | шалгаагүй |
| NFR-USE-210 | Must | D-05 | — | `layout.tsx:13` | төлөвлөсөн (үзлэг) | гүйцэтгээгүй |
| NFR-USE-220 | Must | заавар §2 | — | `apps/web/src` | төлөвлөсөн | шалгаагүй |
| NFR-USE-230 | Must | WCAG 2.5.5; D-13 | D-13 | — | төлөвлөсөн | шалгаагүй |
| NFR-USE-240 | Should | D-13 | D-13 | — | төлөвлөсөн | төлөвлөсөн |
| NFR-USE-310 | Should | G1 | — | — | төлөвлөсөн (хэрэглэх байдлын протокол) | хэмжээгүй |
| NFR-USE-320 | Should | G2 | — | — | төлөвлөсөн (хэрэглэх байдлын протокол) | хэмжээгүй |
| NFR-MAINT-110 | Must | NFR-MAIN-001 | ADR-003, ADR-007 | `backend/api/src` | төлөвлөсөн (үзлэг) | гүйцэтгээгүй |
| NFR-MAINT-120 | Must | NFR-MAIN-002 | ADR-008 | `*/package.json` `lint` | CI `pnpm lint` | энэ review-д ажиллуулаагүй |
| NFR-MAINT-130 | Must | NFR-MAIN-003 | ADR-008 | `packages/validation-schemas` | төлөвлөсөн (үзлэг) | гүйцэтгээгүй |
| NFR-MAINT-140 | Must | NFR-SCA-002 | ADR-005 | `supabase/migrations/20260716154417_init_schema.sql` | төлөвлөсөн (үзлэг) | гүйцэтгээгүй |
| NFR-MAINT-150 | Must | NFR-SCA-003 | D-18, D-35, FR-SET-240 | `backend/api/src/services/settings.service.ts` | төлөвлөсөн | гүйцэтгээгүй |
| NFR-MAINT-210 | Should | NFR-MAIN-004 | D-33 | git түүх | төлөвлөсөн | унаж байгаа (мэдэгдэж буй) |
| NFR-MAINT-220 | Must | NFR-MAIN-007 | ADR-011 | `supabase/migrations/` | төлөвлөсөн | гүйцэтгээгүй |
| NFR-MAINT-230 | Must | NFR-MAIN-008 | — | `.env.example` | төлөвлөсөн | шалгаагүй |
| NFR-MAINT-310 | Must | NFR-MAIN-005 | ADR-010 | `.github/workflows/*.yml` | төлөвлөсөн (үзлэг) | гүйцэтгээгүй |
| NFR-MAINT-320 | Must | v1.0 NFR-03, M2 NFR-03 | ADR-011 | `.github/workflows/api-deploy.yml` | `backend/api/tests/*.integration.test.ts` (CI-д өөрөө алгасна), `db-errors.test.ts` (CI-д ажилладаг) | дутуу (хариуцагч: CI-д Supabase байхгүй) |
| NFR-MAINT-330 | Must | v1.0 NFR-03 | — | `.github/workflows/web-deploy.yml` | төлөвлөсөн | хэрэгжүүлээгүй |
| NFR-MAINT-410 | Should | D-08, F-10 | D-08 | `apps/web/src/app/globals.css` | төлөвлөсөн | хэрэгжүүлээгүй |
| NFR-MAINT-420 | Should | F-10 | — | `globals.css` | төлөвлөсөн | хэрэгжүүлээгүй |
| NFR-MAINT-430 | Should | F-10 | D-08 | — | төлөвлөсөн | хэрэгжүүлээгүй |
| NFR-MAINT-440 | Should | F-12 | — | `apps/web/src/components/public` | төлөвлөсөн | хэрэгжүүлээгүй |
| NFR-MAINT-450 | Must | G4 | — | `docs/requirements/traceability-v2.md` | төлөвлөсөн (шинжилгээ) | гүйцэтгээгүй |
| NFR-MAINT-460 | Should | D-12, D-13 | D-08, D-13 (v4-ийн `--act`-ийг өөрчилнө) | — | төлөвлөсөн (үзлэг) | төлөвлөсөн |
| NFR-COMP-100 | Must | NFR-COM-001 | D-33 | — | төлөвлөсөн | шалгаагүй |
| NFR-COMP-200 | Must | NFR-COM-002 | D-08, D-13 | — | төлөвлөсөн | шалгаагүй (production) |
| NFR-COMP-410 | Must | NFR-COM-005 | ADR-003 | `backend/api/src` | төлөвлөсөн | шалгаагүй |
| NFR-COMP-420 | Must | NFR-COM-006 | — | `backend/api/src` | төлөвлөсөн | шалгаагүй |
| NFR-COMP-500 | Must | FR-3D-006 | — | `hero-intro.tsx:26` | төлөвлөсөн | гүйцэтгээгүй |
| NFR-COMP-600 | Must | D-11 | D-11, D-33 | — | төлөвлөсөн (үзүүлэх) | төлөвлөсөн |
| NFR-PORT-110 | Must | NFR-MAIN-006 | ADR-009 | `backend/api/Dockerfile` | CI `docker-build` | энэ review-д ажиллуулаагүй |
| NFR-PORT-120 | Should | ADR-011 | ADR-011 | — | төлөвлөсөн | шалгаагүй |
| NFR-PORT-130 | Must | NFR-MAIN-008 | — | `next.config.ts` | төлөвлөсөн (үзлэг) | шалгаагүй |
| NFR-PORT-140 | Must | 01-vision §8, G1 | ADR-006 | `.github/workflows/web-deploy.yml` | төлөвлөсөн | гүйцэтгээгүй |
