---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-14
next_review: 2027-01-31
---

# ADR-009 — Monorepo бүтэц: `backend/api`

- **Status:** Accepted; migration-ийн замыг ADR-011 сольсон
- **Date:** 2026-07-15
- **Decision owner:** Тэнгис
- **Эх:** [decision log](../../../agent-context/DECISIONS.md)

> Энэ бичлэгийг [decision log](../../../agent-context/DECISIONS.md)-ийн мөрөөс 2026-12-14-нд үүсгэв. Мөрөнд бичигдсэнээс өөр сонголт, харьцуулалт нэмээгүй; дэлгэрэнгүй харьцуулалт хийгдээгүй.

## Context

Phase 0 (docs/phase-0/09 §1.3)-д `apps/api` + `supabase/migrations` гэж зурсан байсан.

## Decision

API нь `backend/api`-д; migration-ийг `database/migrations`-д байрлуулна.

## Үндэслэл

docs/phase-0/10 Phase 1 болон owner-ийн заавар.

## Дараах шийдвэр, үр дагавар

- **ADR-011 (2026-07-16):** migration `supabase/migrations/`-д (Supabase CLI формат). `backend/api` хэвээр.
