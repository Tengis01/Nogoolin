---
lang: mn-Cyrl
translation_of: README.md
source_commit: 8162c38f0a816d3d38c39bd6764116e47faa352e
translation_tier: reviewed
title: Nogoolin — тойм ба локал орчин
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-25
next_review: 2027-01-08
---

# Nogoolin

**Хэл:** [English](README.md) · Монгол — англи эхийн `8162c38` хувилбарын машин орчуулга, tier **reviewed** ([орчуулгын дүрэм](docs/translation-guide.md)).

Монголын зах зээлд зориулсан шашны бүтээгдэхүүний премиум каталог платформ:
нийтийн web каталог, админ панел ба REST API. Хэрэглэгч бүртгэлгүйгээр бүтээгдэхүүн
үзэж, хүсэлт илгээнэ; зөвхөн админ нэвтэрнэ (D-16).
Зочны захиалга ба хүргэлт нээлтэд шаардлагатай. Энэ хувилбарт идэвхжээгүй (D-18, D-35).

> 📚 **Баримтыг түрүүлж бичдэг төсөл.** Бүх тодорхойлолт [`docs/`](docs/)-д байна.
> Баримтын бүртгэл [`docs/README.md`](docs/README.md) болон одоогийн roadmap
> [`docs/project/roadmap.md`](docs/project/roadmap.md)-ээс эхэлнэ. Phase 0-ийн анхны
> материал [`docs/phase-0/`](docs/phase-0/README.md)-д archive болж үлдсэн.
> AI agent-ийн заавар [`AGENTS.md`](AGENTS.md)-д байна.

## Stack

| Давхарга | Технологи |
|---|---|
| Web | Next.js + TypeScript + Tailwind CSS (Vercel): нийтийн каталог + `/admin` |
| PWA (энэ release, D-11) | Ижил Next.js апп: manifest, service worker, offline (төлөвлөсөн, PH5) |
| API | Fastify + TypeScript, port 3001, `/api/v1/` (Railway, Docker) |
| Data | Supabase PostgreSQL + Auth + Storage (Phase 6 хүртэл локал) |
| Validation | Zod (`packages/validation-schemas`-аар хуваалцана) |

Native mobile (`apps/mobile`, React Native + Expo) нь D-11-ээр **хөлдөөгдсөн** бөгөөд
root script-д ордоггүй; [apps/mobile/README.md](apps/mobile/README.md)-г үзнэ үү.

## Monorepo-ийн бүтэц

```
apps/web/                    Next.js web апп + /admin панел
apps/mobile/                 Native апп, хөлдөөгдсөн (D-11)
backend/api/                 Fastify REST API (Controller → Service → Repository)
packages/shared-types/       Хуваалцах TypeScript төрлүүд
packages/validation-schemas/ Хуваалцах Zod schema
supabase/migrations/         Хувилбартай SQL migration
docs/                        Тодорхойлолт: бүртгэл, SRS v2, roadmap, API, user guide (+ archive phase-0/)
```

## Эхлэх

```bash
# Урьдчилсан шаардлага: Node 20+, pnpm 9 (packageManager: pnpm@9.15.0), Docker (локал Supabase-д)
pnpm install --frozen-lockfile

# Env загварыг хуулна; утгуудыг `supabase start`-ын хэвлэсэн гаралтаас бөглөнө (дараагийн хэсэг)
cp .env.example .env
```

Root script (repo-ийн root-оос ажиллуулна; `apps/mobile` ордоггүй):

