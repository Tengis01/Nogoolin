---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
lang: en
translation_of: docs/review-guidelines.md
source_commit: b12e7426eb577a771c5787ae830c605f67d9e28d
translation_tier: raw
---

# Documentation review rules

**Doc ID:** DOC-01 · **Version:** v0.1 draft · **Date:** 2026-12-07 · **Owner:** Tengis

This sets who is responsible for Nogoolin's documentation, when it is checked, and how PRs are reviewed. Source: ICSI438 Week 13 guide, [audit report](audit-report.md).

## 1. Roles

The project has one developer, so Tengis performs all the roles below. There is no peer review; it is recorded honestly that the owner does the review himself.

| Role | Responsibility | Artifact |
|---|---|---|
| Documentation lead | Inventory, CODEOWNERS, freshness metric, RFC | [`.github/CODEOWNERS`](../.github/CODEOWNERS), [audit report](audit-report.md) |
| Area owner | Technical accuracy of pages, approving PRs | Front matter `owner`, `last_reviewed`, `next_review` |
| PR author | Update code and documentation in one PR (DoD) | Code + Markdown diff |
| QA / CI gatekeeper | Clean clone, Vale, link check, stale-date | Docs CI |

## 2. Review cadence

| `cadence` | When | Example |
|---|---|---|
| `sprint` | Every sprint (2 weeks) | Root README, setup, active API reference |
| `release` | Every release or quarter | SRS, traceability, arc42, ADR, goals |
| `frozen` | Not checked; `status: archived`, link to the current source | `docs/phase-0/`, v1 documents |

Every page has YAML front matter: `owner`, `cadence`, `last_reviewed`, `next_review`. Do not write `title` on pages that go into TypeDoc: TypeDoc changes the page's file name and breaks the Pages URL ([#13](https://github.com/Tengis01/Nogoolin/issues/13)).

## 3. Reviewer checklist (for every doc PR)

- [ ] **Code and documentation match:** commands, flags, endpoints and config keys match the PR's code.
- [ ] **It works:** new or changed commands were run and checked without hidden knowledge; if not checked, this is stated in the PR.
- [ ] **Metadata and links:** `owner`, `last_reviewed`, `next_review` are updated; the Vale and internal link checks pass.
- [ ] **DoD:** if user or API behaviour changed, the related documentation is updated **in the same PR**.
- [ ] **D-17:** current state only; no «Previous» rows or struck-through text; a changelog row in versioned documents.
- [ ] **AI:** if the text was written with AI, the commit/PR has the tool, model, date and a link to the ICSI438 ai-log; it is not merged automatically.

## 4. Definition of Done (W9 update)

Documentation gate added on top of the W9 DoD ([ICSI438 sem9](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem9/README.md)):

1. A PR that changes behaviour, the CLI or the API updates the related documentation **in the same PR**. The reviewer checks both the code diff and the documentation diff.
2. `last_reviewed` and `next_review` of the changed pages are updated.
3. The Vale, internal link and stale-date checks are green.

## 5. RFC (major structural change)

When removing a section, merging documents, changing the folder structure or archiving a document:

1. **Proposal:** a GitHub issue with label `rfc`: what, why, affected pages, links.
2. **Comment period:** 3 days (when working alone, the owner rereads and checks it himself).
3. **Decision:** written in the issue, and if major, recorded as D-xx in [DECISIONS.md](../agent-context/DECISIONS.md); then the PR.

## 6. Freshness metric

| Metric | Target | How it is measured |
|---|---|---|
| Open Red Items | 0 | Number of open issues with the `rag:red` label |
| Cadence Coverage | ≥ 90% | `node scripts/docs-freshness.mjs`: Active pages whose `next_review` has not passed / all Active pages; if overdue, CI (`docs-freshness.yml`) fails |
