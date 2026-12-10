---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
lang: en
translation_of: docs/requirements/srs-v2.md
source_commit: d25820af9ed2e6fd8ec58ed40ae3083082e37e8b
translation_tier: raw
---

# Nogoolin Software Requirements Specification v2

**Doc ID:** REQ-01 · **Type:** Developer · **Standard:** ISO/IEC/IEEE 29148 structure, NFR classification per ISO/IEC 25010 · **Version:** v2.8 draft · **Date:** 2026-12-07 · **Owner:** Tengis

## Document status

| Field | Value |
|---|---|
| Status | draft. Owner review not done. |
| Superseded versions | [SRS v1.0](srs-v1.0.md) (15 FR + 5 NFR), [M2's 5 requirements](requirements.md), [Phase 0 requirements](../phase-0/02-requirements.md) (118 FR + 59 NFR). Every old ID has its new ID in the [ID mapping](id-mapping.md). |
| Primary reader | Developer, tester (Tengis) |
| Secondary reader | ICSI438 instructor, future developer, reviewer |
| Implementation status | Established by reading the current code on 2026-10-18; requirements touched by D-16 re-checked on 2026-12-07. Tests were not run, so «implemented» means «code exists», not «tests passed». |
| Review, interview | Not done. Not fabricated. |
| Source of goals | [Project goals](../project/project-goals.md) G1–G7, [Roadmap v2](../project/roadmap.md) PH0–PH8 |

## Change history

This document contains only the current requirements (D-17). Read the text of earlier versions from Git: tag `srs-v2.7` is the full v2.7 version.

| Version | Date | Type | Change | Source |
|---|---|---|---|---|
| v2.8 | 2026-12-07 | MINOR | Removed requirements related to user accounts (customer login, OAuth, profile, own inquiry history, wishlist) and made auth admin-only; moved Won't requirements to the list in §1.2 and removed the «Previous» rows; §4.8 and §4.12 removed (numbering stays stable) | D-16, D-17, owner 2026-12-07; Sem13 audit #9 |
| v2.7 | 2026-11-08 | MINOR | OTP values (NIST, OWASP), cancellation reason, `ordering_enabled=false` default, wishlist Won't | D-14 |
| v2.6 | 2026-11-08 | MINOR | Guest store-pickup orders (FR-ORD, FR-SET-150, FR-ADM-510…640), filters, action color `#1B4634` | D-12, D-13 |
| v2.5 | 2026-10-30 | MINOR | Audit H1/H2: NFR-SEC-210 path param, NFR-MAINT-320, NFR-PORT-140 | Code audit QA-05 |
| v2.4 | 2026-10-30 | MINOR | Migration 0008 explicit grants: NFR-SEC-350, FR-SET-220 | C1 |
| v2.3 | 2026-10-30 | MINOR | §4.15 FR-PWA, NFR-PERF-350, NFR-SEC-260, NFR-COMP-600; native mobile deferred | D-11 |
| v2.2 | 2026-10-30 | MINOR | FR-INQ-140 phone `^\d{8}$` | D-10 |
| v2.1 | 2026-10-27 | MINOR | FR-PROD-190, FR-PUB-250/260, photo spin | D-09 |
| v2.0 | 2026-10-18 | MAJOR | Merged the Phase 0, v1.0 and M2 requirements into the ISO 29148 structure ([mapping](id-mapping.md)) | — |

## Contents

1. [Introduction](#1-оршил)
2. [Overall description](#2-ерөнхий-тодорхойлолт)
3. [External interfaces](#3-гадаад-интерфэйс)
4. [Functional requirements](#4-функциональ-шаардлага)
5. [Non-functional requirements](#5-функциональ-бус-шаардлага)
6. [Verification](#6-verification)
7. [Requirements quality check](#7-шаардлагын-чанарын-шалгалт)
8. [Open questions](#8-нээлттэй-асуултууд)

Appendices:
- [Traceability v2](traceability-v2.md)
- [Old → new ID mapping](id-mapping.md)

## 1. Introduction {#1-оршил}

### 1.1 Purpose

This SRS defines all functional and non-functional requirements of the Nogoolin system in one place, with one numbering scheme. It is the contract for implementation, testing and review. Here a **requirement** is a single, verifiable sentence. Other document types (architecture, API spec, test plan) are registered in the [Document Register](../README.md).

### 1.2 Scope

| Scope | This release (web launch, 2027-01-29) | Later (PH8) |
|---|---|---|
| Public web catalog (Next.js) | ✅ | |
| Click-intro, design C (D-08) | ✅ | |
| Admin panel (`/admin`), only admins log in (D-16) | ✅ | |
| Fastify REST API, Supabase | ✅ | |
| Inquiry («Асуулт асуух»), without an account | ✅ | |
| Guest orders: cart on the device, SMS code, pickup at the store, payment at the store (D-12, D-13) | ✅ opened/closed with `ordering_enabled` | Delivery, online payment |
| Admin: order management, «Онлайн захиалга» (online ordering) setting (D-13) | ✅ | Delivery settings (locked) |
| PWA: install, offline, viewed catalog (D-11) | ✅ G7 | Push notifications |
| Native mobile app (Expo) | | D-11 gate: after G7 PWA succeeds (G6) |
| Delivery, courier assignment, online payment | | `delivery_enabled=false` |
| Per-product 360° viewer | | D-07 |
| Image search, EN language | | PH8, D-05 |

**Not included as requirements in this SRS** (names only; the requirement text is in tag `srs-v2.7`):

- User accounts, Google/Facebook login, profile, «Миний булан» (My corner), own inquiry history, wishlist, user management — D-16 (FR-AUTH-120, 130, 140, 160, FR-USER-120…221, FR-INQ-130, 180, 200, 210, FR-WISH-100…150).
- Native mobile — D-11 gate (FR-MOB-100…530, NFR-COMP-300…320, NFR-MAINT-600…620, NFR-REL-230, NFR-PORT-150).
- Product 3D model, 360° photo spin, image search — D-07, PH8 (FR-MEDIA-200…230, FR-PUB-240, FR-PUB-500).
- Delivery: courier assignment, delivery settings page, toggle rollout — PH8 (FR-ORD-220, FR-ADM-500, FR-SET-140).
- Push notifications — PH8 (FR-PWA-300, 310).

If any of these comes back into scope, a new decision is made and the requirements are restored with their IDs.

### 1.3 Numbering and notation

- **ID:**
  - `FR-<AREA>-<NNN>` and `NFR-<AREA>-<NNN>`.
  - **Sparse, hierarchical.** `-100`, `-200`, … are general capabilities. When broken down: `-110`, `-120`, then `-111`.
  - Adding a new requirement does not shift numbers. Removed IDs are not reused. Sequential numbering such as 01, 02 is not used.
- **Modal words:** **shall** = mandatory. **may** = optional (only in Could requirements).
- **Priority (MoSCoW):** Must / Should / Could for this release. Things not done in this release are in the list in §1.2.
- **Phase:** PH3–PH8 of [Roadmap v2](../project/roadmap.md).
- **Status:** implemented / partial / planned / deferred. Checked against the code, citing one file.
- **Verification:** Test / Inspection / Analysis / Demonstration (§6).
- **States:** the loading, empty, error, success, disabled/busy states of user-visible FRs. Each gives the text and the next step.

### 1.4 Glossary

| Term | Description |
|---|---|
| Guest | A person who is not logged in. Browses the catalog, asks and orders. There are no user accounts (D-16). |
| Admin | Account with the right to manage the catalog, inquiries, orders and settings (role `admin`) |
| Inquiry | A question about a product with name, phone and message. Not an order. |
| Cart | Guest order cart: in that browser's local storage, without an account (FR-ORD-150). |
| Pickup | Method where the customer collects the goods at the store and pays there. The only method in this release. |
| OTP | A 6-digit, one-time code sent by SMS, valid for 5 minutes. Verifies the customer's phone (FR-ORD-170, out-of-band secret per NIST SP 800-63B). |
| Order number | Human-readable order number, for example `NG-261108-1234` (FR-ORD-111) |
| `ordering_enabled` | The admin's «Онлайн захиалга» (online ordering) setting. When `false`, the cart and ordering are hidden (FR-SET-150) |
| Published | Product with a status visible to the public |
| Intro | The click-driven 4-step 3D intro on the home page (D-08) |
| GLB | The intro's 3D model file (Green Tara) |
| Lab / field metric | Lab: measured in a controlled environment (Lighthouse). Field: measured from real users. |
| S1–S4 | Defect severity (S1 = critical). Defined in [Quality](../README.md). |

### 1.5 Sources

- [Phase 0 requirements](../phase-0/02-requirements.md), [use cases](../phase-0/03-use-cases.md), [security](../phase-0/08-security.md), [wireframes](../phase-0/07-uiux-wireframes.md) (archive)
- [SRS v1.0](srs-v1.0.md), [M2 requirements](requirements.md), [Scope Charter](scope-charter.md) (archive)
- [Decisions](../../agent-context/DECISIONS.md) ADR-001…012, D-01…D-17
- [Prototype E](../nogoolin-prototype-e.html) (D-12, D-13): design reference for the store and admin, with mock data. Not evidence of implementation.
- OTP values (D-14): NIST SP 800-63B-4 «Digital Identity Guidelines: Authentication and Authenticator Management» (2025-08), §3.1.3 Out-of-Band Authenticators, §3.2.2 Rate Limiting — https://pages.nist.gov/800-63-4/sp800-63b.html (read on 2026-11-08): secret code ≥ 6 digits, approved random bit generator, valid ≤ 10 minutes, accepted only once, a limit on failed attempts (≤ 100) for codes < 64 bit, a new code does not reset the failed-attempt count; PSTN (SMS) is a «restricted» authenticator.
- OWASP Cheat Sheet Series: [Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html), [Forgot Password](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html), [Multifactor Authentication](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html): random, one-time, short-lived code; store as a hash; rate limit; identical response that does not reveal whether the user exists.
- Research [R-01](../research/R-01-ebarimt-vat-privacy.md): e-barimt, VAT, business registration, personal data retention period, SMS/payment service providers. The related questions in §8 wait on it.
- Current code (2026-10-18; the D-16 part 2026-12-07)
- Owner's vault `00-Vault/ADVANCED-WEB-GUIDE.md` (outside the repo): UI states, performance measurement, escaping
- ISO/IEC/IEEE 29148:2018, ISO/IEC 25010:2023 (structure and classification reference)

## 2. Overall description {#2-ерөнхий-тодорхойлолт}

### 2.1 Product environment

Nogoolin is a catalog platform for a real religious goods store:
- **Web (PWA):** Next.js 15 + React 19 + Tailwind CSS v4 (`apps/web`);
- **API:** Fastify + TypeScript, layered (`backend/api`, `/api/v1`);
- **Data:** Supabase PostgreSQL, Auth, Storage, RLS (`supabase/migrations`).

Native mobile (`apps/mobile`) is frozen by D-11. The web uses one REST API (ADR-007).

### 2.2 Main operations

- A guest enters through the intro and finds goods via the home page, list, search and detail pages.
- A guest sends an inquiry («Асуулт асуух») without an account.
- When `ordering_enabled=true`, a guest puts goods in the cart, verifies name and phone with an SMS code, and places a store-pickup order. The guest checks the order with phone + number + code.
- The admin manages products, categories, images, inquiries, orders and settings («Онлайн захиалга»). Only admins log in.

### 2.3 Users and segments

See [Project goals §4](../project/project-goals.md#4-сегмент--зорилго--нотлох-ui):
- **Guest:** find, get information, ask, place a pickup order, check progress.
- **Admin:** manage, reply.
- **Developer:** verify.
- **Delivery staff:** future role, PH8.

No new stakeholder interview was done.

### 2.4 Constraints

| Constraint | Impact |
|---|---|
| Single developer, semester workload | Scope is strict. WIP ≤ 2. |
| Free/starter tier (Supabase, Vercel, Railway) | Limited size and connections. Calculated before launch (PH7). |
| `delivery_enabled=false` (ADR-002) | Delivery inactive, locked in the admin UI (FR-SET-240). Pickup ordering is closed separately by `ordering_enabled`. |
| D-07 | No per-product 3D viewer. Image gallery only. |
| D-08, D-13 | Concept C is the main design. One fixed palette, primary button `#1B4634`, radius 6/10/16 px — NFR-MAINT-460. |
| D-16 | No user accounts: inquiries, orders and order lookup use name + phone + SMS code. Login is admin only. |
| SMS gateway (D-13, D-14) | OTP and the «Авахад бэлэн» (Ready for pickup) notification depend on an external SMS service. Candidate verify.mn, checked through R-01 (§8). |
| Mongolian language (D-05) | UI is MN only. The structure is ready for i18n. |
| Secret values | Do not go into the client bundle or the repo. |

### 2.5 Assumptions and dependencies

| Assumption | If wrong |
|---|---|
| The owner provides real photos (≥ 3 / product) and the GLB by 2026-12-15 | G1/G3 dates slip ([R1](../project/project-goals.md#7-таамаг-ба-эрсдэл)) |
| The admin has basic digital literacy | An admin guide will be needed |
| Users mostly come via mobile browsers | Responsive web and mobile perf stay Must |
| No payment needed at launch (payment at the store on pickup, D-13) | Payment requirements move forward from PH8. Future online payment candidates Bonum ↔ QPay (§8, R-01) |
| An SMS gateway is chosen and working before the end of PH5 | Launch with `ordering_enabled=false`, and «Асуулт асуух» becomes the main channel (FR-PUB-430). This is the owner's decision (D-14) |
| Tests run with local Supabase | Without a DB, integration tests are not counted as pass (NFR-MAINT) |

## 3. External interfaces {#3-гадаад-интерфэйс}

### 3.1 User interface

| Page | Main elements |
|---|---|
| Intro / home | 4-step click-intro, skip, Start; then hero, categories, featured products |
| List `/products` | Filter sidebar, multi-script search, one row per category, card, quick view (FR-PUB-180…190, 600) |
| Detail `/products/[slug]` | Gallery, price, description, usage instructions, «Асуулт асуух» |
| Admin login | `/login`, password reset/update (FR-AUTH-110, 150) |
| Cart, checkout `/cart`, `/checkout` (planned) | Cart, name, phone, consent, SMS code, total, pickup (FR-ORD-150…190) |
| Order `/order/{дугаар}`, `/order-status` (planned) | Confirmation, order lookup, progress (FR-ORD-111, 310, 320) |
| `/admin` | Products, categories, images, inquiry inbox, orders, settings («Онлайн захиалга», FR-ADM-510…640) |

Source of the look: [Prototype C](../nogoolin-prototype-c.html) (D-08), [Prototype E](../nogoolin-prototype-e.html) (D-12, D-13). Wireframe v2 comes in PH2. The `/signup`, `/profile`, `/wishlist` pages remain in the code; they will be removed per D-16.

### 3.2 Software interface (`/api/v1`)

| Method, path | Access | Purpose |
|---|---|---|
| `GET /health` | Public | Health check |
| `GET /categories`, `GET /categories/:slug` | Public | Categories |
| `GET /products`, `GET /products/:slug` | Public | Published products, search, filters |
| `GET /settings/public` | Public | Public settings (for example `delivery_enabled`) |
| `POST /inquiries` | Public | Create inquiry |
| `GET /admin/ping` | Admin | Check access |
| `GET/POST /admin/categories`, `PATCH/DELETE /admin/categories/:id` | Admin | Category CRUD |
| `GET/POST /admin/products`, `PATCH/DELETE /admin/products/:id` | Admin | Product CRUD (`?hard=`) |
| `POST /admin/products/:id/images`, `PATCH/DELETE /admin/products/:id/images/:imageId` | Admin | Images |
| `GET /admin/inquiries`, `PATCH /admin/inquiries/:id/status` | Admin | Inquiry inbox |

**Planned (not in the code):** `POST /orders/otp` (send code), `POST /orders` (place order), `POST /orders/lookup` (look up), `GET /admin/orders`, `GET /admin/orders/:no`, `PATCH /admin/orders/:no/status`, `PATCH /admin/settings/ordering_enabled`. The names are proposals; finalized through API-02.

`GET /inquiries/mine` and `GET/POST/DELETE /cart` remain in the code; they will be removed per D-16. Reference for the implemented routes: [public-api.md](../mn/reference/public-api.md), [openapi.yaml](../api/openapi.yaml) (API-02).

### 3.3 Communication and data format

- REST, JSON, dates in ISO 8601 UTC.
- HTTPS in production.
- The admin flow uses a Bearer access token. The user ID is taken from the token, not from the body/query.

### 3.4 Hardware interface

No special hardware. Mouse, touch, keyboard input. The intro uses WebGL and switches to a fallback when WebGL is not available.

## 4. Functional requirements {#4-функциональ-шаардлага}

The fields of each block are explained in §1.3. A `-100`-level block expresses a general capability: its verification is done through its child requirements.

### 4.1 Authentication and authorization (FR-AUTH)

#### FR-AUTH-100 — Authenticate the admin
**Statement:** The system **shall** authenticate only admin users with Supabase Auth and log them in by the methods below. Guests do not log in and the system **shall** not create user accounts (D-16).
- **Rationale:** The admin manages the catalog and the inbox (G1, G2). Guests ask and order without an account.
- **Source:** Phase0 FR-AUTH-001; ADR-005; D-16
- **Priority · Phase · Status:** Must · PH3 · implemented (see children)
- **Verification:** children

#### FR-AUTH-110 — Log in with email and password
**Statement:** When the admin enters a correct email and password, the system **shall** create a session and redirect to the `next` parameter if present, otherwise to `/admin` or the home page.
- **Rationale:** The admin's only login method.
- **Source:** Phase0 FR-AUTH-001; D-16; code `apps/web/src/app/login/page.tsx`
- **Priority · Phase · Status:** Must · PH3 · implemented (`apps/web/src/app/login/page.tsx`)
- **Verification:** Test — two logins with correct and wrong passwords, one login with `next=/admin/inquiries`.
- **Acceptance:**
  1. With correct credentials, a session cookie is created and the `next` address opens.
  2. With a wrong password, no session is created and a Mongolian error message appears.
- **States:**
  - busy: submit button disabled, «Нэвтэрч байна…» (Logging in…);
  - error: «Email эсвэл нууц үг буруу» (Wrong email or password), next step is the «Нууц үг сэргээх» (Reset password) link;
  - success: redirect.

#### FR-AUTH-150 — Admin password reset
**Statement:** If the admin forgets the password, the admin **shall** be able to receive a reset link by email and set a new password. There **shall** be no public sign-up page (FR-AUTH-340).
- **Rationale:** The admin recovers login on their own. There are no user accounts (D-16).
- **Source:** D-16; code `apps/web/src/app/reset-password/page.tsx`, `update-password/page.tsx`
- **Priority · Phase · Status:** Must · PH3 · partial (reset flow exists; `apps/web/src/app/signup/page.tsx` still in the code)
- **Verification:** Test — check the reset → update flow with local Supabase's Inbucket; check that `/signup` returns 404.
- **Acceptance:**
  1. A reset request sends a reset email.
  2. Login with the new password succeeds.
  3. There is no `/signup` page.
- **States:**
  - busy: button disabled;
  - error: if the password is weak, a Mongolian field error;
  - success: next step «Email-ээ шалгана уу» (Please check your email).

#### FR-AUTH-200 — Session and token
**Statement:** The system **shall** issue a JWT access token on every successful login, rotate the refresh token, and invalidate the session on logout.
- **Rationale:** The stateless API (ADR-007) relies on JWT.
- **Source:** Phase0 FR-AUTH-005, 006, 011
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-AUTH-210 — Issue a JWT access token
**Statement:** On every successful login the system **shall** issue a Supabase-signed JWT access token. The API **shall** verify `Authorization: Bearer` with Supabase Auth on every protected request.
- **Rationale:** Layer 3 protection of the API (08-security §5.4).
- **Source:** Phase0 FR-AUTH-005; code `backend/api/src/hooks/auth.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/hooks/auth.ts`)
- **Verification:** Test — call `/api/v1/admin/ping` with no token, an invalid token and a valid token.
- **Acceptance:** No token or invalid token → `401 UNAUTHORIZED`. Valid → `200`.

#### FR-AUTH-220 — Rotate the refresh token
**Statement:** Each time a refresh token is used, the system **shall** issue a new refresh token and invalidate the old one after a 10-second reuse interval.
- **Rationale:** Shortens the usable lifetime of a stolen refresh token.
- **Source:** Phase0 FR-AUTH-006; NFR-SEC-013 (rotation part); code `supabase/config.toml:190`
- **Priority · Phase · Status:** Must · PH3 · implemented (`supabase/config.toml`: `enable_refresh_token_rotation = true`, `refresh_token_reuse_interval = 10`). Cloud configuration re-checked in PH7.
- **Verification:** Inspection (local + cloud config) and Test — use one refresh token a second time after 10 seconds.
- **Acceptance:** The second use returns an error and the session is not refreshed.

#### FR-AUTH-230 — Log out
**Statement:** When a logged-in admin presses «Гарах» (Log out), the system **shall** end the session, clear the cookie and redirect to the home page or login.
- **Rationale:** Protects admin access on shared devices.
- **Source:** Phase0 FR-AUTH-011; code `apps/web/src/components/auth/signout-button.tsx`
- **Priority · Phase · Status:** Must · PH3 · implemented (`apps/web/src/components/auth/signout-button.tsx`)
- **Verification:** Test — open `/admin` after logging out.
- **Acceptance:** After logout, `/admin` redirects to `/login?next=/admin`. Document that calling `/api/v1/admin/ping` with the old access token stays valid until the token expires. This is a JWT limitation, bounded to 15 minutes by NFR-SEC-330.
- **States:** busy: button disabled; error: on a network error, show a message and allow retry.

#### FR-AUTH-300 — Authorization model (RBAC)
**Statement:** The system **shall** restrict access by the `guest` (not logged in) and `admin` roles. Non-admin accounts **shall** have no protected rights.
- **Rationale:** Protect admin actions (G1). There are no user accounts (D-16).
- **Source:** Phase0 FR-AUTH-008…010; D-16
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-AUTH-310 — Role values
**Statement:** The system **shall** store the `user_role` values as `customer`, `admin`, `delivery_staff`. `customer` is the default value with no rights (FR-AUTH-340); `delivery_staff` is reserved until delivery. Neither **shall** grant any route access. `guest` is the not-logged-in state and has no row in the DB.
- **Rationale:** Keep the enum without a migration and grant rights only to `admin` (D-16, ADR-002).
- **Source:** Phase0 FR-AUTH-008; D-16; code `supabase/migrations/20260716154417_init_schema.sql:9`
- **Priority · Phase · Status:** Must · PH3 · implemented (`supabase/migrations/20260716154417_init_schema.sql`)
- **Verification:** Inspection — check the enum and `requireAdmin`.
- **Acceptance:** The enum has exactly 3 values. A user with role `customer` or `delivery_staff` gets `403` on `/api/v1/admin/*`.

#### FR-AUTH-320 — Admin API protection
**Statement:** For every `/api/v1/admin/*` route the system **shall** return `401` to requests without a token and `403` to logged-in non-admin users before the handler runs.
- **Rationale:** Protects admin data.
- **Source:** Phase0 FR-AUTH-009; code `backend/api/src/app.ts` (admin scope `requireAuth` + `requireAdmin`)
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/hooks/auth.ts`)
- **Verification:** Test — call every admin route as anon, non-admin and admin.
- **Acceptance:** anon → `401`, non-admin → `403`, admin → `2xx`/`4xx` (business). The response has the form `{error, code}`.

#### FR-AUTH-330 — Protect the web admin section
**Statement:** When `/admin` or a page below it is opened, the system **shall** redirect on the server side to `/login?next=/admin…` if there is no session, and to a non-admin page if `role≠admin`.
- **Rationale:** Do not expose the admin surface at the UI level (does not replace API protection).
- **Source:** code `apps/web/src/app/admin/layout.tsx`
- **Priority · Phase · Status:** Must · PH3 · implemented (`apps/web/src/app/admin/layout.tsx`)
- **Verification:** Test — open `/admin/products` as anon and with a non-admin account.
- **Acceptance:** In both cases admin content is not rendered and a redirect happens.

#### FR-AUTH-340 — Create admin accounts
**Statement:** Public sign-up **shall** be closed (Supabase Auth `enable_signup=false`). The owner **shall** create admin accounts via Supabase Studio or the CLI. When a new user is created in `auth.users`, a DB trigger **shall** automatically create a row in `public.users` with the same `id`, `email`, `full_name` and `role=customer` (no rights); only the owner **shall** grant the `admin` role.
- **Rationale:** The API reads rights from `public.users`. There are no user accounts (D-16), so a new account has no rights by default.
- **Source:** Phase0 FR-AUTH-010; D-16; owner (2026-12-07, SRS v2.8); code `supabase/migrations/20260716154420_rls_policies.sql:30-53` (`handle_new_user`), `supabase/config.toml`
- **Priority · Phase · Status:** Must · PH3 · partial (trigger exists; `enable_signup = true` in `supabase/config.toml`, signup page still in the code)
- **Verification:** Inspection — `enable_signup` in `config.toml`; Test — a sign-up attempt as anon fails; the `public.users` row of a user created in Studio has `role=customer`.
- **Acceptance:** Public sign-up fails. A new account has exactly one `public.users` row with `role=customer`; the `admin` role appears only when the owner grants it by hand.

### 4.2 Admin accounts (FR-USER)

#### FR-USER-100 — Admin account data
**Statement:** The system **shall** store the data of every account (admin) in `public.users`.
- **Rationale:** The API reads rights and the audit actor from here. There are no user profiles (D-16).
- **Source:** Phase0 FR-USER-001; D-16
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-USER-110 — Profile data
**Statement:** The system **shall** store the fields `id`, `email`, `full_name`, `role`, `created_at`, `updated_at` for each user and automatically update `updated_at` on every change.
- **Rationale:** ER model (04 §3.1).
- **Source:** Phase0 FR-USER-001; code `supabase/migrations/20260716154417_init_schema.sql:29-40`
- **Priority · Phase · Status:** Must · PH3 · implemented (`supabase/migrations/20260716154417_init_schema.sql`)
- **Verification:** Inspection — check the schema and the `users_set_updated_at` trigger.
- **Acceptance:** All 6 columns are `not null` (except `full_name`). After an update, `updated_at` has changed.

### 4.3 Category management (FR-CAT)

#### FR-CAT-100 — Manage categories
**Statement:** The admin **shall** be able to create, edit, deactivate, delete and order product categories.
- **Rationale:** G1 — organize the catalog by category (D-01: the number is open).
- **Source:** Phase0 FR-CAT-001…006; code `backend/api/src/controllers/admin/category.controller.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-CAT-110 — Create a category
**Statement:** When the admin sends `POST /api/v1/admin/categories` with `name` (required) and optional `slug`, `description`, `sort_order`, the system **shall** save the category and return `201` with the new category.
- **Rationale:** G1.
- **Source:** Phase0 FR-CAT-001; `packages/validation-schemas/src/category.schema.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/services/category.service.ts`)
- **Verification:** Test — `backend/api/tests/api.integration.test.ts` «POST /admin/categories → 201»
- **Acceptance:** 1) Valid body → `201`, one row added. 2) Invalid body → `400`, no row added. 3) No token → `401`, customer token → `403`.

#### FR-CAT-120 — Edit a category
**Statement:** When the admin changes any field of an existing category with `PATCH /api/v1/admin/categories/{id}`, the system **shall** return the updated category with `200`. For an unknown `id` it **shall** return `404`.
- **Rationale:** G1.
- **Source:** Phase0 FR-CAT-002
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/controllers/admin/category.controller.ts`)
- **Verification:** Test — `api.integration.test.ts` «PATCH /admin/categories/{id} → 200; unknown id → 404»
- **Acceptance:** 1) The changed field is visible in the next GET. 2) Unknown id → `404`.

#### FR-CAT-130 — Deactivate a category
**Statement:** When the admin sets a category's `is_active` to `false`, the system **shall** remove that category from the public category list, the category chips and the sitemap.
- **Rationale:** Hide temporarily without deleting.
- **Source:** Phase0 FR-CAT-003; `backend/api/src/repositories/supabase/category.repository.ts` (`eq('is_active', true)`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — an inactive category is absent from `GET /categories`, `GET /categories/{slug}` → `404` (the test currently checks only the active case; the inactive case is planned)
- **Acceptance:** 1) An `is_active=false` category is absent from the `GET /api/v1/categories` response. 2) Its URL is absent from `/sitemap.xml`.

#### FR-CAT-131 — Products of an inactive category
**Statement:** The system **shall** not show `published` products belonging to an inactive category in the public list, search or sitemap. On direct access by slug URL it **shall** return `404`.
- **Rationale:** Completes the «not visible on the public site» meaning of FR-CAT-130 (Complete).
- **Source:** Explanation of Phase0 FR-CAT-003; the current code does not filter products by the category's `is_active` (`backend/api/src/repositories/supabase/product.repository.ts`)
- **Priority · Phase · Status:** Should · PH3 · planned
- **Verification:** Test — check a published product of an inactive category via list, search, slug and sitemap
- **Acceptance:** Pass if none of the 4 paths shows the product. (Owner to approve — OPEN.)

#### FR-CAT-140 — Delete an empty category
**Statement:** When the admin deletes a category without products, the system **shall** return `204` and delete the row. For a category with products it **shall** return `409 CATEGORY_NOT_EMPTY` and delete nothing.
- **Rationale:** Prevents orphaned products.
- **Source:** Phase0 FR-CAT-004; `category.service.ts` (`countProducts`)
- **Priority · Phase · Status:** Should · PH3 · implemented
- **Verification:** Test — `api.integration.test.ts` «DELETE category with products → 409», «DELETE empty category → 204»
- **Acceptance:** 1) With 0 products → `204`. 2) With ≥1 product → `409`, row unchanged.

#### FR-CAT-150 — Category slug
**Statement:** The system **shall** keep category slugs unique and in the form `^[a-z0-9]+(?:-[a-z0-9]+)*$`. If no slug is given, it **shall** generate one from the name (Cyrillic → Latin) and add a numeric suffix (`-2`, `-3`) on collision.
- **Rationale:** URL-safe, human-readable links (NFR-SEO-320).
- **Source:** Phase0 FR-CAT-005; `packages/validation-schemas/src/common.ts` (`slugSchema`); `backend/api/src/lib/slug.ts`; DB `unique`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — `api.integration.test.ts` «Cyrillic slug auto-generated», «duplicate category name → numeric slug suffix»
- **Acceptance:** 1) Cyrillic name → Latin slug. 2) Second category with the same name → with `-2` suffix. 3) Slug in the wrong form → `400`.

#### FR-CAT-160 — Category order
**Statement:** The system **shall** return categories in the public and admin lists in ascending order of `sort_order`.
- **Rationale:** The owner sets the category order.
- **Source:** Phase0 FR-CAT-006; `category.repository.ts`
- **Priority · Phase · Status:** Should · PH3 · implemented
- **Verification:** Test — create 3 categories with different `sort_order` and check the order (planned)
- **Acceptance:** The response order matches ascending `sort_order`.

#### FR-CAT-200 — Read categories publicly
**Statement:** The system **shall** let even users who are not logged in read active categories.
- **Source:** Phase0 FR-CAT-007
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-CAT-210 — List of active categories
**Statement:** When any user (even not logged in) requests `GET /api/v1/categories`, the system **shall** return only `is_active=true` categories with `200`.
- **Rationale:** Phase 0's wording «authenticated guest or customer» is ambiguous. The code does not require login.
- **Source:** Phase0 FR-CAT-007; `backend/api/src/controllers/category.controller.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — `api.integration.test.ts` «GET /categories → 200 with data array»
- **Acceptance:** Request without a token → `200`, no inactive categories in the `data` array.

#### FR-CAT-220 — Read a category by slug
**Statement:** On `GET /api/v1/categories/{slug}` the system **shall** return `200` for an active category and `404` for an inactive or unknown slug.
- **Source:** code `category.controller.ts`; Phase 0 had no specific ID
- **Priority · Phase · Status:** Should · PH3 · implemented
- **Verification:** Test — `api.integration.test.ts` «GET /categories/{slug} → 200 for active category»; 404 case planned
- **Acceptance:** Active → `200`. Inactive or unknown → `404`.

### 4.4 Products (FR-PROD)

#### FR-PROD-100 — Product data model
**Statement:** The system **shall** store each product with the fields needed for the catalog, search and SEO, with fixed limits.
- **Source:** Phase0 FR-PROD-001, 003, 005, 007…010, FR-PUB-013; `packages/validation-schemas/src/product.schema.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-PROD-110 — Product fields and limits
**Statement:** The system **shall** accept products with the following fields:
- `name` (1–200 characters, required);
- `category_id` (UUID, required);
- `price` (positive number, MNT, required);
- `name_en` (≤200);
- `slug`;
- `short_description` (≤500);
- `full_description` (≤10000);
- `usage_instruction` (≤10000);
- `status`, `stock_status`, `is_featured`;
- `search_tags` (≤30 non-empty strings).

For requests that exceed the limits the system **shall** return `400`.
- **Rationale:** G1 — every product has a price, description and instructions (project-goals G1 M).
- **Source:** Phase0 FR-PROD-001; `product.schema.ts` (`productInputSchema`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — `api.integration.test.ts` «POST /admin/products: 401 anon / 403 customer / 400 invalid»
- **Acceptance:** 1) Missing required field or `price ≤ 0` → `400`. 2) Valid → `201`.

#### FR-PROD-120 — Belongs to one category
**Statement:** Every product **shall** belong to exactly one existing category (`category_id`).
- **Source:** Phase0 FR-PROD-008; `supabase/migrations/20260716154417_init_schema.sql` (`products.category_id`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Inspection — `category_id not null` + FK in the schema; Test — non-existent `category_id` → error (planned)
- **Acceptance:** An insert without `category_id` or with a non-existent category fails.

#### FR-PROD-130 — Publication status
**Statement:** The system **shall** store a product's `status` only as `draft`, `published` or `archived`, and make `draft` the default for new products.
- **Source:** Phase0 FR-PROD-003; `common.ts` (`productStatusSchema`), DB default
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «POST /admin/products → 201 draft with auto slug»
- **Acceptance:** 1) Created without status → `draft`. 2) Any other value → `400`.

#### FR-PROD-140 — Stock status
**Statement:** The system **shall** store `stock_status` only as `in_stock`, `out_of_stock` or `pre_order`. On the public detail page it **shall** show them as «Бэлэн байгаа» (In stock), «Түр байхгүй» (Temporarily unavailable), «Захиалгаар» (Made to order).
- **Source:** Phase0 FR-PROD-005; `apps/web/src/app/products/[slug]/page.tsx` (`STOCK_LABELS`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — check the detail page label for each value (planned)
- **Acceptance:** Each of the three values has the correct label. Any other value → `400`.

#### FR-PROD-150 — Product slug
**Statement:** The system **shall** store the product slug in the same form as FR-CAT-150 and unique. If not given, it **shall** generate it automatically from the name and add a numeric suffix on collision.
- **Source:** Phase0 FR-PROD-007; `backend/api/src/services/product.service.ts` (`uniqueSlug`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «POST /admin/products → 201 draft with auto slug»
- **Acceptance:** Cyrillic name → Latin slug. Collision → `-2`.

#### FR-PROD-160 — Multiple images
**Statement:** The system **shall** link 0 or more images to one product, ordered by `sort_order`.
- **Rationale:** G1 — ≥ 3 real photos per product.
- **Source:** Phase0 FR-PROD-009; `product_images` table
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «PATCH publish → visible publicly with images+category joins»
- **Acceptance:** The `images` in the detail response are in ascending `sort_order`.

#### FR-PROD-170 — Usage instructions
**Statement:** The system **shall** store `usage_instruction` as markdown text (≤10000 characters). On the public page it **shall** show it as numbered steps, with HTML sanitized.
- **Rationale:** Vision §2 — «usage instructions are not available online».
- **Source:** Phase0 FR-PROD-010; `apps/web/src/components/public/product-tabs.tsx` (`parseSteps`; full markdown + rehype-sanitize deferred)
- **Priority · Phase · Status:** Must · PH5 · partial
- **Verification:** Test — render instructions containing a list, headings and `<script>`, check that steps appear and the script does not run
- **Acceptance:** 1) Each line appears as one step. 2) Text containing `<script>` or `onerror` does not run (related to NFR-SEC).

#### FR-PROD-180 — Multi-script search fields
**Statement:** The system **shall** store the optional `name_en` and `search_tags` (text array) fields for each product and include them in the search index (`name`, `name_en`, `search_tags`).
- **Source:** Phase0 FR-PUB-013; `supabase/migrations/20260719103322_product_search_vector.sql`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «multi-script search: Cyrillic, English, Latin-transliterated»
- **Acceptance:** A product with `name_en="Green Tara"` is found by the search «green tara».

#### FR-PROD-190 — Dimensions, weight, material
**Statement:** The system **shall** store the optional fields `height_cm`, `width_cm`, `depth_cm` (positive number, 0.1 cm precision), `weight_g` (positive integer) and `material` (≤200 characters) for each product, and allow creating and editing them through the admin API. Dimensions and weight **shall** not be written on images.
- **Rationale:** D-09. Dimensions written on an image cannot be edited, filtered or searched, and are not read by SEO or screen readers. The fields provide G1's «information needed to make a decision».
- **Source:** Owner decision D-09 (2026-10-27). New requirement, no old ID.
- **Priority · Phase · Status:** Should · PH3 (before PH5 content entry) · planned (no fields in DB, Zod, admin form)
- **Verification:** Test — POST/PATCH with the fields → `201`/`200`; negative number or 0 → `400`; a request without the fields stays valid.
- **Acceptance:** 1) 5 nullable columns in a new migration. 2) Fields in `productInputSchema` and the admin form. 3) Existing products work unchanged.

#### FR-PROD-200 — Product lifecycle (API)
**Statement:** It **shall** be possible to create, edit, publish, feature, archive and permanently delete products through the admin API.
- **Source:** Phase0 FR-PROD-001, 002, 004, 006, 011; `backend/api/src/controllers/admin/product.controller.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-PROD-210 — Create a product
**Statement:** When the admin sends `POST /api/v1/admin/products` with a valid body, the system **shall** save a `draft` product, return `201` and create an audit record.
- **Source:** Phase0 FR-PROD-001; `product.service.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «POST /admin/products → 201 draft with auto slug»
- **Acceptance:** `201`; not visible in the public list; `PRODUCT_CREATE` in `audit_logs`.

#### FR-PROD-220 — Edit a product
**Statement:** When the admin changes any field of FR-PROD-110 or `model_3d_url` via `PATCH /api/v1/admin/products/{id}`, the system **shall** return the updated product with `200`.
- **Source:** Phase0 FR-PROD-002; `productPatchSchema`
- **Priority · Phase · Status:** Must · PH3 · implemented (UI is FR-ADM-330, planned)
- **Verification:** Test — «PATCH publish → visible publicly»
- **Acceptance:** The changed field is visible in the next GET. Unknown id → `404`.

#### FR-PROD-230 — Publish and unpublish
**Statement:** When the admin sets `status` to `published`, the product **shall** become visible in the public API. When set to `draft` or `archived`, it **shall** be hidden from the public API.
- **Source:** Phase0 FR-PROD-004
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «draft product is NOT publicly visible», «PATCH publish → visible publicly»
- **Acceptance:** Draft → public slug `404`. Published → `200`.

#### FR-PROD-240 — Featured products
**Statement:** When the admin sets `is_featured=true`, the system **shall** include that product in the response of `GET /products?is_featured=true`.
- **Source:** Phase0 FR-PROD-006 (showing it on the home page is FR-PUB-310)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «public list: pagination meta + is_featured + category filters»
- **Acceptance:** Featured products are in the filter response; non-featured ones are not.

#### FR-PROD-250 — Archive (soft delete)
**Statement:** When the admin calls `DELETE /api/v1/admin/products/{id}` without the `hard` parameter, the system **shall** set the product to `status=archived` without deleting it and create a `PRODUCT_ARCHIVE` audit record.
- **Source:** Phase0 FR-PROD-011; `product.service.ts` (`remove`)
- **Priority · Phase · Status:** Should · PH3 · implemented
- **Verification:** Test — «DELETE product default = soft archive; ?hard=true removes»
- **Acceptance:** Row kept, `status=archived`, `404` publicly.

#### FR-PROD-260 — Permanent delete
**Statement:** The system **shall** permanently delete a product only on a request with the explicit `?hard=true` parameter, after confirmation in the UI (FR-ADM-710). It **shall** also create a `PRODUCT_HARD_DELETE` audit record. A product linked to order lines (`order_items`) **shall** not be permanently deleted, and `409` with a reason **shall** be returned.
- **Rationale:** v2.6 (D-13): order history references products. In the admin UI, delete means archive (FR-ADM-340).
- **Source:** Phase0 FR-PROD-011 («hard delete shall require explicit confirmation»); D-13
- **Priority · Phase · Status:** Should · PH3 · partial (hard delete implemented; `409` when there are `order_items` planned — the current FK `order_items.product_id` gives a DB error, but there is no API `409` contract)
- **Verification:** Test — «DELETE product … ?hard=true removes»; product with orders → `409` (planned)
- **Acceptance:** Row deleted; `hard=true` metadata in the audit. A product with orders is not deleted, `409`.

#### FR-PROD-300 — Search, filter and paginate products (API)
**Statement:** The API **shall** return the product list with filters, sorting and pagination.
- **Source:** Phase0 FR-PROD-004, 012, 013
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-PROD-310 — Only published in the public list
**Statement:** `GET /api/v1/products` and `GET /api/v1/products/{slug}` **shall** return only `status=published` products. For slugs in other statuses they **shall** return `404`.
- **Source:** Phase0 FR-PROD-004; `product.repository.ts` (`listPublished`, `findPublishedBySlug`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «draft product is NOT publicly visible»
- **Acceptance:** Draft/archived are absent from the list, slug → `404`.

#### FR-PROD-320 — Filters
**Statement:** The filters **shall** be:
- public list: `category_id`, `category_slug`, `stock_status`, `is_featured`, `search`;
- admin list: `status`, `category_id`, `search`.

For values that are not accepted it **shall** return `400`.
- **Rationale:** Phase 0 included the `status` filter in the public API. The public API returns only published, so `status` applies only to the admin.
- **Source:** Phase0 FR-PROD-012; `productListQuerySchema`, `adminProductListQuerySchema`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «public list: pagination meta + is_featured + category filters», «GET /admin/products lists drafts too»
- **Acceptance:** Each filter returns only matching rows. Invalid `stock_status` → `400`.

#### FR-PROD-330 — Pagination
**Statement:** The list API **shall** accept the `page` (≥1, default 1) and `limit` (1–50, default 12) parameters and return `meta.total` and `meta.total_pages`.
- **Source:** Phase0 FR-PROD-013; `productListQuerySchema`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «public list: pagination meta…»
- **Acceptance:** `limit=51` → `400`. 13 products, `limit=12` → `total_pages=2`.

#### FR-PROD-340 — Sorting
**Statement:** The public list API **shall** accept `sort` with the values `newest` (default), `price_asc`, `price_desc` and return results in the matching order.
- **Source:** code `productListQuerySchema`; Phase 0 had no ID
- **Priority · Phase · Status:** Should · PH3 · implemented (no option in the UI)
- **Verification:** Test — check the order with products at 3 prices (planned)
- **Acceptance:** `price_asc` → ascending price order.
### 4.5 Media (FR-MEDIA)

#### FR-MEDIA-100 — Manage product images
**Statement:** The admin **shall** be able to upload product images, order them, give them alt text and delete them.
- **Source:** Phase0 FR-MEDIA-001…006, 009; `backend/api/src/controllers/admin/media.controller.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented (API); UI partial
- **Verification:** children

#### FR-MEDIA-110 — Upload images
**Statement:** When the admin sends one or more files via `POST /api/v1/admin/products/{id}/images`, the system **shall** store each valid file in the `product-images` bucket and create a `product_images` row.
- **Source:** Phase0 FR-MEDIA-001; `backend/api/src/services/media.service.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «POST images: valid file uploaded, invalid file rejected individually»
- **Acceptance:** One row per valid file. No token → `401`, customer → `403`.

#### FR-MEDIA-120 — Server-side image validation
**Statement:** The server **shall** check each file:
- the extension is `jpg`, `jpeg`, `png` or `webp`;
- the MIME type matches the extension;
- the size is ≤ 5 MB.

Validation:
- The system **shall** reject an invalid file separately from the others, with a reason.
- If all files are invalid, it **shall** return `400`.
- **Source:** Phase0 FR-MEDIA-002, FR-MEDIA-003 (server part); `media.service.ts`, `media.controller.ts` (`STREAM_LIMIT`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «POST images: all invalid → 400…»
- **Acceptance:** 1) `.gif` → rejected. 2) A JPEG named `.png` → rejected. 3) 5 MB + 1 byte → rejected. 4) 1 of 3 files invalid → 2 are stored.

#### FR-MEDIA-121 — Client-side image validation
**Statement:** The admin image picker **shall** offer only `image/jpeg, image/png, image/webp` and reject files larger than 5 MB, with a reason, before sending.
- **Source:** Phase0 FR-MEDIA-003; `apps/web/src/components/admin/product-form.tsx` (`accept`, `MAX_SIZE`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Demonstration — an error text appears when a 6 MB file is selected
- **Acceptance:** A 6 MB file is not sent over the network and an error is shown.

#### FR-MEDIA-130 — Image record fields
**Statement:** For each image record the system **shall** store `product_id`, `image_url`, `alt_text` (≤200, nullable) and `sort_order` (≥0).
- **Source:** Phase0 FR-MEDIA-004; `media.schema.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Inspection — schema and migration
- **Acceptance:** All four fields are in the API response.

#### FR-MEDIA-140 — Image order and main image
**Statement:** The admin **shall** be able to change `sort_order` or `alt_text` via `PATCH /api/v1/admin/products/{id}/images/{imageId}`. The image with the lowest `sort_order` **shall** become the list thumbnail and the first image on the detail page.
- **Source:** Phase0 FR-MEDIA-005; `productImagePatchSchema`
- **Priority · Phase · Status:** Must · PH3 · implemented (API); UI is FR-ADM-330 (planned)
- **Verification:** Test — «PATCH image sort_order/alt_text → 200; then DELETE → 204»
- **Acceptance:** After the order is changed, the list card shows the new first image.

#### FR-MEDIA-150 — Delete an image
**Statement:** When the admin calls `DELETE /api/v1/admin/products/{id}/images/{imageId}`, the system **shall** delete the row and the storage file and return `204`.
- **Source:** Phase0 FR-MEDIA-006
- **Priority · Phase · Status:** Must · PH3 · implemented (API); UI is FR-ADM-330 (planned)
- **Verification:** Test — «…then DELETE → 204»
- **Acceptance:** The image is absent from the next GET.

#### FR-MEDIA-160 — Safe storage path
**Statement:** The system **shall** store an uploaded file under the path `products/{productId}/{UUID}.{ext}`, not under the name the user supplied.
- **Rationale:** Prevents collisions and path traversal.
- **Source:** Phase0 FR-MEDIA-009; `media.service.ts` (`randomUUID`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Inspection — `media.service.ts`; Test — the stored path of a file named `../x.png` contains a UUID
- **Acceptance:** The stored path does not contain the original file name.

### 4.6 Public catalog (FR-PUB)

#### FR-PUB-100 — Browse and search the catalog
**Statement:** A guest **shall** be able to view published products without logging in, filter them by category and search in multiple scripts.
- **Rationale:** G1 outcome — "a guest finds the item they want online".
- **Source:** Phase0 FR-PUB-001, 002, 005, 008, 014
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-PUB-110 — Browse without logging in
**Statement:** When a guest who is not logged in opens `/products` and `/products/{slug}`, the system **shall** show published products without requiring login.
- **Source:** Phase0 FR-PUB-001; `apps/web/src/app/products/(list)/page.tsx`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — open both pages in a browser without cookies (Playwright, planned)
- **Acceptance:** `200`, product cards are visible, no redirect to login.
- **States:** loading — `loading.tsx` skeleton; empty — FR-PUB-150; error — FR-PUB-150; success — card grid.

#### FR-PUB-120 — Filter by category
**Statement:** When a guest ticks the checkbox of one or more categories in the «Ангилал» (Category) group of the `/products` page filter (FR-PUB-180), the system **shall** show only products of the selected categories at the URL `/products?category={slug}[,{slug}…]` and show the selection as checkbox state. «Ангилал» **shall** not be in the main menu (menu: Нүүр · Бүтээгдэхүүн · Бидний тухай).
- **Rationale:** The Phase 0 `/categories/[slug]` URL (FR-PUB-008) was not implemented. The current query-string pattern is shareable and fits the sitemap. D-12 (1)(2): category moved from the menu to a filter group.
- **Source:** Phase0 FR-PUB-002, FR-PUB-008; `category-chips.tsx`, `sitemap.ts`; D-12; Prototype E `#/products`
- **Priority · Phase · Status:** Must · PH5 · partial (single-category `?category=` filter implemented, `category-chips.tsx`; multi-select, checkbox UI and multiple `category_slug` in the API planned)
- **Verification:** Test — check that the URL and the count change when one and two categories are selected
- **Acceptance:** The response contains no products from unselected categories; when two categories are selected, items from both are shown (OR). Opening the URL in a new tab gives the same result.
- **States:** busy — old results are not hidden during the transition; empty — FR-PUB-150.

#### FR-PUB-130 — Show the category list
**Statement:** The «Ангилал» (Category) filter group **shall** show all active categories as a checkbox list, in the order of FR-CAT-160. Inactive categories **shall** not appear in the list.
- **Source:** Phase0 FR-PUB-005; WF-HOME-01 «single-row rule»; D-12 (1)(2)
- **Priority · Phase · Status:** Must · PH5 · planned (chip row currently implemented)
- **Verification:** Demonstration — with 10 categories at 360 and 1440 px width
- **Acceptance:** All active categories are in the list, inactive ones are not. At 360 px the page has no horizontal scroll.

#### FR-PUB-140 — Multi-script search
**Statement:** When a guest enters a Cyrillic, Latin-transliterated or English word in the search field, the system **shall** search `name`, `name_en` and `search_tags` at the same time. It **shall** convert Latin input to Cyrillic and return the merged results of both forms.
- **Source:** Phase0 FR-PUB-014; `product.service.ts` (`prepareSearch`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — «multi-script search: Cyrillic, English, Latin-transliterated»
- **Acceptance:** «Ногоон дарь эх», «nogoon dar eh» and «green tara» all find the same product.
- **States:** empty — FR-PUB-150; success — the count updates (FR-PUB-160).

#### FR-PUB-150 — Catalog empty and error states
**Statement:**
- When there are 0 results, the system **shall** show the text «Илэрц олдсонгүй. Хайлтаа өөрчлөх эсвэл өөр ангилал сонгоно уу.» (No results found. Change your search or choose another category.) and a button to clear the filters.
- When the API cannot be reached, it **shall** show the text «Каталогийг ачаалж чадсангүй» (Could not load the catalog) and a «Дахин оролдох» (Try again) button, not an empty or technical error screen.
- **Rationale:** Guide §2 "States" (F-02).
- **Source:** WF-LIST-06; `apps/web/src/app/products/(list)/page.tsx` (empty exists); no `error.tsx`
- **Priority · Phase · Status:** Must · PH5 · partial (empty implemented, error planned)
- **Verification:** Test — open the page with the API turned off
- **Acceptance:** 1) Empty: text + reset button are visible. 2) Error: no stack trace or default Next.js error page is shown; the retry button works.
- **States:** loading / empty / error / success — as above.

#### FR-PUB-160 — Result count
**Statement:** The catalog page **shall** show the total number of products matching the current filter and search as «N бүтээгдэхүүн олдлоо» (N products found).
- **Source:** WF-LIST-07; `(list)/page.tsx`
- **Priority · Phase · Status:** Should · PH3 · implemented
- **Verification:** Test — the count equals `meta.total`
- **Acceptance:** The count updates when the filter changes.

#### FR-PUB-170 — Pagination navigation
**Statement:** When results exceed 1 page, the catalog **shall** show pagination links and keep the `page` URL parameter together with the filters.
- **Source:** code `components/public/pagination.tsx`
- **Priority · Phase · Status:** Should · PH3 · implemented
- **Verification:** Test — 13 products, page 2
- **Acceptance:** `category` and `q` are kept in the page 2 URL.

#### FR-PUB-180 — Filter sidebar
**Statement:** The `/products` page **shall** show a filter sidebar (on the left at widths > 700 px; at ≤ 700 px in a sheet opened by a «Шүүлтүүр» (Filter) button). Groups: «Ангилал» (Category, FR-PUB-120), «Материал» (Material, the `material` values of FR-PROD-190), «Бэлэн байдал» (Availability, FR-PROD-140) checkboxes, «Үнэ» (Price, FR-PUB-181) and «Хэмжээ» (Size, FR-PUB-182) ranges. Selections within a group **shall** combine with OR, and groups with each other with AND. Active filters **shall** be kept in the URL, their count shown, and all of them cleared with one «Шүүлтүүр цэвэрлэх» (Clear filters) button.
- **Rationale:** D-12 (2). Finding items (G1, NFR-USE-310).
- **Source:** Owner decision D-12 (2026-11-03), D-13; Prototype E `#/products`. New requirement, no old ID.
- **Priority · Phase · Status:** Should · PH5 · planned (the API has no `material`, price or size filter; extends FR-PROD-320)
- **Verification:** Test — OR/AND combination with fixtures; reload; the sheet at 360 px by keyboard (Tab, Escape)
- **Acceptance:** 1) Results satisfy all active conditions and the count matches FR-PUB-160. 2) A reload or a shared URL restores the same filters. 3) The sheet has the dialog behaviour of FR-ADM-720.
- **States:** busy — old results stay visible until the new response arrives; empty — FR-PUB-150.

#### FR-PUB-181 — Price range
**Statement:** The «Үнэ» (Price) filter **shall** have a range slider with lower and upper handles and two numeric inputs with the same values. Its limits **shall** be the lowest and highest price (MNT) of published products. Each handle **shall** move in steps with the keyboard arrows and have a value like «50,000₮» in `aria-valuetext`. The lower value **shall** not be greater than the upper value.
- **Rationale:** D-13: the 3 price checkboxes of D-12 (up to 50,000₮ / 50,000–250,000₮ / 250,000₮+) became a range. The scale is linear (D-14, owner 2026-11-08: a stepped scale was rejected).
- **Source:** D-12 (2), D-13, D-14; Prototype E `#/products`
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — set values by keyboard and numeric input, check results and URL
- **Acceptance:** Only items priced within the range appear. Values are kept in the URL. Input with lower > upper is corrected.

#### FR-PUB-182 — Size range (longest side)
**Statement:** The «Хэмжээ» (Size) filter **shall** have a range slider and numeric inputs that filter by the product's longest side `max(height_cm, width_cm, depth_cm)` (cm). When the size filter is active, products without dimensions **shall** not be in the results; when it is inactive, they are.
- **Rationale:** D-12 (2): "will it fit on the shelf" is decided with one number. Calculated from the structured fields of D-09.
- **Source:** D-09, D-12, D-13; Prototype E (`longest()`)
- **Priority · Phase · Status:** Should · PH5 · planned (depends on FR-PROD-190)
- **Verification:** Test — fixtures with 3 dimensioned products and 1 without dimensions
- **Acceptance:** An item of 32 × 24 × 18 cm is in the 30–40 cm range and not in 15–30 cm. Items without dimensions: 0 in an active range.

#### FR-PUB-190 — One row per category
**Statement:** When the category filter is inactive, the `/products` results **shall** show each category as one row with a heading. If a row does not fit, it **shall** scroll horizontally within that row (not the page), and its heading **shall** be a link that opens the filter for that category.
- **Rationale:** D-12 (2): shows all categories at a glance.
- **Source:** D-12; Prototype E `#/products`
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Demonstration — 360 and 1440 px
- **Acceptance:** Each row is one category. Page `scrollWidth ≤ innerWidth`. Every card in a row is reachable with Tab.

#### FR-PUB-200 — Product detail
**Statement:** A guest **shall** see, at the product's slug URL, all the information needed to make a decision.
- **Source:** Phase0 FR-PUB-003, 004, 007, 011
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-PUB-210 — Detail URL
**Statement:** Each published product **shall** open at the URL `/products/{slug}`.
- **Source:** Phase0 FR-PUB-003, FR-PUB-007; `apps/web/src/app/products/[slug]/page.tsx`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — published slug → `200`
- **Acceptance:** The page title is the product name.

#### FR-PUB-220 — Detail content
**Statement:** The detail page **shall** show the following:
- name;
- image gallery (by `sort_order`);
- MNT price;
- short description, full description;
- usage instructions (FR-PROD-170);
- stock status (FR-PROD-140);
- category name;
- a button that leads to an inquiry.
- **Rationale:** G1 outcome — see price, images and instructions without going to the shop.
- **Source:** Phase0 FR-PUB-004 (except the 360° part); `product-gallery.tsx`, `product-tabs.tsx`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — check that the DOM contains the 8 elements, using a fixture product with all fields
- **Acceptance:** All 8 elements are visible. The section of an empty optional field (for example, no instructions) is hidden; no empty heading remains.
- **States:** loading — rendered on the server (no skeleton needed); error — FR-PUB-230; success — as above.

#### FR-PUB-230 — Product not found
**Statement:** When accessed with an unknown, draft or archived slug, the system **shall** show a «Бүтээгдэхүүн олдсонгүй» (Product not found) page with HTTP status `404` and a link back to the catalog.
- **Source:** UC-G-004 alternative flow; `apps/web/src/app/products/[slug]/not-found.tsx`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — draft slug → status `404`, link `/products`
- **Acceptance:** Status code `404` (not a soft-404). The link back to the catalog works.

#### FR-PUB-250 — Show dimensions, weight and material
**Statement:** If the product has the FR-PROD-190 fields, the detail page **shall** show them as text (for example «Өндөр 32 см · Өргөн 24 см · Гүн 18 см · Жин 2.4 кг» (Height 32 cm · Width 24 cm · Depth 18 cm · Weight 2.4 kg), «Материал: …» (Material: …)) and include them in schema.org Product `height`, `width`, `depth`, `weight` and `material`. The line of a field without a value **shall** not be shown.
- **Rationale:** D-09; G1 outcome — know the item's size without going to the shop.
- **Source:** Owner decision D-09 (2026-10-27).
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — check the DOM and JSON-LD with fixtures with all fields and with no fields.
- **Acceptance:** 1) A product with the fields has the text line and the JSON-LD values. 2) A product without them leaves no empty heading or «— см». 3) A weight of 1000 g or more is shown in kg.

#### FR-PUB-260 — Dimension line overlay
**Statement:** If the product has a height or width, the gallery **may** offer a view that shows thin dimension lines and values (from FR-PROD-190) drawn by the UI over the main image. Lines and text are not burned into the image file.
- **Rationale:** D-09. Makes the size understandable at a glance; the numbers come from the fields, so no new photos are needed and they are always correct.
- **Source:** Owner decision D-09 (2026-10-27).
- **Priority · Phase · Status:** Could · PH5 · planned
- **Verification:** Demonstration — on 4:5 and 1:1 images at 375 and 1440 px width.
- **Acceptance:** The lines are close to the edges of the object in the image and the text is readable (NFR-USE-130). Without the fields, no overlay is shown.

#### FR-PUB-300 — Home page catalog section
**Statement:** The home page **shall** show featured products and categories after the intro.
- **Source:** Phase0 FR-PUB-006; WF-HOME-01…04; D-08
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** children

#### FR-PUB-310 — Featured products on the home page
**Statement:** The home page **shall** show 4–8 of the `is_featured=true` published products as cards. If there are 0 featured products, it **shall** hide this section and show a link to the catalog.
- **Rationale:** G1, G3. The current home page is a placeholder.
- **Source:** Phase0 FR-PUB-006; `apps/web/src/app/page.tsx`
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — with 0, 3 and 10 featured fixtures
- **Acceptance:** 0 → section hidden. 3 → 3 cards. 10 → 8 cards.
- **States:** empty — section hidden, link remains; error — section hidden, intro/home page does not break; success — cards.

#### FR-PUB-320 — Category row on the home page
**Statement:** The home page **shall** show all active categories in one row, and each category **shall** lead to `/products?category={slug}`.
- **Source:** WF-HOME-01; D-01
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Demonstration — with 6, 8 and 10 categories
- **Acceptance:** The row does not wrap, and each link opens the correct filter.

#### FR-PUB-400 — Public exposure of the delivery toggle
**Statement:** The public layer **shall** know the current values of `delivery_enabled` and `ordering_enabled` and show or hide the delivery and ordering UI depending on them.
- **Source:** Phase0 FR-PUB-009, 010, FR-SET-005; ADR-002; D-13
- **Priority · Phase · Status:** Must · PH3 · partial (`ordering_enabled` planned)
- **Verification:** children

#### FR-PUB-410 — Public settings endpoint
**Statement:** `GET /api/v1/settings/public` **shall** return `{ data: { delivery_enabled: boolean, ordering_enabled: boolean } }` with `200` without authentication.
- **Source:** Phase0 FR-PUB-009; `backend/api/src/controllers/settings.controller.ts`; D-13
- **Priority · Phase · Status:** Must · PH5 · partial (`delivery_enabled` implemented; `ordering_enabled` planned)
- **Verification:** Test — GET without a token (planned; not in the current integration suite)
- **Acceptance:** `200`, `delivery_enabled=false`, `ordering_enabled` equals the DB value.

#### FR-PUB-420 — Hide the ordering UI
**Statement:** When `delivery_enabled=false`, web and mobile **shall** not show the delivery option, the delivery address or the online payment UI. Whether the cart and checkout are shown **shall** be decided by `ordering_enabled` (FR-PUB-430).
- **Rationale:** D-13: the cart and pickup checkout are separate from delivery. The delivery and payment UI does not exist now, so the first sentence is satisfied.
- **Source:** Phase0 FR-PUB-010, FR-SET-005; D-13
- **Priority · Phase · Status:** Must · PH3 · implemented (no delivery or payment UI)
- **Verification:** Inspection — public routes and components have no delivery, address or card payment UI
- **Acceptance:** 0 «Хүргэлт» (Delivery) options, address fields or online payment elements on public pages.

#### FR-PUB-430 — UI when ordering is closed
**Statement:** When `ordering_enabled=false`, the public UI **shall** hide the cart menu and the «Сагсанд нэмэх» (Add to cart) button and make «Асуулт асуух» (Ask a question) the product's main (primary) action. In this case, opening `/cart` or `/checkout` **shall** show the state «Онлайн захиалга түр хаалттай» (Online ordering is temporarily closed) with «Асуулт асуух» (Ask a question) and «Захиалгаа шалгах» (Check your order) links. The cart contents **shall** not be deleted (FR-ORD-150). As soon as `ordering_enabled=true`, the cart and «Сагсанд нэмэх» **shall** be visible again.
- **Rationale:** D-13 (3): the admin closes ordering without a code change; the customer's cart is not lost.
- **Source:** Owner decision D-13 (2026-11-08); Prototype E (`data-ordering`). New requirement.
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — home, list, detail, `/cart`, `/checkout` with the toggle `false`/`true`
- **Acceptance:** `false`: 0 cart elements, «Асуулт асуух» is primary, closed state, cart storage unchanged. `true`: everything is restored.
- **States:** disabled — «Онлайн захиалга түр хаалттай» + 2 links for the next step.

#### FR-PUB-600 — Product card and quick view
**Statement:** The list product card **shall** have a calm hover effect and a quick view window.
- **Source:** D-12 (3), D-13
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** children

#### FR-PUB-610 — Card hover motion
**Statement:** On `hover: hover` devices, on hover or keyboard focus the card **may** show one motion that fits its number of images: with ≥ 3 views, a calm turn from the side to the front; with 2 images, a crossfade to the second image; with 1 image, a zoom of ≤ 1.05×. Swinging, swaying, bumping, pushing neighbouring cards, following the cursor and automatic rotation **shall** not be used (WF-MO-01). With `prefers-reduced-motion: reduce` there **shall** be no motion.
- **Rationale:** D-12 (3), the owner's motion rule in TASKS (2026-11-01): sacred items are not made to swing.
- **Source:** D-12, D-13; WF-MO-01; Prototype E `#/products`
- **Priority · Phase · Status:** Could · PH5 · planned
- **Verification:** Demonstration — hover and Tab at 1440 px; reduce emulation. Test — the second image is not in the LCP request (NFR-PERF-420).
- **Acceptance:** Each card has one type of motion. 0 forbidden motions. 0 transitions under reduce. No hover-dependent content on touch devices.

#### FR-PUB-620 — Quick view
**Statement:** Clicking a card **shall** open a quick view window with the product's main image, name, price, stock status, dimensions (FR-PUB-250), a link to the detail page and, depending on `ordering_enabled`, an «Сагсанд нэмэх» (Add to cart) or «Асуулт асуух» (Ask a question) button. The window **shall** have the dialog behaviour of FR-ADM-720 (name, `aria-modal`, Escape, focus return). The card name **shall** remain an `<a href>` to `/products/{slug}`, so new tabs and crawling work.
- **Rationale:** D-12 (3). The decision is made without leaving the list; the SEO link is not lost (NFR-SEO-310).
- **Source:** D-12, D-13; Prototype E
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — Playwright: click → dialog, Escape → focus to the card; axe; ctrl+click → detail in a new tab
- **Acceptance:** 1) 6 elements in the window. 2) After Escape, focus is on the card. 3) 0 axe «dialog name» errors.

