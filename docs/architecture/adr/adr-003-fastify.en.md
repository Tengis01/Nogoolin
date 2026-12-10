---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
lang: en
translation_of: docs/architecture/adr/adr-003-fastify.md
source_commit: b12e7426eb577a771c5787ae830c605f67d9e28d
translation_tier: raw
---

# ADR-003 — Choose Fastify as the API framework

- **Status:** Accepted
- **Date:** 2026-06; M4 expanded 2026-09-28
- **Decision owner:** Tengis
- **Related requirements:** FR-01…14, NFR-03, NFR-04
- **Related views:** C4-02, C4-03, C4-D01…D03

## Context

Nogoolin needs a TypeScript REST API that serves the web, admin and mobile clients. Because there is a solo developer, the framework must have little boilerplate and suit schema validation, security hooks, plugin encapsulation and integration tests.

## Decision Drivers

Single-developer operations, a verifiable interface, data protection and requirements coverage.

## Considered options

| Option | Advantages | Disadvantages |
|---|---|---|
| Fastify | TypeScript support, plugin/hook model, fast request path | Smaller ecosystem than Express; need to learn the plugin lifecycle |
| Express | Wide ecosystem, many examples | Validation/security composition must be organised largely by hand |
| Next.js route handlers only | One deploy with the web | The mobile/admin API boundary and repository/service structure become blurred |

## Decision

Use Fastify + TypeScript as the framework for the `/api/v1/` REST API on port 3001. Put Helmet, CORS, rate-limit, auth and validation in plugins/hooks; HTTP mapping in controllers; business rules in services; data access in repositories.

## Consequences

- Web, admin and mobile use one stable API contract.
- Security and validation are not repeated in every route handler.
- Plugin order, encapsulation and error mapping must be protected by tests.
- The Express naming in Phase 0 is outdated; new architecture views use Fastify.


## Persona pain point and confirmation

Linked to the [W1 persona](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem1/wiki/02_audience_persona.md) need **P3: diagnosing the difference between local and pipeline; P-NG-03**. This is an explained link carried over from the RAG case to Nogoolin; it does not claim that this error happened in Nogoolin. The [W2 pivot](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem2/wiki/persona-and-pivot.md) explains the transition.

Confirmation: a static check against the decision log and the current code structure was done; no new runtime test was run for this work.
