---
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-07
next_review: 2026-12-21
---

# CI workflow-ийн лавлах

**Doc ID:** OPS-03 · **Хувилбар:** v0.1 draft · **Огноо:** 2026-12-07 · **Owner:** Тэнгис

`.github/workflows/`-ийн дөрвөн workflow юу шалгадаг, хэзээ ажилладагийг тайлбарлана. Production deploy, rollback, нууц утгын журам нь OPS-02 runbook-д (PH7, хараахан бичигдээгүй) орно.

| Workflow | Хэзээ | Юу хийдэг | Deploy |
|---|---|---|---|
| Deploy API (`api-deploy.yml`) | `main` руу push, `main` руу PR (API-тай холбоотой зам) | `@nogoolin/api`: lint, type-check, test, build; Docker image build | Railway, зөвхөн `vars.DEPLOY_ENABLED == 'true'` үед |
| Deploy Web (`web-deploy.yml`) | `main` руу push, PR (`apps/web/**`, `packages/**`) | `@nogoolin/web`: lint, type-check, build | Vercel, зөвхөн `DEPLOY_ENABLED == 'true'` үед |
| Build Mobile (`mobile-build.yml`) | `main` руу PR (mobile зам); EAS build нь зөвхөн гараар (`workflow_dispatch`) | `@nogoolin/mobile`: lint, type-check | Байхгүй (D-11 frozen) |
| Docs Freshness (`docs-freshness.yml`) | Doc PR, Даваа гараг бүр 09:00 (UB), гараар | `node scripts/docs-freshness.mjs`: `next_review` хэтэрсэн хуудас байвал унана | Байхгүй |

## Анхаарах зүйл

- `DEPLOY_ENABLED` repo variable тохируулаагүй тул deploy job алгасагдана. Ногоон «Deploy Web/API» нь «шалгалт давсан» гэсэн утгатай, «production-д гарсан» гэсэн үг биш.
- API-ийн integration тест local Supabase-гүй үед өөрөө skip хийдэг. Тиймээс CI-ийн test алхам DB-тэй урсгалыг баталгаажуулдаггүй (SRS NFR-MAINT-320).
- Path filter-ийн улмаас зөвхөн баримт өөрчилсөн PR дээр Deploy Web/API ажиллахгүй.
- Хуучирсан огноог локалд шалгах: `node scripts/docs-freshness.mjs --strict`. Улаан болохыг турших: `--today=2027-01-01`.

## Дахин ажиллуулах

GitHub → Actions → тухайн run → «Re-run jobs». Docs Freshness ба Build Mobile-ийг «Run workflow»-оор гараар эхлүүлж болно.
