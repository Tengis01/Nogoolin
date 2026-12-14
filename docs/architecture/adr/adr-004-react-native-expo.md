---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-14
next_review: 2027-01-31
---

# ADR-004 — Mobile-д React Native + Expo-г Flutter-ээс сонгох

- **Status:** Accepted, хойшлогдсон (D-11, 2026-10-30)
- **Date:** 2026-07 (v1.4.0)
- **Decision owner:** Тэнгис
- **Эх:** [decision log](../../../agent-context/DECISIONS.md)

> Энэ бичлэгийг [decision log](../../../agent-context/DECISIONS.md)-ийн мөрөөс 2026-12-14-нд үүсгэв. Мөрөнд бичигдсэнээс өөр сонголт, харьцуулалт нэмээгүй; дэлгэрэнгүй харьцуулалт хийгдээгүй.

## Context

Native mobile app-ийн технологи сонгох шаардлагатай байсан.

## Decision

**React Native + Expo** (prebuild/CNG + dev client; Expo Go биш — Rive болон native Google Sign-In native module шаарддаг).

## Үндэслэл

Бүх stack TypeScript-ээр нэгдэнэ. Rive-ийн албан ёсны RN Nitro runtime гарснаар Flutter-ийн гол давуу тал алга болсон.

## Considered options

- Сонголт: React Native + Expo ба Flutter.

## Дараах шийдвэр, үр дагавар

- **D-11 (2026-10-30):** энэ хувилбарт native mobile хийхгүй, PWA. `apps/mobile` frozen. ADR-004 нь ирээдүйн native mobile-ийн сонголт хэвээр.
- D-16 (2026-11-25): хэрэглэгчийн бүртгэл байхгүй тул Google Sign-In хэрэггүй болсон.
