---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-14
next_review: 2027-01-31
---

# ADR-011 — Local-first DB: Supabase CLI local stack

- **Status:** Accepted
- **Date:** 2026-07-16
- **Decision owner:** Тэнгис
- **Эх:** [decision log](../../../agent-context/DECISIONS.md)

> Энэ бичлэгийг [decision log](../../../agent-context/DECISIONS.md)-ийн мөрөөс 2026-12-14-нд үүсгэв. Мөрөнд бичигдсэнээс өөр сонголт, харьцуулалт нэмээгүй; дэлгэрэнгүй харьцуулалт хийгдээгүй.

## Context

RLS ба auth-ийг cloud project, credential үүсгэхээс өмнө туршиж чадах ёстой.

## Decision

Phase 6 хүртэл Supabase CLI local stack (`supabase start`) ашиглана. Migration `supabase/migrations/`-д (CLI формат); ADR-009-ийн `database/migrations/` төлөвлөгөөг сольсон.

## Үндэслэл

RLS + auth-ийг offline бүрэн шалгана; Phase 6-аас өмнө cloud project, credential байхгүй (owner-ийн заавар). CLI өөрийн хавтасны бүтэц шаарддаг.

## Дараах шийдвэр, үр дагавар

- Хэрэгжүүлэх үед applied migration-ийг засахгүй; шинэ migration нэмнэ (AGENTS.md).
- C4 (US-1, US-2): Supabase нь гадаад систем биш, Nogoolin-ий container.
