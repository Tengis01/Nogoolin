---
title: "Documentation Audit Report — Nogoolin"
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
---

# Documentation Audit Report — Nogoolin

- **Audit Date:** 2026-12-07 | **Target Branch / Commit:** `main` (`5906bc1`)
- **Audit Team:** Тэнгис — owner, баримт бичигч, аудитор (ганцаараа). Peer review болон шинэ хүний тест хийгдээгүй; үнэлгээ бүр owner review.
- **Summary Counts:** RED: 5 (бүгд засварлагдсан) | AMBER: 47 | GREEN: 3 | Coverage Gaps: 5
- **Эх:** ICSI438 Week 13 Agile Student Guide (Documentation Maintenance & Upkeep), §3 Phase 1, Template 1.

## 0. Хүрээ ба арга

**Хүрээ.** 54 Markdown (root `README.md`, `apps/mobile/README.md`, `packages/validation-schemas/README.md`, `docs/` доторх 51) ба `docs/api/openapi.yaml`, нийт 55 хуудас. Owner-ийн шийдвэрээр (2026-11-25) хоёр ангилалтай:

- **Active (25):** одоогийн төлөвийг тайлбарлах ёстой хуудас. 4 шалгуураар бүрэн шалгана.
- **Archive (30):** `docs/phase-0/` (19), master plan, `docs/research/` (2), SRS v1.0, M2 requirements, traceability v1.0 ба M2, scope charter, `architecture-traceability.md`, `id-mapping.md`, `quality/code-audit-2026-10-27.md`. Хөнгөн шалгуур: хуудас өөрөө archived/legacy гэдгээ хэлсэн эсэх, одоогийн баримт руу холбоостой эсэх, холбоос ажиллах эсэх. Owner шалгуур хамаарахгүй (`cadence: frozen`).

Хүрээнээс гадуур: `AGENTS.md`, `CLAUDE.md`, `agent-context/` (append-only түүх, agent-ийн заавар), `.agents/`, `.hermes/`, `openspec/` (workflow, demo). Ажиглалт: `AGENTS.md:1` дээр илүүдэл `claud` мөр байна; энэ аудитын RAG-д тооцоогүй.

**Шалгуур (guide §1.2).** Acc = `main`-ийн код ба хүчинтэй шийдвэртэй (D-11, D-16, D-17) нийцэх; Exec = команд, жишээ, холбоос ажиллах; Own = нэртэй owner ба хүчинтэй review огноо; Clar = шинэ хүн далд мэдлэггүйгээр ойлгох. Утга: Pass / Warn / Fail / n-a.

**Ажиллуулсан шалгалт (2026-12-07, `5906bc1`).**

