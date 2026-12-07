---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
---

# apps/mobile — FROZEN (D-11)

Native mobile (React Native + Expo) is deferred by **D-11 (2026-10-30)**. This
release ships a PWA from `apps/web` instead. The code stays here as the base
for later work, but it is not developed and is excluded from root
`build/lint/type-check/test`. It resumes only after the G7 PWA criteria are
met ([goals](../../docs/project/project-goals.md), [decisions](../../agent-context/DECISIONS.md)).

`pnpm --filter @nogoolin/mobile type-check` passes since the root
`pnpm.overrides` pins one `@types/react` (19) for the whole workspace (2026-11-25).
The mobile app has not been run or built against React types 19.