### 4.7 Inquiries (FR-INQ)

#### FR-INQ-100 — Send an inquiry
**Statement:** A guest **shall** send an inquiry about a product without registering and receive a confirmation that it was received.
- **Rationale:** A channel to get information without ordering and be contacted by phone; when `ordering_enabled=false`, the only sales channel (G2).
- **UI label:** In the public UI this action is called «Асуулт асуух» (Ask a question) (D-12, D-13). When `ordering_enabled=false` it is the product's main action (FR-PUB-430). The API is `/inquiries`.
- **Source:** Phase0 FR-INQ-001…003, 007; v1.0 FR-01…05; M2 FR-01; D-12, D-13, D-16
- **Priority · Phase · Status:** Must · PH4 · implemented
- **Verification:** children

#### FR-INQ-110 — Create a guest inquiry
**Statement:** When a guest sends a valid `customer_name`, `phone`, optional `message` and optional published `product_id` to `POST /api/v1/inquiries`, the system **shall** create exactly one inquiry row with `status=new` and `customer_id=null` and return `201` and a unique `id`.
- **Rationale:** The main flow of G2.
- **Source:** Phase0 FR-INQ-001, 003; v1.0 FR-01; M2 FR-01; code `backend/api/src/controllers/inquiry.controller.ts`
- **Priority · Phase · Status:** Must · PH4 · implemented (`backend/api/src/controllers/inquiry.controller.ts`)
- **Verification:** Test — `backend/api/tests/inquiry-cart.integration.test.ts` («guest → 201, status new, customer_id null»)
- **Acceptance:**
  1. The response is `201`, `data.id` is a UUID, `data.status=new`, `data.customer_id=null`.
  2. Exactly 1 row is added to the DB.
  3. For a non-existent `product_id` (valid UUID), `404` and no row is added.

