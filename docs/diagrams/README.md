---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
---

# Diagram sources

## Canonical: M8 diagram suite (ARC-07)

Nogoolin-ийн гол диаграмууд энэ хавтаст байна. Шинэ болон өөрчлөгдсөн диаграм **зөвхөн** эдгээр файлд орно.
Засварын дараа `./render.sh`-ийг дахин ажиллуулж, `rendered/*.svg`-ийг commit хийнэ.

- Эх: ICSI438 Sem10 ([`c83be9e`](https://gitlab.com/Tengis01/icsi438-nogoolin/-/tree/c83be9e/sem10/docs/diagrams)). 2026-11-24-нд
  M9-ийн хүрээнд энэ repo-д хуулсан; ICSI438 дахь хувилбар нь хичээлийн snapshot болж үлдэнэ.
- Кодтой тулгасан commit: Nogoolin `885e591` (Sem10).

| US | Файл | Агуулга |
|---|---|---|
| US-1 | [c4-context.puml](c4-context.puml) | Хэн ашигладаг, ямар гадаад системтэй холбогддог |
| US-2 | [c4-container.puml](c4-container.puml) | Web (PWA), Mobile (frozen, D-11), API, Supabase (Nogoolin дотор, ADR-011), SMS provider (planned) ба протокол |
| US-3 | [sequence-inquiry.mmd](sequence-inquiry.mmd) | Хүсэлт илгээх урсгал, 400/429 алдааны замтай |
| US-4 | [data-model.mmd](data-model.mmd) | Үндсэн 5 хүснэгт, PK/FK, холбоос |
| US-5 | [bpmn-process.puml](bpmn-process.puml) | Хүсэлтийг хүлээн авахаас хаах хүртэлх процесс, 3 lane (UML activity) |

## US-1 · C4 Context
![C4 Context](rendered/c4-context.svg)

## US-2 · C4 Container
![C4 Container](rendered/c4-container.svg)

## US-3 · Sequence: хүсэлт илгээх
![Sequence](rendered/sequence-inquiry.svg)

## US-4 · Data model
![ER](rendered/data-model.svg)

## US-5 · Хүсэлт боловсруулах процесс
![BPMN](rendered/bpmn-process.svg)

US-5 нь PlantUML activity + swimlane хэлбэртэй; бүрэн BPMN 2.0 тэмдэглэгээ биш. Activity-ийн дүрэм: үйлдэл үйл үгээр төгсөнө, decision дээр асуулт бичихгүй, гарах сум бүрт guard (`[хүчинтэй]`).

## Frozen: хадгална, шинэчлэхгүй

Эдгээр нь түүхэн эх. Устгахгүй, гэхдээ засахгүй. Зөрүү гарвал canonical диаграм зөв.

- [ER diagram](../phase-0/04-er-diagram.md), [Sequence diagrams](../phase-0/05-sequence-diagrams.md) (Phase 0, ARC-05)
- [Auth](../../agent-context/diagrams/auth.md), [Inquiry submit](../../agent-context/diagrams/inquiry-submit.md), [Product browse](../../agent-context/diagrams/product-browse.md) (`agent-context/diagrams/`, ARC-05)
- [arc42](../architecture/arc42-nogoolin.md) доторх Sem4 C4 диаграм (ARC-01)

## Өөрчлөлтийн түүх

| Огноо | Өөрчлөлт |
|---|---|
| 2026-12-14 | Багшийн зөвлөгөө (activity ≠ flowchart, C4 Context): US-5-ыг guard-тай activity болгож, IP-ийн хязгаар, баталгаа, audit log алхам нэмсэн (FR-INQ-110/140/150/160/330). US-1: Supabase-ийг гадаад системээс хасаж (ADR-011, local-first), SMS provider (planned, FR-ORD-170/230, D-14) нэмсэн; US-2-т Supabase-ийг Nogoolin дотор container болгож C1-тэй нийцүүлсэн. US-3: guard, мессеж. inquiry → «хүсэлт» (termbase). SVG дахин үүсгэсэн. |
| 2026-12-07 | D-16 (Sem13 audit [#16](https://github.com/Tengis01/Nogoolin/issues/16)): US-1, US-2-оос Customer, OAuth provider; US-3-аас Customer, `optionalAuth`, `customer_id`-ийг хассан, SVG дахин үүсгэсэн. US-4 нь одоогийн DB schema-г (`cart_items`, `inquiries.customer_id`) харуулсан хэвээр; migration-аар хасагдахад шинэчилнэ. |
| 2026-11-24 | M9: Sem10-ийн 5 эх, SVG, `render.sh`-ийг энэ хавтаст хуулж, canonical байршлыг ICSI438-аас энд шилжүүлсэн. |
| 2026-10-30 | Sem10-ийн diagram suite-ийг canonical болгож, бусдыг frozen гэж тэмдэглэсэн. |
