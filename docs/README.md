---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-25
next_review: 2027-01-31
---

# Nogoolin documentation — Document Register

**Doc ID:** DOC-00 · **Хувилбар:** v1.20 draft · **Огноо:** 2026-12-26 · **Owner:** Тэнгис

Энэ бол төслийн бүх **албан ёсны баримтын** нэгдсэн бүртгэл. Хичээлийн (ICSI438) хувилбар бүр нь [icsi438-nogoolin](https://gitlab.com/Tengis01/icsi438-nogoolin) repo-д `semN_merged.pdf` хэлбэрээр хэвээр үлдэнэ. Харин төслийн хүчинтэй хувилбар нь **зөвхөн энд** бүртгэгдэнэ.

## Өөрчлөлтийн түүх

| Хувилбар | Огноо | Өөрчлөлт |
|---|---|---|
| v1.20 | 2026-12-26 | D-16, D-35: API-02 ба API-04-ийн хамрах хүрээг кодтой тулгав. |
| v1.19 | 2026-12-25 | D-35: REQ-01/02 v2.9, PRJ-02 v0.4, OPS-03 v0.2. |
| v1.18 | 2026-12-14 | ARC-02: ADR index (`architecture/adr/README.md`), ADR-001, 002, 004, 006, 008…012-ийн бичлэг (decision log-оос; ADR-012 Sem9-ээс). ARC-01 arc42 v0.4. |
| v1.17 | 2026-12-10 | Үндсэн 16 баримтын орчуулга (`X.en.md` / `X.mn.md`, tier raw): SRS v2, traceability v2, scope, requirements, project, arc42, ADR, API, дүрэм, энэ бүртгэл. DOC-03 v1.1. |
| v1.16 | 2026-12-09 | ICSI438 Sem14 (EN/MN): хэрэглэгчийн баримт `docs/mn/` (эх) ба `docs/en/` (орчуулга) зэрэгцээ мод болсон (`user-guide/` → `mn/`, `api/public-api.md` → `mn/reference/`); `README.mn.md`. DOC-03 орчуулгын дүрэм нэмсэн, DOC-02 v0.1 → v2.0 (`termbase.csv`, 53 нэр томьёо). QA-08 `scripts/i18n.mjs` + `docs-i18n.yml`, EN/MN MkDocs сайт. TypeDoc-оос user guide-ийг хассан (MkDocs-д шилжсэн). Sem1 мөрийг Sem1 v2.0 (Nogoolin)-д нийцүүлсэн. |
| v1.15 | 2026-12-07 | OPS-03 CI workflow-ийн лавлах нэмсэн; `packages/shared-types` README ([#19](https://github.com/Tengis01/Nogoolin/issues/19)). |
| v1.14 | 2026-12-07 | Sem13 audit ([#14](https://github.com/Tengis01/Nogoolin/issues/14), [#18](https://github.com/Tengis01/Nogoolin/issues/18)): «legacy»-г «archived» болгож, owner-ийн Active/Archive ангиллыг тусгасан (RES-01/02, REQ-03, ARC-03, QA-05 → archived); DOC-01 review-guidelines, DOC-02 glossary, QA-06 audit report, QA-07 docs freshness нэмсэн; API-02, DEV-02, QA-04-ийн зөрчилтэй «planned» мөрүүдийг засав; «өмнө нь» бичвэрийг хассан (D-17). Archive 30 хуудас `status: archived` front matter ба одоогийн эх руу холбоостой. |
| v1.13 | 2026-11-24 | M9 docs-as-code (ICSI438 Sem12): `user-guide/` (Sem7 Diátaxis-аас Markdown), `api/openapi.yaml` + `api/public-api.md`, Sem10 диаграмын эхийг `diagrams/`-д canonical болгосон. TypeDoc site (`typedoc.json`, `pnpm run docs`), Vale (`.vale.ini`), lychee (`lychee.toml`). QA-04, DEV-02, API-02 planned → draft. [Docs CI](#docs-ci) хэсэг нэмсэн. |
| v1.12 | 2026-11-17 | «Хичээлийн ажил»-ын Sem9 мөр: ADR-012 Proposed → Accepted (A), D-10, `8efd908`. ICSI438 семинаруудыг `56b7c4e`-тэй нийцүүлсэн: Sem2 v0.3, Sem3 v2.0, Sem4 v0.3, Sem5 v0.3, Sem7 v0.3, Sem9 v0.2, Sem10 v1.1. |
| v1.11 | 2026-11-15 | ICSI438 семинаруудаас номын жишээ дасгал (Corg.ly, UE-1/3/4/5/7)-ыг хассан: ARC-01 v0.1 → v0.2 (UE-4 дурдлага), ARC-02 index-ээс UE-4 ADR холбоос. Семинарын хувилбар: Sem1 v1.1, Sem3 v1.1, Sem4 v0.2, Sem5 v0.2, Sem7 v0.2. |
| v1.10 | 2026-11-10 | RES-02 (R-02: судлагдсан байдал) нэмсэн. |
| v1.9 | 2026-11-10 | «Research» хэсэг, RES-01 (R-01 судалгаа: е-баримт, НӨАТ, бизнесийн хэлбэр, хувийн мэдээлэл) нэмсэн. |
| v1.8 | 2026-11-10 | Design хүснэгтэд өмнө нь бүртгэгдээгүй байсан prototype D, E (DES-08), F (DES-09), G v1.1 (DES-10) нэмсэн. D-15 (барааны зураг хуудасны дэвсгэр дээр шууд сууна) бүртгэгдсэн: DES-01-ийн тайлбарт тэмдэглэсэн. |
| v1.7 | 2026-11-08 | D-14 (owner-ийн SRS v2.6 §8-ийн хариулт: OTP, цуцлалт, wishlist legacy, R-01): REQ-01/REQ-02 v2.6 → v2.7. |
| v1.6 | 2026-11-08 | D-12/D-13 (зочны захиалга, «Онлайн захиалга» тохиргоо): REQ-01/REQ-02 v2.5 → v2.6. |
| v1.5 | 2026-10-30 | H1/H2: REQ-01/REQ-02 v2.4 → v2.5, QA-05 v1.1 → v1.2. |
| v1.4 | 2026-10-30 | C1 засвар: REQ-01/REQ-02 v2.3 → v2.4, QA-05 v1.0 → v1.1. |
| v1.3 | 2026-10-30 | D-11: REQ-01/REQ-02 v2.2 → v2.3, PRJ-01/PRJ-02 v0.2 → v0.3. |
| v1.2 | 2026-10-30 | ARC-07 (Sem10 M8 diagram suite, canonical диаграм) нэмсэн. «frozen» төлөв нэмж ARC-05 болон ARC-01-ийн Sem4 C4-ийг frozen болгосон (өмнө нь ARC-05 «legacy (эх)»). «Хичээлийн ажил» хүснэгтийн W10 мөрийг зассан: өмнө нь «W10 mkdocs/Vale/lychee → QA-04» гэж буруу бичигдсэн, бодит W10 нь diagram suite. QA-04-ийн эх семинар «W10» → «—». Sem7, Sem9 мөр нэмсэн. REQ-01/REQ-02 хувилбар v2.1 → v2.2 (D-10). |
| v1.1 | 2026-10-27 | Хувилбаруудыг тааруулж, QA-05 (кодын аудит) нэмсэн. |
| v1.0 | 2026-10-18 | Анхны бүртгэл. |

## Ойлголтын ялгаа

- **Шаардлага** гэдэг нь систем юу хийх, ямар чанартай байхыг заасан нэг, шалгаж болох өгүүлбэр. Шаардлага нь [SRS v2](requirements/srs-v2.md) дотор ID-тайгаар амьдарна.
- **Баримт** гэдэг нь тодорхой уншигчид зориулсан бичвэр (SRS, arc42, API spec, тест төлөвлөгөө, runbook гэх мэт). SRS бол олон баримтын зөвхөн нэг нь.
- **Шаардлагын ойлгомжтой байдал** нь нэг л утгаар уншигдах (unambiguous) гэсэн үг. Үүнийг [SRS v2-ийн 5 шалгуураар](requirements/srs-v2.md#7-шаардлагын-чанарын-шалгалт) шалгана.
- **Баримтын ойлгомжтой байдал** нь бүтэц, уншигч, нэр томьёо, навигаци, уншихад хялбар байдал юм. Үүнийг доорх [баримтын checklist](#баримтын-ойлгомжтой-байдлын-checklist)-ээр шалгана.

## Бүртгэл

**Төрөл** баганыг W01-ийн баримтын ангиллаар бөглөнө: User / Developer / Operations / Process.

**Төлөв:**

| Төлөв | Утга |
|---|---|
| draft | Бичигдсэн, review хийгдээгүй |
| review | Review хийгдэж байгаа |
| approved | Owner баталсан |
| archived | Түүхэн эх, шинэчлэхгүй. Хуудас нь `status: archived`, `cadence: frozen` front matter ба одоогийн эх руу холбоостой |
| frozen | Хадгална, гэхдээ шинэчлэхгүй. Шинэ өөрчлөлт нь canonical хувилбарт орно |
| planned | Байхгүй, бичигдэхээр төлөвлөсөн |

### Project — `project/`

| Doc ID | Нэр | Төрөл | Уншигч | Хувилбар | Төлөв | Эх семинар | Байршил |
|---|---|---|---|---|---|---|---|
| PRJ-01 | Төслийн зорилго (SMART) | Process | Owner, багш | v0.4 | draft | Төслийн менежмент | [project/project-goals.md](project/project-goals.md) |
| PRJ-02 | Roadmap v2 (PH0–PH8) | Process | Owner, багш | v0.4 | draft | Төслийн менежмент | [project/roadmap.md](project/roadmap.md) |
| PRJ-03 | Vision | Process | Бүгд | 1.4.0 | archived | — | [phase-0/01-vision.md](phase-0/01-vision.md) |
| PRJ-04 | Master plan | Process | AI agent, хөгжүүлэгч | — | archived | — | [premium_religious_product_platform_master_plan.md](premium_religious_product_platform_master_plan.md) |
| PRJ-05 | Шийдвэрийн бүртгэл (ADR, D-xx) | Developer | Хөгжүүлэгч | append-only | approved | Sem4 | [../agent-context/DECISIONS.md](../agent-context/DECISIONS.md) |
| PRJ-06 | Stakeholder ба persona | Process | Owner, багш | — | planned | Sem1 W01–W02, Sem2 | `project/stakeholders.md` (эх: [persona-and-pivot](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem2/wiki/persona-and-pivot.md)) |
| PRJ-07 | Metric memo (freshness) | Process | Багш | — | draft | W12, W13 | [audit-report.md §5](audit-report.md#5-freshness-metric) |

### Research — `research/`

| Doc ID | Нэр | Төрөл | Уншигч | Хувилбар | Төлөв | Эх семинар | Байршил |
|---|---|---|---|---|---|---|---|
| RES-02 | R-02: судлагдсан байдал (ижил төстэй системүүд) | Process | Owner, багш | v0.1 | archived (дэлгэцийн зураг, нийгмийн сүлжээний хэсэг дутуу) | — | [research/R-02-related-work.md](research/R-02-related-work.md) |
| RES-01 | R-01: е-баримт, НӨАТ, бизнесийн хэлбэр, хувийн мэдээлэл | Process | Owner, хөгжүүлэгч | v0.1 | archived (мэргэжлийн хүнээр нягтлаагүй; SRS §8-ийн асуултууд үүнийг хүлээнэ) | — | [research/R-01-ebarimt-vat-privacy.md](research/R-01-ebarimt-vat-privacy.md) |

### Requirements — `requirements/`

| Doc ID | Нэр | Төрөл | Уншигч | Хувилбар | Төлөв | Эх семинар | Байршил |
|---|---|---|---|---|---|---|---|
| REQ-01 | **SRS v2** (ISO/IEC/IEEE 29148) | Developer | Хөгжүүлэгч, тестер, багш | v2.9 | draft | Sem3 | [requirements/srs-v2.md](requirements/srs-v2.md) |
| REQ-02 | Traceability v2 | Developer | Хөгжүүлэгч, тестер | v2.9 | draft | Sem2–3 | [requirements/traceability-v2.md](requirements/traceability-v2.md) |
| REQ-03 | Хуучин → шинэ ID mapping | Developer | Хөгжүүлэгч | v2.0 | archived | — | [requirements/id-mapping.md](requirements/id-mapping.md) |
| REQ-04 | Scope Charter | Process | Owner, багш | v0.2 | archived (SRS v2 §1.2 орлосон) | Sem2 | [requirements/scope-charter.md](requirements/scope-charter.md) |
| REQ-05 | SRS v1.0 (15 FR + 5 NFR) | Developer | — | v1.0 | archived | Sem3 | [requirements/srs-v1.0.md](requirements/srs-v1.0.md) |
| REQ-06 | M2-ын 5 шаардлага | Developer | — | v0.1 | archived | Sem2 | [requirements/requirements.md](requirements/requirements.md) |
| REQ-07 | Traceability v1.0 / M2 | Developer | — | v1.0 / v0.2 | archived | Sem2–3 | [v1.0](requirements/traceability-matrix-v1.0.md), [M2](requirements/traceability-matrix.md) |
| REQ-08 | SRS загвар | Process | Баримт бичигч | v0.2 | approved | Sem2 | [requirements/srs-template.md](requirements/srs-template.md) |
| REQ-09 | Phase 0 шаардлага (118 FR + 59 NFR) | Developer | — | — | archived | — | [phase-0/02-requirements.md](phase-0/02-requirements.md) |
| REQ-10 | Use case | Developer | Хөгжүүлэгч | — | archived | — | [phase-0/03-use-cases.md](phase-0/03-use-cases.md) |

### Architecture — `architecture/`

| Doc ID | Нэр | Төрөл | Уншигч | Хувилбар | Төлөв | Эх семинар | Байршил |
|---|---|---|---|---|---|---|---|
| ARC-01 | arc42 + C4 | Developer | Хөгжүүлэгч, reviewer | v0.4 | draft (PH2-т D-08/SRS v2-тай нийцүүлнэ). Доторх Sem4 C4 диаграм **frozen**: canonical нь ARC-07 | Sem4 | [architecture/arc42-nogoolin.md](architecture/arc42-nogoolin.md) |
| ARC-02 | ADR-001…012 + M4-IF-01 ([index](architecture/adr/README.md)) | Developer | Хөгжүүлэгч | — | draft | Sem4 | [architecture/README.md](architecture/README.md) |
| ARC-03 | Architecture traceability (v1 ID) | Developer | Хөгжүүлэгч | — | archived | Sem4 | [architecture/architecture-traceability.md](architecture/architecture-traceability.md) |
| ARC-04 | SDD загвар | Process | Баримт бичигч | v0.2 | approved | Sem2 | [architecture/sdd-template.md](architecture/sdd-template.md) |
| ARC-05 | ER, sequence диаграм (phase-0, `agent-context/diagrams/`) | Developer | Хөгжүүлэгч | — | **frozen**; canonical нь ARC-07 | — | [diagrams/README.md](diagrams/README.md), [phase-0/04](phase-0/04-er-diagram.md), [phase-0/05](phase-0/05-sequence-diagrams.md) |
| ARC-07 | **M8 diagram suite (canonical):** C4 context/container, sequence-inquiry, data-model, bpmn-process | Developer | Хөгжүүлэгч, reviewer, багш | v1.0 (код `885e591`) | draft | Sem10 (W10) | [diagrams/README.md](diagrams/README.md) (2026-11-24-өөс энд; ICSI438 sem10 нь хичээлийн snapshot) |
| ARC-06 | Security design | Developer | Хөгжүүлэгч | — | archived | — | [phase-0/08-security.md](phase-0/08-security.md) |

### Design — `design/`

| Doc ID | Нэр | Төрөл | Уншигч | Хувилбар | Төлөв | Эх семинар | Байршил |
|---|---|---|---|---|---|---|---|
| DES-01 | Design reference v4 | Developer | Хөгжүүлэгч | v4 | frozen (D-08-аар орлогдсон, production-д хүчинтэй). D-12/D-13 (товчийн өнгө), D-15 (зургийн дэвсгэр) нэмэлт өөрчлөлттэй | — | [../agent-context/design.md](../agent-context/design.md) |
| DES-02 | Prototype C (үндсэн чиглэл) | User/Developer | Owner, хөгжүүлэгч | — | approved (D-08) | — | [nogoolin-prototype-c.html](nogoolin-prototype-c.html) |
| DES-03 | Wireframe v1 (WF-*) | Developer | Хөгжүүлэгч | 1.0.0 | archived (v2 нь PH2-т) | — | [phase-0/07-uiux-wireframes.md](phase-0/07-uiux-wireframes.md) |
| DES-04 | DESIGN.md (C token шатлал) | Developer | Хөгжүүлэгч | — | planned (PH2) | — | `design/DESIGN.md` |
| DES-05 | Component contract | Developer | Хөгжүүлэгч | — | planned (PH2) | — | `design/components.md` |
| DES-06 | Microcopy guide | User/Developer | Хөгжүүлэгч | — | planned | W07 | `design/microcopy.md` |
| DES-07 | Prototype A, B | — | — | — | archived | — | [A](nogoolin-prototype-a-v4.html), [B](nogoolin-prototype-b-codex.html) |
| DES-08 | Prototype D, E (+ admin prototype) | User/Developer | Owner, хөгжүүлэгч | E v1.1 | design artifact (D-12, D-13). D нь E-ийн суурь | — | [D](nogoolin-prototype-d.html), [E](nogoolin-prototype-e.html) |
| DES-09 | Prototype F («Үзмэрийн танхим», бараан) | User/Developer | Owner | v1.0 | design artifact; owner сонгоогүй (бараан суурь хүйтэн гэж үзсэн). G-ийн суурь болж үлдсэн | — | [nogoolin-prototype-f.html](nogoolin-prototype-f.html) |
| DES-10 | Prototype G (дулаан цайвар + хаш ногоон) | User/Developer | Owner, хөгжүүлэгч | v1.1 | design artifact; **owner review хүлээж байгаа**. D-15 энд анх хэрэгжсэн | — | [nogoolin-prototype-g.html](nogoolin-prototype-g.html) |

### API — `api/`

| Doc ID | Нэр | Төрөл | Уншигч | Хувилбар | Төлөв | Эх семинар | Байршил |
|---|---|---|---|---|---|---|---|
| API-01 | OpenAPI (Phase 0) | Developer | Хөгжүүлэгч, client | — | archived (одоогийн reference нь API-02, API-04) | — | [phase-0/06-api-spec.yaml](phase-0/06-api-spec.yaml) |
| API-02 | OpenAPI 3.0.3 (4 operation) | Developer | Хөгжүүлэгч, client | 0.1.0 | хэсэгчилсэн draft | Sem5 | [api/openapi.yaml](api/openapi.yaml) |
| API-04 | Public REST API reference (7 operation) | Developer | Хөгжүүлэгч, client | — | кодтой тулгасан draft | Sem7 | [mn/reference/public-api.md](mn/reference/public-api.md) |
| API-03 | API workspace тэмдэглэл | Developer | Хөгжүүлэгч | — | draft | Sem5 | [api/README.md](api/README.md) |

### Developer — `developer/`

| Doc ID | Нэр | Төрөл | Уншигч | Хувилбар | Төлөв | Эх семинар | Байршил |
|---|---|---|---|---|---|---|---|
| DEV-01 | Agent/хөгжүүлэгчийн дүрэм | Developer | AI agent, хөгжүүлэгч | — | approved | — | [../AGENTS.md](../AGENTS.md) |
| DEV-02 | Code reference (TypeDoc, JSDoc) | Developer | Хөгжүүлэгч | — | draft (`backend/api/src/services`) | Sem6, Sem12 | `pnpm run docs` → `site/` ([Docs CI](#docs-ci)) |
| DEV-03 | Local setup / contributing | Developer | Шинэ хөгжүүлэгч | — | planned | W11 | `developer/setup.md` |

### Quality — `quality/`

| Doc ID | Нэр | Төрөл | Уншигч | Хувилбар | Төлөв | Эх семинар | Байршил |
|---|---|---|---|---|---|---|---|
| QA-01 | Тестийн стратеги, төлөвлөгөө, S1–S4 | Process | Хөгжүүлэгч, тестер | — | planned (PH6; QA хичээлийн агуулга ирэхэд) | QA хичээл | `quality/test-plan.md` |
| QA-02 | Usability protocol | Process | Тестер | — | planned | — | `quality/usability-protocol.md` |
| QA-03 | Perf baseline (raw sample) | Developer | Хөгжүүлэгч | — | planned (PH2) | — | `quality/perf-baseline.md` |
| QA-04 | Docs CI (TypeDoc, Vale, lychee) | Developer | Хөгжүүлэгч | — | draft | Sem12 (M9) | [Docs CI](#docs-ci) |
| QA-05 | Кодын аудит: SRS v2 харьцуулалт, чанар, архитектур | Developer | Хөгжүүлэгч, reviewer | v1.2 | archived (орлосон: QA-06) | — | [quality/code-audit-2026-10-27.md](quality/code-audit-2026-10-27.md) |
| QA-06 | Баримтын RAG audit (Template 1), 5-Whys, freshness metric | Process | Owner, reviewer, багш | — | draft | Sem13 (W13) | [audit-report.md](audit-report.md) |
| QA-07 | Docs freshness шалгалт (`next_review`, Cadence Coverage) | Developer | Хөгжүүлэгч | — | draft (CI: doc PR, долоо хоног бүр) | Sem13 | `scripts/docs-freshness.mjs`, `.github/workflows/docs-freshness.yml` |
| DOC-01 | Баримтын review-ийн дүрэм: үүрэг, давтамж, checklist, DoD, RFC | Process | Owner, хөгжүүлэгч | v0.1 | draft | Sem13 | [review-guidelines.md](review-guidelines.md), `.github/CODEOWNERS` |
| DOC-02 | Нэр томьёоны толь EN ↔ MN (termbase) | Developer | Орчуулагч, хөгжүүлэгч | v2.0 | draft | Sem13, Sem14 | [termbase.csv](termbase.csv), [glossary-en-mn.md](glossary-en-mn.md) |
| DOC-03 | Орчуулгын дүрэм: бүтэц, BCP 47, front matter ба tier, ISO 18587 процесс, CI, сайт | Process | Owner, орчуулагч | v1.1 | draft | Sem14 | [translation-guide.md](translation-guide.md); [en/](en/index.md), [mn/](mn/index.md), [README.mn.md](../README.mn.md) |
| QA-08 | EN/MN шалгалт (termbase, missing, outdated) ба сайт | Developer | Хөгжүүлэгч | — | draft | Sem14 | `scripts/i18n.mjs`, `.github/workflows/docs-i18n.yml`, `mkdocs.yml` |

### Operations — `operations/`

| Doc ID | Нэр | Төрөл | Уншигч | Хувилбар | Төлөв | Эх семинар | Байршил |
|---|---|---|---|---|---|---|---|
| OPS-01 | Deployment design | Operations | Хөгжүүлэгч | — | archived | — | [phase-0/09-deployment.md](phase-0/09-deployment.md) |
| OPS-02 | Runbook (deploy, rollback, нууц утгын дүрэм) | Operations | Operator | — | planned (PH7) | W11 | `operations/runbook.md` |
| OPS-03 | CI workflow-ийн лавлах | Operations | Хөгжүүлэгч, operator | v0.2 | draft | Sem13 | [operations/ci-workflows.md](operations/ci-workflows.md) |

### Лавлах эх (хичээлийн гаралт биш)

| Эх | Ашиглах газар |
|---|---|
| Owner-ийн vault `00-Vault/ADVANCED-WEB-GUIDE.md` (ICSI496-аас гаргасан инженерийн дүрэм, repo-оос гадуур) | SRS v2 NFR, PH5/PH6 review checklist. Лабын файл төсөлд үүсгэхгүй. |

## Хичээлийн ажил → албан ёсны баримт

| Хичээлийн ажил (ICSI438) | Албан ёсны баримт |
|---|---|
| Sem1 W01: баримтын төрөл, persona, curse of knowledge (v2.0: Nogoolin; Medusa/Saleor/Strapi жишиг) | Бүртгэлийн «Төрөл», «Уншигч» багана. PRJ-06 (planned). README-ийн Before/After нь PR #20. |
| Sem2: scope charter, SRS/SDD загвар, 5 шаардлага, traceability | REQ-04, REQ-08, ARC-04. Шаардлагууд нь REQ-01-д шилжсэн (REQ-03-ийн mapping). |
| Sem3: SRS v1.0 | REQ-01 SRS v2. v1.0 нь REQ-05 (archived). |
| Sem4: arc42, C4, MADR | ARC-01…ARC-03 |
| Sem5: OpenAPI 3.0 | API-02 (draft) |
| Sem6: GitLab, TypeDoc/JSDoc | DEV-02 (draft) |
| W07 microcopy | DES-06 (planned) |
| Sem7: Diátaxis баримтын сайт ([Pages `/sem7/`](https://icsi438-nogoolin-442a5f.gitlab.io/sem7/)), microcopy | Хичээлийн сайт. Microcopy нь DES-06 (planned); бусад нь албан ёсны баримтад шууд орохгүй. |
| W09 DoD update | Roadmap v2-ийн phase DoD |
| Sem9: ADR-012 inquiry-ийн утасны дүрэм ([ADR](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem9/adr-012-inquiry-phone-validation.md), Accepted (A), 2026-11-03) | ARC-02 (MADR). D-10 (2026-10-30), SRS FR-INQ-140, код `8efd908`. |
| Sem10 (W10): M8 diagram suite | ARC-07 (canonical диаграм). |
| W11 maintenance | DEV-03, OPS-02 |
| Sem12 (W12, M9): docs-as-code pipeline | QA-04, DEV-02, API-02, API-04, хэрэглэгчийн баримт (одоо `mn/`, `en/`). Pipeline нь ICSI438 GitLab-д `product/` submodule дээр ажиллана. |
| W12–W13 metric memo, sprint review | PRJ-07 |
| Sem13 (W13): documentation maintenance, RAG audit | QA-06, QA-07, DOC-01, DOC-02, `.github/CODEOWNERS`, бүх хуудасны front matter |
| Sem14 (W14): EN/MN баримт, termbase, AI орчуулга | DOC-03, DOC-02 v2.0, QA-08, `en/`, `mn/`, `README.mn.md` |

## Баримтын ойлгомжтой байдлын checklist

Баримт бүрийг «approved» болгохоос өмнө шалгана. Энэ нь шаардлагын 5 шалгуураас тусдаа.

- [ ] Эхэнд Doc ID, уншигч, хувилбар, огноо, owner, төлөв байна.
- [ ] Эхний догол мөрөнд энэ баримт юуны тухай, хэнд зориулсныг хэлсэн.
- [ ] Нэр томьёо баримт даяар нэг утгатай. Phase нь `PH`, алдааны түвшин нь `S1–S4`, priority нь MoSCoW.
- [ ] Гарчгийн шатлал логик. Урт баримт агуулгын хүснэгттэй.
- [ ] Дотоод холбоос эвдрэлгүй (lychee эсвэл script).
- [ ] Хэмжээгүй, review хийгээгүй зүйлийг хийсэн гэж бичээгүй.
- [ ] Эх сурвалж болон орлосон хувилбарыг заасан.

## Хавтасны бүтэц

```
docs/
  README.md        ← энэ бүртгэл
  project/         зорилго, roadmap, stakeholder
  research/        судалгаа (R-01, R-02)
  requirements/    SRS v2, traceability, mapping (+ archived v1.0, M2)
  architecture/    arc42, ADR, C4
  diagrams/        canonical ARC-07 эх (.puml/.mmd) + rendered/*.svg; бусад нь frozen
  .vale/           Vale style (glossary, хориотой үг)
  design/          DESIGN.md, components, microcopy, wireframe v2   (planned)
  api/             OpenAPI, public API reference
  mn/              хэрэглэгчийн баримт (эх): index, tutorials/, how-to/, reference/ (Diátaxis)
  en/              ижил нэртэй англи орчуулга (DOC-03)
  termbase.csv     нэр томьёо (DOC-02)
  developer/       code reference, setup                             (planned)
  quality/         тест, usability, perf                             (planned)
  operations/      runbook                                           (planned)
  phase-0/         archived эх материал (01–10, EN/MN). Холбоосыг эвдэхгүйн тулд байранд нь үлдээв.
```

## Docs CI

Баримт нь код шиг хадгалагдаж, шалгагдаж, нийтлэгдэнэ (docs-as-code). Root-оос:

| Алхам | Команд | Унах нөхцөл |
|---|---|---|
| Lint | `vale docs/` (эсвэл `docker run --rm -v "$PWD:/w" -w /w jdkato/vale docs/`) | Glossary-гийн нэр томьёо буруу, хориотой үг ([`.vale.ini`](../.vale.ini), `docs/.vale/styles/Nogoolin/`) |
| Build | `pnpm run docs` → `site/` | JSDoc дутуу, эвдэрсэн дотоод холбоос/anchor (TypeDoc `treatWarningsAsErrors`) |
| Link check | `lychee --config lychee.toml --offline site` | Дотоод холбоос, anchor эвдэрсэн |
| Гадаад холбоос | `lychee --config lychee.toml site` | **Зөвхөн анхааруулга** (доорх шийдвэр) |

- **Generator:** TypeDoc. Төсөл TypeScript тул JSDoc-оос үүсэх code reference ба Markdown баримтыг (`projectDocuments`) нэг сайтад нэгтгэсэн. MkDocs/Docusaurus-ийг ашиглаагүй.
- **Гадаад холбоос warn:** GitHub/GitLab rate limit, түр зуурын сүлжээний алдаанаас болж pipeline худлаа унахаас сэргийлж, гадаад холбоосын job-ийг `allow_failure` болгосон. Дотоод холбоос нь хатуу шалгалттай.
- **Хамрах хүрээ:** `phase-0/`, prototype HTML, master plan нь archived/frozen тул Vale шалгахгүй; site-д `media/` болон raw файл хэлбэрээр хуулагдана.
- **Pipeline:** ICSI438 GitLab repo нь Nogoolin-ийг `product/` submodule-аар pin хийж, lint → build → link check → deploy (GitLab Pages `/sem12/`) ажиллуулна. Pin-ийг MR-ээр шилжүүлснээр шинэ баримт нийтлэгдэнэ.
- **Хувь нэмэр оруулах:** `main` дээр шууд commit хийхгүй. `docs/<сэдэв>` branch үүсгэж, дээрх гурван шалгалтыг локалд ажиллуулаад PR нээнэ. Нэг reviewer approve хийсний дараа merge хийнэ. AI-аар бичсэн текстийг Use → Verify → Cite log-той (tool, огноо, prompt) хамт PR-д холбоно; AI draft PR-ийг автоматаар merge хийхгүй.

Хуучин баримтуудын 360° viewer, email талбар, cloud, stack-ийн тайлбарыг [шийдвэрүүд](../agent-context/DECISIONS.md) болон бодит кодтой тулгаж уншина.