#### FR-INQ-120 — Inquiry fields
**Statement:** An inquiry **shall** have only the input fields `customer_name`, `phone`, `message` and `product_id`. There **shall** be no email field. At API level, `message` and `product_id` are optional.
- **Rationale:** Owner decision (2026-07-26): replies are made by phone; no email is collected.
- **Source:** Phase0 FR-INQ-002; WF-INQ-01 (email field removed); code `packages/validation-schemas/src/inquiry.schema.ts`, `apps/web/src/lib/inquiry-form-schema.ts`
- **Priority · Phase · Status:** Must · PH4 · implemented (`packages/validation-schemas/src/inquiry.schema.ts`)
- **Verification:** Inspection — check that the shared schema has 4 fields and the form has no email input.
- **Acceptance:** The schema has exactly 4 input fields. The web form has no email input.

#### FR-INQ-140 — Form validation and error messages
**Statement:** Before sending, the web inquiry form **shall** validate with the following rules and show a Mongolian error under each invalid field (linked with `aria-describedby`): name ≥ 2 characters after trim («Нэрээ оруулна уу» — Enter your name), phone exactly 8 digits («Утасны дугаар 8 оронтой байх ёстой» — The phone number must have 8 digits), message not empty («Хүсэлтийн агуулгаа бичнэ үү» — Write your request). When there are errors, it **shall** not send the request. The API **shall** validate again with the shared schema (name ≥ 2, phone `^\d{8}$`, D-10) and, on a violation, return `400 VALIDATION_ERROR` without creating a row. Mobile (G6) **shall** follow the same rules.
- **Rationale:** Error-free submission (G2 outcome). D-10: the domestic Mongolian market; web, API and mobile share one rule.
- **Source:** v1.0 FR-03; WF-INQ-01; D-10 (ADR-012 option A); code `apps/web/src/lib/inquiry-form-schema.ts`, `packages/validation-schemas/src/common.ts:32`
- **Priority · Phase · Status:** Must · PH4 · implemented (web `apps/web/src/lib/inquiry-form-schema.ts`; API `packages/validation-schemas/src/common.ts`, D-10 2026-10-30)
- **Verification:** Test — check the form and the API separately with four invalid inputs (name of 1 character, phone `abc`, phone of 7 digits, empty message). API: `inquiry-cart.integration.test.ts` («invalid body → 400»; D-10: `+976 99112233`, `9911-2233`, `9911223` → 400).
- **Acceptance:**
  1. In each case the matching field message appears and no network request is sent.
  2. Sending directly to the API returns `400` and the DB row count does not change.
  3. The error disappears as soon as the field is corrected.
- **States:** error: field message + `aria-invalid=true`. The next step is a message that names the field to fix.

#### FR-INQ-150 — Submission state and confirmation
**Statement:** While sending, the form **shall** disable the button and show «Илгээж байна…» (Sending…). As soon as it succeeds, it **shall** replace the form with a success state showing the formatted inquiry number, the phone the user entered and a link back to the catalog.
- **Rationale:** The confirmation is part of the G2 outcome.
- **Source:** v1.0 FR-04; WF-INQ-04; code `apps/web/src/components/public/inquiry-form.tsx`, `apps/web/src/lib/inquiry-display.ts`
- **Priority · Phase · Status:** Must · PH4 · implemented (`apps/web/src/components/public/inquiry-form.tsx`)
- **Verification:** Test (component/e2e) — check with a mock API success response.
- **Acceptance:**
  1. While the request is in progress, the button is `disabled` and the text is «Илгээж байна…». A double click does not send a second request.
  2. After success, the form disappears and the number, the phone and the `/products` link are shown.
- **States:**
  - busy: same as above;
  - success: number + «Бид таны утас руу холбогдоно» (We will call your phone) + «Каталог руу буцах» (Back to catalog);
  - error: see FR-INQ-160, FR-INQ-170.

#### FR-INQ-160 — Spam limit
**Statement:** When more than 3 inquiries are sent from one IP address within 1 hour, the API **shall** return `429 RATE_LIMIT_EXCEEDED` without creating a new row. The web form **shall** show «Хэт олон хүсэлт илгээсэн байна. 1 цагийн дараа дахин оролдоно уу.» (Too many requests have been sent. Try again in 1 hour.)
- **Rationale:** Protects the admin inbox from spam.
- **Source:** Phase0 FR-INQ-007; NFR-SEC-002 (inquiry part); v1.0 FR-05; code `backend/api/src/controllers/inquiry.controller.ts` (`RATE_LIMIT_INQUIRY_MAX`), `apps/web/src/components/public/inquiry-form.tsx:58`
- **Priority · Phase · Status:** Must · PH4 · implemented (`backend/api/src/controllers/inquiry.controller.ts`)
- **Verification:** Test — `inquiry-cart.integration.test.ts` («rate limit → 429 after the cap»). Inspect the env config to confirm the production value is 3.
- **Acceptance:** The cap+1 request returns `429`, and the DB row count does not exceed the cap. In production, `RATE_LIMIT_INQUIRY_MAX=3`.
- **States:** error: the message above. The values entered in the form are kept.

#### FR-INQ-170 — Network and server errors
**Statement:** When a submission fails because of a network or server error, the form **shall** keep the entered values and show a Mongolian error message («Сүлжээний алдаа — хүсэлт илгээгдсэнгүй. Дахин оролдоно уу.» — Network error — the request was not sent. Please try again.) and a button that allows resending.
- **Rationale:** A way out of errors (G2: "0 users unable to recover from an error").
- **Source:** code `apps/web/src/components/public/inquiry-form.tsx:57-66`
- **Priority · Phase · Status:** Must · PH4 · implemented (`apps/web/src/components/public/inquiry-form.tsx`)
- **Verification:** Test — submit with the API turned off.
- **Acceptance:** The message appears and all fields keep their values. After the API is turned on, clicking again succeeds.
- **States:** error (above). The next step is «Дахин оролдох» (Try again).

#### FR-INQ-300 — Admin inbox
**Statement:** The admin **shall** view all inquiries in one inbox, filter them and manage their status.
- **Rationale:** G2: reply to each inquiry within 1 working day.
- **Source:** Phase0 FR-INQ-004…006; FR-ADM-006; v1.0 FR-07…09
- **Priority · Phase · Status:** Must · PH4 · implemented
- **Verification:** children

#### FR-INQ-310 — List the inbox
**Statement:** `GET /api/v1/admin/inquiries` **shall** return inquiries in `created_at desc` order, paginated by `page` (≥ 1, default 1) and `limit` (1–50, default 12), in the form `{data, meta}`. The `/admin/inquiries` page **shall** show name, phone, product, date and status in a table.
- **Rationale:** New inquiries are seen first.
- **Source:** Phase0 FR-INQ-004; v1.0 FR-07; code `backend/api/src/controllers/admin/inquiry.controller.ts`, `apps/web/src/components/admin/inquiry-table.tsx`
- **Priority · Phase · Status:** Must · PH4 · implemented (`backend/api/src/repositories/supabase/inquiry.repository.ts:39`)
- **Verification:** Test — `inquiry-cart.integration.test.ts` («GET /admin/inquiries → data+meta newest-first; anon 401 / customer 403»)
- **Acceptance:** On a fixture with two different dates, the newer one comes first. `meta` contains page, limit and total. anon → `401`, customer → `403`.
- **States:**
  - loading;
  - empty: «Хүсэлт алга» (No inquiries) (if a filter is active, «Шүүлтүүрт тохирох хүсэлт алга» (No inquiries match the filter) + «Шүүлтүүр арилгах» (Clear filter));
  - error: message + reload.

#### FR-INQ-320 — Filter the inbox
**Statement:** When the admin filters the inbox by `status`, `product_id`, `date_from` and `date_to`, the system **shall** return only rows that satisfy all active conditions together. For an invalid query it **shall** return `400 VALIDATION_ERROR`.
- **Rationale:** Quickly find unanswered (`new`) inquiries.
- **Source:** Phase0 FR-INQ-006 (status only); v1.0 FR-08 (product/date added); code `packages/validation-schemas/src/inquiry.schema.ts` (`adminInquiryListQuerySchema`)
- **Priority · Phase · Status:** Should · PH4 · implemented (`backend/api/src/repositories/supabase/inquiry.repository.ts`). No test for the date filter.
- **Verification:** Test — `inquiry-cart.integration.test.ts` («filters by status + product_id»). Date filter test planned.
- **Acceptance:** The response for each filter and each combination matches the expected IDs exactly. `status=foo` gives `400`.
- **States:** for empty-filter see FR-INQ-310.

#### FR-INQ-330 — Update status
**Statement:** When the admin sets one of `new`, `contacted` or `closed` via `PATCH /api/v1/admin/inquiries/{id}/status`, the system **shall** return the row with the new status with `200` and record it in the audit log. For an invalid value it **shall** return `400`, and for a non-existent ID `404 INQUIRY_NOT_FOUND`. The web table **shall** offer the next step on each row (new→«Холбогдсон» (Contacted), contacted→«Хаах» (Close)) and allow `closed` to be reopened to `contacted`.
- **Rationale:** Track whether a reply was given (G2 metric).
- **Source:** Phase0 FR-INQ-005; v1.0 FR-09; code `backend/api/src/services/inquiry.service.ts:114`, `apps/web/src/components/admin/inquiry-table.tsx:23-28`
- **Priority · Phase · Status:** Must · PH4 · implemented (`backend/api/src/services/inquiry.service.ts`)
- **Verification:** Test — `inquiry-cart.integration.test.ts` («PATCH … → 200; unknown 404; customer 403»). Audit row check planned.
- **Acceptance:**
  1. Each valid value returns `200`, and a row with `action`, `entity_id` and the new status is added to the audit.
  2. `status=done` → `400`. Non-existent ID → `404`. customer → `403`.
- **States:**
  - busy: the button of that row is disabled;
  - error: inline message on the row, status unchanged;
  - success: the badge updates.

#### FR-INQ-340 — Show response time
**Statement:** The admin inbox **may** show, for each inquiry with `new` status, the time elapsed since it was created, and mark inquiries older than 1 working day (24 hours, not counting weekends) with a text label («Хугацаа хэтэрсэн» — Overdue).
- **Rationale:** Track the G2 target "reply within 1 working day" day to day. The measurement is taken from the status-change dates in the audit log.
- **Source:** docs/project/project-goals.md G2 (new)
- **Priority · Phase · Status:** Could · PH5 · planned
- **Verification:** Test — check on a `new` fixture created 2 working days earlier.
- **Acceptance:** The label appears only on overdue `new` rows. It is expressed with text, not by colour alone.

### 4.9 Admin panel (FR-ADM)

#### FR-ADM-100 — Access rights to the admin area
**Statement:** Only a logged-in user with `role=admin` **shall** open any page under `/admin`.
- **Source:** Phase0 FR-ADM-001, 002; `apps/web/src/app/admin/layout.tsx`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-ADM-110 — Unauthenticated access
**Statement:** When a user who is not logged in opens any URL under `/admin`, the system **shall** redirect to `/login?next=/admin`.
- **Source:** Phase0 FR-ADM-002; `admin/layout.tsx`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — open `/admin/products` without cookies (planned)
- **Acceptance:** Redirect to `/login`; the HTML contains no admin content.

#### FR-ADM-120 — Access by a non-admin user
**Statement:** When a logged-in account with `role≠admin` opens a URL under `/admin`, the system **shall** redirect to the home page. The API **shall** independently return `403`.
- **Source:** `admin/layout.tsx`; NFR-SEC-009 (defense in depth)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — `/admin` and `GET /api/v1/admin/products` with a `role=customer` (unauthorised) session
- **Acceptance:** Redirect to `/`; API `403`.

#### FR-ADM-200 — Dashboard counts
**Statement:** The `/admin` home page **shall** show the total number of products (per status), the number of inquiries (`new`/`contacted`/`closed`) and the number of featured products. If there are `new` inquiries, it **shall** also show a direct link to the inbox.
- **Rationale:** Guide §2 — the dashboard answers "what needs attention right now?". G2: reply within 1 working day.
- **Source:** Phase0 FR-ADM-003; `apps/web/src/app/admin/page.tsx` (placeholder)
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — check the counts with a known fixture
- **Acceptance:** Each count matches the DB count. When there are 0 `new` inquiries, the link becomes the text «Шинэ хүсэлт алга» (No new inquiries).
- **States:** loading / error — «—» and reload in place of each count; success — counts.

#### FR-ADM-300 — Product management UI
**Statement:** The admin **shall** have an interface to list, create, edit, publish, archive and delete products.
- **Source:** Phase0 FR-ADM-004
- **Priority · Phase · Status:** Must · PH3 · partial
- **Verification:** children

#### FR-ADM-310 — Product list
**Statement:** `/admin/products` **shall** show products of all statuses with status, category and search filters and pagination.
- **Source:** `apps/web/src/components/admin/product-table.tsx`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Demonstration — with draft/published/archived fixtures
- **Acceptance:** Each filter leaves the correct rows.
- **States:** loading — skeleton/«Ачаалж байна» (Loading); empty — «Бүтээгдэхүүн алга» (No products) + «Шинэ бүтээгдэхүүн» (New product) link; error — error text + try again; success — table.

#### FR-ADM-320 — Product creation form
**Statement:** `/admin/products/new` **shall** show a form with the FR-PROD-110 fields and multi-image upload. It **shall** have two actions: «Ноорог хадгалах» (Save draft) and «Нийтлэх» (Publish). The image upload **shall** show progress as a percentage and, if it fails, offer a «Дахин оролдох» (Try again) option without losing the product.
- **Source:** `apps/web/src/components/admin/product-form.tsx` (`uploading`, `upload-failed`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Demonstration — upload with the network cut off
- **Acceptance:** When the upload fails, the product stays saved and the retry button works.
- **States:** busy — buttons disabled + progress percentage; error — reason under each field; success — returns to the list.

#### FR-ADM-330 — Product edit page
**Statement:** The `/admin/products/{id}` page **shall** make it possible to:
- edit all product fields (including `search_tags`) in a pre-filled form;
- add, order, give alt text to and delete images (FR-MEDIA-140/150).
- **Rationale:** G1 — essential for entering content. No such page exists now, and the list has no edit link.
- **Source:** Phase0 FR-ADM-004, FR-PROD-002, FR-PUB-015, FR-MEDIA-005/006; `apps/web/src/app/admin/products/` (only `page.tsx`, `new/`)
- **Priority · Phase · Status:** Must · PH3 · planned
- **Verification:** Test — edit a field and save, order images, delete (e2e)
- **Acceptance:** 1) Saved changes are visible on the public page. 2) The image order changes. 3) Unknown id → "not found" state.
- **States:** loading — form skeleton; error — reason for the load or save error; busy — save button disabled; success — «Хадгалагдлаа» (Saved).

#### FR-ADM-340 — Change status from the list
**Statement:** Each list row **shall** allow the actions «Нийтлэх/Нийтлэлээс авах» (Publish/Unpublish) and «Устгах (архивлах)» (Delete (archive)), and «Сэргээх» (Restore) on archived rows. The admin UI **shall** not offer an action to permanently delete a product (FR-PROD-260). After an action, the list **shall** reload.
- **Rationale:** D-13: delete = archive; the product is hidden from the site, order history is kept, and it can be restored later.
- **Source:** `product-table.tsx`; D-13; Prototype E `#/admin/products`
- **Priority · Phase · Status:** Must · PH5 · partial (`product-table.tsx`: publish and archive implemented; the «Сэргээх» button and removing «Бүрмөсөн устгах» (Delete permanently) from the UI planned)
- **Verification:** Demonstration
- **Acceptance:** After each action the row status updates. If an error occurs, the row keeps its old status and the reason is shown.

#### FR-ADM-350 — Product form: dimensions and image slots
**Statement:** The product create and edit form (FR-ADM-320, FR-ADM-330) **shall** show the FR-PROD-190 fields `height_cm`, `width_cm`, `depth_cm`, `weight_g` and `material` as inputs with units (cm, g), and calculate and show «Хамгийн урт тал: N см» (Longest side: N cm) (FR-PUB-182) live. The image section **shall** have a slot for each D-09 view: for finely crafted (Tier A) items, front, side, back, close-up detail and base; for simple items, front and side. The slot type (`view`) **shall** be stored in the image record (FR-MEDIA-130), and `sort_order` and the alt text **shall** be derived from the slot. When a required slot is empty, a warning **shall** be shown before «Нийтлэх» (Publish).
- **Rationale:** D-09 (photography standard, structured fields), D-13 (4). The admin enters content according to the standard (G1).
- **Source:** D-09; D-13; `agent-context/ASSET_SPECS.md` §3; Prototype E `#/admin/products`. New requirement.
- **Priority · Phase · Status:** Should · PH5 · planned (no FR-PROD-190 migration, no `product_images.view` column)
- **Verification:** Test — enter fields and save, upload an image to each slot, publish with an empty slot
- **Acceptance:** 1) Entering 32/24/18 shows «Хамгийн урт тал: 32 см». 2) A slot image is stored with the correct `view`. 3) The empty-slot warning names the slot.
- **States:** busy — progress percentage per slot; error — reason on the slot + «Дахин оролдох» (Try again).

#### FR-ADM-400 — Category management UI
**Statement:** `/admin/categories` **shall** list categories with their product counts and allow creating, editing, activating/deactivating and deleting empty categories. The delete button of a category that has products **shall** be disabled.
- **Source:** Phase0 FR-ADM-005; `apps/web/src/components/admin/category-table.tsx`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Demonstration
- **Acceptance:** A category with products cannot be deleted. If a toggle fails, it reverts to the old state.
- **States:** loading / empty («Ангилал алга» — No categories) / error / success.

#### FR-ADM-510 — "Online ordering" setting UI
**Statement:** The `/admin/settings` page **shall** show the «Онлайн захиалга» (Online ordering, `ordering_enabled`) switch with its current value and an explanation of its effect («Унтраавал сагс, „Сагсанд нэмэх" нуугдаж, „Асуулт асуух" үндсэн болно. Сагсан дахь бараа хадгалагдана.» — If turned off, the cart and "Add to cart" are hidden and "Ask a question" becomes the main action. Items in the cart are kept.). Before the change, the FR-ADM-710 confirmation **shall** appear. The value **shall** be saved through the API, and the switch state **shall** change only after success. Each change **shall** be written to the audit (FR-AUD-150).
- **Rationale:** D-13 (3).
- **Source:** Owner decision D-13 (2026-11-08); Prototype E `#/admin/settings`. New requirement.
- **Priority · Phase · Status:** Should · PH5 · planned (no admin settings endpoint, FR-SET-130)
- **Verification:** Test — turn on, turn off, cancel the confirmation, API error
- **Acceptance:** 1) On «Болих» (Cancel) the value does not change. 2) On success the public response updates within the FR-SET-150 time, with 1 audit row. 3) On an API error the switch keeps its old state.
- **States:** busy — switch disabled, «Хадгалж байна…» (Saving…); error — «Хадгалж чадсангүй. Дахин оролдоно уу.» (Could not save. Please try again.); success — «Хадгалагдлаа» (Saved).

#### FR-ADM-520 — Locked delivery setting
**Statement:** The settings page **shall** show the «Хүргэлт» (Delivery) setting as a disabled control with the explanation «Унтраалттай. Хүргэлт идэвхжих хүртэл түгжээтэй.» (Off. Locked until delivery is enabled.). It **shall** not be possible to change it from the UI (FR-SET-240).
- **Rationale:** D-13 (3); ADR-002.
- **Source:** D-13; Prototype E `#/admin/settings`
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Inspection — control is `disabled`, the explanation is linked with `aria-describedby`
- **Acceptance:** The control cannot be clicked and no API request is sent.

#### FR-ADM-600 — Order management UI
**Statement:** The admin **shall** have an interface to list, filter and search orders, view their details, change their status and cancel them with a reason.
- **Source:** D-13 (4); FR-ORD-200
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** children

#### FR-ADM-610 — Order list, filter and search
**Statement:** `/admin/orders` **shall** show orders, newest first and paginated, in a table with number, customer name, masked phone (`9911····`), item count, total, status and date. The admin **shall** filter by status and search by order number, name or full phone number.
- **Source:** D-13; Prototype E `#/admin/orders`
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — fixtures with 5 statuses; search by number and phone
- **Acceptance:** Each filter and search leaves only the matching rows. 0 full phone numbers in the list.
- **States:** loading; empty — «Захиалга алга» (No orders) (if a filter is active, «Шүүлтүүрт тохирох захиалга алга» (No orders match the filter) + «Шүүлтүүр арилгах» (Clear filter)); error — message + reload.

#### FR-ADM-620 — Order detail
**Statement:** The order detail page **shall** show each item's name, quantity and unit price, the total, the customer's name and phone, the status history (date, admin), the reason label if cancelled (FR-ORD-240), the internal note and the status of the cancellation SMS. The full phone number **shall** be visible, with a `tel:` link, only on this page, and masked in lists, notifications and toasts.
- **Rationale:** Personal data is shown only where needed (NFR-SEC-500).
- **Source:** D-13; Prototype E (`maskPhone`); D-14 (cancellation reason, SMS)
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Inspection — places where the full phone is visible; Test — known fixture
- **Acceptance:** All fields are present. The full phone appears on only one page.
- **States:** loading; error — «Захиалга олдсонгүй» (Order not found) + back to the list.

#### FR-ADM-630 — Change status
**Statement:** The detail page and the list **shall** show buttons for the next allowed step from the current status («Бэлтгэж эхлэх» (Start preparing), «SMS илгээж бэлэн болгох» (Send SMS and mark ready), «Авсан гэж тэмдэглэх» (Mark as picked up)). Before setting «Авахад бэлэн» (Ready for pickup), a confirmation showing the text of the SMS to be sent **shall** appear. Buttons for the forbidden transitions of FR-ORD-210 **shall** not be shown.
- **Source:** D-13; FR-ORD-140, FR-ORD-230
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — the list of buttons visible for each status
- **Acceptance:** Only the allowed next step for each status. 0 status-change buttons for «Авсан» (Picked up) and «Цуцалсан» (Cancelled).
- **States:** busy — button disabled; error — inline message, status unchanged; success — the badge updates.

#### FR-ADM-640 — Cancellation UI
**Statement:** «Цуцлах» (Cancel) **shall** open a confirmation window (FR-ADM-710, FR-ADM-720). The window **shall** have a radio group for a mandatory reason from the fixed list of FR-ORD-240 («Бараа дууссан» (Out of stock), «Хэрэглэгч хүссэн» (Customer requested), «Авах хугацаа хэтэрсэн» (Pickup time expired), «Бусад» (Other)) with no default selection, and a text field «Дотоод тэмдэглэл (захиалагчид харагдахгүй)» (Internal note (not visible to the customer)) (≤ 300 characters). When no reason is selected, or «Бусад» is selected and the note is empty, the confirm button **shall** be disabled. The window **shall** preview the text of the SMS sent to the customer and state the impact and reversibility: «Цуцалсныг буцаах боломжгүй. Захиалагчид SMS очиж, „Захиалгаа шалгах" хэсэгт „Захиалга цуцлагдсан" гэж харагдана.» (A cancellation cannot be undone. The customer receives an SMS, and "Check your order" will show "Order cancelled".)
- **Source:** D-13; FR-ORD-240; Prototype E admin; D-14 (fixed reasons, SMS)
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — no reason; each reason; «Бусад» + empty note; Escape; selecting in the radio group by keyboard
- **Acceptance:** 0 cancellations without a reason. 0 cancellations with «Бусад» + an empty note. Escape → no change. The radio group has `fieldset`/`legend`.

