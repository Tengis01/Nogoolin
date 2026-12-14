---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-14
next_review: 2027-01-31
---

# ADR-012 — Хүсэлтийн утасны дугаарын дүрэм

- **Status:** Accepted (сонголт A)
- **Date:** 2026-11-03
- **Decision owner:** Тэнгис (owner); Болд-Эрдэнэ (dev)
- **Related:** SRS v2 FR-INQ-140; D-10 ([decision log](../../../agent-context/DECISIONS.md))
- **Эх:** ICSI438 Sem9 ([`sem9/adr-012-inquiry-phone-validation.md`](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem9/adr-012-inquiry-phone-validation.md)); 2026-12-14-нд энд хуулсан.

## Context & Problem Statement

Web form яг 8 цифр (`^\d{8}$`) шаарддаг байсан бол API 8–15 тэмдэгт, `+`, зай, зураас (`^[0-9+\s-]{8,15}$`) зөвшөөрдөг байв ([`885e591`](https://github.com/Tengis01/Nogoolin/blob/885e591d7da1e1d6aa723be3a729563b4afc195f/packages/validation-schemas/src/common.ts#L32)). Mobile form аль дүрмийг дагахыг мэдэхгүй, SRS FR-INQ-140 owner-ийн шийдвэр хүлээж байсан.

## Decision Outcome

Сонгосон хувилбар: **A — Web ба API хоёулаа яг 8 цифр (`^\d{8}$`)**, учир нь Nogoolin зөвхөн Монголын дотоод зах зээлд ажилладаг.

## Consequences

- **Positive:** нэг дүрэм; mobile шууд дагана; web/API-ийн зөрүү хаагдана.
- **Trade-off:** гадаадын болон `+976`-тай дугаар хүлээн авахгүй.
- D-10 (2026-10-30): `packages/validation-schemas/src/common.ts` `phoneSchema` өөрчлөгдөж, API-ийн 3 тест нэмэгдсэн. `order.schema.ts` мөн энэ дүрмийг дагана.
