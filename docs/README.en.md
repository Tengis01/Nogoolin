---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-25
next_review: 2027-01-31
lang: en
translation_of: docs/README.md
source_commit: 21a6d7d5c3a39a913360af4ba6c07dc45095eccb
translation_tier: raw
---

# Nogoolin documentation — Document Register

**Doc ID:** DOC-00 · **Version:** v1.20 draft · **Date:** 2026-12-26 · **Owner:** Tengis

This is the single register of all **official documents** of the project. Each course (ICSI438) version stays in the [icsi438-nogoolin](https://gitlab.com/Tengis01/icsi438-nogoolin) repo as `semN_merged.pdf`. The valid version of the project, however, is registered **only here**.

## Change history

| Version | Date | Change |
|---|---|---|
| v1.20 | 2026-12-26 | D-16, D-35: checked API-02 and API-04 coverage against source. |
| v1.19 | 2026-12-25 | D-35: REQ-01/02 v2.9, PRJ-02 v0.4, OPS-03 v0.2. |
| v1.18 | 2026-12-14 | ARC-02: ADR index (`architecture/adr/README.md`) and records for ADR-001, 002, 004, 006, 008…012 (from the decision log; ADR-012 from Sem9). ARC-01 arc42 v0.4. |
| v1.17 | 2026-12-10 | Translations of 16 core documents (`X.en.md` / `X.mn.md`, tier raw): SRS v2, traceability v2, scope, requirements, project, arc42, ADRs, API, rules, this register. DOC-03 v1.1. |
| v1.16 | 2026-12-09 | ICSI438 Sem14 (EN/MN): user documentation became parallel trees `docs/mn/` (source) and `docs/en/` (translation) (`user-guide/` → `mn/`, `api/public-api.md` → `mn/reference/`); `README.mn.md`. Added DOC-03 translation guide, DOC-02 v0.1 → v2.0 (`termbase.csv`, 53 terms). QA-08 `scripts/i18n.mjs` + `docs-i18n.yml`, EN/MN MkDocs site. Removed the user guide from TypeDoc (moved to MkDocs). Aligned the Sem1 row with Sem1 v2.0 (Nogoolin). |
| v1.15 | 2026-12-07 | Added the OPS-03 CI workflow reference; `packages/shared-types` README ([#19](https://github.com/Tengis01/Nogoolin/issues/19)). |
| v1.14 | 2026-12-07 | Sem13 audit ([#14](https://github.com/Tengis01/Nogoolin/issues/14), [#18](https://github.com/Tengis01/Nogoolin/issues/18)): changed «legacy» to «archived» and applied the owner's Active/Archive classification (RES-01/02, REQ-03, ARC-03, QA-05 → archived); added DOC-01 review-guidelines, DOC-02 glossary, QA-06 audit report, QA-07 docs freshness; fixed the conflicting «planned» rows of API-02, DEV-02, QA-04; removed «previously» text (D-17). The 30 archive pages have `status: archived` front matter and a link to the current source. |
| v1.13 | 2026-11-24 | M9 docs-as-code (ICSI438 Sem12): `user-guide/` (Markdown from Sem7 Diátaxis), `api/openapi.yaml` + `api/public-api.md`, made the Sem10 diagram sources in `diagrams/` canonical. TypeDoc site (`typedoc.json`, `pnpm run docs`), Vale (`.vale.ini`), lychee (`lychee.toml`). QA-04, DEV-02, API-02 planned → draft. Added the [Docs CI](#docs-ci) section. |
| v1.12 | 2026-11-17 | Sem9 row of «Course work»: ADR-012 Proposed → Accepted (A), D-10, `8efd908`. Aligned the ICSI438 seminars with `56b7c4e`: Sem2 v0.3, Sem3 v2.0, Sem4 v0.3, Sem5 v0.3, Sem7 v0.3, Sem9 v0.2, Sem10 v1.1. |
| v1.11 | 2026-11-15 | Removed the book example exercises (Corg.ly, UE-1/3/4/5/7) from the ICSI438 seminars: ARC-01 v0.1 → v0.2 (UE-4 mention), UE-4 ADR link from the ARC-02 index. Seminar versions: Sem1 v1.1, Sem3 v1.1, Sem4 v0.2, Sem5 v0.2, Sem7 v0.2. |
| v1.10 | 2026-11-10 | Added RES-02 (R-02: related work). |
| v1.9 | 2026-11-10 | Added the «Research» section and RES-01 (R-01 research: e-receipt, VAT, business form, personal data). |
| v1.8 | 2026-11-10 | Added to the Design table prototypes D, E (DES-08), F (DES-09), G v1.1 (DES-10), which had not been registered before. Registered D-15 (product image sits directly on the page background): noted in the DES-01 description. |
| v1.7 | 2026-11-08 | D-14 (owner's answers to SRS v2.6 §8: OTP, cancellation, wishlist legacy, R-01): REQ-01/REQ-02 v2.6 → v2.7. |
| v1.6 | 2026-11-08 | D-12/D-13 (guest order, «Online ordering» setting): REQ-01/REQ-02 v2.5 → v2.6. |
| v1.5 | 2026-10-30 | H1/H2: REQ-01/REQ-02 v2.4 → v2.5, QA-05 v1.1 → v1.2. |
| v1.4 | 2026-10-30 | C1 fix: REQ-01/REQ-02 v2.3 → v2.4, QA-05 v1.0 → v1.1. |
| v1.3 | 2026-10-30 | D-11: REQ-01/REQ-02 v2.2 → v2.3, PRJ-01/PRJ-02 v0.2 → v0.3. |
| v1.2 | 2026-10-30 | Added ARC-07 (Sem10 M8 diagram suite, canonical diagrams). Added the «frozen» status and made ARC-05 and the Sem4 C4 of ARC-01 frozen (previously ARC-05 was «legacy (source)»). Fixed the W10 row of the «Course work» table: it was previously written wrongly as «W10 mkdocs/Vale/lychee → QA-04»; the actual W10 is the diagram suite. Source seminar of QA-04 «W10» → «—». Added Sem7 and Sem9 rows. REQ-01/REQ-02 version v2.1 → v2.2 (D-10). |
| v1.1 | 2026-10-27 | Aligned versions and added QA-05 (code audit). |
| v1.0 | 2026-10-18 | Initial register. |

## Distinguishing the concepts

- A **requirement** is one testable sentence that states what the system does or what quality it has. Requirements live with IDs in [SRS v2](requirements/srs-v2.md).
- A **document** is a text written for a specific reader (SRS, arc42, API spec, test plan, runbook, etc.). The SRS is only one of many documents.
- **Requirement clarity** means it reads in only one way (unambiguous). It is checked with the [5 criteria of SRS v2](requirements/srs-v2.md#7-шаардлагын-чанарын-шалгалт).
- **Document clarity** is about structure, reader, terminology, navigation and readability. It is checked with the [document checklist](#баримтын-ойлгомжтой-байдлын-checklist) below.

## Register

The **Type** column is filled using the W01 document classification: User / Developer / Operations / Process.

**Status:**

| Status | Meaning |
|---|---|
| draft | Written, not reviewed |
| review | Under review |
| approved | Approved by the owner |
| archived | Historical source, not updated. The page has `status: archived`, `cadence: frozen` front matter and a link to the current source |
| frozen | Kept, but not updated. New changes go into the canonical version |
| planned | Does not exist, planned to be written |

### Project — `project/`

| Doc ID | Name | Type | Reader | Version | Status | Source seminar | Location |
|---|---|---|---|---|---|---|---|
| PRJ-01 | Project goals (SMART) | Process | Owner, instructor | v0.4 | draft | Project management | [project/project-goals.md](project/project-goals.md) |
| PRJ-02 | Roadmap v2 (PH0–PH8) | Process | Owner, instructor | v0.4 | draft | Project management | [project/roadmap.md](project/roadmap.md) |
| PRJ-03 | Vision | Process | Everyone | 1.4.0 | archived | — | [phase-0/01-vision.md](phase-0/01-vision.md) |
| PRJ-04 | Master plan | Process | AI agent, developer | — | archived | — | [premium_religious_product_platform_master_plan.md](premium_religious_product_platform_master_plan.md) |
| PRJ-05 | Decision log (ADR, D-xx) | Developer | Developer | append-only | approved | Sem4 | [../agent-context/DECISIONS.md](../agent-context/DECISIONS.md) |
| PRJ-06 | Stakeholders and personas | Process | Owner, instructor | — | planned | Sem1 W01–W02, Sem2 | `project/stakeholders.md` (source: [persona-and-pivot](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem2/wiki/persona-and-pivot.md)) |
| PRJ-07 | Metric memo (freshness) | Process | Instructor | — | draft | W12, W13 | [audit-report.md §5](audit-report.md#5-freshness-metric) |

### Research — `research/`

| Doc ID | Name | Type | Reader | Version | Status | Source seminar | Location |
|---|---|---|---|---|---|---|---|
| RES-02 | R-02: related work (similar systems) | Process | Owner, instructor | v0.1 | archived (screenshots and social media section incomplete) | — | [research/R-02-related-work.md](research/R-02-related-work.md) |
| RES-01 | R-01: e-receipt, VAT, business form, personal data | Process | Owner, developer | v0.1 | archived (not checked by a professional; the SRS §8 questions wait on it) | — | [research/R-01-ebarimt-vat-privacy.md](research/R-01-ebarimt-vat-privacy.md) |

### Requirements — `requirements/`

| Doc ID | Name | Type | Reader | Version | Status | Source seminar | Location |
|---|---|---|---|---|---|---|---|
| REQ-01 | **SRS v2** (ISO/IEC/IEEE 29148) | Developer | Developer, tester, instructor | v2.9 | draft | Sem3 | [requirements/srs-v2.md](requirements/srs-v2.md) |
| REQ-02 | Traceability v2 | Developer | Developer, tester | v2.9 | draft | Sem2–3 | [requirements/traceability-v2.md](requirements/traceability-v2.md) |
| REQ-03 | Old → new ID mapping | Developer | Developer | v2.0 | archived | — | [requirements/id-mapping.md](requirements/id-mapping.md) |
| REQ-04 | Scope Charter | Process | Owner, instructor | v0.2 | archived (replaced by SRS v2 §1.2) | Sem2 | [requirements/scope-charter.md](requirements/scope-charter.md) |
| REQ-05 | SRS v1.0 (15 FR + 5 NFR) | Developer | — | v1.0 | archived | Sem3 | [requirements/srs-v1.0.md](requirements/srs-v1.0.md) |
| REQ-06 | The 5 requirements of M2 | Developer | — | v0.1 | archived | Sem2 | [requirements/requirements.md](requirements/requirements.md) |
| REQ-07 | Traceability v1.0 / M2 | Developer | — | v1.0 / v0.2 | archived | Sem2–3 | [v1.0](requirements/traceability-matrix-v1.0.md), [M2](requirements/traceability-matrix.md) |
| REQ-08 | SRS template | Process | Technical writer | v0.2 | approved | Sem2 | [requirements/srs-template.md](requirements/srs-template.md) |
| REQ-09 | Phase 0 requirements (118 FR + 59 NFR) | Developer | — | — | archived | — | [phase-0/02-requirements.md](phase-0/02-requirements.md) |
| REQ-10 | Use cases | Developer | Developer | — | archived | — | [phase-0/03-use-cases.md](phase-0/03-use-cases.md) |

### Architecture — `architecture/`

| Doc ID | Name | Type | Reader | Version | Status | Source seminar | Location |
|---|---|---|---|---|---|---|---|
| ARC-01 | arc42 + C4 | Developer | Developer, reviewer | v0.4 | draft (to be aligned with D-08/SRS v2 in PH2). The Sem4 C4 diagrams inside are **frozen**: the canonical one is ARC-07 | Sem4 | [architecture/arc42-nogoolin.md](architecture/arc42-nogoolin.md) |
| ARC-02 | ADR-001…012 + M4-IF-01 ([index](architecture/adr/README.md)) | Developer | Developer | — | draft | Sem4 | [architecture/README.md](architecture/README.md) |
| ARC-03 | Architecture traceability (v1 IDs) | Developer | Developer | — | archived | Sem4 | [architecture/architecture-traceability.md](architecture/architecture-traceability.md) |
| ARC-04 | SDD template | Process | Technical writer | v0.2 | approved | Sem2 | [architecture/sdd-template.md](architecture/sdd-template.md) |
| ARC-05 | ER, sequence diagrams (phase-0, `agent-context/diagrams/`) | Developer | Developer | — | **frozen**; the canonical one is ARC-07 | — | [diagrams/README.md](diagrams/README.md), [phase-0/04](phase-0/04-er-diagram.md), [phase-0/05](phase-0/05-sequence-diagrams.md) |
| ARC-07 | **M8 diagram suite (canonical):** C4 context/container, sequence-inquiry, data-model, bpmn-process | Developer | Developer, reviewer, instructor | v1.0 (code `885e591`) | draft | Sem10 (W10) | [diagrams/README.md](diagrams/README.md) (here since 2026-11-24; ICSI438 sem10 is the course snapshot) |
| ARC-06 | Security design | Developer | Developer | — | archived | — | [phase-0/08-security.md](phase-0/08-security.md) |

### Design — `design/`

| Doc ID | Name | Type | Reader | Version | Status | Source seminar | Location |
|---|---|---|---|---|---|---|---|
| DES-01 | Design reference v4 | Developer | Developer | v4 | frozen (replaced by D-08, valid in production). With additional changes D-12/D-13 (button colour) and D-15 (image background) | — | [../agent-context/design.md](../agent-context/design.md) |
| DES-02 | Prototype C (main direction) | User/Developer | Owner, developer | — | approved (D-08) | — | [nogoolin-prototype-c.html](nogoolin-prototype-c.html) |
| DES-03 | Wireframe v1 (WF-*) | Developer | Developer | 1.0.0 | archived (v2 in PH2) | — | [phase-0/07-uiux-wireframes.md](phase-0/07-uiux-wireframes.md) |
| DES-04 | DESIGN.md (C token hierarchy) | Developer | Developer | — | planned (PH2) | — | `design/DESIGN.md` |
| DES-05 | Component contract | Developer | Developer | — | planned (PH2) | — | `design/components.md` |
| DES-06 | Microcopy guide | User/Developer | Developer | — | planned | W07 | `design/microcopy.md` |
| DES-07 | Prototype A, B | — | — | — | archived | — | [A](nogoolin-prototype-a-v4.html), [B](nogoolin-prototype-b-codex.html) |
| DES-08 | Prototype D, E (+ admin prototype) | User/Developer | Owner, developer | E v1.1 | design artifact (D-12, D-13). D is the basis of E | — | [D](nogoolin-prototype-d.html), [E](nogoolin-prototype-e.html) |
| DES-09 | Prototype F («Үзмэрийн танхим» (Exhibit hall), dark) | User/Developer | Owner | v1.0 | design artifact; not chosen by the owner (the dark background was considered cold). Remains as the basis of G | — | [nogoolin-prototype-f.html](nogoolin-prototype-f.html) |
| DES-10 | Prototype G (warm light + jade green) | User/Developer | Owner, developer | v1.1 | design artifact; **waiting for owner review**. D-15 was first implemented here | — | [nogoolin-prototype-g.html](nogoolin-prototype-g.html) |

### API — `api/`

| Doc ID | Name | Type | Reader | Version | Status | Source seminar | Location |
|---|---|---|---|---|---|---|---|
| API-01 | OpenAPI (Phase 0) | Developer | Developer, client | — | archived (the current reference is API-02, API-04) | — | [phase-0/06-api-spec.yaml](phase-0/06-api-spec.yaml) |
| API-02 | OpenAPI 3.0.3 (4 operations) | Developer | Developer, client | 0.1.0 | partial draft | Sem5 | [api/openapi.yaml](api/openapi.yaml) |
| API-04 | Public REST API reference (7 operations) | Developer | Developer, client | — | draft checked against source | Sem7 | [mn/reference/public-api.md](mn/reference/public-api.md) |
| API-03 | API workspace notes | Developer | Developer | — | draft | Sem5 | [api/README.md](api/README.md) |

### Developer — `developer/`

| Doc ID | Name | Type | Reader | Version | Status | Source seminar | Location |
|---|---|---|---|---|---|---|---|
| DEV-01 | Agent/developer rules | Developer | AI agent, developer | — | approved | — | [../AGENTS.md](../AGENTS.md) |
| DEV-02 | Code reference (TypeDoc, JSDoc) | Developer | Developer | — | draft (`backend/api/src/services`) | Sem6, Sem12 | `pnpm run docs` → `site/` ([Docs CI](#docs-ci)) |
| DEV-03 | Local setup / contributing | Developer | New developer | — | planned | W11 | `developer/setup.md` |

### Quality — `quality/`

| Doc ID | Name | Type | Reader | Version | Status | Source seminar | Location |
|---|---|---|---|---|---|---|---|
| QA-01 | Test strategy, plan, S1–S4 | Process | Developer, tester | — | planned (PH6; when the QA course content arrives) | QA course | `quality/test-plan.md` |
| QA-02 | Usability protocol | Process | Tester | — | planned | — | `quality/usability-protocol.md` |
| QA-03 | Perf baseline (raw sample) | Developer | Developer | — | planned (PH2) | — | `quality/perf-baseline.md` |
| QA-04 | Docs CI (TypeDoc, Vale, lychee) | Developer | Developer | — | draft | Sem12 (M9) | [Docs CI](#docs-ci) |
| QA-05 | Code audit: SRS v2 comparison, quality, architecture | Developer | Developer, reviewer | v1.2 | archived (replaced by: QA-06) | — | [quality/code-audit-2026-10-27.md](quality/code-audit-2026-10-27.md) |
| QA-06 | Documentation RAG audit (Template 1), 5-Whys, freshness metric | Process | Owner, reviewer, instructor | — | draft | Sem13 (W13) | [audit-report.md](audit-report.md) |
| QA-07 | Docs freshness check (`next_review`, Cadence Coverage) | Developer | Developer | — | draft (CI: doc PR, weekly) | Sem13 | `scripts/docs-freshness.mjs`, `.github/workflows/docs-freshness.yml` |
| DOC-01 | Documentation review rules: roles, cadence, checklist, DoD, RFC | Process | Owner, developer | v0.1 | draft | Sem13 | [review-guidelines.md](review-guidelines.md), `.github/CODEOWNERS` |
| DOC-02 | Terminology glossary EN ↔ MN (termbase) | Developer | Translator, developer | v2.0 | draft | Sem13, Sem14 | [termbase.csv](termbase.csv), [glossary-en-mn.md](glossary-en-mn.md) |
| DOC-03 | Translation guide: structure, BCP 47, front matter and tier, ISO 18587 process, CI, site | Process | Owner, translator | v1.1 | draft | Sem14 | [translation-guide.md](translation-guide.md); [en/](en/index.md), [mn/](mn/index.md), [README.mn.md](../README.mn.md) |
| QA-08 | EN/MN check (termbase, missing, outdated) and site | Developer | Developer | — | draft | Sem14 | `scripts/i18n.mjs`, `.github/workflows/docs-i18n.yml`, `mkdocs.yml` |

### Operations — `operations/`

| Doc ID | Name | Type | Reader | Version | Status | Source seminar | Location |
|---|---|---|---|---|---|---|---|
| OPS-01 | Deployment design | Operations | Developer | — | archived | — | [phase-0/09-deployment.md](phase-0/09-deployment.md) |
| OPS-02 | Runbook (deploy, rollback, secrets rules) | Operations | Operator | — | planned (PH7) | W11 | `operations/runbook.md` |
| OPS-03 | CI workflow reference | Operations | Developer, operator | v0.2 | draft | Sem13 | [operations/ci-workflows.md](operations/ci-workflows.md) |

### Reference sources (not course output)

| Source | Where it is used |
|---|---|
| The owner's vault `00-Vault/ADVANCED-WEB-GUIDE.md` (engineering rules derived from ICSI496, outside the repo) | SRS v2 NFRs, PH5/PH6 review checklist. Lab files are not created in the project. |

## Course work → official documents

| Course work (ICSI438) | Official document |
|---|---|
| Sem1 W01: documentation types, persona, curse of knowledge (v2.0: Nogoolin; Medusa/Saleor/Strapi benchmarks) | The «Type» and «Reader» columns of the register. PRJ-06 (planned). The README Before/After is PR #20. |
| Sem2: scope charter, SRS/SDD templates, 5 requirements, traceability | REQ-04, REQ-08, ARC-04. The requirements moved to REQ-01 (mapping in REQ-03). |
| Sem3: SRS v1.0 | REQ-01 SRS v2. v1.0 is REQ-05 (archived). |
| Sem4: arc42, C4, MADR | ARC-01…ARC-03 |
| Sem5: OpenAPI 3.0 | API-02 (draft) |
| Sem6: GitLab, TypeDoc/JSDoc | DEV-02 (draft) |
| W07 microcopy | DES-06 (planned) |
| Sem7: Diátaxis documentation site ([Pages `/sem7/`](https://icsi438-nogoolin-442a5f.gitlab.io/sem7/)), microcopy | Course site. Microcopy is DES-06 (planned); the rest does not go directly into the official documents. |
| W09 DoD update | Phase DoD of Roadmap v2 |
| Sem9: ADR-012 phone rule for inquiries ([ADR](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem9/adr-012-inquiry-phone-validation.md), Accepted (A), 2026-11-03) | ARC-02 (MADR). D-10 (2026-10-30), SRS FR-INQ-140, code `8efd908`. |
| Sem10 (W10): M8 diagram suite | ARC-07 (canonical diagrams). |
| W11 maintenance | DEV-03, OPS-02 |
| Sem12 (W12, M9): docs-as-code pipeline | QA-04, DEV-02, API-02, API-04, user documentation (now `mn/`, `en/`). The pipeline runs in ICSI438 GitLab on the `product/` submodule. |
| W12–W13 metric memo, sprint review | PRJ-07 |
| Sem13 (W13): documentation maintenance, RAG audit | QA-06, QA-07, DOC-01, DOC-02, `.github/CODEOWNERS`, front matter of all pages |
| Sem14 (W14): EN/MN documentation, termbase, AI translation | DOC-03, DOC-02 v2.0, QA-08, `en/`, `mn/`, `README.mn.md` |

## Document clarity checklist {#баримтын-ойлгомжтой-байдлын-checklist}

Check every document before making it «approved». This is separate from the 5 requirement criteria.

- [ ] At the top there are the Doc ID, reader, version, date, owner and status.
- [ ] The first paragraph says what the document is about and who it is for.
- [ ] Terms have one meaning throughout the document. Phase is `PH`, defect severity is `S1–S4`, priority is MoSCoW.
- [ ] The heading hierarchy is logical. Long documents have a table of contents.
- [ ] Internal links are not broken (lychee or script).
- [ ] Nothing unmeasured or unreviewed is written as if it was done.
- [ ] The source and the replaced version are stated.

## Folder structure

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

Documentation is stored, checked and published like code (docs-as-code). From the root:

| Step | Command | Fails when |
|---|---|---|
| Lint | `vale docs/` (or `docker run --rm -v "$PWD:/w" -w /w jdkato/vale docs/`) | Wrong glossary term, forbidden word ([`.vale.ini`](../.vale.ini), `docs/.vale/styles/Nogoolin/`) |
| Build | `pnpm run docs` → `site/` | Missing JSDoc, broken internal link/anchor (TypeDoc `treatWarningsAsErrors`) |
| Link check | `lychee --config lychee.toml --offline site` | Broken internal link or anchor |
| External links | `lychee --config lychee.toml site` | **Warning only** (decision below) |

- **Generator:** TypeDoc. Because the project is TypeScript, the code reference generated from JSDoc and the Markdown documents (`projectDocuments`) are combined into one site. MkDocs/Docusaurus were not used.
- **External links warn:** to stop the pipeline from failing falsely because of GitHub/GitLab rate limits or temporary network errors, the external link job is set to `allow_failure`. Internal links are checked strictly.
- **Scope:** `phase-0/`, prototype HTML and the master plan are archived/frozen, so Vale does not check them; they are copied to the site as `media/` and raw files.
- **Pipeline:** the ICSI438 GitLab repo pins Nogoolin as the `product/` submodule and runs lint → build → link check → deploy (GitLab Pages `/sem12/`). New documentation is published by moving the pin through an MR.
- **Contributing:** do not commit directly to `main`. Create a `docs/<topic>` branch, run the three checks above locally, then open a PR. Merge after one reviewer approves. Link text written with AI in the PR together with a Use → Verify → Cite log (tool, date, prompt); AI draft PRs are not merged automatically.

Read the descriptions of the 360° viewer, email field, cloud and stack in older documents against the [decisions](../agent-context/DECISIONS.md) and the actual code.