#### FR-ADM-700 — Confirmation of irreversible/destructive actions
**Statement:** Before the admin performs an action that deletes data, hides something from the public or changes system behaviour, the system **shall** ask for confirmation.
- **Rationale:** Guide §2 — a confirmation shows action + impact + risk + reversibility (F-02). "OK/Cancel" is not enough.
- **Source:** Phase0 FR-ADM-008; `apps/web/src/components/admin/ui.tsx` (`ConfirmDialog`)
- **Priority · Phase · Status:** Must · PH3 · partial
- **Verification:** children

#### FR-ADM-710 — Confirmation content
**Statement:** For the following actions the confirmation window **shall** show 4 things:
- actions: archive a product, permanently delete a product (API only, FR-ADM-340), delete a category, delete an image, toggle `ordering_enabled`, cancel an order, toggle `delivery_enabled` (PH8);
- **action:** what will be done, and the object name;
- **impact:** what changes on the public site, and the number of images deleted with it;
- **risk:** what to watch out for;
- **reversibility:** "can be restored later" or "cannot be undone".
- **Source:** Phase0 FR-ADM-008; `product-table.tsx`, `category-table.tsx`
- **Priority · Phase · Status:** Must · PH3 · partial. The product/category texts include action and reversibility. The image count (impact) and the image deletion confirmation are missing.
- **Verification:** Inspection — the window text of each action against a 4-element checklist
- **Acceptance:** The window for each action in the UI has all 4 elements. Example: «"Ногоон Дарь Эх"-ийг бүрмөсөн устгах уу? 4 зураг хамт устана. Нийтийн холбоос 404 болно. Буцаах боломжгүй.» (Permanently delete "Ногоон Дарь Эх"? 4 images will be deleted with it. The public link will become 404. This cannot be undone.)

#### FR-ADM-720 — Confirmation window behaviour
**Statement:** The confirmation window **shall** satisfy the following:
- `role="dialog"` / native `<dialog>`, `aria-modal`, an accessible name from its heading;
- on opening, focus goes to the «Болих» (Cancel) button;
- Escape and «Болих» close it without changing data;
- after closing, focus returns to the button that triggered the action.
- **Rationale:** Guide §5 "Dialog = behaviour". The default for an irreversible action is the safe option.
- **Source:** `ui.tsx` (`Modal` is a `div`; no role, Escape or focus management)
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — Playwright by keyboard (Tab, Escape); axe
- **Acceptance:** 1) Escape → the window closes, no request is sent. 2) Focus returns to the trigger. 3) No axe «dialog name» errors.

#### FR-ADM-730 — Distinct confirm button
**Statement:** The confirm button of an irreversible action **shall** have a label containing the action name (for example «Бүрмөсөн устгах» — Delete permanently) and differ from ordinary buttons in colour and text. The labels «OK»/«Тийм» (Yes) **shall** not be used.
- **Source:** `ConfirmDialog` (`confirmLabel`)
- **Priority · Phase · Status:** Should · PH3 · implemented
- **Verification:** Inspection
- **Acceptance:** The confirm button in every confirmation window contains a verb.

### 4.10 System settings (FR-SET)

#### FR-SET-100 — Settings storage
**Statement:** The system **shall** store operational settings as key-value pairs and allow only admin to change them.
- **Source:** Phase0 FR-SET-001…003, 006
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### FR-SET-110 — `system_settings` table
**Statement:** The system **shall** store settings (`key`, jsonb `value`, `updated_at`) in the `system_settings` table. Rows **shall** be created by migration and only updated (there is no INSERT/DELETE policy).
- **Source:** Phase0 FR-SET-001; `supabase/migrations/20260716154417_init_schema.sql`, `20260716154420_rls_policies.sql`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Inspection — migration and RLS
- **Acceptance:** The table and policy exist. Insert/delete by a non-admin user fails.

#### FR-SET-120 — `delivery_enabled` default
**Statement:** The system **shall** seed the `delivery_enabled` setting with the value `false`.
- **Source:** Phase0 FR-SET-002; ADR-002; `20260716154422_seed_system_settings.sql`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — after `supabase db reset`, `GET /settings/public` → `false`
- **Acceptance:** `delivery_enabled=false`.

#### FR-SET-130 — Only admin can change
**Statement:** The system **shall** allow updates to `system_settings` only for admin. An update from a non-admin session or anon **shall** not change the row.
- **Source:** Phase0 FR-SET-003; RLS `system_settings_update_admin`. There is no admin API endpoint.
- **Priority · Phase · Status:** Must · PH3 · partial (RLS exists; admin update endpoint PH5 — only `ordering_enabled`, FR-ADM-510, FR-SET-240)
- **Verification:** Test — attempt a Supabase update with a non-admin session
- **Acceptance:** Non-admin update → 0 rows changed.

#### FR-SET-150 — `ordering_enabled` setting
**Statement:** The system **shall** seed the «Онлайн захиалга» ("Online ordering") setting (`ordering_enabled`, boolean) in `system_settings` with the value `false` via migration. `GET /api/v1/settings/public` **shall** return it (FR-PUB-410). Within 60 seconds after admin changes it, the public response **shall** return the new value.
- **Rationale:** D-13 (3): open and close ordering without a code change (SMS gateway not ready, store workload). The `false` default requires admin to open it deliberately. D-14: even when ordering is off, the site opens with the catalog and «Асуулт асуух» ("Ask a question") (FR-PUB-430).
- **Source:** Owner decision D-13 (2026-11-08); default `false`, admin turns it on — owner decision D-14 (2026-11-08). New requirement, no old ID.
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — `supabase db reset` → `ordering_enabled=false`; after admin turns it on, public GET every 5 s within 60 s
- **Acceptance:** `false` after seed. The change becomes publicly visible in ≤ 60 s.

#### FR-SET-200 — Delivery gate
**Statement:** When `delivery_enabled=false`, the system **shall** not allow a delivery order to be created by any path. Store-pickup orders **shall** be gated separately by `ordering_enabled` (FR-SET-150, FR-SET-230).
- **Rationale:** ADR-002, `delivery_enabled=false` is in force. D-13: pickup orders are separate from delivery.
- **Source:** Phase0 FR-SET-004, FR-ORD-008, NFR-SCA-003; D-13
- **Priority · Phase · Status:** Must · PH3 · partial
- **Verification:** children

#### FR-SET-210 — API order gate
**Statement:** The order creation API (`POST /api/v1/orders`) **shall** return an error with `403` and code `FEATURE_DISABLED` and create no row when `ordering_enabled=false`, or for a `fulfilment=delivery` request when `delivery_enabled=false`.
- **Rationale:** The order route is not registered yet (request → `404`), so the gate holds, but it does not match the `403` contract. When adding the route, both gates must be put in the service layer (FR-SET-230, FR-SET-240).
- **Source:** Phase0 FR-SET-004, FR-ORD-008; `supabase/migrations/20260716154420_rls_policies.sql` (comment: «gate enforced at the SERVICE layer»); D-13
- **Priority · Phase · Status:** Must · PH5 · partial (no route → no order is created; `403` not implemented)
- **Verification:** Test — `404` while there is no route; after adding the route, `ordering_enabled=false` → `403`, `fulfilment=delivery` → `403`
- **Acceptance:** In every gated case no row is added to the `orders` table.

#### FR-SET-220 — DB-level order gate
**Statement:** Regardless of settings, a direct insert attempt into `orders` or `order_items` by an anon or non-admin session through the Supabase client **shall** fail. Orders **shall** be created only by the API service (gated by FR-SET-230).
- **Rationale:** RLS `orders_insert_own` does not check the toggle, so a path bypassing the API may be open (depends on table grants). Consistency (FR-SET-210) and defense in depth.
- **Source:** `20260716154420_rls_policies.sql` (`orders_insert_own`), `20260719104500_table_grants.sql`
- **Priority · Phase · Status:** Must · PH3 · implemented (`supabase/migrations/20261030120000_explicit_table_grants.sql`: no grants to API roles on `orders`, `order_items`, `delivery_assignments`; test `backend/api/tests/rls.integration.test.ts` — `42501`). Guest orders go through the API service, so no insert grant is added to anon/authenticated when the ordering feature is implemented.
- **Verification:** Test — `supabase.from('orders').insert(...)` with a non-admin JWT
- **Acceptance:** Insert fails (RLS or permission error), no row is added.

#### FR-SET-230 — API gate for `ordering_enabled`
**Statement:** When `ordering_enabled=false`, the API service layer **shall** reject order creation and checkout OTP send requests with `403 FEATURE_DISABLED`, create no row and send no SMS. The gate **shall** be in the service layer, not only in the UI. Order lookup (FR-ORD-310) and admin order management **shall** still work while the gate is closed.
- **Rationale:** D-13: even a direct API request bypassing the UI must not create an order (NFR-MAINT-110).
- **Source:** Owner decision D-13 (2026-11-08). New requirement.
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — toggle `false`: direct order and OTP requests without the UI → `403`, 0 `orders` rows, 0 SMS mock calls; lookup and admin status change → work
- **Acceptance:** All 3 conditions above are met.

#### FR-SET-240 — Delivery lock
**Statement:** In this release there **shall** be no admin API endpoint that changes `delivery_enabled`, and it **shall** be locked in the admin UI (FR-ADM-520). The API **shall** reject orders with `fulfilment=delivery` with `403 FEATURE_DISABLED`.
- **Rationale:** ADR-002; AGENTS.md: `delivery_enabled=false` until the owner approves. D-13 (3): delivery is a locked, inactive setting.
- **Source:** D-13; ADR-002
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Inspection — the settings endpoint changes only `ordering_enabled`; Test — `fulfilment=delivery` → `403`
- **Acceptance:** 0 paths to change `delivery_enabled` through the API. 0 delivery orders.

### 4.11 Opening intro (FR-INTRO)

> Direction: [D-08](../../agent-context/DECISIONS.md) Concept C. The intro is a 4-step orbital camera movement driven by click/tap/keys, ending with a «Эхлэх» ("Start") button. This requirement replaces the old 5-second automatic arc (WF-INTRO-02). Goal served: G3. Production code currently has the automatic arc, so most requirements below are `partial` or `planned`. The reference implementation is `docs/nogoolin-prototype-c.html`.

#### FR-INTRO-100 — Intro sequence
**Statement:** On first entry to the home page, the system **shall** show the 3D intro with the Green Tara figure as a sequence advanced by 4 user actions, and at the end show the «Эхлэх» ("Start") button and the tagline.
- **Rationale:** Premium brand feel (G3), owner decision D-08.
- **Source:** Phase0 FR-3D-001…004, FR-3D-008; D-08; owner's click-intro request of 2026-10-14
- **Priority · Phase · Status:** Must · PH5 · partial (`apps/web/src/components/intro/hero-intro.tsx` — automatic arc, no click steps)
- **Verification:** children

#### FR-INTRO-110 — Show automatically once per session
**Statement:** When the intro has not yet been seen in the browser session (`sessionStorage['nogoolin-intro-seen']` not set), the system starts the intro on entering `/`. After the intro has finished or been skipped in a session, re-entering `/` **shall** show the home hero directly.
- **Rationale:** Save time for returning visitors.
- **Source:** Phase0 FR-3D-001, FR-3D-008 (Should→Must, removed the ambiguous «minimal version»); WF-INTRO-08
- **Priority · Phase · Status:** Must · PH5 · implemented (`apps/web/src/components/intro/intro-config.ts` `INTRO_SEEN_KEY`, `hero-intro.tsx:73`)
- **Verification:** Test — in a new session the intro starts; after skip and reload the intro does not appear; it appears again in a new tab/session.
- **Acceptance:** 1) sessionStorage empty → intro step 1 is visible. 2) After the key becomes `1`, reload → hero directly, 0 canvas intro steps.
- **States:** loading — loading state ≤ 900 ms before the steps (FR-INTRO-340); success — step 1.

#### FR-INTRO-120 — Figure position and stillness
**Statement:** Throughout the intro, the Green Tara figure does not change its position or rotation in world coordinates. To place the figure in the right part of the frame, the system uses a `camera.setViewOffset` asymmetric projection; it **shall** not shift the camera sideways.
- **Rationale:** Avoid repeating the known v4 bug (sideways shift → figure appears to rotate 10–20°, halo parallax).
- **Source:** Phase0 FR-3D-002; 10-roadmap Phase 3 rule; D-04; `intro-config.ts` `VIEW_OFFSET_FRACTION`
- **Priority · Phase · Status:** Must · PH5 · partial (setViewOffset implemented; no real GLB, `DEITY_GLB_URL = null`)
- **Verification:** Inspection + Demonstration — the figure transform in the scene code is constant; in each step's screenshot the offset between the halo center and the figure center is ≤ 2 px.
- **Acceptance:** 1) No per-frame writes to the figure's `position`/`rotation`. 2) The camera lookAt point `(0, 1.4, 0)` is constant.

#### FR-INTRO-130 — Camera start position
**Statement:** At the start of the intro the camera **shall** be above and to the right of the figure (azimuth > 0, height > lookAt point), looking down and to the left.
- **Rationale:** Start defined by the owner; keep the opening frame of Prototype A.
- **Source:** Phase0 FR-3D-003; D-08; `intro-config.ts` `ARC`
- **Priority · Phase · Status:** Must · PH5 · implemented (start of the current arc `az 0.85, y 7.5`)
- **Verification:** Inspection — start pose values are in the config.
- **Acceptance:** Start pose azimuth > 0 rad and camera y > 1.4.

#### FR-INTRO-140 — 4-step progression and key sentence
**Statement:** The intro advances with 4 user actions. An action is a click/tap on the intro area or a key from FR-INTRO-220. At each step the camera moves in turn to a left → right → left → center position. Each step shows one key sentence, and that sentence disappears when the next step starts **shall**.
- **Rationale:** Owner's click-to-motion requirement. The user controls the pace (G3).
- **Source:** D-08; owner 2026-10-14; Prototype C `intro.js`
- **Priority · Phase · Status:** Must · PH5 · planned (prototype only)
- **Verification:** Test — Playwright: check the camera pose and the visible sentence after each of the 4 clicks.
- **Acceptance:** 1) After each click n (n=1…4), the sign of the camera azimuth follows the order + (moved left), −, +, 0 (center). 2) Exactly one sentence is visible at a time. 3) An extra click arriving during a transition does not skip a step (it is queued or ignored).
- **States:** busy — the cursor/button appears inactive during a transition; success — the sentence appears.

#### FR-INTRO-150 — Transition motion profile
**Statement:** Each camera transition between steps follows an orbital path around the lookAt point (interpolated in spherical coordinates). Speed is highest at the start and decreases to zero at the end (expo-out type easing). One transition **shall** last 1.8 ± 0.1 s.
- **Rationale:** Owner's description: «тэсрэлттэй эхэлж, удааширч очих, circular» ("start with a burst, slow down on arrival, circular").
- **Source:** D-08; Prototype C (`MOVE_D 1.8s`, expo-out)
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — record the camera position during a transition at 60 Hz and check that the distance to lookAt (r) changes only by linear interpolation and that speed decreases monotonically.
- **Acceptance:** 1) ≥ 50% of the total angle is covered in the first 20% of the transition time. 2) The angle covered in the last 10% is ≤ 3%. 3) Every point of the camera path lies at distance r(t) from lookAt (deviation ≤ 1%).

#### FR-INTRO-160 — «Эхлэх» ("Start") button and tagline
**Statement:** After step 4 finishes, the system shows the «Эхлэх» ("Start") button and the brand tagline. The button **shall** be a native `<button>` and not appear before step 4.
- **Rationale:** A clear end of the intro and an action to enter the catalog.
- **Source:** Phase0 FR-3D-004; D-08
- **Priority · Phase · Status:** Must · PH5 · partial (`hero-intro.tsx` «Эхлэх» button appears after the automatic arc)
- **Verification:** Test
- **Acceptance:** 1) In steps 1–3 «Эхлэх» is not visible in the DOM (or is `hidden`). 2) It appears ≤ 300 ms after the step 4 transition finishes. 3) The tagline is visible.

#### FR-INTRO-170 — Transition to the home hero
**Statement:** When «Эхлэх» ("Start") is pressed, the system **shall** keep the single canvas, transition the intro frame to the home hero frame in 1.2 ± 0.1 s, set the `sessionStorage` key, and release the page scroll lock.
- **Rationale:** Seamless intro → catalog transition (WF-HERO).
- **Source:** WF-HERO-05; D-08 (MORPH 1.2 s); `hero-intro.tsx` `goTo('morph')`
- **Priority · Phase · Status:** Must · PH5 · partial (morph implemented; duration is from v4)
- **Verification:** Test
- **Acceptance:** 1) After the transition `document.body.style.overflow` ≠ `hidden`. 2) The canvas element is not replaced during the transition (same node). 3) Key = `1`.
- **States:** success — the hero and the «Бүтээгдэхүүн үзэх» ("View products") link are visible.

#### FR-INTRO-200 — Intro control and accessibility
**Statement:** The intro **shall** never block the user from reaching the catalog and be fully usable with keyboard, screen reader and reduced-motion settings.
- **Rationale:** Accessibility (WCAG 2.1 AA, 2.2.2 Pause/Stop/Hide, 2.1.1 Keyboard); ADVANCED-WEB-GUIDE F-06.
- **Source:** Phase0 FR-3D-005, FR-3D-007, NFR-ACC-004; v1.0 NFR-02; M2 NFR-02
- **Priority · Phase · Status:** Must · PH5 · partial
- **Verification:** children

#### FR-INTRO-210 — Skip button
**Statement:** The «Алгасах» ("Skip") button appears ≤ 1 s after navigation starts and stays visible during all intro steps and 3D loading. Pressing it **shall** go directly to the home hero state and set the sessionStorage key.
- **Source:** Phase0 FR-3D-005; WF-INTRO-05; v1.0 FR-15 (skip part)
- **Priority · Phase · Status:** Must · PH5 · implemented (in the current intro, a DOM button from the first frame in `hero-intro.tsx`); planned for the click intro
- **Verification:** Test — Playwright: time from `page.goto('/')` until the button is visible; visible at every step.
- **Acceptance:** 1) Time to visible ≤ 1000 ms (5 runs, all). 2) Hero state and free scroll within 500 ms of pressing.
- **States:** success — hero.

#### FR-INTRO-220 — Keyboard control
**Statement:** While the intro is active, Enter, Space or → moves to the next step, and Esc does the same as «Алгасах» ("Skip"). «Алгасах» and «Эхлэх» **shall** be native buttons reachable by Tab.
- **Source:** ADVANCED-WEB-GUIDE F-06; Phase0 NFR-ACC-002
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — Playwright keyboard-only scenario.
- **Acceptance:** 1) Without a mouse: 4 steps → «Эхлэх» → reach the hero. 2) Esc → hero. 3) Tab order: «Алгасах» → (after step 4) «Эхлэх».

#### FR-INTRO-230 — Reduced-motion setting
**Statement:** When `prefers-reduced-motion: reduce` is active, the system does not start the animated intro and shows the static home hero and the catalog link ≤ 1 s after navigation. Content (heading, tagline, link) **shall** not be hidden.
- **Source:** Phase0 FR-3D-007, NFR-ACC-004; v1.0 NFR-02; M2 NFR-02 (c); WF-INTRO-06
- **Priority · Phase · Status:** Must · PH5 · implemented (`hero-intro.tsx:72–78`)
- **Verification:** Test — browser media emulation (reduce / no-preference).
- **Acceptance:** 1) With reduce: 0 intro steps, the camera arc does not run. 2) The hero heading and the `/products` link are visible in ≤ 1000 ms. 3) With no-preference the intro starts.

#### FR-INTRO-240 — Focus transfer
**Statement:** After «Эхлэх» ("Start") or «Алгасах» ("Skip") is pressed, the system moves keyboard focus to the home hero heading (`tabindex="-1"`). Focus **shall** not be lost to `<body>`.
- **Source:** ADVANCED-WEB-GUIDE F-06; Prototype C `focusHome`
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — `document.activeElement` after the transition.
- **Acceptance:** `document.activeElement` is the hero heading element.

#### FR-INTRO-250 — Announce step sentences to screen readers
**Statement:** Each step's key sentence **shall** appear in an `aria-live="polite"` region and be read once by screen readers.
- **Source:** ADVANCED-WEB-GUIDE §2 (state as text); WCAG 4.1.3
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Inspection + Demonstration (once with NVDA or VoiceOver; not a full SR audit)
- **Acceptance:** The sentence element is inside an `aria-live="polite"` region; the canvas is `aria-hidden="true"` or has a description.

#### FR-INTRO-260 — Scroll lock
**Statement:** While the intro is active (steps 1–4 and waiting for «Эхлэх»), page scroll is locked. The lock **shall** be released on every path into the hero state (FR-INTRO-170, -210, -230, -320).
- **Source:** WF-INTRO-09; v1.0 FR-15 («scroll lock байхгүй» — "no scroll lock")
- **Priority · Phase · Status:** Must · PH5 · implemented (`hero-intro.tsx:118–123`)
- **Verification:** Test — `body.style.overflow` after each path.
- **Acceptance:** In the hero state `overflow` ≠ `hidden` (all 4 paths).

#### FR-INTRO-300 — Fallback
**Statement:** Whenever the 3D asset is missing, WebGL is not supported, or loading the asset fails, the system **shall** provide a path to the hero and the catalog without a blank screen.
- **Source:** Phase0 FR-3D-006; v1.0 FR-15; M2 NFR-02
- **Priority · Phase · Status:** Must · PH5 · partial
- **Verification:** children

#### FR-INTRO-310 — Placeholder when GLB is not configured
**Statement:** When `DEITY_GLB_URL` is not configured (`null`), the system **shall** show a procedural placeholder figure in the same intro flow.
- **Source:** v1.0 FR-15; M2 NFR-02 (a); WF-INTRO-03
- **Priority · Phase · Status:** Must · PH5 · implemented (`intro-config.ts:13`, `deity.tsx`)
- **Verification:** Test
- **Acceptance:** When the URL is `null`, the placeholder figure is on the canvas, 0 console errors.

#### FR-INTRO-320 — Static hero without WebGL
**Statement:** When neither a WebGL2 nor a WebGL context can be created, the system **shall** not create a canvas and show a static hero image, the heading and a working `/products` link.
- **Source:** Phase0 FR-3D-006; v1.0 FR-15; M2 NFR-02 (b); WF-INTRO-07
- **Priority · Phase · Status:** Must · PH5 · implemented (`hero-intro.tsx:26` `webglAvailable`, `static-hero.tsx`)
- **Verification:** Test — browser with WebGL disabled (`--disable-webgl`).
- **Acceptance:** 1) 0 `<canvas>`. 2) Clicking the `/products` link opens the list. 3) Scroll is not locked.

#### FR-INTRO-330 — Recovery from GLB load errors
**Statement:** If the GLB URL is configured but fetching (HTTP ≥ 400, network error) or parsing fails, the system **shall** switch to the static hero (the output of FR-INTRO-320) in ≤ 3 s.
- **Source:** v1.0 FR-15 «broken asset recovery is a known gap»; M2 NFR-02
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — build with a URL that returns 404.
- **Acceptance:** Static hero and `/products` link ≤ 3000 ms after the error; no blank canvas remains.
- **States:** error — the user sees the static hero, not an error code.

#### FR-INTRO-340 — Loading state
**Statement:** Until the 3D scene or GLB is ready, the system shows a loading state (brand background + «Алгасах» ("Skip") button). A blank white or black screen **shall** not appear during loading.
- **Source:** Phase0 NFR-PERF-005 (2nd sentence); WF-INTRO-01; `intro-config.ts` `LOADING_MS`
- **Priority · Phase · Status:** Must · PH5 · implemented (loading phase)
- **Verification:** Test — screenshot of the first 1 s with 4× CPU throttle.
- **Acceptance:** Every screenshot from navigation until the scene is ready shows the brand background and «Алгасах».
- **States:** loading.

#### FR-INTRO-350 — Light mode on weak devices
**Statement:** If the device reports `navigator.hardwareConcurrency ≤ 2` or `navigator.deviceMemory ≤ 2`, the system **may** disable the intro's atmospheric effects (particles, breathing light).
- **Rationale:** Turned Phase 0's unmeasurable «performance is insufficient» condition into a measurable threshold.
- **Source:** Phase0 FR-3D-006 («performance insufficient» part)
- **Priority · Phase · Status:** Could · PH5 · planned
- **Verification:** Test — override `navigator.hardwareConcurrency`.
- **Acceptance:** Below the threshold the particle count is 0; the 4 intro steps still work.

### 4.13 Audit log (FR-AUD)

#### FR-AUD-100 — Admin action log
**Statement:** The system **shall** store every admin data-changing action in an immutable log.
- **Rationale:** Establish who changed what and when. Source for measuring G2 response time.
- **Source:** Phase0 FR-AUD-001…005
- **Priority · Phase · Status:** Must · PH3 · partial
- **Verification:** children

#### FR-AUD-110 — Log changing actions
**Statement:** After each successful admin create, update or delete of products, categories, images, inquiry status, order status (including cancellation reason) and settings, the system **shall** add one audit row.
- **Rationale:** Accountability, error analysis.
- **Source:** Phase0 FR-AUD-001; code `backend/api/src/services/product.service.ts:153`, `media.service.ts:190`, `category.service.ts`, `inquiry.service.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/services/product.service.ts`; order and settings parts planned). The main write and the audit write are not atomic (code comment).
- **Verification:** Test — check the `audit_logs` row count after each CRUD action (planned).
- **Acceptance:** Exactly 1 row is added for each successful action. No row is added for a failed (4xx) action.

#### FR-AUD-120 — Log fields
**Statement:** Each audit row **shall** have `admin_id`, `action`, `entity_type`, `entity_id`, `metadata` (JSON), `created_at`.
- **Rationale:** ER model (04 §3.11).
- **Source:** Phase0 FR-AUD-002; code `supabase/migrations/20260716154417_init_schema.sql:158-187`
- **Priority · Phase · Status:** Must · PH3 · implemented (`supabase/migrations/20260716154417_init_schema.sql`)
- **Verification:** Inspection — check the schema.
- **Acceptance:** 6 columns exist. `admin_id`, `action`, `entity_type`, `created_at` are `not null`.

#### FR-AUD-130 — Append-only
**Statement:** The `anon` and `authenticated` (including admin) roles **shall** be unable to update or delete audit rows. The API **shall** have no endpoint to update/delete audit entries.
- **Rationale:** Trust in the log.
- **Source:** Phase0 FR-AUD-003; code `supabase/migrations/20260716154420_rls_policies.sql:254-266` (no UPDATE/DELETE policy)
- **Priority · Phase · Status:** Must · PH3 · implemented (`supabase/migrations/20260716154420_rls_policies.sql`; `supabase/migrations/20261030120000_explicit_table_grants.sql`: even `service_role` has only `select, insert`). Append-only is now enforced for all roles by DB grants.
- **Verification:** Test — attempt `update`/`delete` with an admin session. Inspection — check that the repository has no update/delete function.
- **Acceptance:** Each attempt affects 0 rows or returns an error. `audit-log.repository.ts` has only `log`.

#### FR-AUD-140 — View audit log
**Statement:** On the `/admin/audit` page, admin **shall** view audit rows newest-first, paginated by 20 rows, filterable by `action` and `entity_type`.
- **Rationale:** Makes the log usable.
- **Source:** Phase0 FR-AUD-004 (S)
- **Priority · Phase · Status:** Should · PH5 · planned (no API/UI, RLS `audit_logs_select_admin` exists)
- **Verification:** Test — check on a fixture with 25 rows.
- **Acceptance:** The first page shows the 20 newest rows. Filters work. customer → `403`.
- **States:** loading, empty («Бүртгэл алга» — "No entries"), error (reload).

#### FR-AUD-150 — Always log the ordering and delivery toggles
**Statement:** Every change to the `ordering_enabled` and `delivery_enabled` settings **shall** create an audit row with the old and new values. If the audit write fails, the settings change **shall** be rolled back.
- **Rationale:** Enabling delivery is a high-impact business decision (ADR-002). D-13: opening and closing ordering is written to the audit log.
- **Source:** Phase0 FR-AUD-005; FR-SET-007; D-13
- **Priority · Phase · Status:** Must · PH5 · planned (`ordering_enabled` — PH5, `delivery_enabled` — PH8; no admin settings endpoint; `backend/api/src/services/settings.service.ts` is read-only)
- **Verification:** Test — turn the toggle on and off; force the audit write to fail.
- **Acceptance:** Each change adds 1 row with `metadata.old`/`metadata.new`. On an audit error the setting keeps its old value.

#### FR-AUD-160 — Log unauthorized admin attempts
**Statement:** When a signed-in non-admin user accesses `/api/v1/admin/*`, the system **shall** return `403` and add an audit row with `action=UNAUTHORIZED_ACCESS` and the attempted route and method. A logging error **shall** not block the `403` response.
- **Rationale:** Detect attack attempts (UC-ADM-011).
- **Source:** code `backend/api/src/hooks/auth.ts:65-80`
- **Priority · Phase · Status:** Should · PH3 · implemented (`backend/api/src/hooks/auth.ts`)
- **Verification:** Test — call `/api/v1/admin/ping` with a customer token.
- **Acceptance:** `403` is returned and an audit row is added. `403` is returned even if the audit repository fails.

### 4.14 Orders (FR-ORD) {#414-захиалга-fr-ord}

