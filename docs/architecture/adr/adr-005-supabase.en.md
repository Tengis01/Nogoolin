---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
lang: en
translation_of: docs/architecture/adr/adr-005-supabase.md
source_commit: d25820af9ed2e6fd8ec58ed40ae3083082e37e8b
translation_tier: raw
---

# ADR-005 — Choose Supabase as the data/auth/storage platform

- **Status:** Accepted
- **Date:** 2026-07 (Phase 0); M4 expanded 2026-09-28
- **Decision owner:** Tengis
- **Related requirements:** FR-01…14, NFR-01, NFR-05
- **Related views:** C4-01, C4-02, C4-03, C4-D01…D03

## Context

Nogoolin needs relational product/inquiry/cart data, user authentication, media storage and row-level authorization. For a solo developer, running a separate database, auth server and object storage carries a high operational load.

## Decision Drivers

Single-developer operations, a verifiable interface, data protection and requirements coverage.

## Considered options

| Option | Advantages | Disadvantages |
|---|---|---|
| Supabase | PostgreSQL, Auth, Storage, RLS on one platform; local CLI stack | Platform-specific client/API; cloud dependency |
| Firebase | Managed auth/data, mobile ecosystem | Poor fit for relational queries and the SQL/RLS model |
| Self-hosted PostgreSQL + auth/storage | Full control | Heavy setup, patch, backup, auth and storage operations |

## Decision

Use Supabase PostgreSQL, Auth and Storage. Local development and security tests run on the Supabase CLI stack; the cloud project is deferred until Phase 6. The API repository interface isolates Supabase-specific queries from the services.

## Consequences

- For NFR-01, JWT, ownership and RLS can be implemented together.
- Migrations are append-only and must run again on a local reset.
- The `service_role` key stays only in the server environment.
- Changing provider changes the repository implementation and the auth integration; business services stay unchanged as far as possible.


## Persona pain point and confirmation

Linked to the [W1 persona](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem1/wiki/02_audience_persona.md) need **P1: session loss; P-NG-01, and P2: schema/producer contract consistency**. This is an explained link carried over from the RAG case to Nogoolin; it does not claim that this error happened in Nogoolin. The [W2 pivot](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem2/wiki/persona-and-pivot.md) explains the transition.

Confirmation: a static check against the decision log and the current code structure was done; no new runtime test was run for this work.
