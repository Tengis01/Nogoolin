---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-14
next_review: 2027-01-31
---

# ADR-010 — Mobile EAS build-ийг гараар ажиллуулах

- **Status:** Dormant (D-11, 2026-10-30)
- **Date:** 2026-07-16
- **Decision owner:** Тэнгис
- **Эх:** [decision log](../../../agent-context/DECISIONS.md)

> Энэ бичлэгийг [decision log](../../../agent-context/DECISIONS.md)-ийн мөрөөс 2026-12-14-нд үүсгэв. Мөрөнд бичигдсэнээс өөр сонголт, харьцуулалт нэмээгүй; дэлгэрэнгүй харьцуулалт хийгдээгүй.

## Context

EAS build бүр төлбөртэй квот зарцуулдаг.

## Decision

Mobile EAS build-ийг push бүрд биш, `workflow_dispatch`-аар гараар ажиллуулна. Lint/typecheck PR бүр дээр хэвээр.

## Үндэслэл

Квот хэмнэх. docs/phase-0/09 §8.5-аас зөрүүтэй; owner баталсан.

## Дараах шийдвэр, үр дагавар

- D-11 (2026-10-30): native mobile хойшлогдсон тул mobile build хийхгүй.