> **D-12, D-13:** In this release a guest places a **store pickup** order without an account. Admin opens and closes ordering with `ordering_enabled` (FR-SET-150). Delivery, courier assignment and online payment stay inactive (`delivery_enabled=false`, ADR-002). The order tables (`orders`, `order_items`, `delivery_assignments`) and RLS exist in migrations, but the current schema does not fit guest orders (`orders.customer_id`, `address` are `not null`), so a new migration is needed (append-only). [Prototype E](../nogoolin-prototype-e.html) is a design reference with mock data, not evidence of implementation. Ordering priority is Should: launch is possible with `ordering_enabled=false`, and inquiry (Must) remains the guaranteed channel (§8).
>
> **v2.7 (D-14):** Approved by the owner (2026-11-08): guest ordering stays **Should** — even when ordering is off, the site opens and shows the catalog and «Асуулт асуух» ("Ask a question"). `ordering_enabled` defaults to `false`; admin turns it on (FR-SET-150). OTP values follow NIST SP 800-63B-4 and OWASP (FR-ORD-170, FR-ORD-171, NFR-SEC-253, NFR-SEC-270). Cancellation is not a timeline step (FR-ORD-240, FR-ORD-320). Payment stays in store in this release (FR-ORD-180 unchanged); online payment and e-receipt are §8 / R-01.

#### FR-ORD-100 — Place an order
**Statement:** When `ordering_enabled=true`, a guest **shall** be able, without an account or sign-in, to put items in the cart, verify their phone by SMS code and place a store pickup order. Placing and checking an order **shall** not require sign-in.
- **Rationale:** D-12 (6), D-13. Items are reserved without creating an account; no payment or delivery, so risk is low.
- **Source:** Owner decisions D-12 (2026-11-03), D-13 (2026-11-08); Phase0 FR-ORD-001…004; Prototype E `#/cart`, `#/checkout`, `#/order/<no>`, `#/order-status`
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** children

#### FR-ORD-110 — Create an order
**Statement:** When `ordering_enabled=true` and a guest submits a valid order with a phone verified by OTP (FR-ORD-170) via `POST /api/v1/orders`, the system **shall** save the order with `status=received` («Хүлээн авсан» — "Received") and `fulfilment=pickup` in `orders` and `order_items` in one transaction, and return `201` and the order number (FR-ORD-111). For an unverified phone, an invalid cart or a closed setting (FR-SET-230), no row **shall** be created.
- **Source:** Phase0 FR-ORD-001; D-12, D-13
- **Priority · Phase · Status:** Should · PH5 · planned (no order route)
- **Verification:** Test — API integration: verified request → `201`; without OTP → `401`; `ordering_enabled=false` → `403 FEATURE_DISABLED`; repeat the same request
- **Acceptance:** 1) `201`, one `orders` row, one `order_items` row per cart line. 2) No partial rows remain on error. 3) One verification does not create two orders (resubmission is idempotent).
- **States:** busy — «Захиалж байна…» ("Placing order…"), button disabled; error — message from FR-ORD-160/171, cart unchanged; success — FR-ORD-111.

#### FR-ORD-111 — Order number and confirmation page
**Statement:** The system **shall** give each order a unique, human-readable number (`NG-YYMMDD-NNNN`, e.g. `NG-261108-1234`). After a successful order, the `/order/{дугаар}` page **shall** show the number, items, total, store address, the notices «Төлбөрийг дэлгүүрт авахдаа төлнө» ("Pay at the store on pickup") and «Авахад бэлэн болмогц SMS ирнэ» ("You will get an SMS when it is ready for pickup"), and a «Захиалгаа шалгах» ("Check your order") (FR-ORD-310) link. This page **shall** open directly only in the browser session that placed the order, and otherwise redirect to FR-ORD-310.
- **Rationale:** The number is used when asking by phone and when picking up at the store. Prevents viewing others' orders by guessing numbers.
- **Source:** D-13; Prototype E `#/order/<no>`. New requirement, no old ID.
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — 2 orders on the same day → different numbers; elements in the DOM; open the URL in another browser
- **Acceptance:** 1) Number `^NG-\d{6}-\d{4}$`, unique in the DB. 2) 7 elements on the page. 3) Opening in another browser shows no order data and redirects to FR-ORD-310.

#### FR-ORD-120 — Order fields
**Statement:** Each order **shall** store `order_no`, `customer_name`, `phone` (`^\d{8}$`, D-10), `fulfilment` (only `pickup` in this release), `status`, `total_amount`, `consent_at` (FR-ORD-160), `cancel_reason` (optional; required only when `cancelled`, one of the fixed values in FR-ORD-240), `cancel_note` (optional, internal) and `created_at`. An order is not linked to a user account (`customer_id` not used, D-16); `address` **shall** be required only when `fulfilment=delivery`.
- **Source:** Phase0 FR-ORD-002; `init_schema.sql` (`orders`); D-12, D-13; D-14 (list of cancellation reasons)
- **Priority · Phase · Status:** Should · PH5 · planned (current schema lacks `order_no`, `fulfilment`, `consent_at`, `cancel_reason`, `cancel_note`; `customer_id`, `address` are `not null`)
- **Verification:** Inspection — new migration; Test — insert of a pickup order without `customer_id` or address succeeds; `fulfilment=delivery` + no address → error; `cancelled` without `cancel_reason` or with a value not in the list → error
- **Acceptance:** All columns exist. A pickup order is saved without an address.

#### FR-ORD-130 — Order lines
**Statement:** An order **shall** have 1 or more lines (`product_id`, `quantity` 1–9, `unit_price`). The server **shall** take `unit_price` from the published price at order creation time and not use a price sent by the client. `total_amount` **shall** equal Σ(`quantity` × `unit_price`). Lines with unpublished or `out_of_stock` products **shall** be rejected.
- **Rationale:** Phase 0 had no total rule (Complete). Accepting the client's price would allow ordering at a fake price. 9 is the prototype's `CART_MAX_QTY`.
- **Source:** Phase0 FR-ORD-003; `order_items`; D-13; Prototype E (`CART_MAX_QTY = 9`)
- **Priority · Phase · Status:** Should · PH5 · planned (schema exists; no quantity limit or server price rule)
- **Verification:** Test — send a modified client price; `quantity=10`; draft and out_of_stock items
- **Acceptance:** Order without lines → `400`. `quantity=10` → `400`. The server price is stored in the DB. Out_of_stock → `409`, message names the item.

#### FR-ORD-140 — Order status
**Statement:** Order `status` **shall** take only the values `received` («Хүлээн авсан» — "Received"), `preparing` («Бэлтгэж байна» — "Preparing"), `ready` («Авахад бэлэн» — "Ready for pickup"), `picked_up` («Авсан» — "Picked up"), `cancelled` («Цуцалсан» — "Cancelled"). The normal sequence is Received → Preparing → Ready for pickup → Picked up; from any status except «Авсан» ("Picked up") an order **shall** be able to move to «Цуцалсан» ("Cancelled"). «Авсан» and «Цуцалсан» **shall** be final statuses.
- **Rationale:** D-13 (status flow of the admin prototype). Pickup does not need `delivering`; it is added when delivery is enabled (PH8).
- **Source:** Phase0 FR-ORD-004; D-13
- **Priority · Phase · Status:** Should · PH5 · planned (DB enum `order_status` has old values; migration needed)
- **Verification:** Inspection — enum/check; Test — forbidden transitions (FR-ORD-210)
- **Acceptance:** Other values are not accepted by the DB. API values and Mongolian labels map 1:1.

#### FR-ORD-150 — Keep the cart on the device
**Statement:** The cart **shall** be stored without an account, only in that browser's local storage (`product_id`, `quantity`). On `/cart` the guest **shall** be able to change each line's quantity between 1 and 9 and remove lines. Cart contents **shall** persist across page reload, browser close and `ordering_enabled` being turned off. When showing the cart, the system **shall** re-read prices and stock from the API, mark unpublished or sold-out items as «Одоо захиалах боломжгүй» ("Cannot be ordered now") and exclude them from the total. After a successful order the cart **shall** be emptied.
- **Rationale:** D-12 (6): no account, cart in the browser. No personal data is stored in the cart.
- **Source:** D-12, D-13; Prototype E `#/cart`. New requirement, no old ID.
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — Playwright: add 2 items and reload; quantity 0 and 10; open the cart after a fixture item becomes draft
- **Acceptance:** 1) Same contents after reload. 2) Quantity stays within 1–9. 3) An item that became draft is not in the total and is marked. 4) No name or phone in storage.
- **States:** empty — «Сагс хоосон байна» ("Your cart is empty") + «Бүтээгдэхүүн үзэх» ("View products"); error — «Үнийг шалгаж чадсангүй. Дахин оролдоно уу.» ("Could not check prices. Please try again."), checkout button disabled; disabled — FR-PUB-430; success — lines + total.

#### FR-ORD-160 — Checkout fields and consent
**Statement:** `/checkout` **shall** have only name (≥ 2 characters after trim), phone (exactly 8 digits, `^\d{8}$`, D-10) and a personal data consent checkbox. The checkbox **shall** be unchecked by default, and its text states what the data is used for (contacting about the order, notifying progress by SMS). Without consent or with invalid fields, no SMS code **shall** be sent. The API **shall** re-check with the same rules and return `400 VALIDATION_ERROR` on violation. Email and address **shall** not be asked for.
- **Rationale:** Data minimisation (NFR-SEC-500). Phone rule is the same as for inquiry (`order.schema.ts` already uses `phoneSchema`, D-10).
- **Source:** D-10, D-12, D-13; Prototype E `#/checkout`; `packages/validation-schemas/src/common.ts` (`phoneSchema`)
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — name of 1 character, phone `9911223`, `+976 99112233`, no consent — form and API separately
- **Acceptance:** 1) In each case a Mongolian field message (`aria-describedby`), no SMS sent. 2) API `400`, no row created. 3) The form has no email or address input.
- **States:** error — field message + error summary; busy — FR-ORD-170.

#### FR-ORD-170 — SMS one-time code (OTP)
**Statement:** When the checkout fields are valid, the system **shall** send a 6-digit, cryptographically random (NFR-SEC-270), one-time code by SMS to that phone. The code **shall** be valid for 5 minutes after sending and usable only once. When a new code is issued for that phone and purpose, the previous code **shall** become invalid immediately. The order **shall** be created only after the correct code is entered (FR-ORD-110). The UI **shall** show that the code was sent to a masked phone («9911···· дугаарт 6 оронтой код илгээлээ» — "Sent a 6-digit code to 9911····").
- **Rationale:** D-12 (6), D-13. The phone is the orderer's only identifier, so ownership is verified to prevent fake orders with someone else's number. Stricter than the upper limit of NIST SP 800-63B-4 §3.1.3 (≤ 10 min): 5 minutes.
- **Source:** D-12, D-13; Prototype E `#/checkout` (step 2); D-14 (owner 2026-11-08): NIST SP 800-63B-4 §3.1.3, OWASP Authentication / Forgot Password / MFA cheat sheet (§1.5).
- **Priority · Phase · Status:** Should · PH5 · planned (SMS gateway not chosen; candidate verify.mn, §8)
- **Verification:** Test — SMS provider mock: correct code → order; wrong → `400`; after 5 minutes → `410 CODE_EXPIRED`; reuse of a used code → rejected; old code after resend → rejected
- **Acceptance:** 1) Code is 6 digits. 2) An expired, used or replaced code does not create an order. 3) The code does not appear in API responses, logs or URLs (NFR-SEC-270).
- **States:** busy — «Код илгээж байна…» ("Sending code…"); error — «Код буруу байна» ("Incorrect code"), «Кодын хугацаа дууссан — дахин илгээнэ үү» ("Code expired — please resend"), «SMS илгээж чадсангүй. Дахин оролдоно уу.» ("Could not send SMS. Please try again."); success — the order is submitted.

#### FR-ORD-171 — Code resend and attempt limits
**Statement:** The «Кодыг дахин илгээх» ("Resend code") button **shall** become active 60 seconds after the previous send and show the remaining wait («Кодыг дахин илгээх (42 сек)» — "Resend code (42 s)"). The API **shall** not send an SMS for a resend request earlier than 60 seconds. After 5 wrong attempts for one code, the system **shall** invalidate that code and require a new one. If the NFR-SEC-253 limit is exceeded, the system **shall** return `429 RATE_LIMIT_EXCEEDED` and show a message stating the wait time («Хэт олон оролдлого хийлээ. 1 минутын дараа дахин оролдоно уу.» — "Too many attempts. Please try again in 1 minute."). The entered name and phone **shall** be kept.
- **Rationale:** Protects against code guessing (10⁶ combinations), SMS cost and spam. At most 5 codes × 5 attempts = 25 wrong attempts per phone per hour are possible (NFR-SEC-253). NIST SP 800-63B-4 §3.2.2, §3.1.3.2 require a counter of consecutive wrong attempts (≤ 100) that does not reset when a new code is issued; a time-based limit alone does not satisfy this in the long term, so whether to add such a counter is open in §8.
- **Source:** D-13; Prototype E (`RESEND_S = 60`); D-14 (owner 2026-11-08): NIST SP 800-63B-4 §3.2.2, OWASP Authentication cheat sheet (§1.5).
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — resend before 60 s (UI disabled, API `429`); 6th attempt
- **Acceptance:** 1) Button `aria-disabled` for 60 s; the countdown is not announced to screen readers every second. 2) After 5 wrong attempts even the correct code is rejected. 3) Messages contain no HTTP code (NFR-USE-220).

#### FR-ORD-180 — Pickup only, payment in store
**Statement:** When `delivery_enabled=false`, checkout **shall** show no delivery option, a single method «Дэлгүүрээс очиж авна» ("Pick up at the store") and the store address. There is no online payment in this release; checkout and the confirmation page **shall** say «Төлбөрийг дэлгүүрт авахдаа төлнө» ("Pay at the store on pickup"). The API **shall** reject `fulfilment=delivery` requests (FR-SET-240).
- **Rationale:** D-12 (6): pickup only until delivery exists. ADR-002.
- **Source:** D-12, D-13; ADR-002; Prototype E `#/checkout`
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Inspection — checkout has no delivery, address or card fields; Test — `fulfilment=delivery` → `403`
- **Acceptance:** 0 delivery or online payment elements. The store address is visible.

#### FR-ORD-190 — Total, no hidden fees
**Statement:** Before the order is confirmed, checkout **shall** show each line's name, quantity, unit price, line total and the grand total in MNT. The total **shall** equal the Σ of FR-ORD-130 and contain no extra charges such as delivery or service fees. If the server price differs from the displayed price, the system **shall** show the new total without creating the order and ask for confirmation again.
- **Rationale:** D-13: no hidden fees. The amount paid at the store equals what was shown at checkout.
- **Source:** D-13; Prototype E `#/checkout`
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — after opening checkout, admin changes the price, then order
- **Acceptance:** 1) UI total = DB `total_amount`. 2) 0 extra fee lines. 3) When the price changed: `409`, the new total is shown, no row is created.

#### FR-ORD-200 — Order management (admin)
**Statement:** Admin **shall** be able to view and search orders, change status and cancel with a reason. Courier assignment is not in this release (§1.2).
- **Source:** Phase0 FR-ORD-005, 006; D-13
- **Priority · Phase · Status:** Should · PH5 · planned (UI is FR-ADM-600)
- **Verification:** children

#### FR-ORD-210 — View orders and change status
**Statement:** The admin API **shall** return orders newest first and change `status` only through the allowed transitions of FR-ORD-140. For forbidden transitions (e.g. `picked_up → preparing`, `cancelled → *`) it **shall** return `409`. Transition rules **shall** be checked in the service layer. Each change **shall** create an audit record with the old and new status (FR-AUD-110).
- **Source:** Phase0 FR-ORD-005; RLS `orders_update_admin`; D-13
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — each allowed and forbidden transition; anon/customer; audit row
- **Acceptance:** Allowed → `200` + 1 audit row. Forbidden → `409`, status unchanged. Customer → `403`, anon → `401`.

#### FR-ORD-230 — «Авахад бэлэн» ("Ready for pickup") SMS notification
**Statement:** When an order moves to `ready`, the system **shall** send one SMS to the orderer's phone with the order number, a "ready for pickup" notice and the store address. The SMS template **shall** have a `{no}` placeholder. If sending the SMS fails, the status change **shall** be kept, admin is shown «SMS илгээгдсэнгүй — утсаар холбогдоно уу» ("SMS not sent — please contact by phone"), and a resend option is given. No SMS **shall** be sent for status changes other than `ready` and `cancelled` (FR-ORD-240).
- **Rationale:** D-13: the orderer knows when to go to the store. D-14: cancellation is also notified by SMS.
- **Source:** D-13; Prototype E admin (`smsReady` template, «SMS илгээж бэлэн болгох» — "Send SMS and mark ready"); D-14
- **Priority · Phase · Status:** Should · PH5 · planned (SMS gateway §8; candidate verify.mn)
- **Verification:** Test — SMS provider mock: `ready` → 1 SMS, `preparing`, `picked_up` → 0; provider error → status `ready` + warning
- **Acceptance:** 1) The SMS contains the order number. 2) 0 duplicate SMS per transition. 3) On error, a notice to admin and retry.

#### FR-ORD-240 — Cancel with a reason
**Statement:** When cancelling an order in any status except «Авсан» ("Picked up"), admin **shall** choose a reason from a fixed list: `out_of_stock` («Бараа дууссан» — "Out of stock"), `customer_request` («Хэрэглэгч хүссэн» — "Customer request"), `pickup_expired` («Авах хугацаа хэтэрсэн» — "Pickup time expired"), `other` («Бусад» — "Other"). Admin may add an internal note (≤ 300 characters), and the note **shall** be required when `other` is chosen. The system **shall** store the reason in `cancel_reason`, the note in `cancel_note`, and both in the audit log. The internal note **shall** never be visible to the orderer (FR-ORD-320, SMS). After cancellation the system **shall** send one SMS to the orderer's phone with the order number, a "cancelled" notice and the reason label; if the SMS fails, the cancellation **shall** be kept and, as in FR-ORD-230, admin gets a warning and a resend option. The FR-ADM-710 confirmation **shall** appear before cancelling. When delivery is enabled (PH8), `delivery_unavailable` («Хүргэх боломжгүй» — "Delivery not possible") is added to the list; this value **shall** not exist in this release.
- **Rationale:** D-14: the orderer learns why the order was cancelled in clear, fixed wording; free text risks leaking personal/internal information and inconsistent wording, so only the label goes to the orderer. The note is required for «Бусад» ("Other") so the reason is not lost in the internal record.
- **Source:** D-13; Prototype E admin; D-14 (owner 2026-11-08: fixed reasons, SMS). Hiding the note from the orderer and making it required for «Бусад» are the requirement writer's choices (owner's instruction to show «бусад» carefully) — §7.4.
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — no reason → `400`; value not in the list → `400`; `other` + no note → `400`; `picked_up` → `409`; success → reason in audit, 1 SMS mock call (without the note); provider error → `cancelled` + warning
- **Acceptance:** 1) 0 cancellations without a reason. 2) A cancelled order's status does not change again. 3) 0 `cancel_note` in SMS and lookup responses. 4) SMS ≤ 1 per cancellation.

#### FR-ORD-300 — See only your own order
**Statement:** An order **shall** be readable only by admin and that orderer (through the FR-ORD-310 verification). Another order's data **shall** not be included in the response.
- **Source:** Phase0 FR-ORD-007; RLS `orders_select_own_or_admin`; D-12, D-13
- **Priority · Phase · Status:** Should · PH5 · partial (RLS exists; guest verification planned)
- **Verification:** Test — A/B orders: A's phone + B's number → not found; anon direct DB select → 0 rows
- **Acceptance:** A's response contains no B order.

#### FR-ORD-310 — Check your order
**Statement:** On the `/order-status` page, a guest enters a phone (8 digits) and an order number, and **shall** see the order status, items and total only after verifying the OTP sent to that phone (FR-ORD-170, FR-ORD-171). When the phone and number do not match, the system **shall** not reveal whether the order exists, give the same response as for a match («Мэдээлэл таарвал SMS код ирнэ» — "If the details match, an SMS code will be sent") and send no SMS. This page **shall** work even when `ordering_enabled=false`.
- **Rationale:** D-12, D-13: an orderer without an account checks progress. Prevents viewing others' data by guessing numbers (NFR-SEC-320).
- **Source:** D-13; Prototype E `#/order-status`. New requirement.
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — correct pair + OTP → status; wrong pair → same response, 0 SMS; no OTP → 0 data
- **Acceptance:** 1) 0 order data in the API response without OTP. 2) Responses (text, status code) for matching and non-matching pairs are identical. 3) The page works when ordering is closed.
- **States:** busy; error — «Код буруу байна» ("Incorrect code"), limit (FR-ORD-171); success — FR-ORD-320.

#### FR-ORD-320 — Progress timeline
**Statement:** A verified lookup response **shall** show the 4 steps of FR-ORD-140 (Received → Preparing → Ready for pickup → Picked up) in order, marking the current step with text (not color alone). «Цуцалсан» ("Cancelled") **shall** not be a timeline step: for a cancelled order, instead of the timeline, the system **shall** show one line «Захиалга цуцлагдсан» ("Order cancelled"), the FR-ORD-240 reason label (e.g. «Шалтгаан: Бараа дууссан» — "Reason: Out of stock") and the cancellation date. For `other` the label **shall** be «Бусад» ("Other") and the internal note (`cancel_note`) not shown.
- **Source:** D-13; Prototype E `#/order-status`; D-14 (owner 2026-11-08: not a timeline step, one line + reason).
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — fixture for each status, a cancelled fixture for each reason (`other` + with a note); axe
- **Acceptance:** 1) The current step has `aria-current="step"`. 2) For a cancelled order, 0 timeline steps, 1 «Захиалга цуцлагдсан» line, the reason label is visible. 3) 0 `cancel_note` text in the DOM and API response.
### 4.15 PWA (FR-PWA)

> **D-11 (2026-10-30):** the mobile experience in this release is a PWA on the Next.js web app (G7). Native mobile (§4.12) comes after G7 succeeds. A PWA requires HTTPS (NFR-SEC-110). Lighthouse 12 removed the PWA category, so installability is checked with DevTools and on real devices.

#### FR-PWA-100 — Installability
**Statement:** A guest **shall** be able to install the web app to their device home screen like an app.
- **Source:** Owner decision D-11; G7
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** children

#### FR-PWA-110 — Web app manifest
**Statement:** The web app **shall** provide a manifest through `app/manifest.ts`: `name` «Ногоолин», `short_name`, `lang: mn`, `start_url: /`, `scope: /`, `display: standalone`, `theme_color` and `background_color` taken from the C design tokens, 192×192 and 512×512 PNG icons, and a `purpose: maskable` icon.
- **Rationale:** Browser install criteria; the brand is D-08 C.
- **Source:** D-11; Next.js App Router metadata (`manifest.ts`)
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Inspection + Demonstration — DevTools → Application → Manifest.
- **Acceptance:** 0 manifest errors and warnings. The maskable icon fits the safe zone.

#### FR-PWA-120 — iOS settings
**Statement:** Every page **should** include `apple-touch-icon` (180×180) and the `apple-mobile-web-app-capable`, `apple-mobile-web-app-title`, `apple-mobile-web-app-status-bar-style` meta tags.
- **Rationale:** iOS Safari does not fully support manifest icons.
- **Source:** D-11
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Demonstration — «Add to Home Screen» on an iPhone.
- **Acceptance:** The Nogoolin icon and name appear on the home screen; when opened, there is no Safari UI.

#### FR-PWA-130 — «Install app» button
**Statement:** When the app is not installed, the site **may** offer an «Апп болгон суулгах» (Install as app) button: on browsers that support `beforeinstallprompt` it opens the system install dialog; on iOS Safari it shows a Mongolian instruction «Share → Add to Home Screen». The button is hidden when the app is already installed (`display-mode: standalone`) or when the user has dismissed it.
- **Rationale:** Scope chosen by the owner (2026-10-30).
- **Source:** D-11
- **Priority · Phase · Status:** Could · PH5 · planned
- **Verification:** Demonstration — Android Chrome and iOS Safari.
- **Acceptance:** The correct flow appears on both platforms. The button is not visible after installation. The dismiss decision is kept within the session.

#### FR-PWA-200 — Service worker and offline
**Statement:** The web app **shall** behave understandably offline by means of a service worker.
- **Source:** Owner decision D-11; G7
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** children

#### FR-PWA-210 — Service worker registration
**Statement:** The service worker **shall** be registered only in the production build, with `/` scope. It **shall** not be registered in development. The cache boundary is NFR-SEC-260.
- **Rationale:** In dev, the cache hides updates and causes bugs.
- **Source:** D-11
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — in the production build `navigator.serviceWorker.controller` exists; in `next dev` there are 0 registrations.
- **Acceptance:** The expected result in both environments.

#### FR-PWA-220 — Offline page
**Statement:** When there is no network and the user opens a page that is not in the cache, the system **shall** show a Mongolian-language `/offline` page («Интернэт холболтгүй байна» (No internet connection), a «Дахин оролдох» (Try again) button, a link to the previously viewed catalog).
- **Rationale:** A branded page with an action instead of the browser's «No internet» screen (NFR-USE-220).
- **Source:** D-11
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — open an uncached URL in Playwright offline mode.
- **Acceptance:** `/offline` is shown. After the network is restored, pressing «Дахин оролдох» opens the requested page.

#### FR-PWA-230 — Showing the viewed catalog offline
**Statement:** The public `/`, `/products`, `/products/[slug]` pages that the guest opened before, the category data and the product images **should** be stored with a stale-while-revalidate strategy and be shown offline. The cache has an upper limit (pages ≤ 50, images ≤ 200, oldest removed first).
- **Rationale:** Scope chosen by the owner; browsing the catalog in rural areas with weak networks.
- **Source:** D-11
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — open 3 products online, go offline and open them again.
- **Acceptance:** All three open with their images. When offline, a small note shows that price and stock information may be outdated. When the limit is exceeded, the oldest entry is removed.

#### FR-PWA-240 — Service worker update
**Statement:** When a new version is deployed, the new service worker **should** activate and delete the cache of the old version.
- **Rationale:** Prevents getting stuck with old JS/HTML.
- **Source:** D-11
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — serve two builds one after another and check Cache Storage.
- **Acceptance:** From the next load on, only the new version's cache remains.

#### FR-PWA-250 — Inquiry while offline
**Statement:** When an inquiry is sent offline, the form **shall** show the message «Интернэт холболтгүй байна. Холболт сэргэсний дараа дахин илгээнэ үү.» (No internet connection. Please send again after the connection is restored.) and keep the entered values. The request **shall** not be put into a hidden queue (background sync).
- **Rationale:** It must be clear to the user whether it was sent (G2, FR-INQ-170).
- **Source:** D-11; FR-INQ-170
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — submit the form in Playwright offline mode.
- **Acceptance:** The message is shown, the fields are not cleared, no network request remains queued, and no row is created in the DB.

## 5. Non-functional requirements {#5-функциональ-бус-шаардлага}

### 5.1 Performance (NFR-PERF)

> **The measurement rule applies to all NFR-PERF (NFR-PERF-100).** The thresholds here are **provisional** values aligned with G3. They are finalised after the PH2 baseline measurement. An unmeasured result is not recorded as pass.

#### NFR-PERF-100 — Measurement protocol
**Statement:** Evidence for all performance requirements **shall** be measured according to the protocol below, with the raw samples stored in `docs/quality/perf-baseline.md`.
- **Rationale:** Measurements must be repeatable and metric names must not change (ADVANCED-WEB-GUIDE §1, §4, F-08).
- **Source:** ADVANCED-WEB-GUIDE F-08; v1.0 NFR-04 (10-run method)
- **Priority · Phase · Status:** Must · PH2 · planned
- **Verification:** children

#### NFR-PERF-110 — Lab measurement conditions
**Statement:** Lab measurements **shall** be taken on a production build (`next build` + `next start` or staging), with the Lighthouse CLI mobile preset (simulated throttling: Slow 4G, CPU 4×), cold cache, 1 warm-up + 5 samples, and reported as median and min–max. The browser version, viewport, DPR, seed data and commit hash are recorded.
- **Source:** ADVANCED-WEB-GUIDE §4 «Хэмжилтийг шударга тайлагнах» (Reporting measurements honestly)
- **Priority · Phase · Status:** Must · PH2 · planned
- **Verification:** Inspection — all 6 fields complete in every row of perf-baseline.md.
- **Acceptance:** Every measurement row: build, preset, sample=5 (+1 warm-up), median, min–max, browser/version, commit.

#### NFR-PERF-120 — Separating lab and field
**Statement:** Lab (Lighthouse) and field (real-user, for example Vercel Speed Insights or CrUX) values **shall** be reported in separate columns; a lab value **shall** not be called field, and a value from one fixture **shall** not be called a value for all devices.
- **Source:** ADVANCED-WEB-GUIDE §4
- **Priority · Phase · Status:** Must · PH6 · planned
- **Verification:** Inspection
- **Acceptance:** Every report table is marked «lab» or «field».

#### NFR-PERF-130 — Baseline for finalising thresholds
**Statement:** At the end of PH2 the owner **shall** approve the thresholds of NFR-PERF-210…250 based on a baseline measurement of the three pages `/`, `/products`, `/products/[slug]`; until approval they are marked provisional.
- **Source:** ADVANCED-WEB-GUIDE F-08; roadmap PH2
- **Priority · Phase · Status:** Must · PH2 · planned
- **Verification:** Inspection
- **Acceptance:** A baseline for 3 pages in perf-baseline.md; an «approved» mark in the SRS.

#### NFR-PERF-200 — Page performance (Web Vitals)
**Statement:** The main public pages (`/`, `/products`, `/products/[slug]`) **shall** meet the thresholds below under the conditions of NFR-PERF-100.
- **Rationale:** G3; Mongolian mobile users.
- **Source:** Phase0 NFR-PERF-001…003; v1.0 NFR-04; G3
- **Priority · Phase · Status:** Must · PH5 · unknown (not measured)
- **Verification:** children

