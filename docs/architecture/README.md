---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
---

# Architecture workspace — Nogoolin

[arc42 architecture](arc42-nogoolin.md) · [20-row architecture traceability](architecture-traceability.md) (archived) · [Seminar 4 package](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem4/README.md)

## MADR index — M4

Бүх ADR-ийн (001…012) жагсаалт: [adr/README.md](adr/README.md).

| Category | Record | Persona backward link |
|---|---|---|
| Tech Stack | [ADR-003: Fastify](adr/adr-003-fastify.md) | W1 P3 → P-NG-03 |
| Persistence | [ADR-005: Supabase](adr/adr-005-supabase.md) | W1 P1/P2 → session/schema boundary |
| Interface | [M4-IF-01: REST + shared Zod](adr/m4-if-01-rest-interface.md) | W1 P2/P3 → contract/environment drift |

[ADR-007 layered monolith](adr/adr-007-layered-monolith.md) нь supporting record. [Decision log](../../agent-context/DECISIONS.md)-ийн ID ба accepted choice-ийг өөрчлөөгүй. Номын UE-4 дасгалын refactoring ADR-ийг 2026-11-15-нд хичээлийн repo-оос хассан ([өмнөх хувилбар @301f878](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/301f878/sem4/wiki/ue4-refactoring-adr.md)).

ADR нь шийдвэр гарсан үеийн бичлэг тул агуулгыг нь засахгүй. ADR-005, ADR-007, M4-IF-01-ийн context-д гарах wishlist, `/cart` нь D-16-аас (хэрэглэгчийн бүртгэл байхгүй) өмнөх хүрээ; одоогийн хүрээ нь [SRS v2](../requirements/srs-v2.md) ба [arc42](arc42-nogoolin.md).
