---
title: "Нэр томьёоны толь (EN ↔ MN)"
lang: mn-Cyrl
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-09
next_review: 2027-01-31
---

<!-- Generated from docs/termbase.csv by `node scripts/i18n.mjs glossary`. Do not edit by hand. -->

53 нэр томьёо. Эх: [termbase.csv](https://github.com/Tengis01/Nogoolin/blob/main/docs/termbase.csv). Шийдвэр: translate (орчуулах), transliterate (галиглах), keep (англиар үлдээх). Төлөв: owner батлах хүртэл draft.

| Англи | Монгол | Тодорхойлолт (EN) | Шийдвэр | Төлөв |
|---|---|---|---|---|
| catalog | каталог | Public list of products that guests can browse | transliterate | draft |
| product | бүтээгдэхүүн | One item for sale (`products` table) | translate | draft |
| category | ангилал | Group of products, ordered by `sort_order` | translate | draft |
| published | нийтлэгдсэн | Product status visible in the public catalog and API | translate | draft |
| draft (product) | ноорог | Product status not yet visible to the public (`draft`) | translate | draft |
| publish | нийтлэх | Admin action that makes a draft product public | translate | draft |
| archived (product) | архивласан | Hidden from the public, not deleted | transliterate | draft |
| featured product | онцлох бүтээгдэхүүн | Product highlighted in the catalog (`is_featured`) | translate | draft |
| stock status | нөөцийн төлөв | `in_stock`, `out_of_stock` or `pre_order` | translate | draft |
| product image | бүтээгдэхүүний зураг | JPG, JPEG, PNG or WebP file up to 5 MB (`product_images`) | translate | draft |
| thumbnail | зургийн жижиг хувилбар (thumbnail) | Small preview image in the admin list | translate | draft |
| slug | slug | URL name of a product or category | keep | draft |
| inquiry | хүсэлт | Name, phone and message a guest sends about one product (FR-INQ-002); not an order. Matches the admin UI «Хүсэлтүүд»; the owner will revisit the name with the ordering decision | translate | draft |
| guest | зочин | Visitor without an account (D-16) | translate | draft |
| admin | админ | User who manages catalog, inquiries and orders | transliterate | draft |
| cart | сагс | Guest basket kept in browser local storage | translate | draft |
| order | захиалга | Store-pickup order placed by a guest (D-12) | translate | draft |
| pickup | очиж авах | Guest collects and pays at the store | translate | draft |
| order number | захиалгын дугаар | Order identifier, for example `NG-261108-1234` | translate | draft |
| one-time code (OTP) | нэг удаагийн код (SMS код) | 6-digit SMS code, valid for 5 minutes | translate | draft |
| online ordering (setting) | онлайн захиалга (тохиргоо) | Admin setting `ordering_enabled` | translate | draft |
| delivery | хүргэлт | Shipping to an address; disabled in this release (`delivery_enabled=false`) | translate | draft |
| inbox | ирсэн хүсэлт (inbox) | Admin list of incoming inquiries | translate | draft |
| status: new / contacted / closed | шинэ / холбогдсон / хаагдсан | Inquiry statuses | translate | draft |
| reopen | дахин нээх | Admin action that returns a closed inquiry to contacted | translate | draft |
| intro | интро | 3D introduction on the home page | transliterate | draft |
| endpoint | endpoint | One API route, for example `GET /api/v1/products` | keep | draft |
| HTTP request | HTTP хүсэлт | One call to the API; always write «HTTP хүсэлт» so it is not confused with an inquiry | translate | draft |
| response | хариу | What the API returns for a request | translate | draft |
| access token | access token | Bearer token for protected routes, valid for 15 minutes | keep | draft |
| rate limit | хүсэлтийн хязгаар | Maximum number of HTTP requests per IP address (`RATE_LIMIT_EXCEEDED`) | translate | draft |
| validation error | validation алдаа | Request that does not match the schema (`VALIDATION_ERROR`) | keep | draft |
| environment variable | орчны хувьсагч | Configuration value read from `.env` | translate | draft |
| dependency | dependency | Package installed with `pnpm install` | keep | draft |
| migration | migration | Versioned SQL file in `supabase/migrations/` | keep | draft |
| local stack | локал орчин | Supabase services (Postgres, Auth, Storage, Studio) running in Docker | transliterate | draft |
| prerequisites | урьдчилсан шаардлага | What must be ready before you start | translate | draft |
| repository | репозитори | Git storage for the project's code and docs | transliterate | draft |
| pull request | pull request | Proposed change submitted for review before merge | keep | draft |
| requirement | шаардлага | One testable statement in the SRS | translate | draft |
| front matter | front matter (толгой мэдээлэл) | YAML header of a Markdown page | keep | draft |
| owner | хариуцагч (owner) | Person responsible for a page | translate | draft |
| review cadence | шалгах давтамж | `sprint`, `release` or `frozen` | translate | draft |
| tutorial | tutorial (сургах заавар) | Diátaxis page type for learning | keep | draft |
| how-to guide | заавар (how-to) | Diátaxis page type for solving one task | translate | draft |
| reference | лавлах (reference) | Diátaxis page type for looking things up | translate | draft |
| user manual | хэрэглэгчийн гарын авлага | End-user guide to the main workflows | translate | draft |
| source text | эх | The one file where content changes are made | translate | draft |
| translation | орчуулга | Page with `translation_of` and `source_commit` in its front matter | translate | draft |
| language switcher | хэл сэлгэгч | Header control that opens the same page in the other language | translate | draft |
| machine translation (MT) | машин орчуулга | Draft produced by an AI or MT tool | translate | draft |
| post-editing | post-editing (машин орчуулгыг засах) | Human correction of machine translation (ISO 18587) | keep | draft |
| raw / reviewed / approved | түүхий / шалгасан / батлагдсан | Translation tiers: unedited MT; checked against the termbase; signed off by the owner | translate | draft |