#### NFR-PERF-210 — Lighthouse Performance score
**Statement:** The median Lighthouse Performance score of each of the three main pages **shall** be ≥ 90 (provisional).
- **Rationale:** F-07: the three different thresholds — Phase 0's ≥ 80 (list), ≥ 85 (detail) and G3's ≥ 90 — were merged into the G3 value.
- **Source:** Phase0 NFR-PERF-001, NFR-PERF-003; G3
- **Priority · Phase · Status:** Must · PH5 · unknown (not measured)
- **Verification:** Test — Lighthouse CI.
- **Acceptance:** Median of 5 samples ≥ 90 for each of the 3 pages.

#### NFR-PERF-220 — Largest Contentful Paint
**Statement:** The median lab LCP of the three main pages **shall** be ≤ 2.5 s (provisional).
- **Rationale:** Phase 0's ambiguous wording «loads in 2 seconds» was turned into a named metric and aligned with G3's LCP < 2.5 s.
- **Source:** Phase0 NFR-PERF-002; v1.0 NFR-04 (2.0 s, 9/10 runs → replaced with LCP 2.5 s, median; OPEN); G3
- **Priority · Phase · Status:** Must · PH5 · unknown (not measured)
- **Verification:** Test — Lighthouse CI.
- **Acceptance:** Median LCP ≤ 2500 ms for each of the 3 pages; on `/` with the intro active, the LCP element is text or an image, not the canvas.

#### NFR-PERF-230 — Cumulative Layout Shift
**Statement:** The median lab CLS of the three main pages **shall** be ≤ 0.1.
- **Source:** ADVANCED-WEB-GUIDE §4 CLS; G3
- **Priority · Phase · Status:** Must · PH5 · unknown (not measured)
- **Verification:** Test — Lighthouse CI.
- **Acceptance:** median CLS ≤ 0.1, on every page.

#### NFR-PERF-240 — Interaction response (INP / TBT)
**Statement:** The 75th percentile of field INP **shall** be ≤ 200 ms. When field data is not available, the lab median Total Blocking Time ≤ 200 ms is used as a proxy metric and named «TBT (lab)».
- **Source:** ADVANCED-WEB-GUIDE §4, §6 (`"use client"` boundary)
- **Priority · Phase · Status:** Should · PH6 · unknown (not measured)
- **Verification:** Test (lab TBT) + Analysis (field INP, after launch)
- **Acceptance:** Lab TBT median ≤ 200 ms; field INP p75 ≤ 200 ms (launch + 4 weeks).

#### NFR-PERF-300 — Asset and bundle budget
**Statement:** Loading 3D, fonts and JavaScript **shall** not block the first paint or LCP.
- **Source:** Phase0 NFR-PERF-005, FR-3D-009; ADVANCED-WEB-GUIDE §4, §6
- **Priority · Phase · Status:** Must · PH5 · partial
- **Verification:** children

#### NFR-PERF-310 — GLB size
**Statement:** The intro GLB file **shall** be ≤ 5 MB after Draco (gltf-pipeline) compression.
- **Source:** Phase0 FR-3D-009, NFR-PERF-005 (sentence 1); ADR-001; G3
- **Priority · Phase · Status:** Must · PH5 · planned (no GLB, `DEITY_GLB_URL = null`)
- **Verification:** Inspection — `stat -c %s` or a build check script.
- **Acceptance:** File size ≤ 5 242 880 bytes.

#### NFR-PERF-320 — Deferred loading of the 3D bundle
**Statement:** `three`, `@react-three/fiber`, `@react-three/drei` **shall** be loaded only in the intro/hero component via `next/dynamic` (or an equivalent dynamic import), and **shall** not be included in the initial-render JS chunk of `/` or in the chunks of other routes.
- **Source:** ADVANCED-WEB-GUIDE §4 render-blocking, §6; F-09
- **Priority · Phase · Status:** Must · PH5 · implemented (`hero-intro.tsx:21` `dynamic(() => import('./intro-scene'))`)
- **Verification:** Inspection + Analysis — `next build` chunk report (`@next/bundle-analyzer`).
- **Acceptance:** 0 `three` modules in the chunks of `/products`, `/products/[slug]`; 0 in the initial chunk of `/`.

#### NFR-PERF-330 — Font loading
**Statement:** Web fonts **shall** be self-hosted via `next/font` (`display: swap`), and external font CSS `<link>` **shall** not be loaded in a render-blocking way.
- **Rationale:** The C design uses Literata + Golos Text (D-08); the prototype uses a Google Fonts `<link>`.
- **Source:** ADVANCED-WEB-GUIDE §4, §6, F-09
- **Priority · Phase · Status:** Must · PH5 · planned (no font configuration in `apps/web/src/app/layout.tsx`)
- **Verification:** Inspection + Test — 0 fonts in Lighthouse «render-blocking resources».
- **Acceptance:** 0 `fonts.googleapis.com` links in production HTML; 0 fonts in the Lighthouse render-blocking list.

#### NFR-PERF-340 — Intro frame time
**Statement:** During the intro camera transitions, the median frame time **may** be ≤ 20 ms on a reference mid-tier Android device (or Chrome CPU 4× throttle).
- **Source:** ADVANCED-WEB-GUIDE §4 animation
- **Priority · Phase · Status:** Could · PH6 · unknown (not measured)
- **Verification:** Test — Performance trace, one transition.
- **Acceptance:** Median frame ≤ 20 ms; long tasks (> 50 ms) ≤ 1 per transition.

#### NFR-PERF-350 — Service worker and performance
**Statement:** The PWA service worker (FR-PWA-210) **should** not slow the LCP of the home, list and detail pages by more than 100 ms compared with no SW. The 3D intro bundle and GLB **shall** not be precached at install time.
- **Rationale:** D-11; G3. Precaching increases first-load traffic, and the 3D asset is the largest file.
- **Source:** Owner decision D-11 (2026-10-30).
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — compare median LCP with/without SW using the NFR-PERF-110 protocol; check in DevTools Cache Storage that `.glb` and the three.js chunk are absent after install.
- **Acceptance:** LCP difference ≤ 100 ms. No GLB or 3D chunk in the precache after install.

#### NFR-PERF-400 — Images
**Statement:** Product images **shall** load at the needed size without a negative effect on LCP and CLS.
- **Source:** Phase0 NFR-PERF-006, NFR-PERF-007, NFR-SCA-004; F-07
- **Priority · Phase · Status:** Must · PH5 · partial
- **Verification:** children

#### NFR-PERF-410 — Do not defer above-the-fold images
**Statement:** Images visible in the first viewport (the first 4 cards in the list, the main image on the detail page) **shall** load with `priority` (eager, `fetchpriority="high"`) and **shall** not get `loading="lazy"`.
- **Rationale:** F-07: Phase 0 NFR-PERF-007 «all list images lazy» conflicted with the LCP rule; this was resolved by splitting it into -410/-420.
- **Source:** Phase0 NFR-PERF-007 (reworded); ADVANCED-WEB-GUIDE §4 «LCP зураг lazy байна» (LCP image is lazy)
- **Priority · Phase · Status:** Must · PH3 · implemented (`apps/web/src/app/products/(list)/page.tsx:89` `priority={i < 4}`, `product-gallery.tsx:29`)
- **Verification:** Inspection + Test — Lighthouse «LCP image was lazily loaded» audit pass.
- **Acceptance:** Lighthouse lazy-LCP audit passes on 2 pages.

#### NFR-PERF-420 — Defer below-the-fold images
**Statement:** Product images outside the first viewport **shall** load lazily.
- **Source:** Phase0 NFR-PERF-007 (reworded)
- **Priority · Phase · Status:** Must · PH3 · implemented (`next/image` default lazy, `product-card.tsx`)
- **Verification:** Inspection
- **Acceptance:** `<img loading="lazy">` from the 5th card on.

#### NFR-PERF-430 — Image size and srcset
**Statement:** All product images on public pages **shall** have `width`/`height` or `fill` + `sizes`, and provide versions suited to the screen size through `srcset`.
- **Source:** ADVANCED-WEB-GUIDE §4, §6; F-09
- **Priority · Phase · Status:** Must · PH3 · implemented (public components use `next/image` `fill`+`sizes`); admin `<img>` is out of scope
- **Verification:** Inspection — 0 `<img>` in `apps/web/src/components/public`.
- **Acceptance:** 0 raw `<img>` on public routes; every `next/image` has `sizes` or a fixed size.

#### NFR-PERF-440 — Modern image formats
**Statement:** When the browser supports it, product images **shall** be delivered in WebP or AVIF format.
- **Source:** Phase0 NFR-PERF-006
- **Priority · Phase · Status:** Should · PH5 · implemented (`next/image` optimizer; `next.config.ts` `remotePatterns`)
- **Verification:** Test — `Content-Type` of a request with the `Accept: image/webp` header.
- **Acceptance:** Response is `image/webp` or `image/avif`.

#### NFR-PERF-450 — Delivery via CDN
**Statement:** Product images **shall** not pass through the API server and **shall** be delivered via the Supabase Storage CDN or Vercel Image Optimization.
- **Source:** Phase0 NFR-SCA-004
- **Priority · Phase · Status:** Must · PH7 · partial (Supabase Storage locally; cloud CDN in PH7)
- **Verification:** Inspection — host of the image URL.
- **Acceptance:** The host of image requests is `*.supabase.co` or `/_next/image`; API host 0.

#### NFR-PERF-500 — API performance
**Statement:** The public read API **shall** meet the response-time threshold under the load conditions of NFR-PERF-510 and return cache headers according to NFR-PERF-520.
- **Source:** Phase0 NFR-PERF-004, NFR-PERF-008
- **Priority · Phase · Status:** Must · PH6 · partial
- **Verification:** children

#### NFR-PERF-510 — Read endpoint response time
**Statement:** `GET /api/v1/products`, `/products/{slug}`, `/categories` **shall** respond with p95 ≤ 500 ms under 10 concurrent users and a 60 s load (staging, seed of 30 products).
- **Rationale:** Phase 0's vague condition «normal load» was replaced with numeric values.
- **Source:** Phase0 NFR-PERF-004
- **Priority · Phase · Status:** Should · PH6 · unknown (not measured)
- **Verification:** Test — autocannon or k6.
- **Acceptance:** p95 ≤ 500 ms for each of the 3 endpoints, error rate 0%.

#### NFR-PERF-520 — Cache-Control header
**Statement:** Public read endpoints **shall** return the header `Cache-Control: public, max-age=60, stale-while-revalidate=300` (or the value approved in PH2); admin endpoints return `private, no-store`.
- **Source:** Phase0 NFR-PERF-008
- **Priority · Phase · Status:** Should · PH5 · planned (no Cache-Control configuration found in `backend/api/src`)
- **Verification:** Test — check the header.
- **Acceptance:** 3 public endpoints `public`; `/admin/*` `no-store`.

#### NFR-PERF-600 — Capacity
**Statement:** The API **shall** be able to scale horizontally by adding instances.
- **Source:** Phase0 NFR-SCA-001
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### NFR-PERF-610 — Stateless API
**Statement:** The API **shall** not keep session or user state in process memory between requests; all state lives in the JWT and Supabase.
- **Source:** Phase0 NFR-SCA-001; ADR-007
- **Priority · Phase · Status:** Must · PH3 · implemented (JWT auth; no in-memory session)
- **Verification:** Inspection — 0 module-level mutable user state in `backend/api/src` (except the rate-limit store, see REVIEW).
- **Acceptance:** The same request behind 2 instances gives the same result.

### 5.2 Security (NFR-SEC)

#### NFR-SEC-100 — Transport and perimeter protection
**Statement:** The system **shall** encrypt all network traffic and apply protection before requests reach the API and at the API boundary.
- **Rationale:** 4-layer defense-in-depth (01-vision §6, 08-security).
- **Source:** Phase0 NFR-SEC-001, 006, 007, 012
- **Priority · Phase · Status:** Must · PH3/PH7 · partial
- **Verification:** children

#### NFR-SEC-110 — HTTPS
**Statement:** In production, all web and API requests **shall** go over HTTPS with TLS 1.2 or higher. HTTP requests **shall** be redirected to HTTPS with 301/308. HSTS **shall** be `max-age ≥ 31536000`.
- **Rationale:** Protects personal data such as phone and name in transit.
- **Source:** Phase0 NFR-SEC-001; code `backend/api/src/plugins/helmet.ts` (HSTS)
- **Priority · Phase · Status:** Must · PH7 · partial (HSTS header exists; production domain/TLS in PH7)
- **Verification:** Test — on the production domain run `curl -I http://…` and a TLS scanner (for example `testssl.sh`).
- **Acceptance:** HTTP → 301/308. TLS 1.0/1.1 is not accepted. The HSTS header is present.

#### NFR-SEC-120 — Edge WAF
**Statement:** In production, Cloudflare WAF **shall** sit in front of the web and API domains with the managed ruleset enabled.
- **Rationale:** Protection layer 1.
- **Source:** Phase0 NFR-SEC-012
- **Priority · Phase · Status:** Should · PH7 · planned
- **Verification:** Inspection — check the DNS proxy status and the WAF configuration.
- **Acceptance:** Both domains are «proxied». Managed rules are on.

#### NFR-SEC-130 — CORS allowlist
**Statement:** The API **shall** allow browser cross-origin requests only from the origins listed in the `ALLOWED_ORIGINS` env. It **shall** not return CORS headers to other origins. Origins **shall** not be hard-coded.
- **Rationale:** Prevents credentialed requests from external sites.
- **Source:** Phase0 NFR-SEC-006; code `backend/api/src/plugins/cors.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/plugins/cors.ts`)
- **Verification:** Test — send requests with allowed and disallowed `Origin` headers.
- **Acceptance:** For an allowed origin, `Access-Control-Allow-Origin` comes back with that origin. For others, the header is absent.

#### NFR-SEC-140 — Secure HTTP headers
**Statement:** The API **shall** set the `@fastify/helmet` headers (CSP `default-src 'self'`, HSTS, `X-Content-Type-Options: nosniff`, frame protection) on all responses. Web responses **shall** have CSP and `X-Content-Type-Options` headers.
- **Rationale:** Reduces the impact of XSS and clickjacking.
- **Source:** Phase0 NFR-SEC-007; code `backend/api/src/plugins/helmet.ts`
- **Priority · Phase · Status:** Must · PH3 · partial (API implemented; the web CSP header was not checked — `unknown (not checked)`)
- **Verification:** Test — check the response headers of the API and the web.
- **Acceptance:** Every listed header is present.

#### NFR-SEC-200 — Input and output protection
**Statement:** The system **shall** validate all input and protect against injection and XSS.
- **Rationale:** OWASP Top 10 A03.
- **Source:** Phase0 NFR-SEC-002…004, 011; plan F-05
- **Priority · Phase · Status:** Must · PH3 · partial
- **Verification:** children

#### NFR-SEC-210 — Request schema validation
**Statement:** For every route that accepts a body, query or path param (UUID), the API **shall** validate it with a shared Zod schema before the handler and return `400` on violation.
- **Rationale:** Wrong or malicious data does not reach the DB.
- **Source:** Phase0 NFR-SEC-003; code `backend/api/src/hooks/validate.ts`, `packages/validation-schemas/src/`
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/hooks/validate.ts`: `validateBody`, `validateParams` (2026-10-30); every route with a UUID param). The param part of the «partial» rating in audit QA-05 §4.3 has been fixed; the maximum length of inquiry fields (audit M1) remains open.
- **Verification:** Inspection — check that every route with a body/query has `validateBody` or `safeParse`. Test — `api.integration.test.ts` («invalid body → 400»).
- **Acceptance:** All mutating routes have a schema. 0 routes without validation.

#### NFR-SEC-220 — Protection against SQL injection
**Statement:** The API **shall** talk to the DB only through the Supabase query builder or parameterised RPC. Concatenating user values into SQL strings **shall** be forbidden.
- **Rationale:** SQL injection.
- **Source:** Phase0 NFR-SEC-004; code `backend/api/src/repositories/supabase/`
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/repositories/supabase/`; no raw SQL found)
- **Verification:** Inspection — search for raw SQL and templated queries with `grep`. Also do a code review.
- **Acceptance:** 0 cases of user values concatenated into SQL strings.