| Команд | Юу хийдэг |
|---|---|
| `pnpm type-check` | Web, API, validation-schemas-д `tsc --noEmit` (`shared-types`-д script байхгүй) |
| `pnpm lint` | Одоохондоо ижил TypeScript шалгалт (тусдаа linter байхгүй) |
| `pnpm test` | Вебийн нэгж тест (CI дээр Node 24); API интеграцын тестэд локал Supabase хэрэгтэй |
| `pnpm --filter @nogoolin/web test:smoke` | Веб сервер болон каталогийн API ажиллаж байх шаардлагатай |
| `pnpm build` | Production build |
| `pnpm run docs` | TypeDoc site-ийг `site/`-д үүсгэнэ ([Docs CI](docs/README.md#docs-ci)) |

## Локал database — Supabase CLI (offline, cloud project-гүй)

Локал хөгжүүлэлтэд Supabase-ийн локал орчныг (Postgres + Auth + Storage + Studio)
Supabase CLI (dev dependency болж суусан)-аар Docker дээр ажиллуулна.
Phase 6 хүртэл cloud Supabase project ашиглахгүй.

```bash
# Локал орчныг асаана (Docker ажиллаж байх ёстой).
# Эхний удаа image татаж, supabase/migrations/ дахь бүгдийг ажиллуулна.
pnpm exec supabase start

# Локал credential хэвлэнэ — эдгээрийг .env рүү хуулна:
#   API URL  → SUPABASE_URL          (http://127.0.0.1:54321)
#   anon key → SUPABASE_ANON_KEY
#   service_role key → SUPABASE_SERVICE_ROLE_KEY (зөвхөн server-т, хэзээ ч commit хийхгүй)
# Studio (DB browser): http://127.0.0.1:54323

# Локал орчныг зогсооно (локал өгөгдлийг устгах бол --no-backup нэмнэ)
pnpm exec supabase stop

# Migration-уудыг эхнээс нь дахин ажиллуулна (локал өгөгдлийг устгана)
pnpm exec supabase db reset

# Шинэ migration (зөвхөн нэмнэ — ажилласан migration-ыг хэзээ ч засахгүй)
pnpm exec supabase migration new <name>
```

Дараа нь аппуудыг үүн дээр ажиллуулна:

```bash
pnpm dev:api      # Fastify, http://localhost:3001 (GET /api/v1/health)
pnpm dev:web      # Next.js, http://localhost:3000 (каталог, хүсэлт, /admin)
```

> `supabase start`-ын хэвлэдэг локал түлхүүрүүд нь олонд мэдэгдсэн, зөвхөн хөгжүүлэлтэд
> зориулсан утга — гэсэн ч кодонд биш, `.env` (gitignored)-д хадгална.

## Админ нэвтрэлт

Зөвхөн админ локал орчинд имэйл, нууц үгээр нэвтэрнэ
(15 минутын access token, 7 хоногийн эргэлддэг refresh — `supabase/config.toml`).
Админ эрх `public.users.role = 'admin'`-аас ирнэ; repo-д seed админ бүртгэл
байхгүй. Нууц үг сэргээх имэйл <http://127.0.0.1:54324> дахь локал тест inbox-д
ирнэ.

> Хэрэглэгчийн бүртгэл, Google/Facebook нэвтрэлт, profile болон wishlist хуудас
> кодонд хэвээр байгаа; D-16-аар хасагдаж байгаа тул энд тохируулаагүй.

## Төлөв

Бүртгэгдсэн бүтээгдэхүүний milestone-ийг [agent-context/PROGRESS.md](agent-context/PROGRESS.md)-ийн
огноотой хураангуйгаас, дараалсан ажлыг [TASKS.md](agent-context/TASKS.md)-ээс үзнэ.
Түүхэн тестийн тоо, ажиллагааны тайлбар нь шинэ шалгалт биш.
Хичээлийн явцыг [ICSI438](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/COURSE-HOME.md)-д тусад нь хөтөлдөг.

## Дүрэм

- Commit: `feat:` / `fix:` / `docs:` / `refactor:` / `test:` / `chore:`
- Branch: `main` ба богино настай сэдвийн branch (`docs/<topic>`, `fix/<topic>`,
  `chore/<topic>`); өөрчлөлт review хийсэн pull request-ээр `main`-д орно.
- Код, Git-д нууц утга байхгүй — зөвхөн env хувьсагч; `.env` gitignored,
  service-role түлхүүр зөвхөн server-т үлдэнэ.

## Баримт / ICSI438

[Баримтын индекс](docs/README.md) · [M2 багц](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem2/README.md) · [SRS v2](docs/requirements/srs-v2.md) · [SRS загвар](docs/requirements/srs-template.md) · [SDD загвар](docs/architecture/sdd-template.md).

Phase 0-ийн 01–10 цувралын эхүүд [docs/phase-0](docs/phase-0/README.md)-д (archive), хичээлийн эхүүд [ICSI438 GitLab repo](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/README.md)-д байна.
