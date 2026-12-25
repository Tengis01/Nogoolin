---
lang: en
title: Nogoolin — overview and local setup
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-25
next_review: 2027-01-08
---

# Nogoolin

**Language:** English · [Монгол](README.mn.md)

Premium religious product catalog platform for the Mongolian market —
public web catalog, admin panel and REST API. Customers browse and send
inquiries without an account; only admins log in (D-16).
Guest ordering and delivery are launch requirements, not active services in this build (D-18, D-35).

> 📚 **Documentation-first project.** All specifications live in [`docs/`](./docs/).
> Start with the document register [`docs/README.md`](docs/README.md) and the
> current roadmap [`docs/project/roadmap.md`](docs/project/roadmap.md). The original
> Phase 0 material stays in [`docs/phase-0/`](docs/phase-0/README.md) as an
> archive. AI-agent guidance is in [`AGENTS.md`](./AGENTS.md).

## Stack

| Layer | Technology |
|---|---|
| Web | Next.js + TypeScript + Tailwind CSS (Vercel): public catalog + `/admin` |
| PWA (this release, D-11) | Same Next.js app: manifest, service worker, offline (planned, PH5) |
| API | Fastify + TypeScript, port 3001, `/api/v1/` (Railway, Docker) |
| Data | Supabase PostgreSQL + Auth + Storage (local until Phase 6) |
| Validation | Zod (shared via `packages/validation-schemas`) |

Native mobile (`apps/mobile`, React Native + Expo) is **frozen** by D-11 and
excluded from the root scripts; see [apps/mobile/README.md](apps/mobile/README.md).

## Monorepo Layout

```
apps/web/                    Next.js web app + /admin panel
apps/mobile/                 Native app, frozen (D-11)
backend/api/                 Fastify REST API (Controller → Service → Repository)
packages/shared-types/       Shared TypeScript types
packages/validation-schemas/ Shared Zod schemas
supabase/migrations/         Versioned SQL migrations
docs/                        Specifications: register, SRS v2, roadmap, API, user guide (+ archive phase-0/)
```

## Getting Started

```bash
# Prerequisites: Node 20+, pnpm 9 (packageManager: pnpm@9.15.0), Docker (for local Supabase)
pnpm install --frozen-lockfile

# Copy the env template; fill in the values printed by `supabase start` (next section)
cp .env.example .env
```

Root scripts (run from the repo root; `apps/mobile` is excluded):

| Command | What it does |
|---|---|
| `pnpm type-check` | `tsc --noEmit` in web, API and validation-schemas (`shared-types` has no scripts) |
| `pnpm lint` | Same TypeScript check for now (no separate linter) |
| `pnpm test` | Web unit tests (Node 24 in CI); API integration tests require local Supabase |
| `pnpm --filter @nogoolin/web test:smoke` | Running web server and reachable catalog API required |
| `pnpm build` | Production builds |
| `pnpm run docs` | TypeDoc site into `site/` ([Docs CI](docs/README.md#docs-ci)) |

## Local Database — Supabase CLI (offline, no cloud project)

Local development runs the Supabase stack (Postgres + Auth + Storage +
Studio) in Docker via the Supabase CLI (installed as a dev dependency).
No cloud Supabase project is used until Phase 6.

```bash
# Start the local stack (Docker must be running).
# First run downloads images and applies everything in supabase/migrations/.
pnpm exec supabase start

# It prints local credentials — copy these into .env:
#   API URL  → SUPABASE_URL          (http://127.0.0.1:54321)
#   anon key → SUPABASE_ANON_KEY
#   service_role key → SUPABASE_SERVICE_ROLE_KEY (server-only, never commit)
# Studio (DB browser): http://127.0.0.1:54323

# Stop the stack (add --no-backup to discard local data)
pnpm exec supabase stop

# Re-apply migrations from scratch (wipes local data)
pnpm exec supabase db reset

# New migration (append-only — never edit an applied migration)
pnpm exec supabase migration new <name>
```

Then run the apps against it:

```bash
pnpm dev:api      # Fastify on http://localhost:3001 (GET /api/v1/health)
pnpm dev:web      # Next.js on http://localhost:3000 (catalog, inquiry, /admin)
```

> Local keys printed by `supabase start` are well-known development-only
> values — still keep them in `.env` (gitignored), never in code.

## Admin login

Only admins log in, with email and password against the local stack
(15-min access tokens, 7-day rotating refresh — `supabase/config.toml`).
Admin rights come from `public.users.role = 'admin'`; the repo has no seed
admin account. Password-reset emails land in the local test inbox at
<http://127.0.0.1:54324>.

> Customer sign-up, Google/Facebook login, profile and wishlist pages are
> still in the code; they are being removed under D-16 and are not set up here.

## Status

See the dated summary in [agent-context/PROGRESS.md](agent-context/PROGRESS.md)
for recorded product milestones and [TASKS.md](agent-context/TASKS.md) for the
queue. Historical test counts and runtime statements are not fresh verification.
Course progress is tracked separately in [ICSI438](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/COURSE-HOME.md).

## Conventions

- Commits: `feat:` / `fix:` / `docs:` / `refactor:` / `test:` / `chore:`
- Branches: `main` plus short-lived topic branches (`docs/<topic>`, `fix/<topic>`,
  `chore/<topic>`); changes reach `main` through a reviewed pull request.
- No secrets in code or Git — env vars only; `.env` is gitignored and the
  service-role key stays server-only.

## Documentation / ICSI438

[Баримтын индекс](docs/README.md) · [M2 багц](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem2/README.md) · [SRS v2](docs/requirements/srs-v2.md) · [SRS загвар](docs/requirements/srs-template.md) · [SDD загвар](docs/architecture/sdd-template.md).

Phase 0-ийн 01–10 цувралын эхүүд [docs/phase-0](docs/phase-0/README.md)-д (archive), хичээлийн эхүүд [ICSI438 GitLab repo](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/README.md)-д байна.