#### NFR-SEC-230 — File upload validation
**Statement:** The API **shall** check both the extension and the MIME type of every uploaded file against an allowlist on the server side, and reject non-matching files individually without storing them.
- **Rationale:** Prevents malicious files from entering storage.
- **Source:** Phase0 NFR-SEC-011; code `backend/api/src/services/media.service.ts:14`
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/services/media.service.ts`)
- **Verification:** Test — `api.integration.test.ts` («invalid file rejected individually», «all invalid → 400»).
- **Acceptance:** A `text/plain` file named `.jpg` is rejected. Valid files are stored.

#### NFR-SEC-240 — Output escaping (XSS)
**Statement:** The web **shall** render dynamic data (any text entered by a user or admin: product name, description, usage instructions, category name, inquiry name and message) only through React text interpolation. `dangerouslySetInnerHTML` **shall** be used only for JSON-LD `<script type="application/ld+json">`, and only when the `<` character inside the JSON is escaped as `\u003c`.
- **Rationale:** Risk that admin-entered text closes the script tag with `</script>` and injects HTML (ADVANCED-WEB-GUIDE §5, F-05).
- **Source:** plan F-05; code `apps/web/src/app/products/[slug]/page.tsx:85` (`JSON.stringify(jsonLd)` without escaping)
- **Priority · Phase · Status:** Must · PH3 · partial (JSON-LD is not escaped)
- **Verification:** Test — publish a product named `</script><img src=x onerror=alert(1)>` and check the DOM of the detail page. Inspection — grep for `dangerouslySetInnerHTML`.
- **Acceptance:** No `img[src=x]` element is created in the DOM. JSON-LD stays valid JSON. `dangerouslySetInnerHTML` appears only in escaped JSON-LD.

#### NFR-SEC-250 — Rate limit
**Statement:** The API **shall** set a request limit per IP.
- **Rationale:** Protects against brute force and spam.
- **Source:** Phase0 NFR-SEC-002
- **Priority · Phase · Status:** Must · PH3 · partial
- **Verification:** children

#### NFR-SEC-251 — General limit
**Statement:** The API **shall** return `429 RATE_LIMIT_EXCEEDED` for requests from one IP that exceed `RATE_LIMIT_GENERAL_MAX` (100 in production) within 15 minutes.
- **Rationale:** Common abuse.
- **Source:** Phase0 NFR-SEC-002; code `backend/api/src/plugins/rate-limit.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/plugins/rate-limit.ts`). The in-memory store works only within a single instance.
- **Verification:** Test — check with an env where max is reduced.
- **Acceptance:** Request max+1 returns `429` in the `{error, code}` shape.

#### NFR-SEC-252 — Login limit
**Statement:** When more than 5 login or password reset attempts are made from one IP within 15 minutes, the system **shall** reject the next attempt.
- **Rationale:** Password guessing attacks.
- **Source:** Phase0 NFR-SEC-002 (auth part). Login goes through Supabase Auth, not Fastify, so the limit is set in the Supabase Auth configuration.
- **Priority · Phase · Status:** Must · PH7 · unknown (not checked — `[auth.rate_limit]` in `supabase/config.toml` and the cloud configuration were not checked)
- **Verification:** Inspection (Supabase Auth rate limit configuration) and Test — make 6 wrong logins.
- **Acceptance:** The 6th attempt is rejected.

#### NFR-SEC-253 — SMS code sending limit
**Statement:** The API **shall** limit OTP SMS sending to 5 per phone number per hour and 10 per IP per hour, with at least 60 seconds between consecutive sends to one phone, and **shall** return `429 RATE_LIMIT_EXCEEDED` without sending an SMS for requests over the limit. The limit values are configurable via env, and the production defaults **shall** be the values above.
- **Rationale:** SMS costs money. Protects against spamming other people's numbers (SMS pumping) and code guessing (FR-ORD-171).
- **Source:** D-13; NFR-SEC-250; D-14 (owner 2026-11-08): NIST SP 800-63B-4 §3.2.2, OWASP Authentication / Forgot Password cheat sheet (§1.5).
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — with an env where limits are reduced, per phone and per IP; a 2nd request to one phone within 60 s
- **Acceptance:** Request max+1 gets `429`; SMS provider mock calls do not exceed max; 0 second SMS within 60 s.

#### NFR-SEC-260 — Service worker cache boundary
**Statement:** The service worker **shall** never store responses to the following requests in the cache: the `/admin*`, `/login`, `/auth/*`, `/reset-password`, `/update-password`, `/checkout`, `/order/*`, `/order-status` pages; requests with an `Authorization` header; non-GET requests; the API `/orders*`, `/admin/*`. Personal data **shall** come only from the network.
- **Rationale:** D-11. Prevents another person from viewing personal information or admin data offline on a shared device after sign out (NFR-SEC-320).
- **Source:** Owner decision D-11 (2026-10-30).
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Test — Playwright: after signing in as admin and visiting protected pages, list all URLs in Cache Storage and check that none of the paths above are present.
- **Acceptance:** 0 responses from protected paths or private API in Cache Storage. Offline, these pages show the FR-PWA-220 offline page.

#### NFR-SEC-270 — One-time code storage
**Statement:** The system **shall** generate the OTP with a cryptographically secure random generator (CSPRNG) and store it only in hashed form, together with the phone, purpose (`checkout` or `lookup`), expiry time and number of wrong attempts. When a new code is issued for a given phone and purpose, the previous code row **shall** become invalid. The code **shall** not be written to API responses, logs (including SMS provider request/response logs), analytics or URLs. A code for one purpose **shall** be invalid for another purpose.
- **Rationale:** Even if the DB or logs leak, no valid code is exposed. NIST SP 800-63B-4 §3.1.3 (approved random bit generator, accepted only once), OWASP Forgot Password cheat sheet (store tokens hashed, single-use).
- **Source:** D-13 (FR-ORD-170). New requirement. D-14 (owner 2026-11-08): NIST, OWASP (§1.5).
- **Priority · Phase · Status:** Must · PH5 · planned
- **Verification:** Inspection — OTP service, log configuration, SMS client logs; Test — no plain code in the DB, a `lookup` code is rejected at checkout, the old code is rejected after a resend
- **Acceptance:** 0 plain codes in the DB, logs and responses. Attempts to switch purpose fail. Valid codes per phone and purpose ≤ 1.

#### NFR-SEC-300 — Authentication and authorization
**Statement:** The system **shall** check authentication, permission and ownership on every access to protected data.
- **Rationale:** Protects against IDOR and privilege escalation attacks.
- **Source:** Phase0 NFR-SEC-008…010, 013; v1.0 NFR-01; M2 NFR-01
- **Priority · Phase · Status:** Must · PH3 · partial
- **Verification:** children

#### NFR-SEC-310 — Double check of the admin scope
**Statement:** All routes under the `/api/v1/admin` prefix **shall** be registered in one Fastify scope and protected by the `requireAuth` hook followed by `requireAdmin`. Admin routes **shall** not be registered outside that scope.
- **Rationale:** Removes, by structure, the risk that a single route forgets its check.
- **Source:** Phase0 NFR-SEC-009; code `backend/api/src/app.ts` (admin scope)
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/app.ts`)
- **Verification:** Inspection — check `app.ts` and `controllers/admin/*`. Test — FR-AUTH-320.
- **Acceptance:** All `registerAdmin*` calls are inside the admin scope.

#### NFR-SEC-320 — Isolation of personal data (IDOR)
**Statement:** Personal data in inquiries and orders (name, phone) **shall** be readable only by admin; a customer **shall** read only their own single order through the FR-ORD-310 verification. A guest **shall** get `401` on admin endpoints and a non-admin session `403`. Access rights **shall** come only from a verified session or OTP, not from the body or query.
- **Rationale:** Privacy of personal data. There are no user accounts (D-16), so the ownership check is admin permission and OTP.
- **Source:** Phase0 NFR-SEC-010; v1.0 NFR-01; M2 NFR-01; D-16; code `backend/api/src/repositories/supabase/inquiry.repository.ts`, RLS migrations
- **Priority · Phase · Status:** Must · PH4 · partial (inquiry: admin-only API and RLS exist; order OTP check planned)
- **Verification:** Inspection — controller → service → repository → RLS. Test — anon, non-admin, admin matrix; orders: A's phone + B's number.
- **Acceptance:**
  1. Inquiry name and phone appear 0 times in responses for anon and non-admin sessions.
  2. A non-admin session gets `403` on the admin inbox.
  3. B's order is not found with A's OTP.
  4. Every protected path has a role or OTP check.

#### NFR-SEC-330 — Access token lifetime
**Statement:** The validity of an access token **shall** not exceed 900 seconds.
- **Rationale:** Limits how long a stolen token can be used.
- **Source:** Phase0 NFR-SEC-013 (lifetime part; rotation is in FR-AUTH-220); code `supabase/config.toml:184`
- **Priority · Phase · Status:** Must · PH3 · implemented (local `jwt_expiry = 900`; cloud checked in PH7)
- **Verification:** Inspection — check the config. Test — compute the token's `exp - iat`.
- **Acceptance:** `exp - iat ≤ 900`.

#### NFR-SEC-340 — RLS on all tables
**Statement:** RLS **shall** be enabled on all tables of the `public` schema. Every migration that adds a new table **shall** define RLS and policies within that migration.
- **Rationale:** Protection layer 4. A safety net for clients that access Supabase directly.
- **Source:** Phase0 NFR-SEC-008; code `supabase/migrations/20260716154420_rls_policies.sql`, `20260726120000_inquiry_customer_and_cart.sql:62`
- **Priority · Phase · Status:** Must · PH3 · implemented (`supabase/migrations/20260716154420_rls_policies.sql`)
- **Verification:** Test — run the query `select relname from pg_class where relrowsecurity = false` (public schema).
- **Acceptance:** 0 public tables without RLS.

#### NFR-SEC-350 — Preventing privilege escalation
**Statement:** A user with the `authenticated` role **shall** not be able to change their own `public.users.role`, `email`, `id` columns by accessing directly through the Supabase client. Only `full_name` **shall** be changeable.
- **Rationale:** The `users_update_own` RLS policy does not restrict columns. The policy comment says «column restriction is enforced by Zod at the API layer», but the web profile updates directly through Supabase, not through the API (`profile-form.tsx:53`). The grant migration is empty (`20260719104500_table_grants.sql`). So there is a risk that a customer makes themselves `admin`. This was not checked at runtime.
- **Source:** code `supabase/migrations/20260716154420_rls_policies.sql:62-70`, `apps/web/src/components/public/profile-form.tsx:53`, `supabase/migrations/20260719104500_table_grants.sql`. New requirement, found in review.
- **Priority · Phase · Status:** Must · PH3 · implemented (`supabase/migrations/20261030120000_explicit_table_grants.sql`; test `backend/api/tests/rls.integration.test.ts`, passed on the local stack on 2026-10-30). Before the fix, it was confirmed at runtime that in an environment with all-privileges defaults a customer could change their `role`/`email` (C1).
- **Verification:** Test — with a customer session run `supabase.from('users').update({role:'admin'}).eq('id', uid)`.
- **Acceptance:** The update is rejected or affects 0 rows. A following `select role` still returns `customer`. A `full_name` update still succeeds.

#### NFR-SEC-400 — Secrets management
**Statement:** The system **shall** keep secret values separate from the code.
- **Rationale:** Risk of secret leaks.
- **Source:** Phase0 NFR-SEC-005; v1.0 §6
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### NFR-SEC-410 — Secrets in env
**Statement:** DB secrets, API keys, the SMS gateway key and the service-role key **shall** all be supplied through environment variables. The Git repository (including history) **shall** contain no secret values. `.env.example` **shall** contain only placeholders.
- **Rationale:** Public repository (github.com/Tengis01/Nogoolin).
- **Source:** Phase0 NFR-SEC-005; AGENTS.md; code `backend/api/src/config/env.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/config/env.ts`; a secret scan was not run in this work)
- **Verification:** Test — run a secret scanner (for example gitleaks) on the full history in CI (planned).
- **Acceptance:** Scanner has 0 findings.

#### NFR-SEC-420 — Service-role key only on the server side
**Statement:** The Supabase `service_role` key **shall** be loaded only in the API process. It **shall** not be included in the web client bundle or the mobile app. Variables with the `NEXT_PUBLIC_` prefix **shall** contain no secret values.
- **Rationale:** service_role bypasses RLS.
- **Source:** v1.0 §6; code `backend/api/src/app.ts` (`createServiceClient`)
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/lib/supabase.ts`; the web bundle was not checked)
- **Verification:** Inspection — search for the key value in the production build in `apps/web/.next/static`. Check the `NEXT_PUBLIC_*` list.
- **Acceptance:** The service key is not found in the bundle.

#### NFR-SEC-500 — Use of personal information
**Statement:** Phone and name from inquiries and orders **shall** be shown to admin only for answering that inquiry and fulfilling the order. Order information **shall** be used only within the scope of the checkout consent (FR-ORD-160). It **shall** not be passed to public pages, logs or analytics. API info-level logs **shall** not write the request body. For rows whose owner-set retention period (§8) has ended, the name and phone **shall** be deleted or anonymised.
- **Rationale:** User trust. The data minimisation principle.
- **Note (D-14):** The owner has not yet set the retention period. §8 contains a **proposed** table (not a requirement), to be approved after the legal check in R-01. The Statement is unchanged.
- **Source:** v1.0 §6; code `backend/api/src/app.ts` (production logger `info`)
- **Priority · Phase · Status:** Should · PH4 · partial (log configuration assumed body-free; retention policy and the order part planned)
- **Verification:** Inspection — check the log and analytics configuration.
- **Acceptance:** Phone numbers appear 0 times in production logs.

### 5.3 Reliability (NFR-REL)

#### NFR-REL-100 — Availability
**Statement:** After launch, the system **shall** keep the web app and API continuously available and keep data recoverable.
- **Rationale:** The catalog and inquiries are business channels (G1, G2).
- **Source:** Phase0 NFR-REL-001, 002, 006
- **Priority · Phase · Status:** Should · PH7 · planned
- **Verification:** children

#### NFR-REL-110 — Web uptime
**Statement:** From launch onward, the web home page and `/products` **shall** have ≥ 99.0% uptime every month. Uptime is measured by an external monitor at a 5-minute interval via HTTP 200.
- **Rationale:** Less than ≈ 7 hours of downtime per month.
- **Source:** Phase0 NFR-REL-001
- **Priority · Phase · Status:** Should · PH7 · planned
- **Verification:** Analysis — analyse the monitor report for the first full month after launch.
- **Acceptance:** Measured uptime ≥ 99.0%.

#### NFR-REL-120 — API uptime
**Statement:** From launch onward, the API's `/api/v1/health` **shall** have ≥ 99.0% uptime every month. Measurement is the same as NFR-REL-110.
- **Rationale:** The web catalog depends on the API.
- **Source:** Phase0 NFR-REL-002 (specified Railway; the hosting choice is made in PH7); code `backend/api/src/controllers/health.controller.ts`
- **Priority · Phase · Status:** Should · PH7 · planned (health endpoint implemented)
- **Verification:** Analysis
- **Acceptance:** Measured uptime ≥ 99.0%.

#### NFR-REL-130 — Backup and restore
**Statement:** The production DB **shall** be backed up automatically every day and retained for ≥ 7 days. Before launch, a restore from backup into a separate environment **shall** be tested once. Point-in-time recovery **may** be enabled when a paid tier is used.
- **Rationale:** Do not lose product and inquiry data.
- **Source:** Phase0 NFR-REL-006 (S)
- **Priority · Phase · Status:** Should · PH7 · planned
- **Verification:** Demonstration — perform the restore test following the runbook and record it.
- **Acceptance:** The product and inquiry counts in the restored DB match the source DB.

#### NFR-REL-200 — Error handling
**Statement:** On errors, the system **shall** return a structured response and show the user an understandable state.
- **Rationale:** A way out of errors.
- **Source:** Phase0 NFR-REL-003…005; v1.0 NFR-05
- **Priority · Phase · Status:** Must · PH3 · partial
- **Verification:** children

#### NFR-REL-210 — API error envelope
**Statement:** All API 4xx/5xx responses **shall** have `Content-Type: application/json` and the form `{ "error": <хүнд уншигдах текст>, "code": <тогтмол код> }`. 5xx responses **shall** not contain stack traces or internal messages.
- **Rationale:** The client branches on a stable code. Internal information is not exposed.
- **Source:** Phase0 NFR-REL-003; code `backend/api/src/app.ts:49-75`
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/app.ts`; `src/lib/db-errors.ts` maps DB 23505 → 409, 23503 → 400, 22P02/23514 → 400; test `tests/db-errors.test.ts`, `api.integration.test.ts` H1/H2, passed locally on 2026-10-30). Audit QA-05 §4.3 had rated this as "partial" (invalid UUID, DB constraint → 500).
- **Verification:** Test — trigger and check each of the 400, 401, 403, 404, 409, 429, 500 cases.
- **Acceptance:** All responses are in envelope form. 500 is `{error:"Internal server error", code:"INTERNAL"}`.

#### NFR-REL-220 — Web 404 and 500 pages
**Statement:** The web app **shall** show a Mongolian page with HTTP 404 status for non-existent addresses, and one with an error boundary for render errors. Each page **shall** have links back to the home page and the catalog.
- **Rationale:** Do not leave the user on a blank screen.
- **Source:** Phase0 NFR-REL-004; code `apps/web/src/app/products/[slug]/not-found.tsx`
- **Priority · Phase · Status:** Must · PH5 · partial (only the product not-found exists; `app/not-found.tsx`, `app/error.tsx` are missing)
- **Verification:** Test — check with `/no-such-page` and a test route that throws an error.
- **Acceptance:** `/no-such-page` returns HTTP 404 with Mongolian text and 2 links. On a render error, the error page appears and the «Дахин оролдох» (Try again) button works.
- **States:** error: «Хуудас олдсонгүй» / «Алдаа гарлаа» + next step.

#### NFR-REL-240 — Idempotency of inquiry retries
**Statement:** When a client repeats the same inquiry POST with an `Idempotency-Key` header and the same payload within 24 hours, the system **shall** return the first status and body, and **shall** not create more than one inquiry row. If the same key comes with a different payload, it **shall** return `409`. The web form **shall** generate a new key for each submission and reuse that key on retry.
- **Rationale:** Prevents network retries from creating duplicate inquiries and confusing the admin.
- **Source:** v1.0 NFR-05
- **Priority · Phase · Status:** Should · PH6 · planned (header not implemented)
- **Verification:** Test — two POSTs with one key/same payload, one key/different payload; clock-controlled 24-hour test.
- **Acceptance:** In the first case, 1 row with the same ID. In the second case, `409`. After 24 hours the key is treated as new.

### 5.4 Usability and accessibility (NFR-USE)

#### NFR-USE-100 — WCAG 2.1 AA accessibility
**Statement:** Public web pages **shall** meet the WCAG 2.1 AA criteria below.
- **Source:** Phase0 NFR-ACC-001…005; ADVANCED-WEB-GUIDE §3 L7, §7
- **Priority · Phase · Status:** Must · PH5 · partial
- **Verification:** children

#### NFR-USE-110 — Semantic HTML
**Statement:** Each page **shall** have `<header>`, `<nav>`, `<main>`, `<footer>` landmarks; actions use `<button>` and navigation uses `<a href>` elements; `onClick` is not used on `div`/`span`.
- **Source:** Phase0 NFR-ACC-001 (Should→Must); ADVANCED-WEB-GUIDE §5 "Native semantics"
- **Priority · Phase · Status:** Must · PH5 · unknown (not checked)
- **Verification:** Inspection + Test — axe-core `landmark-*`, `region` rules.
- **Acceptance:** 0 axe landmark violations; 0 `div`/`span` `onClick` in `apps/web/src`.

#### NFR-USE-120 — Keyboard control
**Statement:** All interactive elements **shall** be reachable with Tab and activated with Enter/Space; there are no keyboard traps.
- **Source:** Phase0 NFR-ACC-002 (Should→Must)
- **Priority · Phase · Status:** Must · PH5 · unknown (not checked)
- **Verification:** Test — the 3 main flows (find a product, inquiry, log in) using only the keyboard.
- **Acceptance:** The 3 flows complete without using a mouse.

#### NFR-USE-130 — Color contrast
**Statement:** Normal text **shall** have ≥ 4.5:1 contrast, and large text (≥ 24 px or ≥ 18.66 px bold) and UI borders ≥ 3:1.
- **Source:** Phase0 NFR-ACC-003 (Should→Must)
- **Priority · Phase · Status:** Must · PH5 · unknown (not checked; C tokens will be updated)
- **Verification:** Test — axe `color-contrast` + calculation of C token pairs.
- **Acceptance:** 0 axe `color-contrast` violations; every text/background pair in DESIGN.md meets the threshold.

#### NFR-USE-140 — Visible focus
**Statement:** All interactive elements **shall** have a focus outline on `:focus-visible` that is ≥ 2 px and has ≥ 3:1 contrast with its background; `outline: none` is not used without a replacement.
- **Source:** ADVANCED-WEB-GUIDE §3 L7, F-09
- **Priority · Phase · Status:** Must · PH5 · planned (0 `focus-visible` in `globals.css` and components)
- **Verification:** Inspection + Test — screenshots while tabbing.
- **Acceptance:** The focus outline is visible on every Tab press, in the 3 main flows.

#### NFR-USE-150 — Image alt text
**Statement:** Every content image **shall** have a meaningful `alt` (product name + view), and decorative images **shall** have `alt=""`.
- **Source:** Phase0 NFR-ACC-005 (the search-engine side is NFR-SEO-009)
- **Priority · Phase · Status:** Must · PH3 · unknown (not checked)
- **Verification:** Test — axe `image-alt`.
- **Acceptance:** 0 axe `image-alt` violations.

#### NFR-USE-160 — Automated accessibility score
**Statement:** The median Lighthouse Accessibility score of the three main pages **shall** be ≥ 90, with 0 axe-core critical/serious violations.
- **Rationale:** The report notes that automated checks are not a full screen reader audit.
- **Source:** G3
- **Priority · Phase · Status:** Must · PH6 · unknown (not measured)
- **Verification:** Test — Lighthouse CI + `@axe-core/playwright`.
- **Acceptance:** Score ≥ 90; 0 critical/serious.

#### NFR-USE-170 — Reduced motion (site-wide)
**Statement:** With `prefers-reduced-motion: reduce`, unnecessary site transitions/animations **shall** be disabled; state changes and success/error notifications remain visible; logic does not depend on the `animationend` event.
- **Source:** Phase0 NFR-ACC-004 (the intro part is FR-INTRO-230); ADVANCED-WEB-GUIDE §4
- **Priority · Phase · Status:** Must · PH5 · implemented (`globals.css:67` media query)
- **Verification:** Test — media emulation.
- **Acceptance:** With reduce, CSS animation-duration ≤ 0.01 ms; the inquiry success message is visible.

#### NFR-USE-180 — Text zoom
**Statement:** At 200% browser zoom, the page **shall** not lose content or functionality; text size is based on `rem` (not pure `vw`).
- **Source:** ADVANCED-WEB-GUIDE §3 "Pure vw for text"; WCAG 1.4.4
- **Priority · Phase · Status:** Should · PH5 · unknown (not checked)
- **Verification:** Test — 200% zoom at 1280 px.
- **Acceptance:** No horizontal scroll (within the scope of 1.4.10), text is not clipped.

#### NFR-USE-200 — Language and state text
**Statement:** The user-facing interface **shall** be in Mongolian and express system states in human language, with a next step.
- **Source:** ADVANCED-WEB-GUIDE §2; D-05
- **Priority · Phase · Status:** Must · PH5 · partial
- **Verification:** children

#### NFR-USE-210 — Mongolian language
**Statement:** All public pages **shall** have `<html lang="mn">`, and UI text **shall** be in Cyrillic Mongolian.
- **Source:** D-05; 01-vision §7
- **Priority · Phase · Status:** Must · PH3 · implemented (`apps/web/src/app/layout.tsx:13`)
- **Verification:** Inspection
- **Acceptance:** `lang="mn"`; 0 English buttons/labels in the UI (except brand names).

#### NFR-USE-220 — Error messages
**Statement:** Every user-facing error message **shall** say in Mongolian what happened and what the user should do; it does not show HTTP codes, stack traces or backend error codes.
- **Source:** ADVANCED-WEB-GUIDE §2 "System rules in human language"
- **Priority · Phase · Status:** Must · PH5 · partial (forms have Mongolian messages; not all paths checked)
- **Verification:** Inspection — places that render alerts/errors.
- **Acceptance:** 0 occurrences of `4xx`/`5xx`, `Error:`, `undefined` in error text.

#### NFR-USE-230 — Touch target size
**Statement:** At all widths, touch targets such as buttons, links, checkboxes and slider handles **shall** be ≥ 44 × 44 CSS px (except text links inside paragraphs).
- **Source:** WCAG 2.5.5 (AAA, recommendation); D-13 (mobile-first)
- **Priority · Phase · Status:** Must · PH5 · unknown (not checked)
- **Verification:** Inspection — a script that measures bounding boxes at 360 and 1440 px viewports.
- **Acceptance:** Every touch element in the 3 main flows and the order flow is ≥ 44 × 44.

#### NFR-USE-240 — Input font size
**Statement:** All text input fields (`input`, `textarea`, `select`) **shall** have a font size ≥ 16 CSS px.
- **Rationale:** iOS Safari automatically zooms the page when a field with a font smaller than 16 px gets focus. D-13: mobile-first.
- **Source:** D-13; Prototype E (`font-size: max(16px, …)`). New requirement.
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — check the computed `font-size` of all fields at 360 px with a script
- **Acceptance:** Computed font-size of every field ≥ 16 px.

#### NFR-USE-300 — Usability targets
**Statement:** Usability metrics for the main tasks **shall** be measured with the method in `docs/quality/usability-protocol.md`; until measured, they have the status "target — not measured".
- **Source:** project-goals G1, G2; ADVANCED-WEB-GUIDE F-03
- **Priority · Phase · Status:** Should · PH6 · planned
- **Verification:** children

#### NFR-USE-310 — Finding a product
**Statement:** ≥ 80% of ≥ 5 participants **shall** complete the task "find a specific product and state its price", with a median time ≤ 60 s.
- **Source:** G1
- **Priority · Phase · Status:** Should · PH6 · planned
- **Verification:** Demonstration — usability session.
- **Acceptance:** Completion ≥ 80%, median ≤ 60 s; raw notes attached.

#### NFR-USE-320 — Sending an inquiry
**Statement:** ≥ 90% of ≥ 5 participants **shall** complete the task "send an inquiry about a product", with a median time ≤ 2 min.
- **Source:** G2; Phase0 01-vision §8; 10-roadmap Phase 4 (the function is FR-INQ-100)
- **Priority · Phase · Status:** Should · PH6 · planned
- **Verification:** Demonstration — usability session.
- **Acceptance:** Completion ≥ 90%, median ≤ 120 s; 0 cases where a participant could not recover from a validation error.

### 5.5 Maintainability (NFR-MAINT)

#### NFR-MAINT-100 — Architecture structure
**Statement:** The code **shall** have a layered monolith structure, a single language and shared packages.
- **Source:** Phase0 NFR-MAIN-001…003, NFR-SCA-002, NFR-SCA-003; ADR-007, ADR-008
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### NFR-MAINT-110 — Controller → Service → Repository
**Statement:** The backend **shall** be built on Fastify TypeScript with three layers, Controller → Service → Repository; there is no business logic in route handlers and no DB queries in services.
- **Source:** Phase0 NFR-MAIN-001; ADR-007
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/src/controllers`, `services`, `repositories`)
- **Verification:** Inspection — 0 `supabase.from(` in `services/`; 0 repository imports in `controllers/`.
- **Acceptance:** Both greps return 0.

#### NFR-MAINT-120 — TypeScript
**Statement:** All source code of the web, API, mobile and shared packages **shall** be TypeScript, and `tsc --noEmit` completes without errors.
- **Source:** Phase0 NFR-MAIN-002
- **Priority · Phase · Status:** Must · PH3 · implemented (`lint` script = `tsc --noEmit`)
- **Verification:** Test — `pnpm lint`.
- **Acceptance:** Exit code 0.

#### NFR-MAINT-130 — Shared schemas
**Statement:** Validation schemas and shared types **shall** live in one place inside `packages/`, and both the web app and the API import from there.
- **Source:** Phase0 NFR-MAIN-003
- **Priority · Phase · Status:** Must · PH3 · implemented (`packages/validation-schemas`)
- **Verification:** Inspection
- **Acceptance:** 0 duplicate definitions of the inquiry/product schemas.

#### NFR-MAINT-140 — Normalized schema
**Statement:** The DB schema **shall** satisfy 3NF, and every intentional denormalization is justified in the migration's description.
- **Source:** Phase0 NFR-SCA-002
- **Priority · Phase · Status:** Must · PH3 · implemented (`supabase/migrations/20260716154417_init_schema.sql`)
- **Verification:** Inspection — compare with 04-er-diagram.
- **Acceptance:** 0 unjustified duplicate columns.

#### NFR-MAINT-150 — Enabling delivery with a toggle
**Statement:** Enabling the delivery/order functionality **shall** require only changing the `delivery_enabled` setting and adding the PH8 UI; no breaking migration to the existing schema is needed.
- **Source:** Phase0 NFR-SCA-003; ADR-002
- **Priority · Phase · Status:** Must · PH8 · partial (schema and settings service exist; `backend/api/src/services/settings.service.ts`)
- **Verification:** Inspection — order tables and toggle enforcement.
- **Acceptance:** Order tables exist in the migrations; when the toggle is `false`, order endpoints return 403/404.

#### NFR-MAINT-200 — Development process
**Statement:** Changes, configuration and DB versions **shall** be tracked.
- **Source:** Phase0 NFR-MAIN-004, -007, -008
- **Priority · Phase · Status:** Must · PH3 · partial
- **Verification:** children

#### NFR-MAINT-210 — Conventional commits
**Statement:** The title of every commit that goes into `main` **shall** have the form `feat|fix|docs|refactor|test|chore(scope)?: `.
- **Source:** Phase0 NFR-MAIN-004
- **Priority · Phase · Status:** Should · PH3 · partial (the last 15 commits include titles that break the rule, such as "sem6" and "new agent chat")
- **Verification:** Test — commitlint or a CI regex.
- **Acceptance:** 0 violations in commits from 2026-10-19 onward.

#### NFR-MAINT-220 — Versioned migrations
**Statement:** All DB changes **shall** be made through timestamped, append-only migration files in `supabase/migrations/`.
- **Source:** Phase0 NFR-MAIN-007; ADR-011
- **Priority · Phase · Status:** Must · PH3 · implemented (7 migrations)
- **Verification:** Inspection + Test — `supabase db reset` without errors.
- **Acceptance:** Reset exit 0; 0 changes to old migration files in git history.

#### NFR-MAINT-230 — External configuration
**Statement:** Every environment-dependent setting **shall** come in through an environment variable, and every `process.env.X` in the code is listed in `.env.example` without secret values.
- **Source:** Phase0 NFR-MAIN-008; 08-security §11.2
- **Priority · Phase · Status:** Must · PH3 · partial (`.env.example` exists; full consistency not checked)
- **Verification:** Inspection — a script that compares a `process.env.` grep with the list in `.env.example`.
- **Acceptance:** 0 missing variables; 0 real secrets in `.env.example`.

#### NFR-MAINT-300 — CI/CD gate
**Statement:** The web, API and mobile CI **shall** allow deploy/build only when the required checks have succeeded.
- **Source:** Phase0 NFR-MAIN-005; v1.0 NFR-03; M2 NFR-03
- **Priority · Phase · Status:** Must · PH4 · partial
- **Verification:** children

#### NFR-MAINT-310 — CI workflows
**Statement:** The web, API and mobile apps **shall** each have a GitHub Actions workflow, and lint/typecheck runs on PRs.
- **Source:** Phase0 NFR-MAIN-005; ADR-010
- **Priority · Phase · Status:** Must · PH3 · implemented (`.github/workflows/web-deploy.yml`, `api-deploy.yml`, `mobile-build.yml`)
- **Verification:** Inspection
- **Acceptance:** All 3 workflows have a lint step.

#### NFR-MAINT-320 — Integration test gate without skips
**Statement:** The API deploy job runs only when the required integration tests for that commit actually ran (≥ 1 executed, 0 failed, 0 required tests skipped) and the production Docker build succeeded. A test failure, all tests skipped, or a build failure **shall** each block the deploy.
- **Rationale:** Gap in v1.0 NFR-03: tests skip themselves when there is no DB, and CI turns green.
- **Source:** v1.0 NFR-03; M2 NFR-03; Phase0 NFR-MAIN-005/006; G4
- **Priority · Phase · Status:** Must · PH4 · partial. Owner decision (2026-10-30): Supabase is not started in CI. Integration tests run only locally (2026-10-30: 47/47, 0 skipped); CI runs a DB-less unit test (`tests/db-errors.test.ts`). The deploy job is closed via `vars.DEPLOY_ENABLED` until PH7, so this gate does not currently need to block deploys. To be revisited before enabling deploys in PH7 (§8).
- **Verification:** Inspection — CI configuration + logs of 3 negative cases.
- **Acceptance:** 1) Test fails → deploy skipped. 2) No DB (all skipped) → job fails, deploy skipped. 3) Docker build fails → deploy skipped. 4) On success, deploy is eligible.

#### NFR-MAINT-330 — Web test gate
**Statement:** The web workflow **shall** run real tests (unit or Playwright smoke) before deploy, and block the deploy if there are no tests or they fail.
- **Source:** v1.0 NFR-03 ("extending to web is the next requirement")
- **Priority · Phase · Status:** Must · PH6 · planned (`apps/web/package.json` `test` = `echo "no tests yet"`)
- **Verification:** Inspection
- **Acceptance:** The web `test` script runs ≥ 1 test; on failure, deploy is skipped.

#### NFR-MAINT-400 — Code and design system
**Statement:** UI code **shall** be based on documented contracts and tiered tokens.
- **Source:** D-08; ADVANCED-WEB-GUIDE F-10, F-12
- **Priority · Phase · Status:** Should · PH2 · planned
- **Verification:** children

#### NFR-MAINT-410 — Design token tiers
**Statement:** Color, size, radius and shadow values **shall** be defined in tokens tiered primitive → semantic → component → brand (Tailwind v4 `@theme`), and components use semantic tokens; no hex/rgb values are written outside the token file.
- **Source:** D-08; ADVANCED-WEB-GUIDE §3, F-10; `agent-context/design.md` ("no ad-hoc hex")
- **Priority · Phase · Status:** Should · PH5 · partial (`globals.css` has single-level `:root` tokens; no tiers)
- **Verification:** Inspection — grep `#[0-9a-f]{3,8}` in `apps/web/src` (except the token file).
- **Acceptance:** 0 hex outside the token file; components do not use primitive tokens directly.

#### NFR-MAINT-420 — CSS layers
**Statement:** All CSS written by the project itself **shall** be inside a named `@layer` (no app CSS without a layer).
- **Source:** ADVANCED-WEB-GUIDE §3 L3, §6
- **Priority · Phase · Status:** Should · PH5 · planned (0 `@layer` in `globals.css`)
- **Verification:** Inspection
- **Acceptance:** Every rule in `globals.css` other than `@import 'tailwindcss'` is inside an `@layer`.

#### NFR-MAINT-430 — Token refactor regression
**Statement:** The refactor that moves the v4 tokens into tiers **shall** produce 0 px difference in screenshots (1440 and 390 px) of the 6 main public pages.
- **Source:** ADVANCED-WEB-GUIDE §1 "Refactor ≠ redesign"; roadmap PH5 (a)
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Test — Playwright `toHaveScreenshot` (maxDiffPixels = 0).
- **Acceptance:** 0 px difference across 12 screenshots.

#### NFR-MAINT-440 — Component contracts
**Statement:** For every UI component used in two or more places, the props (inputs), callbacks (outputs), children/slots and controlled state **shall** be documented in `docs/design/components.md`.
- **Source:** ADVANCED-WEB-GUIDE §5, §6, F-12
- **Priority · Phase · Status:** Should · PH2 · planned
- **Verification:** Inspection
- **Acceptance:** Every reused component in `apps/web/src/components/public` has a row in the document.

#### NFR-MAINT-450 — Requirement traceability
**Statement:** Every Must requirement **shall** be linked in `docs/requirements/traceability-v2.md` to ≥ 1 verification (a test file or an inspection checklist).
- **Source:** G4
- **Priority · Phase · Status:** Must · PH6 · planned
- **Verification:** Analysis — a script that counts empty "Test" cells in the traceability matrix.
- **Acceptance:** 0 empty Test cells in Must rows.

#### NFR-MAINT-460 — One fixed palette, primary button color, radii
**Statement:** The web app **shall** use one fixed color palette (v4 tokens) and **shall** not offer users a UI for switching palettes. The action color (`--act`, primary button) **shall** be `#1B4634` (dark jade), with text on it `#F5F2E6`. The radius tokens **shall** have three values, 6, 10 and 16 px, and components use only these.
- **Rationale:** D-12 (5), D-13 (1)(2). The `#F5F2E6` / `#1B4634` contrast of 9.49:1 (`design.md`) satisfies NFR-USE-130.
- **Source:** D-12, D-13; `agent-context/design.md` (amendment 2026-11-08: `--act`, `--act-text`, `--act-hover`); AGENTS.md (owner amendment to the v4 tokens, 2026-11-08); Prototype E v1.1 (`--radius-sm/--radius/--radius-lg`)
- **Priority · Phase · Status:** Should · PH5 · planned
- **Verification:** Inspection — token file; 0 palette switchers in `apps/web/src`; Test — axe `color-contrast`
- **Acceptance:** 1) The computed background of the primary button is `rgb(27, 70, 52)`. 2) 0 palette-switching UI. 3) 0 radius values outside the token file (NFR-MAINT-410). 4) The 0 px regression of NFR-MAINT-430 is compared against the baseline after this change.

### 5.6 Compatibility (NFR-COMP)

#### NFR-COMP-100 — Browsers
**Statement:** The web app **shall** complete the 3 main flows without errors on the latest stable versions of Chrome, Firefox, Safari and Edge at the time of testing.
- **Source:** Phase0 NFR-COM-001
- **Priority · Phase · Status:** Must · PH6 · unknown (not checked)
- **Verification:** Demonstration — Playwright chromium/firefox/webkit + Edge manually.
- **Acceptance:** 4 browsers × 3 flows = 12 successes; browser versions are recorded in the report.

#### NFR-COMP-200 — Responsive
**Statement:** The web app **shall** have a 360 px base design width (mobile-first) and be fully usable at widths of 320–1440 px without horizontal scrolling.
- **Source:** Phase0 NFR-COM-002; D-13
- **Priority · Phase · Status:** Must · PH5 · partial (checked in prototype C at 390/1440 and prototype E at 375/1440; not implemented in production)
- **Verification:** Test — Playwright at 320, 360, 390, 768, 1024, 1440 px.
- **Acceptance:** At every viewport `document.documentElement.scrollWidth ≤ innerWidth`; the 3 main flows complete.

#### NFR-COMP-400 — API data format
**Statement:** The API **shall** respond in a consistent, stable format.
- **Source:** Phase0 NFR-COM-005, NFR-COM-006
- **Priority · Phase · Status:** Must · PH3 · unknown (not checked)
- **Verification:** children

#### NFR-COMP-410 — JSON content type
**Statement:** All API responses with a body **shall** return `Content-Type: application/json; charset=utf-8` (204 responses have no body).
- **Source:** Phase0 NFR-COM-005 (reworded: 204 separated out)
- **Priority · Phase · Status:** Must · PH3 · unknown (not checked; Fastify default)
- **Verification:** Test — check the header in integration tests.
- **Acceptance:** Every 200/201/4xx/5xx response has a JSON content-type.

#### NFR-COMP-420 — Date format
**Statement:** All API date/time fields **shall** be in ISO 8601, UTC (`Z` or `+00:00`) form.
- **Source:** Phase0 NFR-COM-006
- **Priority · Phase · Status:** Must · PH3 · unknown (not checked)
- **Verification:** Test — check the `created_at` field with a regex.
- **Acceptance:** Matches `^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|\+00:00)$`.

#### NFR-COMP-500 — Environments without WebGL
**Statement:** On a browser without WebGL, all public functions of the web app (except the intro) **shall** work.
- **Source:** Phase0 FR-3D-006 (compatibility side); related to FR-INTRO-320
- **Priority · Phase · Status:** Must · PH5 · implemented (`hero-intro.tsx` `webglAvailable`)
- **Verification:** Test — `--disable-webgl`.
- **Acceptance:** The 3 main flows complete without WebGL.

#### NFR-COMP-600 — PWA platforms
**Statement:** The PWA **shall** be installable to the home screen in Chrome on Android 10+ and Safari on iOS/iPadOS 16.4+, and open in `standalone` mode. It **should** be installable on desktop Chrome/Edge.
- **Rationale:** D-11; G7. iOS 16.4 is the baseline for modern support of standalone web apps.
- **Source:** Owner decision D-11 (2026-10-30).
- **Priority · Phase · Status:** Must · PH6 · planned
- **Verification:** Demonstration — install on real Android and iPhone devices and check that it opens without browser UI; on desktop, installability under DevTools → Application → Manifest.
- **Acceptance:** Installs and opens standalone on both mobile platforms. 0 DevTools installability errors.

### 5.7 Portability (NFR-PORT)

#### NFR-PORT-100 — Deployability
**Statement:** The system **shall** be deployable to local, staging and production environments without code changes.
- **Source:** Phase0 NFR-MAIN-006, NFR-MAIN-008; ADR-010, ADR-011
- **Priority · Phase · Status:** Must · PH7 · partial
- **Verification:** children

#### NFR-PORT-110 — API container
**Statement:** The API **shall** be built with a multi-stage Docker build on `node:20-alpine`, and the production stage runs as a non-root user.
- **Source:** Phase0 NFR-MAIN-006
- **Priority · Phase · Status:** Must · PH3 · implemented (`backend/api/Dockerfile:8, 38, 47` `USER nogoolin`)
- **Verification:** Inspection + Test — `docker run … id -u` ≠ 0.
- **Acceptance:** 2 stages; UID ≠ 0.

#### NFR-PORT-120 — Local stack
**Statement:** A new developer **shall** be able to start the full stack locally without cloud access by following the steps in `docs/developer/setup.md` (`pnpm install`, `supabase start`, `pnpm dev`).
- **Source:** ADR-011
- **Priority · Phase · Status:** Should · PH2 · partial (the stack works; setup document planned)
- **Verification:** Demonstration — on a clean clone.
- **Acceptance:** Following the document's steps, `/products` opens; 0 cloud credentials.

#### NFR-PORT-130 — Switching environments
**Statement:** Differences between environments **shall** be defined only through environment variables (NFR-MAINT-230); there are no environment-specific code branches or build flags.
- **Source:** Phase0 NFR-MAIN-008
- **Priority · Phase · Status:** Must · PH7 · partial
- **Verification:** Inspection — environment condition checks other than `NODE_ENV`.
- **Acceptance:** 0 hard-coded environment URLs (except the image host list in `next.config.ts`).

#### NFR-PORT-140 — Web deploy
**Statement:** The web app **shall** be deployed to Vercel via `web-deploy.yml` and open over HTTPS on a custom domain.
- **Source:** 01-vision §8; G1; roadmap PH7
- **Priority · Phase · Status:** Must · PH7 · partial (workflow exists; the deploy job runs only when `vars.DEPLOY_ENABLED == 'true'` and is closed until PH7 (2026-10-30); no production deploy yet)
- **Verification:** Demonstration
- **Acceptance:** `/` returns 200 on the domain, and the HTTPS certificate is valid.

### 5.8 SEO (NFR-SEO)

#### NFR-SEO-100 — Per-page metadata
**Statement:** Every public page **shall** have unique metadata for search engines and sharing.
- **Rationale:** G1 — guests find products through search engines.
- **Source:** Phase0 NFR-SEO-001…004
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### NFR-SEO-110 — Unique title
**Statement:** Every product detail page **shall** contain a `<title>` in the form «{нэр} — Ногоолин» ({name} — Nogoolin).
- **Source:** Phase0 NFR-SEO-001; `apps/web/src/app/products/[slug]/page.tsx` (`generateMetadata`)
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — the `<title>` in the HTML of two products
- **Acceptance:** The two titles differ and contain the name.

#### NFR-SEO-120 — Meta description
**Statement:** The product detail page **shall** contain `short_description` in `<meta name="description">`. If it is empty, it **shall** contain «{нэр} — Ногоолин цахим лавлах» ({name} — Nogoolin online catalog).
- **Source:** Phase0 NFR-SEO-002; `generateMetadata`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — two fixtures (with and without a description)
- **Acceptance:** Both cases have a non-empty description.

#### NFR-SEO-130 — Open Graph
**Statement:** The product detail page **shall** contain `og:title`, `og:description`, `og:url`. If it has images, it **shall** contain `og:image` with the first image.
- **Source:** Phase0 NFR-SEO-003; `generateMetadata`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — meta tags in the HTML
- **Acceptance:** 4 tags are present (when there are images). `og:url` equals the canonical.

#### NFR-SEO-140 — Canonical URL
**Statement:** Every page **shall** have a canonical URL:
- product page: `{site}/products/{slug}`;
- catalog filtered by category: `{site}/products?category={slug}`;
- catalog with other filters (`q`, `page`): `{site}/products`.
- **Rationale:** Currently even category-filtered pages use `/products` as the canonical. This conflicts with the category URLs in the sitemap (Consistent).
- **Source:** Phase0 NFR-SEO-004; `(list)/page.tsx` (`alternates.canonical`), `sitemap.ts`
- **Priority · Phase · Status:** Must · PH3 · partial (products implemented, categories planned)
- **Verification:** Test — canonical for the 3 URL types
- **Acceptance:** The 3 rules above are met.

#### NFR-SEO-200 — Crawl control
**Statement:** The system **shall** give search robots instructions to find public pages and skip private pages.
- **Source:** Phase0 NFR-SEO-005, 006
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### NFR-SEO-210 — Sitemap
**Statement:** `/sitemap.xml` **shall** contain the home page, `/products`, the URLs of all active categories and the URLs of all published products (paging through all pages). When the API is unreachable, it **shall** return valid XML with the two static URLs.
- **Source:** Phase0 NFR-SEO-005; `apps/web/src/app/sitemap.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — URL count with a fixture of 13 published products (2 pages)
- **Acceptance:** Number of published product URLs = number of published products. No draft URLs.

#### NFR-SEO-220 — robots.txt
**Statement:** `/robots.txt` **shall** disallow `/admin/`, `/login`, `/signup` and point to the sitemap location.
- **Source:** Phase0 NFR-SEO-006; `apps/web/src/app/robots.ts`
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Inspection — contents of `/robots.txt`
- **Acceptance:** 3 disallow lines and a `Sitemap:` line are present.

#### NFR-SEO-300 — Rendering and URLs
**Statement:** Public catalog pages **shall** have content readable without JavaScript and human-readable URLs.
- **Source:** Phase0 NFR-SEO-007, 008, 009
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** children

#### NFR-SEO-310 — Server-side rendering
**Statement:** The initial HTML response (before JavaScript runs) of the product list and detail pages **shall** contain the product name, price and description.
- **Rationale:** ADR-006.
- **Source:** Phase0 NFR-SEO-007; App Router server component
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Test — whether the name and price are in the HTML fetched with `curl`
- **Acceptance:** The HTML of both pages contains the name and price.

#### NFR-SEO-320 — Human-readable slug
**Statement:** Product URLs **shall** use the slug from FR-PROD-150, not a UUID.
- **Source:** Phase0 NFR-SEO-008
- **Priority · Phase · Status:** Must · PH3 · implemented
- **Verification:** Inspection — URLs in the sitemap
- **Acceptance:** No UUIDs in the product URLs in the sitemap.

#### NFR-SEO-330 — Image alt text
**Statement:** Every product image on public pages **shall** have a non-empty `alt`:
- if `alt_text` exists, use it;
- otherwise use «{нэр} {дугаар}» ({name} {number}) in the gallery and «{нэр}» ({name}) on cards.

Before launch, ≥ 90% of the real content images **shall** have an admin-entered `alt_text`.
- **Source:** Phase0 NFR-SEO-009; `product-gallery.tsx`, `product-card.tsx`
- **Priority · Phase · Status:** Must · PH5 · partial (fallback implemented; the admin alt entry UI is FR-ADM-330)
- **Verification:** Test — count of `img:not([alt])`, `img[alt=""]` is 0; Analysis — share of images with `alt_text` (SQL)
- **Acceptance:** 0 empty alts; ≥ 90% for real content.

#### NFR-SEO-340 — Product structured data
**Statement:** The product detail page **shall** contain schema.org `Product` JSON-LD (`name`, `image`, `url`, `offers.price`, `priceCurrency=MNT`, `availability`). Escaping the values **shall** satisfy the NFR-SEC requirements (`<` → `<`).
- **Source:** code `apps/web/src/app/products/[slug]/page.tsx:83–86`; F-05
- **Priority · Phase · Status:** Should · PH3 · partial (JSON-LD exists; escaping planned)
- **Verification:** Test — Google Rich Results or a schema validator; a fixture with a name containing `</script>`
- **Acceptance:** The validator reports no errors. A product named with `</script>` does not create a new element.

#### NFR-SEO-400 — Lighthouse SEO score
**Statement:** On a production build with the Lighthouse mobile preset (lab), the home page, `/products` and the product detail page **shall** score ≥ 90 for SEO. Measurement conditions: 1 warm-up + 5 samples, median.
- **Rationale:** G3. Vision §8 "Lighthouse SEO ≥ 90".
- **Source:** 01-vision §8; project-goals G3
- **Priority · Phase · Status:** Must · PH6 · unknown (not checked; baseline PH2)
- **Verification:** Analysis — the protocol in `docs/quality/perf-baseline.md`
- **Acceptance:** Median of the three pages ≥ 90.

## 6. Verification

| Method | When to use | Evidence |
|---|---|---|
| **Test (T)** | Observation whose input and output can be repeated automatically or manually | Test file, CI log, pass/fail |
| **Inspection (I)** | Reading code, configuration or documents against a checklist (RLS, CI dependency, secret values) | Checklist + file/line |
| **Analysis (A)** | Measurement, calculation, statistics (Lighthouse median, bundle size, GLB size) | Raw sample, conditions, median/min–max ([perf baseline](../README.md)) |
| **Demonstration (D)** | A flow observed by a person (usability task, the feel of the intro) | Task protocol, recording or notes |

**Measurement rules (all Analysis):**
- Name the metric: LCP, CLS, INP, TBT, Lighthouse score, bundle size, GLB bytes.
- Record the conditions: production build, Lighthouse mobile preset (simulated throttling), viewport, browser/version.
- 1 warm-up + 5 samples, median and min–max.
- Do not call a lab measurement a field measurement. When not measured, the status is «not measured».

**Test scope and traceability:** Every Must requirement has a verification in [traceability v2](traceability-v2.md) (G4).

## 7. Requirements quality check {#7-шаардлагын-чанарын-шалгалт}

### 7.1 Criteria (for each requirement)

| # | Criterion | Question | How to check |
|---|---|---|---|
| 1 | **Correct** | Is it consistent with the source, the owner's decisions (D-xx, ADR) and the current code? | Source field and code reference |
| 2 | **Unambiguous** | Can it be read in only one way? Are there no «fast», «easy», «etc.»? | Word-list script + reading check |
| 3 | **Complete** | Are the conditions, response, error cases and UI states complete? | Acceptance, States line |
| 4 | **Consistent** | Does it not conflict with other requirements or D-xx decisions? | Cross-area check (§7.4) |
| 5 | **Verifiable** | Can it be checked as pass/fail? | Verification + Acceptance |

If the official names of the course's «5 methods for checking requirements» differ, this table will be aligned ([open question](#8-нээлттэй-асуултууд)).

Additional set-level checks: traceability, duplicate IDs, complete mapping of old IDs, scope.

### 7.2 Results of automated set-level checks (v2.8, 2026-12-07)

| Check | Result |
|---|---|
| Number of requirements | 308 blocks, of which 252 are leaf requirements |
| Duplicate IDs | 0 |
| Old ID mapping | The [mapping](id-mapping.md) links all 202 old IDs of v2.0 to new IDs (Phase 0: 177, v1.0: 20, M2: 5). New IDs removed from this SRS are named in §1.2. |
| Undefined new IDs in the mapping | 0. The new IDs from D-09…D-13 have no old ID (marked «New requirement» in Source). |
| Traceability rows | 1 per leaf ([traceability](traceability-v2.md)) |
| Ambiguous-word script | 0 remaining. |

**Counting method:** each `#### <ID> — …` heading is one block; a block without `Verification: children` is a leaf; priority and status were read by script from the first and third fields of the `Priority · Phase · Status` line. The same script on the v2.7 file (tag `srs-v2.7`) reproduced 360/294; the 52 removed blocks (42 leaf: Won't 29, 13 via D-16) match the difference.

**Leaf requirement priority:** Must 173 · Should 73 · Could 6.

**Implementation status (from code, tests not run):** implemented 112 · partial 35 · planned 87 · unknown 18.

### 7.3 By area

| Type | Area | Blocks | Leaf | Leaf Must |
|---|---|---|---|---|
| FR | AUTH | 12 | 9 | 9 |
| FR | USER | 2 | 1 | 1 |
| FR | CAT | 11 | 9 | 5 |
| FR | PROD | 22 | 19 | 15 |
| FR | MEDIA | 8 | 7 | 7 |
| FR | PUB | 28 | 23 | 12 |
| FR | INQ | 12 | 10 | 8 |
| FR | ADM | 22 | 18 | 9 |
| FR | SET | 10 | 8 | 8 |
| FR | INTRO | 21 | 18 | 16 |
| FR | AUD | 7 | 6 | 4 |
| FR | ORD | 19 | 17 | 0 |
| FR | PWA | 10 | 8 | 4 |
| NFR | PERF | 26 | 20 | 14 |
| NFR | SEC | 26 | 21 | 19 |
| NFR | REL | 8 | 6 | 2 |
| NFR | USE | 17 | 14 | 10 |
| NFR | MAINT | 21 | 17 | 11 |
| NFR | COMP | 7 | 6 | 6 |
| NFR | PORT | 5 | 4 | 3 |
| NFR | SEO | 14 | 11 | 10 |

### 7.4 Review log (issues found and resolutions)

Issues found while writing the requirements and the resolutions from the cross-area consistency pass are logged here. Rows marked **OPEN** are waiting for an owner decision or a runtime check.

| ID | Criterion | Issue | Resolution |
|---|---|---|---|
| FR-INQ-120 / FR-INQ-140 | Consistent | v1.0 FR-01/FR-03 treated the message as required (web form). M2 FR-01 and the API schema treat it as optional. | Wrote the client (required, WF-INQ-01) and API (optional) rules separately in FR-INQ-140. The client is a strict subset of the server. |
| FR-INQ-140 | Consistent | v1.0 «phone 8 digits» ↔ API `^[0-9+\s-]{8,15}$` | Wrote both levels explicitly. Mobile (G6) must follow the web rule. Owner to confirm: see the OPEN group. **Resolved 2026-10-30 (D-10):** `^\d{8}$` everywhere. |
| FR-INQ-330 | Consistent | Phase0 `new → contacted → closed` sequence ↔ the service allows any transition, the UI offers reopen | Wrote the list of values for the API and the suggested sequence for the UI separately. Whether the API should strictly enforce the sequence is OPEN. |
| FR-AUTH-110 / FR-AUTH-150 | Correct | Phase0 specified email/password for admin only ↔ the code has user signup/login | D-16: authentication is admin only; signup closed (FR-AUTH-340). The owner will remove signup, profile, wishlist, `/cart`, `/inquiries/mine` from the code. |
| FR-AUTH-230 | Complete | After logout the old JWT stays valid for ≤ 15 minutes | Stated the limit explicitly in Acceptance and linked it to NFR-SEC-330. |
| FR-AUD-130 | Correct | Append-only is protected by RLS, but the API uses service_role (which bypasses RLS) | Limited the requirement to the anon/authenticated roles and added to the inspection that the API repository has no update/delete. Whether to harden it with a DB trigger is OPEN. |
| FR-AUD-110 | Complete | The main write and the audit write are not atomic; audit entries can be lost | Recorded in Status as an accepted limitation. Whether to make it atomic is OPEN. |
| NFR-SEC-350 | Correct | `users_update_own` allows all columns. The web does direct Supabase updates. The grant migration is empty. Risk of privilege escalation. | Added a new Must requirement. Status: unknown. Task to check at runtime and fix with column grants or a trigger. **OPEN** (security) **Resolved 2026-10-30:** migration 0008 + rls test. |
| NFR-SEC-240 | Verifiable | JSON-LD is not escaped (F-05) | Added the requirement + an XSS payload test. The fix will be done in a separate task. |
| NFR-SEC-252 | Correct | Phase0 said «auth 5/15min» would be set in Fastify, but authentication goes through Supabase Auth | Made the limit a Supabase Auth configuration requirement. Status unknown. |
| NFR-SEC-010 → NFR-SEC-320 | Complete | Phase0 included order route ownership | Consistency pass: order ownership written as FR-ORD-300 (PH8). Resolved. |
| NFR-REL-110/120 | Unambiguous | «≥ 99% uptime» did not specify the measurement method or period | Clarified as an external monitor, monthly, at 5-minute intervals. |
| NFR-REL-120 | Consistent | Phase0 specified Railway. The final hosting choice is made in PH7. | Removed the hosting name and wrote that it is measured by endpoint. |
| NFR-REL-130 | Unambiguous | «where available» is ambiguous | Changed to ≥ 7 days of daily backups + a restore test. Made PITR `may`. |
| NFR-SEC-140 | Complete | Security headers of the web (Next.js) have not been checked | Status `partial` (web unknown). To be checked in PH6. |
| FR-CAT-210 | Unambiguous | Phase 0 CAT-007 «any authenticated guest or customer» contradicts itself (a guest is not logged in) | Stated clearly that no authentication is required (code) |
| FR-CAT-131 | Complete | CAT-003 «not visible to the public» is unclear about whether it means the category or its products. The code does not filter products | Made it a separate Should requirement. OPEN — owner to confirm |
| FR-PUB-120 | Consistent | PUB-008 `/categories/[slug]` conflicts with the code's `/products?category=` and the sitemap | Rewritten to follow the code |
| NFR-SEO-140 | Consistent | The canonical `/products` of a category-filtered page conflicts with the category URL in the sitemap | Defined the canonical rule by URL type; partial |
| FR-MEDIA-010 | Correct | A documentation instruction is not a system requirement | Removed and moved into the admin guide (documentation) |
| FR-PROD-320 | Correct | PROD-012's public `status` filter conflicts with FR-PROD-310 | Limited `status` to admin only |
| FR-SET-210 | Consistent | Phase 0 `403` contract ↔ the route does not exist now (`404`) | Wrote both states in acceptance; 403 in PH8 |
| FR-SET-220 | Consistent | RLS `orders_insert_own` does not check the toggle, so a path around the API may be open (depends on grants) | Added the requirement, status unknown. To be checked at runtime in a separate security task together with NFR-SEC-350. **OPEN** **Resolved 2026-10-30:** migration 0008 + rls test. |
| FR-ADM-720 | Complete | ConfirmDialog is a `div` and has no role, Escape or focus return | Separate requirement, planned |
| FR-ADM-710 | Complete | No image delete UI or confirmation; impact (number of images) missing | partial, 5 actions in acceptance |
| FR-PUB-150 | Complete | No `error.tsx`; if the API is down, the Next default error appears | Added the error state to the requirement, planned |
| FR-PUB-310 | Complete | The number for «Featured on home» and the empty case were unclear | 4–8, hide when 0 |
| FR-PROD-170 | Verifiable | «rich text or markdown» is ambiguous | Markdown + step rendering + sanitize; test inputs specified |
| FR-ORD-130 | Complete | There was no total rule | Added the Σ rule |
| F-07 | Consistent | Phase 0 NFR-PERF-007 «listing images lazy-loaded» ↔ the LCP rule | Consistency pass: resolved by NFR-PERF-410/420. The code already complies: the first 4 cards and the main gallery image are `priority`. |
| FR-3D (map scope) | Correct | Phase 0 FR-3D-001…011 are all about the intro or Rive; there is no ID for a per-product viewer | The per-product viewer is not in the scope of this release (§1.2, D-07). Resolved. |
| FR-ADM-006, FR-SET-007 | Consistent | The inbox UI and the toggle audit belong to the INQ/AUD areas | Merged into FR-INQ-300 and FR-AUD-150. Resolved. |
| NFR-SEO-340 | Consistent | No JSON-LD escaping (F-05) | The escaping requirement is NFR-SEC-240. SEO-340 covers the content side. The fix is a separate task. |
| FR-ADM-200 | Verifiable | «dashboard display counts» does not say «what to do right now» | Link to new inquiries, criterion that the counts match the DB |
| NFR-PERF-210 | Consistent | F-07: three different thresholds: Phase0 PERF-001 ≥ 80, PERF-003 ≥ 85, G3 ≥ 90 | Unified on G3's ≥ 90 and marked provisional (NFR-PERF-130) |
| NFR-PERF-410/420 | Consistent | F-07: PERF-007 «all listing images lazy» ↔ the LCP image must not be lazy | Split into above the fold priority / below lazy; the code already does this |
| NFR-PERF-220 | Consistent | v1.0 NFR-04 «2.0 s, 9/10 run» ↔ G3 «LCP < 2.5 s, median» | Resolved with G3; OPEN — whether the owner keeps 2.0 s as a stretch goal |
| NFR-PERF-220 | Unambiguous | Phase0 PERF-002 «load within 2 seconds» does not say which metric | LCP + NFR-PERF-110 conditions |
| NFR-PERF-510 | Unambiguous | «under normal load» is unclear | 10 concurrent, 60 s, p95, seed of 30 products |
| FR-INTRO-110 | Unambiguous | FR-3D-008 «or show a minimal version» is ambiguous | Made unambiguous: once per session, then straight to the hero |
| FR-INTRO-350 | Verifiable | FR-3D-006 «performance is insufficient» is not measurable | hardwareConcurrency/deviceMemory ≤ 2 threshold, Could |
| FR-INTRO-130…170 | Correct | Phase0 FR-3D-003/004 defined an automatic 5 s arc; replaced by the D-08 click-intro | Followed D-08; WF-INTRO-02 update in PH2 |
| FR-INTRO-150 | Verifiable | «starts with a burst and slows down» is a description of a feeling | Measure: ≥ 50% of the angle in the first 20%, ≤ 3% in the last 10% |
| FR-INTRO-140 | Complete | Behaviour on extra clicks during a transition was unclear | Added acceptance that no step is skipped |
| FR-INTRO-330 | Complete | In v1.0, GLB error recovery was a «known gap» | Made it a separate Must requirement (planned) |
| NFR-USE-110…130 | Correct | Phase0 ACC-001…003 Should; G3 Accessibility ≥ 90 Must | Made Must |
| NFR-MAINT-210 | Verifiable | No mechanism enforces the commit rule; the current history violates it | commitlint/CI regex, applies from a date onward; Should |
| NFR-MAINT-320 | Complete | CI turns green because tests self-skip (v1.0 gap) | 4 negative/positive acceptance criteria; still partial |
| NFR-PERF-610 | Correct | The default in-memory store of `@fastify/rate-limit` is not shared across multiple instances | In this release the API is assumed to be a single instance (the NFR-SEC-250 limit is valid for one instance). A shared store is needed once there are multiple instances. **OPEN** (owner) |
| NFR-USE-150 | Consistent | NFR-ACC-005 ↔ NFR-SEO-009 overlap | Keep both: USE-150 is the accessibility side, the SEO one is the search-engine side. One test checks both. Resolved. |
| NFR-USE-320 | Consistent | G2 «≤ 2 min» is related to FR-INQ | The measure is in USE, the function in FR-INQ-100. Resolved. |
| NFR-COMP-200 | Unambiguous | Minimum width 375 px; prototype C was checked at 390 px; 320 px devices | OPEN — whether to lower it to 320 px **Resolved 2026-11-08 (D-13):** 360 px baseline, test at 320–1440 px. |
| FR-ORD-* / FR-SET-200…240 | Consistent | v2.5: ordering fully closed by `delivery_enabled=false`, all FR-ORD Won't/PH8 ↔ D-12/D-13: guest pickup ordering in this release | Ordering is closed by `ordering_enabled` (FR-SET-150/230), and `delivery_enabled` closes delivery only (FR-SET-200/210/240). Delivery stays locked, so the `delivery_enabled=false` rule in AGENTS.md is not violated. Priority Should. **OPEN** — owner: priority, `ordering_enabled` default. **Resolved 2026-11-08 (D-14):** stays Should, default `false`, admin turns it on. |
| FR-ORD-150 | Consistent | The code's API `/cart` is a login-required wishlist ↔ D-12: cart on the device, no account | Cart = FR-ORD-150 (local storage). The wishlist and the `/cart` API are removed via D-16. Resolved. |
| FR-PUB-420 | Consistent | «when `delivery_enabled=false`, do not show the cart or checkout at all» ↔ pickup checkout | Limited to the delivery and payment UI; the cart is handled by FR-PUB-430 (`ordering_enabled`). Resolved. |
| FR-ORD-120 | Correct | `orders.customer_id`, `address` are `not null` ↔ guest pickup order | New migration (append-only), planned. |
| FR-ORD-310 / NFR-SEC-320 | Complete | Risk of guessing numbers (enumeration) via the order check without an account | Phone + number + OTP, the same response when they do not match; FR-ORD-111 only within the session. |
| FR-PROD-260 / FR-ADM-340 | Consistent | Permanent delete ↔ order history (`order_items`) | Removed hard delete from the UI (delete = archive), API `409` for products with orders. |
| NFR-MAINT-460 | Consistent | AGENTS.md «Preserve v4 tokens» (`#0BB555`) ↔ D-12/D-13 dark jade button `#1B4634` | Made it an amendment and kept the old value. AGENTS.md and `design.md` were updated on 2026-11-08 by the owner's amendment. Resolved. |
| FR-ORD-170/171, NFR-SEC-253 | Verifiable | The prototype only defined the 60 s resend; the code had no expiry, attempt or SMS limits | Proposed 5 min, 5 attempts, phone 5/hour, IP 10/hour. **OPEN** (owner). **Resolved 2026-11-08 (D-14):** values approved, with NIST SP 800-63B-4 / OWASP as sources; «a new code invalidates the previous one», an API-side 60 s block was added. |
| FR-PUB-181 | Consistent | D-12: 3 price checkboxes ↔ D-13/prototype E: range slider | Followed the range; kept the D-12 split in the rationale. Scale **OPEN**. **Resolved 2026-11-08 (D-14):** linear (the owner rejected stepped); statement unchanged. |
| FR-ORD-320 / FR-ORD-240 | Consistent | v2.6: open whether cancellation is a timeline step, whether the reason is shown to the customer, whether an SMS is sent; `cancel_reason` is free text | D-14: not a timeline step; a single «Захиалга цуцлагдсан» (Order cancelled) line + a reason from a fixed list, SMS on cancellation. FR-ORD-120, 230, 240, 320, FR-ADM-620, 640 corrected. Resolved. |
| FR-ORD-240 | Unambiguous | Owner: be careful when showing «other»; whether to show free text to the customer was left to the requirements writer's choice | Choice: the customer sees only the label («Бусад», Other); the internal note (`cancel_note`) is never visible to the customer; a note is required for «Бусад». **OPEN** — owner to confirm (§8). |
| FR-ORD-171 / NFR-SEC-253 | Correct | NIST SP 800-63B-4 §3.1.3.2: the counter of consecutive failed attempts is not reset when a new code is issued (≤ 100). The owner's values are 5 per code and 5 SMS per hour per phone — the counter resets as the hour passes | Stated explicitly in the rationale; no long-term counter added. **OPEN** (§8). |
| FR-SET-150 | Correct | v2.6: the default `false` was a «proposal» in Source | D-14: made it the owner's decision. Resolved. |

**Two suspected security issues** were found by reading the code and have not been confirmed at runtime. Like F-05, each becomes a separate task:
- **NFR-SEC-350:** through the `users_update_own` RLS policy a customer may be able to change their own `role`. **Confirmed and fixed 2026-10-30** (migration 0008).
- **FR-SET-220:** the `orders_insert_own` policy does not check `delivery_enabled`. **Closed 2026-10-30:** there are no grants on the order tables (migration 0008).

## 8. Open questions {#8-нээлттэй-асуултууд}

The owner must confirm these. The ID points to the related requirement. A resolved question is removed from the list, and the decision is written into the related requirement and [DECISIONS.md](../../agent-context/DECISIONS.md) (D-17).

**Orders, OTP, personal data**

- **FR-ORD-240 / FR-ORD-320 — «Other» reason:** showing the customer only the «Бусад» (Other) label and hiding the internal note (required) is the requirements writer's choice. Does the owner confirm it, or should a short explanation visible to the customer be added for «Other» (for example a fixed text such as «Дэлгэрэнгүйг дэлгүүрээс лавлана уу» — "Please ask the store for details")? The owner is to confirm the exact SMS text.
- **FR-ORD-171 / NFR-SEC-253 — long-term attempt counter:** NIST SP 800-63B-4 requires a counter of consecutive failed attempts (≤ 100) that is not reset when a new code is issued. Should such a counter be added per phone (for example a temporary block after 20 failed attempts in 24 hours)?
- **FR-ORD-170 / FR-ORD-230 — SMS gateway:** the candidate is **verify.mn**; price, API, sender name and delivery report are checked through R-01. Until it is selected, `ordering_enabled=false`.
- **E-barimt, VAT, business registration:** when payment is taken in the store, is the E-barimt receipt issued from the existing cash register, or must the system pass on the order data? Sole proprietor ↔ LLC. Research is steps 1–3 of R-01; no system requirement is added until the results are in.
- **Online payment (future):** in this release payment is made in the store (FR-ORD-180). The future candidate **Bonum** (owner's choice; not researched) ↔ **QPay**: fees, contract, API documentation and settlement time are compared in step 5 of R-01. No new FR added.
- **NFR-SEC-500 / FR-ORD-160 — retention period and deletion requests:** the consent text and the deletion request procedure are not approved. Retention **proposal** (not a requirement; waits for the legal check in step 4 of R-01):

  | Data | Proposed period | Afterwards | Note |
  |---|---|---|---|
  | OTP code (hash) | When it expires or is used | Delete | NFR-SEC-270; the code is no longer needed once it has served its purpose |
  | SMS sending log (phone, date, status, provider ID; no code) | 7 days | Delete | Delivery problems, rate limit, cost reconciliation |
  | Order record (name, phone, items, amount, status) and e-receipt | For the period set by accounting and tax law (determined via R-01) | Delete or anonymise (R-01) | Sales records are likely required by law to be kept for many years |
  | Inquiry (name, phone, message) | 90 days | Delete or anonymise | NFR-SEC-500; the purpose ends after a reply |

  The owner asked «would 7 days work?». My understanding is that the Law on Personal Data Protection requires data to be kept only as long as needed for its purpose, while accounting law is likely to require sales records to be kept longer. Neither has been checked through R-01 (with law, article and URL) — this is not legal advice. Once approved, it will be added to NFR-SEC-500 as a requirement.

**Auth, inquiry, audit**

- **FR-AUTH-310:** should the no-privilege default value of `user_role` keep the name `customer`, or be renamed (for example `none`) with a new migration? Under D-16 there are no user accounts, so the name `customer` may be misleading.
- **FR-INQ-330:** should the API strictly enforce the transition sequence (for example forbid `closed → new`)?
- **FR-INQ (new idea):** to meet G2's «reply within 1 working day», does the admin need a notification (email/SMS/Telegram) when a new inquiry arrives? There is no notification now. FR-INQ-340 is only a marker inside the inbox.
- **FR-AUD-110/130:** should audit writes be made atomic with the main change (DB function/transaction), and should append-only be hardened with a DB trigger?

**Catalog, admin, content**

- FR-CAT-131: should published products of an inactive category be hidden from the public, or shown as «uncategorised»?
- FR-PUB-120 / NFR-SEO-140: should the category URL stay `/products?category=`, or move to `/categories/[slug]`? This affects canonical and SEO.
- FR-PUB-310: how many featured products should the home page show (proposal 4–8)? Depends on the layout of the D-08 C design.
- FR-ADM-200: what other counts does the dashboard need (for example the number of products without images/instructions — G1 content readiness)?
- NFR-SEO-330: whether the ≥ 90% alt text target for real content is feasible for the owner.
- FR-INTRO-140: the owner to confirm the 4 key sentences for each step and the final slogan (the prototype C texts are temporary).
- FR-PWA-230: whether the offline cache limits (50 pages, 200 images) suit the owner; the text of the note that prices may be outdated while offline.

**Quality, performance, operations**

- **NFR-MAINT-320:** the owner decided not to run Supabase in CI. Before `DEPLOY_ENABLED` is turned on in PH7, how is the deploy gate (integration tests without skip) to be met? (evidence of tests run locally, Supabase in CI, or changing the requirement)
- **NFR-REL-130:** Production Supabase tier (free-tier backup retention, no PITR) and the backup policy.
- NFR-PERF-220 / v1.0 NFR-04: is LCP ≤ 2.5 s (G3) enough? Or should the old «2.0 s, 9/10 run» target be kept as a stretch goal?
- NFR-PERF-210/220/230/510/520: confirm the thresholds after the PH2 baseline (NFR-PERF-130). The Cache-Control max-age value?
- NFR-PERF-610: should the rate-limit store be shared across multiple instances (Redis), or should the MVP assume a single instance?
- NFR-COMP-100: should Safari be checked on a real iOS device, or is Playwright WebKit enough?
- NFR-USE-310/320: whether usability participants (5 store customers) can be found; if not, it stays «not measured».
- NFR-MAINT-210: should commitlint be added to CI, or kept only as a rule?
- **Course:** the exact names of the «5 methods for checking requirements» (§7.1). When the QA course content arrives, the NFRs and PH6 will be aligned.
- **Dates:** the dates of G1–G7 in [project-goals](../project/project-goals.md) and in the [roadmap](../project/roadmap.md).
