---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
lang: en
translation_of: docs/architecture/adr/m4-if-01-rest-interface.md
source_commit: d25820af9ed2e6fd8ec58ed40ae3083082e37e8b
translation_tier: raw
---

# M4-IF-01 — REST interface and shared validation contract

- **Status:** Accepted — existing implementation documented
- **Date:** 2026-09-28
- **Decision owner:** Tengis
- **Category:** Interface; MADR course record
- **Requirements:** FR-01…14, NFR-01, NFR-03
- **Views:** C4-02, C4-03, C4-D01…03

## Context

Web, admin and mobile use one API. If fields, HTTP status codes or the auth boundary diverge, a client gets a wrong result in another environment even when it sends a correct request. The W1 [P2 schema/producer consistency, P3 local/pipeline difference](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem1/wiki/02_audience_persona.md) are linked to the contract drift risk in the new project. The W1 vector dimension is not a data field in Nogoolin.

## Decision Drivers

A clear HTTP interface for every client, reusable TypeScript schemas, a testable auth/status boundary, and little tooling for one developer.

## Considered Options

1. Versioned REST JSON + shared Zod schema.
2. Add a GraphQL schema/server and compose client queries.
3. Each client keeps its own request/validation model.

## Decision

Document the current `/api/v1/` REST JSON interface and the shared Zod package. Inquiry POST returns `201`, invalid input `400`, guest auth scope `401`, non-admin `403`, unknown product `404`, rate limit `429`. The wishlist is named `/cart` but is not checkout. The HTTP API is the runtime interface; the Zod package is a library, so it is not drawn as a C4 Container.

## Consequences

- The web/API contract has one schema, and error states become clear.
- When a schema changes, the consumer bundler and tests are checked together.
- Mobile currently uses some type-only imports; runtime validation parity is not claimed to be complete.
- The legacy OpenAPI must be aligned with the current inquiry/cart contract in W5.

## Confirmation

The current controllers, shared schemas and web API client were compared statically. This record does not create a new product decision, a new endpoint or a runtime test.
