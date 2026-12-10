---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
lang: en
translation_of: docs/architecture/adr/adr-007-layered-monolith.md
source_commit: d25820af9ed2e6fd8ec58ed40ae3083082e37e8b
translation_tier: raw
---

# ADR-007 — Choose a Layered Monolith over microservices

- **Status:** Accepted
- **Date:** 2026-07; M4 expanded 2026-09-22
- **Decision owner:** Tengis
- **Related requirements:** FR-01…15, NFR-01…05
- **Related views:** C4-02, C4-03, C4-D01…D03

## Context

Nogoolin has one developer and one MVP timeline. The inquiry, wishlist, admin and catalog domains have separate responsibilities, but at the current scale there is no need to give each service its own deploy, network, monitoring and data consistency.

## Considered options

| Option | Advantages | Disadvantages |
|---|---|---|
| Layered monolith | One deploy, one test boundary, low operations; clear code responsibility | Coupling grows if the layer rules are not kept |
| Microservices | Independent deploy/scale | Network failure, observability, contract/version and data consistency load is far too high |
| Unlayered monolith | Fast to start | Route/business/query code gets mixed, making tests and changes harder |

## Decision

Use three strict layers, Controller → Service → Repository, inside one Fastify deployable. Controllers alone handle HTTP concerns, services business rules, and repositories data access. The shared Zod schema is the contract boundary.

## Consequences

- One backend serves web/admin/mobile, and deployment and debugging stay simple.
- The repository abstraction keeps the option to move away from Supabase.
- Code review and tests forbid business logic in controllers and direct DB queries in services.
- Service boundaries are not turned into network boundaries until scale actually requires it.
