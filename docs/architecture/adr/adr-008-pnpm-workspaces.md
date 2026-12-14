---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-14
next_review: 2027-01-31
---

# ADR-008 — pnpm workspaces, Node 20+

- **Status:** Accepted
- **Date:** 2026-07 (Phase 0)
- **Decision owner:** Тэнгис
- **Эх:** [decision log](../../../agent-context/DECISIONS.md)

> Энэ бичлэгийг [decision log](../../../agent-context/DECISIONS.md)-ийн мөрөөс 2026-12-14-нд үүсгэв. Мөрөнд бичигдсэнээс өөр сонголт, харьцуулалт нэмээгүй; дэлгэрэнгүй харьцуулалт хийгдээгүй.

## Context

Web, API, mobile, shared package-уудыг нэг repo-д удирдах хэрэгтэй.

## Decision

**pnpm workspaces**, Node 20+.

## Үндэслэл

Web/api/mobile/packages хооронд хурдан, дискэнд хэмнэлттэй workspace resolution.

## Дараах шийдвэр, үр дагавар

- Хувилбарыг `package.json` ба lock файлаас шалгана.
