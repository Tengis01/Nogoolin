---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
lang: en
translation_of: docs/architecture/arc42-nogoolin.md
source_commit: f191ad973229647ceada7ccf6d54508ff7de9a21
translation_tier: raw
---

# Nogoolin architecture document

**arc42 v9 lean profile · ICSI438 Seminar 4 / M4 · Tengis · v0.4 draft · 2026-12-14**

| Version | Date | Change | Source |
|---|---|---|---|
| v0.4 | 2026-12-14 | §9: added the full ADR list (001…012) at [adr/README.md](adr/README.md); corrected the Version field | Task 7.4 (ICSI438) |
| v0.3 | 2026-12-07 | Removed customer registration, OAuth and wishlist (§6.2 deleted), made native mobile frozen; recalculated coverage with the remaining 8 FRs | D-16, D-11, D-17; Sem13 audit #11 |
| v0.2 | 2026-11-15 | Removed the reference to the book's UE-4 exercise | ICSI438 Sem4 v0.2 |
| v0.1 | 2026-09-28 | Initial version (M4) | — |

This document links Nogoolin's current code, the Seminar 3 SRS and the decision log into one architecture picture. It keeps the 12 arc42 sections and uses the C4 model in §3, §5 and §6. It covers the Week 04 Lab Assignment requirements: §1, §3, §5, three MADRs, the persona link and ≥80% FR coverage.

> **About the diagrams.** The C4 diagrams included here are the Sem4 **frozen** version (ARC-01) and show customer, OAuth, wishlist and mobile from before D-16. The text and tables below describe the current structure. The canonical diagram is [ARC-07](../diagrams/README.md).