| Шалгалт | Команд | Үр дүн |
| :--- | :--- | :--- |
| Vale | `docker run … jdkato/vale:v3.28.1 --output=line README.md apps/mobile/README.md packages/validation-schemas/README.md docs` | exit 0, alert 0 |
| Дотоод холбоос | `docker run … lycheeverse/lychee:0.24.2 --offline --include-fragments README.md apps/mobile/README.md packages/validation-schemas/README.md 'docs/**/*.md'` | 690 нийт, 554 OK, **0 error**, 136 excluded (гадаад URL, offline) |
| Front matter | YAML front matter болон түлхүүрийг script-ээр уншсан | 54-өөс 6 хуудас front matter-тэй (user-guide 5, `public-api.md`); `owner` / `cadence` / `last_reviewed` / `next_review` **аль ч хуудсанд байхгүй** |
| Route inventory | `backend/api/src/controllers/**` ба `app.ts`-ийн `fastify.get/post/patch/delete` | 25 route |
| Web inventory | `apps/web/src/app/**/page.tsx`, `route.ts` | 14 хуудас + `auth/callback` |
| Validation schemas | `pnpm --filter @nogoolin/validation-schemas type-check` | exit 0 |
| Clean clone | `git clone` + `pnpm install --frozen-lockfile`, дараа нь root script-ууд | install, test (6 pass / 3 skip, Supabase асаагүй), docs exit 0; **type-check, lint, build унасан** (TS2786, [#7](https://github.com/Tengis01/Nogoolin/issues/7); засвар [PR #8](https://github.com/Tengis01/Nogoolin/pull/8) нээлттэй) |

Хязгаар: local Supabase-ийг асаагаагүй (owner DB орчныг судалж байгаа). Иймээс DB, auth шаарддаг команд, tutorial-ийг эхнээс нь дуустал ажиллуулаагүй; ийм Exec-ийг «Warn — шалгаагүй» гэж тэмдэглэв. Гадаад холбоосыг шалгаагүй.

**Owner шалгуур.** Front matter нэг ч хуудсанд байхгүй тул Active хуудас бүрийн Own = Warn. Guide-ийн AMBER тодорхойлолтоор («missing owner/review metadata») энэ аудитад Active хуудас GREEN болохгүй. Front matter нэмэгдэж, Acc/Exec/Clar Pass байгаа хуудсыг дараагийн review-д GREEN болгоно.

## 1. Page-by-Page Audit Matrix

### 1.1 Active

| Doc Path | Owner | Last Reviewed | Checklist (Acc / Exec / Own / Clar) | Rating | Recorded Evidence & Required Action |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `README.md` | — | — | Fail / Fail / Warn / Warn | **RED** | Customer нэвтрэлтийг бүтээгдэхүүний боломж мэт заадаг: «Auth & OAuth Setup» (мөр 81–106, Google/Facebook), `pnpm dev:web` «login/signup/admin» (мөр 77); D-16 (customer account байхгүй)-тай зөрчилтэй. `develop` branch байхгүй (мөр 132; `git branch -r`-д `main` ба feature branch л бий). Mobile dev заавар (мөр 108–117) D-11 frozen-той зөрчилтэй. Getting Started-ийн дараах `type-check`/`build` clean clone дээр унадаг (#7). Env-ийн тайлбарыг archive `phase-0/09` руу заадаг (мөр 41). **Action:** [#10](https://github.com/Tengis01/Nogoolin/issues/10) (`rag:red`) + `docs/fix-readme` PR; PR #8 merge. |
| `apps/mobile/README.md` | — | — | Pass / n-a / Warn / Pass | **AMBER** | D-11 frozen төлөв, root script-ээс хассан нь `package.json`-ийн `--filter '!@nogoolin/mobile'`-тэй таарна. TS2786 `Stack` гэсэн мэдэгдлийг энэ аудитад дахин ажиллуулж баталгаажуулаагүй. **Action:** [#13](https://github.com/Tengis01/Nogoolin/issues/13) front matter (`cadence: frozen`). |
| `packages/validation-schemas/README.md` | — | — | Pass / Pass / Warn / Pass | **AMBER** | `phoneSchema` `^\d{8}$` = `src/common.ts:33`; жагсаасан export бүгд `src/` дотор бий; type-check exit 0. Зөвхөн metadata дутуу. **Action:** [#13](https://github.com/Tengis01/Nogoolin/issues/13) front matter. |
| `docs/README.md` (DOC-00 v1.13) | Тэнгис (бичвэрт) | 2026-11-24 | Warn / Pass / Warn / Warn | **AMBER** | Register-ийн дотоод зөрчил: мөр 157 «API-02 (planned)», мөр 158 «DEV-02 (planned)», мөр 163 «QA-04 … planned хэвээр»; гэтэл хүснэгтэд гурвуулаа draft (мөр 114, 123, 133). Мөр 90, 163 дээр «өмнө нь …» гэсэн бичвэр D-17-той зөрчилтэй. Owner-ийн Active/Archive ангилал тусгагдаагүй: R-01, R-02, ARC-03, REQ-03, QA-05 нь draft гэж бүртгэлтэй. API-01 «legacy (одоогийн contract)» нь өөртэйгөө зөрчилтэй. **Action:** [#14](https://github.com/Tengis01/Nogoolin/issues/14). |
| `docs/api/README.md` | — | — | Warn / Pass / Warn / Warn | **AMBER** | Мөр 12: «W5-д `/cart`, `/inquiries/mine`, `customer_id`-г нийцүүлнэ» гэсэн хуучирсан төлөвлөгөө; D-16-аар эдгээр route хасагдана. **Action:** [#15](https://github.com/Tengis01/Nogoolin/issues/15); D-16-ийн кодын PR-тэй хамт шинэчилнэ. |
| `docs/api/public-api.md` | — | — | Warn / Warn / Warn / Pass | **AMBER** | Admin биш 11 route кодтой таарна (жишээ: `/health` хариу = `health.controller.ts`). `/cart` ×3, `/inquiries/mine` нь одоогийн кодонд байгаа ч D-16-аар хасагдана. Curl жишээг (P3 token) ажиллуулаагүй. **Action:** [#15](https://github.com/Tengis01/Nogoolin/issues/15); D-16 route хасах PR-д энэ хуудсыг заавал шинэчилнэ (код + баримт нэг PR-д). |
| `docs/api/openapi.yaml` | — | — | Fail / n-a / Warn / Pass | **AMBER** | 25 route-ээс 5 operation (`info.title`: «Seminar 5 slice»); 20 нь байхгүй. `/inquiries/mine` (D-16) орсон. Хуудас өөрөө «slice» гэж хэлдэг, register-т draft тул core flow-г буруу заахгүй гэж үзэж RED биш AMBER. **Action:** [#15](https://github.com/Tengis01/Nogoolin/issues/15); coverage gap G-1. |
| `docs/architecture/README.md` | — | — | Pass / Pass / Warn / Warn | **AMBER** | Мөр 3-т archive `architecture-traceability.md`-г archived гэлгүйгээр «20-row architecture traceability» гэж холбоно. **Action:** [#16](https://github.com/Tengis01/Nogoolin/issues/16). |
| `docs/architecture/adr/adr-003-fastify.md` | Тэнгис (decision owner) | — | Pass / n-a / Warn / Pass | **AMBER** | Шийдвэр (Fastify) нь `backend/api`-тай таарна. Context-д «web, admin, mobile» гэж бий; ADR нь тухайн үеийн бичлэг тул зөрчил биш. Review огноо байхгүй. **Action:** [#13](https://github.com/Tengis01/Nogoolin/issues/13) front matter. |
| `docs/architecture/adr/adr-005-supabase.md` | Тэнгис | — | Pass / n-a / Warn / Pass | **AMBER** | Supabase сонголт хүчинтэй (ADR-011 local-first). Context-д `cart` өгөгдөл дурдсан (мөр 11). **Action:** [#13](https://github.com/Tengis01/Nogoolin/issues/13) front matter. |
| `docs/architecture/adr/adr-007-layered-monolith.md` | Тэнгис | — | Pass / n-a / Warn / Pass | **AMBER** | Controller → Service → Repository бүтэц кодтой таарна. Мөр 11-д wishlist-ийг domain гэж нэрлэсэн. **Action:** [#13](https://github.com/Tengis01/Nogoolin/issues/13) front matter. |
| `docs/architecture/adr/m4-if-01-rest-interface.md` | Тэнгис | — | Warn / n-a / Warn / Pass | **AMBER** | Мөр 26: «Wishlist `/cart` …» гэж одоогийн interface гэж бичсэн; мөр 33-ын W5 төлөвлөгөө хуучирсан. **Action:** [#16](https://github.com/Tengis01/Nogoolin/issues/16). |
| `docs/architecture/arc42-nogoolin.md` (ARC-01 v0.2) | Тэнгис (бичвэрт) | 2026-11-15 | Fail / Pass / Warn / Fail | **RED** | Мөр 22, 115: wishlist, profile-ийг web-ийн хүрээ гэж бичсэн; мөр 116: mobile-ийг идэвхтэй container гэж бичсэн (D-11 frozen); мөр 76: «Web/mobile Supabase Auth session» (D-16). Wishlist 13, OAuth 3 удаа. Мөр 5-ын «Өмнөх (v0.1)» D-17-той зөрчилтэй. **Action:** [#11](https://github.com/Tengis01/Nogoolin/issues/11) (`rag:red`) + `docs/fix-arc42` PR. |
| `docs/architecture/sdd-template.md` (ARC-04 v0.2) | Тэнгис | 2026-09-21 | Pass / n-a / Warn / Pass | **AMBER** | M2 загвар, approved; агуулга нь загвар учир кодтой зөрөхгүй. **Action:** [#13](https://github.com/Tengis01/Nogoolin/issues/13) front matter (`cadence: release`). |
| `docs/diagrams/README.md` (ARC-07) | — | 2026-11-24 | Warn / Warn / Warn / Pass | **AMBER** | Canonical 5 диаграм, frozen жагсаалт тодорхой. Эх диаграмд D-16-аас өмнөх Customer, OAuth, `customer_id` бий (`c4-context.puml:6,12`, `c4-container.puml:6,16,20`, `sequence-inquiry.mmd:4,15`; [#16](https://github.com/Tengis01/Nogoolin/issues/16)-д нэмсэн). Кодтой тулгалт нь `885e591`; `5906bc1` хүртэл schema өөрчлөгдөөгүй эсэхийг энэ аудитад шалгаагүй. `render.sh`-ийг ажиллуулаагүй. **Action:** [#13](https://github.com/Tengis01/Nogoolin/issues/13) front matter; дараагийн review-д `render.sh`. |
| `docs/project/project-goals.md` (PRJ-01 v0.3) | Тэнгис | 2026-10-30 | Fail / n-a / Warn / Fail | **RED** | Мөр 15: «inquiry/wishlist API болон web хийгдсэн» (2026-10-18-ны төлөв). Мөр 100-аас «Өмнөх (v0.2)» блок, мөр 5-ын түүх нь D-17-той зөрчилтэй. Wishlist/signup-ийг D-16-аас өмнөх утгаар бичсэн. **Action:** [#12](https://github.com/Tengis01/Nogoolin/issues/12) (`rag:red`) + `docs/fix-project-goals` PR. |
| `docs/project/roadmap.md` (PRJ-02 v0.3) | Тэнгис | 2026-10-30 | Warn / n-a / Warn / Warn | **AMBER** | Мөр 88: «auth (email, Google)», мөр 96: «wishlist, profile, inquiry түүх (web)» хийгдсэн гэж бичсэн; одоогийн кодоор зөв, гэхдээ D-16-аар хасагдах ажлыг ялгаагүй. Төлөвийн огноо 2026-10-18. **Action:** [#16](https://github.com/Tengis01/Nogoolin/issues/16). |
| `docs/requirements/srs-template.md` (REQ-08 v0.2) | Тэнгис | 2026-09-21 | Warn / n-a / Warn / Pass | **AMBER** | Мөр 15, 17-д wishlist-ийг эхлэх хүрээ, нэр томьёо болгон бичсэн. **Action:** [#13](https://github.com/Tengis01/Nogoolin/issues/13) front matter; загварын жишээг D-16-тай нийцүүлэх ([#16](https://github.com/Tengis01/Nogoolin/issues/16)). |
| `docs/requirements/srs-v2.md` (REQ-01 v2.7) | Тэнгис (бичвэрт) | 2026-11-08 | Fail / n-a / Warn / Fail | **RED** | D-16-аас өмнөх хувилбар: FR-AUTH-120 Google OAuth (мөр 261) хүчинтэй шаардлага хэвээр; wishlist 47, OAuth/Google 27, profile 27, signup 14 удаа. D-17-той зөрчил: «Өмнөх (v» 79, Won't 77 удаа. Git tag `srs-v2.7` хараахан байхгүй. **Action:** [#9](https://github.com/Tengis01/Nogoolin/issues/9) (`rag:red`); tag `srs-v2.7`, дараа нь `docs/fix-srs-v2.8` PR (D-16/D-17 цэвэрлэгээ). |
| `docs/requirements/traceability-v2.md` (REQ-02 v2.7) | Тэнгис (бичвэрт) | 2026-11-08 | Fail / n-a / Warn / Warn | **RED** | Won't 33 мөр (жишээ: мөр 62–63 FR-WISH-110/120), legacy 6. SRS v2.8-тай хамт шинэчлэх ёстой. **Action:** SRS-тэй нэг issue [#9](https://github.com/Tengis01/Nogoolin/issues/9) ба PR. |
| `docs/user-guide/README.md` | — | — | Pass / n-a / Warn / Pass | **AMBER** | Front matter нь `title`, `type`; «төлөвлөсөн урсгал» гэж үнэнээр хэлдэг. **Action:** [#13](https://github.com/Tengis01/Nogoolin/issues/13) front matter. |
| `docs/user-guide/how-to/add-product-images.md` | — | — | Pass / Warn / Warn / Pass | **AMBER** | `status: planned`; admin media route (`POST/PATCH/DELETE /admin/products/:id/images…`) кодонд бий. Урсгалыг ажиллуулаагүй (Supabase). **Action:** [#17](https://github.com/Tengis01/Nogoolin/issues/17). |
| `docs/user-guide/how-to/handle-inquiry.md` | — | — | Pass / Warn / Warn / Pass | **AMBER** | `status: planned`; `GET /admin/inquiries`, `PATCH …/status` кодонд бий. Ажиллуулаагүй. **Action:** [#17](https://github.com/Tengis01/Nogoolin/issues/17). |
| `docs/user-guide/how-to/publish-product.md` | — | — | Pass / Warn / Warn / Pass | **AMBER** | `status: planned`; `PATCH /admin/products/:id` бий. Ажиллуулаагүй. **Action:** [#17](https://github.com/Tengis01/Nogoolin/issues/17). |
| `docs/user-guide/tutorials/first-inquiry.md` | — | — | Pass / Warn / Warn / Pass | **AMBER** | `status: planned`; «эхнээс нь дуустал ажиллуулж шалгаагүй» гэж өөрөө хэлдэг. `supabase start` шаардана; энэ аудитад ажиллуулаагүй. **Action:** [#17](https://github.com/Tengis01/Nogoolin/issues/17); DB орчны шийдвэрийн дараа clean clone walkthrough. |

### 1.2 Archive (хөнгөн шалгуур: тэмдэглэгээ / одоогийн баримт руу холбоос / холбоос ажиллах)

Тэмдэглэгээ ба холбоосыг хуудасны эхний 12–15 мөрөөс шалгасан. Дотоод холбоос бүгд lychee-ээр 0 error. Owner = n-a (frozen).

| Doc Path | Тэмдэглэгээ / Холбоос / Links | Rating | Recorded Evidence & Required Action |
| :--- | :--- | :--- | :--- |
| `docs/phase-0/10-roadmap.md`, `10-roadmap_mn.md` | Pass / Pass / Pass | **GREEN** (2) | «Legacy», «Superseded» ба [roadmap v2](project/roadmap.md) руу холбоостой. `cadence: frozen` front matter нэмнэ. |
| `docs/requirements/id-mapping.md` | Pass / Pass / Pass | **GREEN** | «Хуучин» ба `srs-v2.md` руу холбоостой. Register-т draft гэж бүртгэгдсэн тул register-ийг шинэчилнэ (DOC-00 issue). |
| `docs/phase-0/README.md` | Pass / Fail / Pass | **AMBER** | «Хуучин» гэсэн ч одоогийн баримт (register, SRS v2) руу холбоосгүй. |
| `docs/requirements/traceability-matrix.md`, `docs/quality/code-audit-2026-10-27.md` | Pass / Fail / Pass | **AMBER** (2) | «хуучин» гэсэн ч орлосон баримт руу холбоосгүй. Code audit register-т QA-05 draft. |
| `docs/phase-0/` 01–05, 07–09 (EN/MN, 16 файл) | Fail / Fail / Pass | **AMBER** (16) | Хуудас дээр legacy тэмдэглэгээ байхгүй; зөвхөн register тэмдэглэдэг. Холбоосоор шууд орсон уншигч хүчинтэй мэт уншина (жишээ: `09-deployment.md` `develop` branch, OAuth 32 удаа). |
| `docs/premium_religious_product_platform_master_plan.md` | Fail / Fail / Pass | **AMBER** | Тэмдэглэгээгүй (register-т PRJ-04 legacy). |
| `docs/research/R-01-ebarimt-vat-privacy.md`, `R-02-related-work.md` | Fail / Fail / Pass | **AMBER** (2) | Register-т draft v0.1; owner Archive гэж ангилсан. Ангиллыг хуудас ба register-т тусгана. |
| `docs/requirements/srs-v1.0.md`, `requirements.md`, `traceability-matrix-v1.0.md`, `scope-charter.md` | Fail / Fail / Pass | **AMBER** (4) | Хуудас дээр тэмдэглэгээгүй (register-т legacy). |
| `docs/architecture/architecture-traceability.md` | Fail / Fail / Pass | **AMBER** | v1 ID ашигладаг; тэмдэглэгээгүй, register-т ARC-03 draft, architecture README-ээс archived гэлгүй холбогддог. |

Archive-ийн 27 AMBER-ийг нэг issue-д нэгтгэсэн ([#18](https://github.com/Tengis01/Nogoolin/issues/18)): хуудас бүрийн эхэнд нэг мөр «Archived — одоогийн эх: …» ба front matter (`status: archived`, `cadence: frozen`).

**Active болгох нэр дэвшигч (owner шийднэ).** Owner-ийн дүрэм: phase-0 дотор одоо хүчинтэй цорын ганц эх болж буй файл байвал Active болгоно. Хоёр нэр дэвшигч байна:

- `phase-0/09-deployment.md`: env хувьсагчийн тайлбарыг root README энд заадаг (мөр 41), OPS-02 runbook байхгүй.
- `phase-0/08-security.md` §11: нууц утгын дүрмийг README (мөр 133) ба validation-schemas README (§7.1) иш татдаг.

Санал: эдгээрийг Active болгохын оронд README fix PR-д хэрэгтэй хэсгийг нь шилжүүлж, coverage gap G-3/G-4-ийг хаах.

## 2. System Coverage Gaps (Features / Endpoints with Zero Docs)

| ID | Gap | Байршил | Rating | Action |
| :--- | :--- | :--- | :--- | :--- |
| G-1 | Admin API-ийн 12 route reference-гүй: categories ×4, products ×4, product images ×3, `/admin/ping` (`/admin/inquiries` ×2 нь `openapi.yaml`-д бий) | `backend/api/src/controllers/admin/*.ts`, `app.ts:153` | **AMBER** | `openapi.yaml`-ийг бүх route-ээр өргөтгөх ([#15](https://github.com/Tengis01/Nogoolin/issues/15), API-02). Admin UI л хэрэглэгч тул RED биш. |
| G-2 | `packages/shared-types`-д README байхгүй | `packages/shared-types/` | **AMBER** | Package README (validation-schemas README-ийн хэлбэрээр), [#19](https://github.com/Tengis01/Nogoolin/issues/19). |
| G-3 | CI/deploy workflow-ийн баримт ба runbook байхгүй (OPS-02 planned) | `.github/workflows/{api-deploy,web-deploy,mobile-build}.yml` | **AMBER** | Runbook (PH7), [#19](https://github.com/Tengis01/Nogoolin/issues/19). |
| G-4 | Хөгжүүлэгчийн setup / env хувьсагчийн одоогийн reference байхгүй (DEV-03 planned); root script (`build`, `lint`, `type-check`, `test`, `docs`)-ийг README-д жагсаагаагүй | root `package.json`, README | **AMBER** | README fix PR-д root script-ийг нэмнэ; DEV-03, [#19](https://github.com/Tengis01/Nogoolin/issues/19). |
| G-5 | Admin ангилал удирдах how-to байхгүй | `apps/web/src/app/admin/categories/page.tsx` | **AMBER** | [#17](https://github.com/Tengis01/Nogoolin/issues/17). |

Бусад нь хамрагдсан: admin биш 11 route (`public-api.md`), inquiry/product/media admin урсгал (user-guide), validation schemas, диаграм (ARC-07), архитектур (ARC-01/02).

## 3. RED засварын төлөв (2026-12-07)

| RED | Issue | PR | Төлөв |
| :--- | :--- | :--- | :--- |
| Root `README.md` | [#10](https://github.com/Tengis01/Nogoolin/issues/10) | [#20](https://github.com/Tengis01/Nogoolin/pull/20) | Merged (owner review) |
| `project-goals.md` | [#12](https://github.com/Tengis01/Nogoolin/issues/12) | [#21](https://github.com/Tengis01/Nogoolin/pull/21) | Merged (owner review) |
| `arc42-nogoolin.md` | [#11](https://github.com/Tengis01/Nogoolin/issues/11) | [#22](https://github.com/Tengis01/Nogoolin/pull/22) | Merged (owner review) |
| `srs-v2.md`, `traceability-v2.md` | [#9](https://github.com/Tengis01/Nogoolin/issues/9) | [#23](https://github.com/Tengis01/Nogoolin/pull/23) | Merged (owner review) |

Front matter ба freshness шалгалт: [PR #25](https://github.com/Tengis01/Nogoolin/pull/25) (19 хуудас + `openapi.yaml`, `scripts/docs-freshness.mjs`, `.github/workflows/docs-freshness.yml`), SRS/traceability-ийнх PR #23-т.

Clean clone (`git clone` + `pnpm install --frozen-lockfile`, main `91905ed`, PR #8-ийн дараа): install, type-check, lint, test (API 9; Supabase асаагүй), build, docs бүгд exit 0 ([#7](https://github.com/Tengis01/Nogoolin/issues/7) хаагдсан).

### AMBER-ийн явц (2026-12-07)

| AMBER | Issue | PR | Төлөв |
| :--- | :--- | :--- | :--- |
| Front matter, CODEOWNERS | [#13](https://github.com/Tengis01/Nogoolin/issues/13) | #24, #25 | Merged |
| Register DOC-00 | [#14](https://github.com/Tengis01/Nogoolin/issues/14) | [#26](https://github.com/Tengis01/Nogoolin/pull/26) | Draft |
| Archive 30 хуудас | [#18](https://github.com/Tengis01/Nogoolin/issues/18) | [#26](https://github.com/Tengis01/Nogoolin/pull/26) | Draft |
| D-16 үгчлэл, ARC-07 диаграм | [#16](https://github.com/Tengis01/Nogoolin/issues/16) | [#27](https://github.com/Tengis01/Nogoolin/pull/27) | Draft |
| API reference, user guide, coverage gap | #15, #17, #19 | — | Дараагийн sprint (D-16 кодын хасалт, DB орчны шийдвэрээс хамаарна) |

## 4. 5-Whys: хамгийн муу RED (SRS v2.7)

Асуудал: шаардлагын үндсэн эх (SRS v2.7) нь owner D-16-аар хассан customer нэвтрэлт, OAuth, wishlist-ийг хүчинтэй шаардлага гэж харуулсаар байсан.

1. **Яагаад SRS буруу байсан бэ?** D-16 (хэрэглэгчийн бүртгэл байхгүй) гарсны дараа SRS шинэчлэгдээгүй.
2. **Яагаад шинэчлэгдээгүй вэ?** D-16-ийг PR #5-аар DECISIONS.md ба AGENTS.md-д бичсэн; нөлөөлөх баримтыг TASKS.md-д «дараа хийх» гэж үлдээсэн.
3. **Яагаад тэр PR-д баримт хамт ороогүй вэ?** PR-ийн DoD нь шийдвэр эсвэл код өөрчлөгдөхөд холбогдох баримтыг ижил PR-д шинэчлэхийг шаарддаггүй байсан.
4. **Яагаад хуучирсныг хэн ч анзаараагүй вэ?** Хуудас бүрт owner, `next_review` огноо байгаагүй; CI зөвхөн Vale ба холбоос шалгадаг, огноо шалгадаггүй.
5. **Яагаад тийм байсан бэ?** Баримтын шинэлэг байдал хэмжигдэхүйц биш байсан: freshness metric, stale-date шалгалт, CODEOWNERS байгаагүй.

**Процессын шалтгаан:** шийдвэр ба код баримтгүйгээр merge хийгдэж болдог, хуучирсныг илрүүлэх дохио байхгүй. Хувь хүний алдаа биш.
**Арга хэмжээ:** [review-guidelines](review-guidelines.md) §4 DoD (код + баримт нэг PR-д), front matter ба CODEOWNERS ([#13](https://github.com/Tengis01/Nogoolin/issues/13)), CI-ийн stale-date шалгалт ([PR #25](https://github.com/Tengis01/Nogoolin/pull/25)).

## 5. Freshness metric

| Metric | Зорилт | Audit (2026-12-07) | PR #23–#25 merge-ийн дараа |
| :--- | :--- | :--- | :--- |
| Open Red Items | 0 | 5 | 0 (#9–#12 хаагдсан) |
| Cadence Coverage | ≥ 90% | 0 / 25 Active (0%) | 28 / 28 Active (100%) |

Cadence Coverage-ийг `node scripts/docs-freshness.mjs` тоолно: front matter бүрэн, `next_review` өнгөрөөгүй Active хуудас / Active хуудас (Archive ба `cadence: frozen` тооцохгүй). Гурван PR-ийг локалд нэгтгэж ажиллуулахад 28/28, exit 0; `--strict` exit 0. Улаан demo: `--today=2027-01-01` → 12 хуудасны `next_review` хэтэрсэн, exit 1. GitHub workflow нь doc PR бүр болон долоо хоног бүр ажиллана; PR #25 дээр анх ажиллаж success (run 47838294549).
