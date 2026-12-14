---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-14
next_review: 2027-01-31
---

# ADR — архитектурын шийдвэрүүд

Nogoolin-ий бүх ADR (ADR-001…012). Шийдвэр бүрийн товч мөр, огноо, одоогийн статус нь [decision log](../../../agent-context/DECISIONS.md)-д бас бий; энд бичлэг бүрийн файл байна.

| ID | Шийдвэр | Огноо | Status |
|---|---|---|---|
| [ADR-001](adr-001-meshy-3d.md) | 3D загварыг Meshy AI-аар | 2026-06 | Superseded for products (D-09) |
| [ADR-002](adr-002-delivery-toggle.md) | Хүргэлт schema/API-д, `delivery_enabled=false` | 2026-06 | Accepted |
| [ADR-003](adr-003-fastify.md) | Fastify-г Express-ээс | 2026-06 | Accepted |
| [ADR-004](adr-004-react-native-expo.md) | React Native + Expo-г Flutter-ээс | 2026-07 | Accepted, хойшлогдсон (D-11) |
| [ADR-005](adr-005-supabase.md) | Supabase-г Firebase/self-hosted-оос | 2026-07 | Accepted |
| [ADR-006](adr-006-nextjs.md) | Next.js-ийг Vite/SPA-аас | 2026-07 | Accepted |
| [ADR-007](adr-007-layered-monolith.md) | Layered Monolith-ийг microservices-ээс | 2026-07 | Accepted |
| [ADR-008](adr-008-pnpm-workspaces.md) | pnpm workspaces, Node 20+ | 2026-07 | Accepted |
| [ADR-009](adr-009-monorepo-layout.md) | Monorepo: `backend/api` | 2026-07-15 | Accepted; migration-ийг ADR-011 сольсон |
| [ADR-010](adr-010-eas-manual-builds.md) | EAS build гараар | 2026-07-16 | Dormant (D-11) |
| [ADR-011](adr-011-local-first-db.md) | Local-first DB (Supabase CLI) | 2026-07-16 | Accepted |
| [ADR-012](adr-012-inquiry-phone-validation.md) | Хүсэлтийн утас: яг 8 цифр | 2026-11-03 | Accepted (A) |

- ADR-003, 005, 007 нь ICSI438 Sem4-д MADR хэлбэрээр дэлгэрэнгүй бичигдсэн. ADR-012 нь Sem9-ээс хуулсан. Бусад нь decision log-ийн мөрөөс үүсгэсэн товч бичлэг.
- ADR нь шийдвэр гарсан үеийн бичлэг. Дараа гарсан өөрчлөлтийг (D-xx) Status болон «Дараах шийдвэр» хэсэгт заана.
- Шинэ шийдвэр: `adr-NNN-нэр.md` нэмж, энэ хүснэгт болон decision log-д мөр нэмнэ.

## ADR биш бичлэг

| Бичлэг | Агуулга |
|---|---|
| [M4-IF-01](m4-if-01-rest-interface.md) | REST interface ба shared Zod validation contract (Sem4 interface record) |
