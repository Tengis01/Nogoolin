---
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-26
next_review: 2027-01-09
---

# API documentation

| Баримт | Агуулга | Төлөв |
|---|---|---|
| Public REST API ([Монгол](../mn/reference/public-api.md), [English](../en/reference/public-api.md)) | Нийтийн 7 operation | Кодтой тулгасан |
| [openapi.yaml](openapi.yaml) | Бүтээгдэхүүний жагсаалт, зочны хүсэлт, admin-ийн хүсэлтийн 2 operation | OpenAPI 3.0.3, хэсэгчилсэн draft |
| Code reference (TypeDoc) | `backend/api/src/services`-ийн JSDoc; `pnpm run docs`-ийн site-д «Modules» хэсэг | автоматаар үүснэ |
| [Phase 0 OpenAPI](../phase-0/06-api-spec.yaml) | Анхны бүрэн contract | legacy |

Нийтийн вебд хэрэглэгчийн бүртгэлгүй; зөвхөн админ нэвтэрнэ (D-16, D-35). Backend-д `/cart`, `/inquiries/mine`, хүсэлтийг токеноор `customer_id`-тай холбох логик хэвээр байна. Энэ нь нийтийн вебийн дэмждэг урсгал биш; backend-ийн цэвэрлэгээ [#15](https://github.com/Tengis01/Nogoolin/issues/15)-д бүртгэлтэй. API-д захиалга, хүргэлтийн route бүртгэгдээгүй. OpenAPI нь бүрэн admin reference биш.
