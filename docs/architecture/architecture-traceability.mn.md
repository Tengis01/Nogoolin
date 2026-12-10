---
status: archived
cadence: frozen
lang: mn-Cyrl
translation_of: docs/architecture/architecture-traceability.md
source_commit: b12e7426eb577a771c5787ae830c605f67d9e28d
translation_tier: raw
---

# Архитектурын traceability — M4 v0.1 ноорог

> **Архивласан (frozen).** Энэ баримт түүхэн эх бөгөөд шинэчлэгдэхгүй. Одоогийн эх: [traceability v2](../requirements/traceability-v2.md).

Энэ хүснэгт нь [Seminar 3-ын 20 мөртэй traceability matrix](../requirements/traceability-matrix-v1.0.md)-ийн ID-г өөрчлөлгүй архитектурын element, arc42 section, C4 view болон ADR-тай холбоно. Энэ нь verification execution-ийн шинэ нотолгоо биш.

| ID | Архитектурын хариуцлага | arc42 | C4 view | ADR | Архитектурын төлөв |
|---|---|---|---|---|---|
| [FR-01](../requirements/srs-v1.0.md#fr-01--зочны-inquiry-үүсгэх) | Хүсэлтийн Controller → Service → Repository | §5, §6.1 | C4-02, C4-03, C4-D01 | 003, 005, 007 | Зам хэрэгжсэн; тест төлөвлөсөн |
| [FR-02](../requirements/srs-v1.0.md#fr-02--нэвтэрсэн-хэрэглэгчийн-inquiry-г-холбох) | optionalAuth, session-оос авсан customer ID | §5.2, §6.1, §8 | C4-03, C4-D01 | 003, 005, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-03](../requirements/srs-v1.0.md#fr-03--inquiry-form-ийг-баталгаажуулах) | Хуваалцсан Zod schema ба validation hook | §5.2, §8 | C4-03, C4-D01 | 003, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-04](../requirements/srs-v1.0.md#fr-04--inquiry-баталгааг-харуулах) | Хүсэлтийн хариу ба Web-ийн амжилтын төлөв | §5.1, §6.1 | C4-02, C4-D01 | 003, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-05](../requirements/srs-v1.0.md#fr-05--inquiry-rate-limit-хэрэгжүүлэх) | Fastify route-ийн хүсэлтийн хязгаар | §5.2, §6.1, §8 | C4-03, C4-D01 | 003, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-06](../requirements/srs-v1.0.md#fr-06--өөрийн-inquiry-history-г-харах) | Нэвтэрсэн хэрэглэгчийн өөрийн хүсэлтийн query ба RLS | §5.2, §6.1, §8 | C4-03, C4-D01 | 005, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-07](../requirements/srs-v1.0.md#fr-07--админ-inquiry-inbox-харах) | Админы inbox controller/repository | §5.1, §6.3 | C4-02, C4-03, C4-D03 | 003, 005, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-08](../requirements/srs-v1.0.md#fr-08--админ-inquiry-шүүх) | Админы query validation ба шүүлт | §5.2, §6.3 | C4-03, C4-D03 | 003, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-09](../requirements/srs-v1.0.md#fr-09--inquiry-төлөв-шинэчлэх) | Төлөвийн service ба audit repository | §5.2, §6.3, §8 | C4-03, C4-D03 | 005, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-10](../requirements/srs-v1.0.md#fr-10--wishlist-д-нэвтрэлт-шаардах) | Web route guard ба API requireAuth | §5.1, §6.2, §8 | C4-02, C4-03, C4-D02 | 003, 005, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-11](../requirements/srs-v1.0.md#fr-11--нийтлэгдсэн-бүтээгдэхүүн-хадгалах) | Cart service доторх нийтлэгдсэн бүтээгдэхүүний дүрэм | §5.2, §6.2 | C4-03, C4-D02 | 005, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-12](../requirements/srs-v1.0.md#fr-12--wishlist-давхардлыг-хориглох) | Service/repository ба DB-ийн unique хос | §5.2, §6.2 | C4-03, C4-D02 | 005, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-13](../requirements/srs-v1.0.md#fr-13--wishlist-жагсаах) | Customer-аар хязгаарласан cart жагсаалт ба Web grid | §5.1, §6.2 | C4-02, C4-03, C4-D02 | 003, 005, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-14](../requirements/srs-v1.0.md#fr-14--wishlist-ээс-хасах) | Idempotent хасах service/repository | §5.2, §6.2 | C4-03, C4-D02 | 005, 007 | Хэрэгжсэн; тест төлөвлөсөн |
| [FR-15](../requirements/srs-v1.0.md#fr-15--hero-fallback-аас-каталогт-хүрэх) | Web-ийн интро тохиргоо ба static fallback | §5.1, §8, §10 | C4-02 | Одоо байгаа ADR-006 | Хэсэгчилсэн; тест төлөвлөсөн |
| [NFR-01](../requirements/srs-v1.0.md#nfr-01--хувийн-өгөгдлийг-тусгаарлах) | JWT, RBAC, ownership, RLS-ийн давхар хамгаалалт (defense-in-depth) | §3, §5, §6, §8, §10 | C4-01…03, C4-D01…03 | 003, 005, 007 | Хэсэгчилсэн шалгалт |
| [NFR-02](../requirements/srs-v1.0.md#nfr-02--хөдөлгөөн-багасгах-тохиргоо) | Reduced-motion ба static Web зам | §5.1, §8, §10 | C4-02 | Одоо байгаа ADR-006 | Хэрэгжсэн; тест төлөвлөсөн |
| [NFR-03](../requirements/srs-v1.0.md#nfr-03--deploy-оос-өмнөх-тестийн-хаалт) | Локал DB integration ба сөрөг CI gate | §7, §10, §11 | C4-02 | Одоо байгаа ADR-010/011 | Дутуу (gap); W9-д төлөвлөсөн |
| [NFR-04](../requirements/srs-v1.0.md#nfr-04--каталогийн-хуудсын-ачааллын-хугацаа) | SSR/Web, Fastify API ба index-тэй өгөгдлийн зам | §4, §5, §10 | C4-02, C4-03 | 003, 005, 007 | Тодорхойлсон; хэмжээгүй |
| [NFR-05](../requirements/srs-v1.0.md#nfr-05--inquiry-retry-давхардал-үүсгэхгүй-байх) | Хүсэлтийн service-ийн idempotency хил | §5.2, §6.1, §10, §11 | C4-03, C4-D01 | 005, 007 | Төлөвлөсөн; хэрэгжээгүй |

## Coverage-ийн хураангуй

- Шаардлагын мөр: **20 / 20**.
- Функциональ building block-ийн coverage: **15/15 = 100%**; шаардлагатай ≥80% = 12/15.
- Orphan FR: **0**. NFR-03 ба NFR-05 implementation gap-ийг W5-д үргэлжлүүлнэ.
- Static view: C4-01, C4-02, C4-03.
- Runtime view: C4-D01, C4-D02, C4-D03.
- Үндсэн MADR: ADR-003 (Tech Stack), ADR-005 (Persistence), M4-IF-01 (Interface). ADR-007 нь туслах шийдвэр.
- `implemented` нь code path байгааг, `verified` нь ажиллуулсан нотолгоог илэрхийлнэ; энэ хүснэгт шинэ шаардлагыг verified гэж зарлаагүй.