| Field | Value |
|---|---|
| Project | Nogoolin |
| Author | Tengis |
| Version | v0.4 draft |
| Requirements baseline | [SRS v1.0](../requirements/srs-v1.0.md) (archive; the FR/NFR IDs in this document are from v1.0). Current requirements: [SRS v2](../requirements/srs-v2.md) |
| Public repository | <https://github.com/Tengis01/Nogoolin> |
| Method | [arc42 v9](https://arc42.org/download/), [C4 model](https://c4model.com/) and ADR |

# 1. Introduction and goals

## 1.1 System purpose

Nogoolin is a system that delivers a catalog of Mongolian religious products, guest inquiries and admin management through the web (PWA) and a REST API. There are no user accounts; only the admin signs in (D-16). The scope of this document is the inquiry, admin inquiry and home-page fallback flows.

## 1.2 Stakeholders

| Stakeholder | Expectation from the architecture |
|---|---|
| Guest | Browse the catalog, send an inquiry without an account, no access to other people's data |
| Admin | Filter inquiries, change their status, keep changes in the audit log |
| Tengis, developer | Clear structure in one repository, local checks, low operational overhead |
| ICSI438 instructor | Ability to check the SRS → architecture → decision links |

## 1.3 Key architecture goals

1. **Data isolation:** use JWT, RBAC and RLS together so that inquiries are visible only to the admin (NFR-01).
2. **Maintainability:** keep the Controller → Service → Repository boundaries and reduce UI/API/schema drift.
3. **Accessibility and fallback:** keep the reduced-motion setting and the static hero to meet NFR-02.
4. **Verifiable build:** make CI distinguish whether integration tests actually ran, removing the NFR-03 false-green risk.
5. **Response time:** align the catalog path with the NFR-04 threshold of 2.0 seconds.

# 2. Constraints

| Type | Constraint |
|---|---|
| Team | One developer; cannot carry the extra operations of microservices |
| Technology | TypeScript monorepo; Next.js, Fastify, Supabase, Zod. Expo (`apps/mobile`) frozen, D-11 |
| Architecture | One Fastify backend; controller/service/repository layers |
| Data | Local-first Supabase CLI; cloud project not created until Phase 6 |
| Security | Secrets only in environment variables; RLS on all tables |
| Delivery | `delivery_enabled=false`; the order flow is not in the active M4 scope |
| Evidence | Planned tests are not marked as executed/verified |

# 3. Context and scope

Arc42 §3 shows the system boundary, users and neighbouring systems. The C4 System Context shows Nogoolin as one black box and leaves internal technology details to §5.

![C4-01 — Nogoolin System Context](https://gitlab.com/Tengis01/icsi438-nogoolin/-/raw/main/sem4/assets/c4-01-system-context.svg){width=100%}

*Mermaid source: [c4-01-system-context.mmd](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem4/diagrams/c4-01-system-context.mmd).*

**Diagram notation:** Person is a human role, Software System is one system, Container is a running application, Component is a unit inside the API. A blue border marks what Nogoolin owns; a grey border marks an external system. Every arrow has a data flow label. On the Mermaid flowchart the C4 type, name, technology and responsibility are written explicitly; the runtime view uses the sequence style that C4 allows.

## 3.1 Business context

| Partner | Information into Nogoolin | Information out of Nogoolin |
|---|---|---|
| Guest | Catalog search, inquiry form | Products, inquiry confirmation |
| Admin | Inquiry filter, status command | Inbox, new status, audit result |
| Supabase platform | Auth/storage/database response | Auth, query, storage request |

## 3.2 Technical context

- The browser (web, PWA) talks to the Fastify backend through an HTTPS JSON API.
- Only the admin creates a session through Supabase Auth (email, password); the API checks the JWT and role. Guest requests have no session.
- The repository layer talks to PostgreSQL and Storage through the Supabase client.
- Cloudflare, Vercel and Railway for production are the planned target; local development uses localhost and the Supabase CLI stack.

## 3.3 Link to the W1 persona

W1 had one developer persona, Tengis, and the P1/P2/P3 pain points. They are not recast as interviews with new users. The two external roles below are Nogoolin's business actors; the W1 persona's diagnostic needs are carried over and linked to each role's architecture boundary.

| External actor | W1 link | Link explained in Nogoolin |
|---|---|---|
| Guest | [P3: local/pipeline difference](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem1/wiki/02_audience_persona.md) | Tell which API/DB part an inquiry response or error came from |
| Admin | [P1, P3](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem1/wiki/02_audience_persona.md) | Check JWT/role and data query/audit separately |

This is a mapping that links the two roles to the single W1 persona; it does not claim that W1 had separate personas. The [W2 pivot](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem2/wiki/persona-and-pivot.md) keeps the rationale for the transition.

# 4. Solution strategy

| Goal/constraint | Strategy | Related decision |
|---|---|---|
| Solo developer, low operations | Layered monolith with one Fastify backend | [ADR-007](adr/adr-007-layered-monolith.md) |
| TypeScript REST API | Fastify plugins/hooks and schema validation | [ADR-003](adr/adr-003-fastify.md) |
| Relational data, auth, storage, RLS | Supabase platform, repository abstraction | [ADR-005](adr/adr-005-supabase.md) |
| SEO and admin/public web | Next.js App Router; existing ADR-006 |
| Shared contract | Centralise Zod schemas in `packages/validation-schemas` |
| Local-first security test | Supabase CLI migrations; existing ADR-011 |

This section shows the choices briefly. The static structure is in §5, runtime interactions in §6, and the full decision reasoning in the ADR links in §9.

# 5. Building block view

## 5.1 Level 1 — Container view

![C4-02 — Nogoolin Container View](https://gitlab.com/Tengis01/icsi438-nogoolin/-/raw/main/sem4/assets/c4-02-container.svg){width=100%}

*Mermaid source: [c4-02-container.mmd](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem4/diagrams/c4-02-container.mmd).*

| Container | Responsibility | Technology and code location |
|---|---|---|
| Web + Admin | Public catalog, inquiry, admin inbox; PWA (D-11) | Next.js; `apps/web` |
| REST API | Auth boundary, business rule, persistence orchestration | Fastify/TypeScript; `backend/api` |
| Shared validation library | Web/API contract; not a deployable container | Zod; `packages/validation-schemas` |
| Supabase Auth | Admin session, JWT | Local stack; cloud deferred |
| PostgreSQL | Product, inquiry, audit and RLS | `supabase/migrations` |
| Storage | Product media | Supabase Storage |

Native mobile (`apps/mobile`) is frozen by D-11: the code is kept, but it is not a container in this release.

## 5.2 Level 2 — Fastify API component view

![C4-03 — Fastify API Component View](https://gitlab.com/Tengis01/icsi438-nogoolin/-/raw/main/sem4/assets/c4-03-api-component.svg){width=100%}

*Mermaid source: [c4-03-api-component.mmd](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem4/diagrams/c4-03-api-component.mmd).*

| Component | Responsibility | Boundary and requirement |
|---|---|---|
| Plugins/Hooks | Helmet, CORS, rate limit, auth, RBAC, validation | FR-05, NFR-01 |
| Controllers | HTTP input/output, status code, route composition | FR-01, FR-03…05, FR-07…09 |
| Services | Business rule, state transition | FR-01, FR-09, NFR-05 |
| Repositories | Supabase query and DB-specific mapping | FR-01, FR-07…09, NFR-01 |
| Shared schemas | Request/response validation contract | FR-03, NFR-03 |
| Audit repository | Admin mutation and denied-access audit | FR-09, NFR-01 |

No business logic goes in controllers, and no direct database queries go in services. This boundary is the main consequence of ADR-007 and matches the current folder structure of the code.

## 5.3 Building block → SRS link

| Building block | Responsible for requirement ID |
|---|---|
| Web public/inquiry | FR-01, FR-03, FR-04, FR-15; NFR-02/04 |
| Web admin inbox | FR-07, FR-08, FR-09; NFR-01 |
| API plugins/auth/validation | FR-03, FR-05; NFR-01 |
| Inquiry controller/service/repository | FR-01, FR-04, FR-07, FR-08, FR-09; NFR-05 planned |
| PostgreSQL/Auth/audit | FR-01, FR-09; NFR-01 |
| CI/deployment tooling | NFR-03 gap; assigned to a building block but not implemented |

Every ID is linked to the [SRS source](../requirements/srs-v1.0.md) and the [20-row architecture mapping](architecture-traceability.md) (archive, from before D-16). Of the 15 FRs in SRS v1.0, 7 were removed by D-16 (FR-02, FR-06 — signed-in user's inquiry and history; FR-10…14 — wishlist). For the remaining 8 FRs the functional mapping coverage is **8/8 = 100%**, **orphan FR: 0**. Re-linking to the SRS v2 IDs is still open ([#16](https://github.com/Tengis01/Nogoolin/issues/16)). NFR-03/05 are not orphans; they have a responsible building block but are implementation gaps and stay in the W5 plan. Coverage does not mean runtime tests pass.

# 6. Runtime view

## 6.1 Send an inquiry

![C4-D01 — Inquiry Runtime](https://gitlab.com/Tengis01/icsi438-nogoolin/-/raw/main/sem4/assets/c4-d01-inquiry.svg){width=100%}

*Mermaid source: [c4-d01-inquiry.mmd](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem4/diagrams/c4-d01-inquiry.mmd).*

When a guest submits the form, the client and the API use the same Zod contract. A hook checks the input and the rate limit. The service creates the inquiry and stores it in PostgreSQL through the repository. Invalid input returns `400`, exceeding the limit returns `429`, success returns `201`. This scenario relates to FR-01, FR-03…05, NFR-01, NFR-04 and NFR-05.

## 6.2 Admin updates inquiry status

![C4-D03 — Admin Inquiry Runtime](https://gitlab.com/Tengis01/icsi438-nogoolin/-/raw/main/sem4/assets/c4-d03-admin-inquiry.svg){width=100%}

*Mermaid source: [c4-d03-admin-inquiry.mmd](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem4/diagrams/c4-d03-admin-inquiry.mmd).*

When an admin inbox command reaches the API, it checks the JWT and role. The schema checks that the status value is allowed, the service performs the update, and an audit row is added after the primary update succeeds. A non-admin user gets `403`, an invalid status `400`, an unknown ID `404`. This scenario relates to FR-07…09 and NFR-01.

# 7. Deployment view

| Environment | Web | API | Data/Auth/Storage | Status |
|---|---|---|---|---|
| Local | `localhost:3000` | `localhost:3001` | Supabase CLI Docker stack | Development target in use |
| Production | Vercel | Railway Docker | Supabase cloud, Singapore | Planned for Phase 6; not confirmed as running |
| Edge | Cloudflare DNS/WAF | API domain proxy | Not applicable | Production target |

Secret values are not written in diagrams or documents. The production topology is the target model from `docs/phase-0/09-deployment.md`; no cloud project exists yet.

# 8. Cross-cutting concepts

| Concept | Implementation principle |
|---|---|
| Authentication | Admin only: Supabase session; API JWT verification |
| Authorization | `requireAdmin`, PostgreSQL RLS |
| Validation | Shared Zod schema; client validation is for UX, server validation is mandatory |
| Error contract | Stable HTTP status and a message the user can understand |
| Audit | Keep admin mutations and denied access in an append-only log |
| Configuration | Environment variables; secrets are not stored in the repository |
| Resilience | Reduced motion, WebGL static fallback |
| Observability | Currently structured application log and audit; production monitoring deferred |

# 9. Architecture decisions

One MADR was written for each US-4.3 category: Tech Stack, Persistence and Interface. ADR-003/005 detail current decisions; M4-IF-01 is a course record that documents the current REST contract. ADR-007 is kept in a separate source as additional architecture rationale.

| ID | Decision | Status | Requirements/C4 link |
|---|---|---|---|
| [ADR-003](adr/adr-003-fastify.md) | Fastify over Express | Accepted | FR-01, FR-03…05, FR-07…09, NFR-03/04; C4-02/03/D01/D03 |
| [ADR-005](adr/adr-005-supabase.md) | Supabase over Firebase/self-hosted PostgreSQL | Accepted | FR-01, FR-07…09, NFR-01/05; all data/auth views |
| [M4-IF-01](adr/m4-if-01-rest-interface.md) | Versioned REST + shared Zod contract | Accepted, existing implementation | FR-01, FR-03…05, FR-07…09, NFR-01/03; C4-02/03 |

The [ADR index](adr/README.md) lists all ADRs (ADR-001…012) and their current status, including ADR-006 Next.js, ADR-010 manual EAS build (dormant under D-11), and ADR-011 local-first DB.

# 10. Quality requirements

| ID | Quality scenario | Architecture response | Verification status |
|---|---|---|---|
| NFR-01 | A non-admin cannot read inquiries | JWT + RBAC + RLS; C4-D01/D03 | Partial inspection; runtime matrix planned |
| NFR-02 | With reduced motion, the CTA is ready within 1 second | Web container static/reduced-motion path | Implemented; test planned |
| NFR-03 | CI fails if the DB integration suite is skipped | Build/deployment gate; local Supabase dependency | Gap; planned W9 |
| NFR-04 | Catalog ≤2.0 s in 9 of 10 runs | SSR/SSG, Fastify, indexed PostgreSQL query | Defined; measurement not executed |
| NFR-05 | Same idempotency key gives one inquiry within 24 hours | Requires a service/repository key store | Planned; not implemented |

# 11. Risks and technical debt

| Risk/debt | Impact | Current response |
|---|---|---|
| CI does not provision the local DB | All integration tests skip and the build goes green | Marked openly as the NFR-03 gap |
| No inquiry idempotency key store | A retry may create a duplicate inquiry | NFR-05 planned; an ADR may be needed |
| Phase 0 Express/old paths | Architecture drift, wrong diagrams | Code and decision log made the M4 source |
| Production services not created | Deployment diagrams may be read as evidence | Marked as target in §7 |
| Customer sign-in, wishlist (`/cart`) and profile remain in the code | Documents and code diverge under D-16 | Owner will remove them from the code (`agent-context/TASKS.md`) |
| Mermaid renderer/layout changes | A renderer update breaks the layout | Pin CLI 11.17.0, lockfile, SVG diff and targeted visual QA |

# 12. Glossary

| Term | Description |
|---|---|
| arc42 | A 12-section structure for architecture documentation |
| C4 | A model with System Context, Container, Component and Code zoom levels |
| Container | An application/data store that runs or is deployed separately |
| Component | A unit with a specific responsibility inside a container |
| Dynamic view | The sequence of elements while one feature runs |
| ADR | A record of the context, choice and consequences of one architecture decision |
| RLS | PostgreSQL Row Level Security |
| Layered monolith | Layers separated by responsibility inside one deployable API |

## Sources

- [arc42 template v9 download](https://arc42.org/download/)
- [arc42 §3 — Context and Scope](https://docs.arc42.org/section-3/)
- [arc42 §5 — Building Block View](https://docs.arc42.org/section-5/)
- [arc42 §6 — Runtime View](https://docs.arc42.org/section-6/)
- [C4 model — System Context](https://c4model.com/diagrams/system-context)
- [C4 model — Dynamic diagram](https://c4model.com/diagrams/dynamic)
- [Mermaid C4 syntax](https://mermaid.js.org/syntax/c4)
- [ADR templates](https://adr.github.io/adr-templates/)
