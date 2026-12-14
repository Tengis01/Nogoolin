---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-14
next_review: 2027-01-31
---

# ADR-006 — Web-д Next.js-ийг Vite/SPA-аас сонгох

- **Status:** Accepted
- **Date:** 2026-07 (Phase 0)
- **Decision owner:** Тэнгис
- **Эх:** [decision log](../../../agent-context/DECISIONS.md)

> Энэ бичлэгийг [decision log](../../../agent-context/DECISIONS.md)-ийн мөрөөс 2026-12-14-нд үүсгэв. Мөрөнд бичигдсэнээс өөр сонголт, харьцуулалт нэмээгүй; дэлгэрэнгүй харьцуулалт хийгдээгүй.

## Context

Нийтийн каталог хайлтын системд сайн индекслэгдэх ёстой; admin хэсэг мөн хэрэгтэй.

## Decision

Web-ийг **Next.js** (App Router)-ээр хийнэ.

## Үндэслэл

SSR/SSG нь SEO-ийн хатуу шаардлага (Phase 0 NFR-SEO-007; SRS v2 NFR-SEO-310). Vercel-д шууд deploy. Нэг app каталог ба `/admin`-ийг хоёуланг нь үйлчилнэ.

## Considered options

- Сонголт: Next.js ба Vite/SPA.

## Дараах шийдвэр, үр дагавар

- D-11 (2026-10-30): PWA нь энэ Next.js app дээр (`apps/web`) хийгдэнэ.
