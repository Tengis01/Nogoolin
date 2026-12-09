---
title: "Нэр томьёоны толь (EN ↔ MN)"
lang: mn-Cyrl
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-09
next_review: 2027-01-31
---

# Нэр томьёоны толь (EN ↔ MN)

**Doc ID:** DOC-02 · **Хувилбар:** v1.0 draft · **Огноо:** 2026-12-09 · **Owner:** Тэнгис

Орчуулгын зөрүүнээс сэргийлэхийн тулд нэг нэр томьёог нэг л хэлбэрээр бичнэ. Хэрэглэх журам нь [орчуулгын дүрэм (DOC-03)](translation-guide.md)-д байна. Код, API-ийн нэр (`ordering_enabled`, `/api/v1/inquiries`) орчуулагдахгүй.

## A. Бүтээгдэхүүн ба хэрэглэгчийн урсгал

| English | Монгол (UI / баримт) | Тайлбар |
|---|---|---|
| Catalog | Каталог | Нийтэд харагдах бүтээгдэхүүний жагсаалт |
| Product | Бүтээгдэхүүн | Нэг бараа (`products`) |
| Category | Ангилал | Бүтээгдэхүүний бүлэг |
| Published | Нийтлэгдсэн | Нийтэд харагдах төлөв |
| Draft (product) | Ноорог | Нийтлэгдээгүй төлөв; admin UI-ийн шүүлтүүр (`draft`) |
| Publish (action) | Нийтлэх | Admin UI-ийн товч |
| Archived (product) | Архивласан | Нийтээс нуусан, устгаагүй |
| Featured product | Онцлох бүтээгдэхүүн | `is_featured` |
| Stock status | Нөөцийн төлөв | `in_stock` / `out_of_stock` / `pre_order` |
| Product image | Бүтээгдэхүүний зураг | `product_images`; JPG, JPEG, PNG, WebP, ≤ 5 MB |
| Thumbnail | Зургийн жижиг хувилбар (thumbnail) | Admin жагсаалт дахь бяцхан зураг |
| Slug | Slug (URL нэр) | Бүтээгдэхүүн, ангиллын URL-д орох нэр |
| Inquiry | Асуулга; UI товч «Асуулт асуух» | Нэр, утас, зурвастай асуулт; захиалга биш. **Нээлттэй:** admin UI ба user guide «хүсэлт» гэж бичдэг ([DOC-03 §7](translation-guide.md#7-нээлттэй-асуулт)) |
| Guest | Зочин | Нэвтрээгүй хүн; бүртгэлгүй (D-16) |
| Admin | Админ | Каталог, асуулга, захиалга удирдах эрхтэй |
| Cart | Сагс | Browser-ийн local storage дахь зочны сагс |
| Order | Захиалга | Дэлгүүрээс очиж авах захиалга |
| Pickup | Очиж авах | Дэлгүүрээс өөрөө авч, тэнд төлөх |
| Order number | Захиалгын дугаар | Жишээ `NG-261108-1234` |
| One-time code (OTP) | Нэг удаагийн код (SMS код) | 6 оронтой, 5 минут |
| Online ordering (setting) | Онлайн захиалга (тохиргоо) | `ordering_enabled` |
| Delivery | Хүргэлт | Энэ release-д идэвхгүй (`delivery_enabled=false`) |
| Inbox | Ирсэн асуулга (inbox) | Admin-ы асуулгын жагсаалт |
| Status: new / contacted / closed | Шинэ / Холбогдсон / Хаагдсан | Асуулгын төлөв |
| Reopen (action) | Дахин нээх | Хаагдсан асуулгыг «Холбогдсон» болгоно |
| Intro | Интро | Нүүрний 3D танилцуулга |

## B. API ба хөгжүүлэлт

| English | Монгол (баримт) | Тайлбар |
|---|---|---|
| Endpoint / route | Endpoint / route | Орчуулахгүй; `GET /api/v1/products` |
| Request (HTTP) | Хүсэлт (HTTP request) | «Inquiry»-тэй андуурахгүйн тулд эхний удаа «HTTP» гэж тодотгоно |
| Response | Хариу | HTTP хариу, body |
| Access token | Access token | 15 минутын хугацаатай; орчуулахгүй |
| Rate limit | Хүсэлтийн хязгаар | `RATE_LIMIT_EXCEEDED` (429) |
| Validation error | Validation алдаа | `VALIDATION_ERROR` (400) |
| Environment variable | Орчны хувьсагч | `.env`-ийн утга |
| Dependency | Dependency | `pnpm install`-ээр суулгах сан |
| Migration | Migration | `supabase/migrations/` дахь SQL |
| Local stack | Локал орчин | Docker дээрх Supabase (Postgres, Auth, Storage, Studio) |
| Prerequisites | Урьдчилсан шаардлага | Эхлэхээс өмнө бэлэн байх зүйлс |

## C. Баримт ба орчуулга

| English | Монгол | Тайлбар |
|---|---|---|
| Requirement | Шаардлага | SRS-ийн нэг шалгаж болох өгүүлбэр |
| Front matter | Front matter (толгой мэдээлэл) | Markdown-ийн YAML толгой |
| Owner | Хариуцагч (owner) | Хуудсыг хариуцах хүн |
| Review cadence | Шалгах давтамж | `sprint` / `release` / `frozen` |
| Tutorial | Tutorial (сургах заавар) | Diátaxis: суралцах |
| How-to guide | Заавар (how-to) | Diátaxis: тодорхой асуудал шийдэх |
| Reference | Лавлах (reference) | Diátaxis: хайж олох |
| Source text | Эх | Source of truth; агуулга зөвхөн эхэд өөрчлөгдөнө |
| Translation | Орчуулга | `translation_of`, `source_commit`-тэй хуудас |
| Language tag | Хэлний шошго | BCP 47: `en`, `mn-Cyrl` |
| Post-editing | Post-editing (машин орчуулгыг засах) | ISO 18587; AI ноорогийг хүн засна |
| Check (ISO 17100) | Өөрөө шалгах | Орчуулагч өөрийн орчуулгыг шалгана |
| Revision (ISO 17100) | Хянан засварлах (revision) | Өөр хүн эх ↔ орчуулгыг хоёр хэлээр харьцуулна |

## Орчуулахгүй

Код, command, path, route, field, алдааны `code`, env хувьсагч, FR-/NFR-/D-/UC-/ADR- ID, commit hash, бүтээгдэхүүн ба хэрэгслийн нэр (Nogoolin, Supabase, Next.js, Fastify, Docker, pnpm).

## Өөрчлөлтийн түүх

| Хувилбар | Огноо | Өөрчлөлт |
|---|---|---|
| v1.0 | 2026-12-09 | ICSI438 Sem14: 22 → 50 нэр томьёо, A/B/C бүлэг, «Орчуулахгүй» жагсаалт, DOC-03 руу холбоос. Inquiry-ийн нэрийн зөрүүг «Нээлттэй» гэж тэмдэглэсэн; v0.1-ийн 22 мөрийн утгыг өөрчлөөгүй. |
| v0.1 | 2026-12-07 | Sem13: W14-ийн бэлтгэл, 22 нэр томьёо. |
