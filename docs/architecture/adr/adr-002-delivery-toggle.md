---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-14
next_review: 2027-01-31
---

# ADR-002 — Хүргэлтийг эхнээс нь schema, API-д суулгаж toggle-оор хаах

- **Status:** Accepted
- **Date:** 2026-06
- **Decision owner:** Тэнгис
- **Эх:** [decision log](../../../agent-context/DECISIONS.md)

> Энэ бичлэгийг [decision log](../../../agent-context/DECISIONS.md)-ийн мөрөөс 2026-12-14-нд үүсгэв. Мөрөнд бичигдсэнээс өөр сонголт, харьцуулалт нэмээгүй; дэлгэрэнгүй харьцуулалт хийгдээгүй.

## Context

Хүргэлтийг хожим идэвхжүүлэх төлөвлөгөөтэй; тэр үед refactor хийх шаардлага гаргахгүй байх.

## Decision

Хүргэлтийн систем schema болон API-д эхнээс нь байх бөгөөд `delivery_enabled=false`-оор хаалттай байна.

## Үндэслэл

Хүргэлтийг идэвхжүүлэхэд refactor хийхгүй, зөвхөн toggle солино (Phase 0 NFR-SCA-003).

## Дараах шийдвэр, үр дагавар

- `delivery_enabled=false` хэвээр; идэвхжүүлэх нь owner-ийн зөвшөөрөл шаардана (AGENTS.md).
- Gate нь service давхаргад шалгагдана (SRS v2 FR-SET-200…240).
- D-12/D-13 (2026-11-08): энэ хувилбарт зөвхөн дэлгүүрээс очиж авах захиалга (`ordering_enabled`), хүргэлт биш.
