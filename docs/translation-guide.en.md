---
title: "Translation guide (MN ↔ EN)"
lang: en
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-09
next_review: 2027-01-31
translation_of: docs/translation-guide.md
source_commit: b12e7426eb577a771c5787ae830c605f67d9e28d
translation_tier: raw
---

# Translation guide (MN ↔ EN)

**Doc ID:** DOC-03 · **Version:** v1.1 draft · **Date:** 2026-12-10 · **Owner:** Tengis

This sets how Nogoolin's user-facing documentation is maintained in Mongolian and English. The terminology is in [`termbase.csv`](termbase.csv) (DOC-02). It was produced as part of ICSI438 Seminar 14, Lab 14 and Homework 14.

## 1. Structure and scope

Every document can be read in both languages (owner decision, 2026-12-10). The user guide lives in the parallel trees `docs/en` and `docs/mn`. Translations of project documents (SRS, traceability, architecture, ADRs, API, project, rules) sit next to their source: the source is `X.md`, the English translation of a Mongolian source is `X.en.md`, and the Mongolian translation of an English source is `X.mn.md`. The front matter is the same as in §3. The rollout is in phases: first the core documents above, then audits, research and the phase-0 archive. An untranslated page is shown on the site in its source language, with a notice.

```
README.md            эх: en       (GitHub-ийн нүүр)
README.mn.md         орчуулга: mn
docs/termbase.csv    нэр томьёоны эх (5 багана)
docs/en/  docs/mn/   ижил нэртэй зэрэгцээ мод
  index.md                         эх: mn
  tutorials/first-inquiry.md       эх: mn
  how-to/publish-product.md        эх: mn
  how-to/handle-inquiry.md         эх: mn
  how-to/add-product-images.md     эх: mn
  reference/public-api.md          эх: mn
  glossary.md                      termbase.csv-ээс үүсгэнэ
  status.md                        site build-ийн үед үүсгэнэ (commit хийхгүй)
```

The source of these pages is Mongolian, because Nogoolin's user documentation was written in Mongolian from the start. Only the root README has an English source. File names in the two trees must be exactly the same: the language switcher and CI match pages by name.

The source is always a single file. Content changes are made in the source, and then the translation is updated. Do not add content directly to a translation.

## 2. Language tags (BCP 47)

- The language is recorded in the front matter `lang` with a [BCP 47](https://www.rfc-editor.org/info/bcp47) (RFC 5646) tag.
- English: `en`. In the [IANA registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry), `en` has `Suppress-Script: Latn`, so no script subtag is added.
- Mongolian: `mn-Cyrl`. `mn` has no `Suppress-Script` (Mongolian is written in Cyrillic and in the Mongolian script), so the script is marked with `Cyrl` ([W3C: Language tags](https://www.w3.org/International/articles/language-tags/)).
- In the site HTML, MkDocs Material's locale `mn` (`<html lang="mn">`) is used. The theme has no `mn-Cyrl` locale, so this difference was accepted.

## 3. Front matter and tier

A source page has `lang`. A translation has three additional fields:

```yaml
lang: en
translation_of: docs/mn/how-to/handle-inquiry.md   # эхийн repo-root зам
source_commit: 0123abc…                             # эхийг хамгийн сүүлд өөрчилсөн commit (бүтэн hash)
translation_tier: raw                               # raw | reviewed | approved
```

| Tier | Meaning |
|---|---|
| `raw` | Unedited machine translation |
| `reviewed` | Checked against the termbase; every edit recorded in the verification log |
| `approved` | Approved by the owner (native speaker, domain owner) |

`owner`, `cadence`, `last_reviewed`, `next_review`, `type` and `status` are the same as in the source ([review-guidelines](review-guidelines.md)). `title` is translated. On the site, a note with the tier appears at the top of every translation (`scripts/mkdocs_hooks.py`).

## 4. Process

Because AI drafts are used, the ideas of [ISO 18587:2017](https://www.iso.org/standard/62970.html) (human correction of machine translation, post-editing) are followed. The full text of the standard (paid) has not been read.

| # | Step | Evidence | Tier |
|---|---|---|---|
| 1 | Preparation: give the source, termbase and this guide in the prompt | ICSI438 `sem14/prompts/` | — |
| 2 | Machine translation | ICSI438 `sem14/runs/<id>/` — prompt, unedited output, model, date | `raw` |
| 3 | Edit against the termbase: terminology, omissions, meaning, code unchanged, natural wording | Verification log (every edit) | `reviewed` |
| 4 | Owner approval | Signature and date in the verification log | `approved` |
| 5 | CI green: `scripts/i18n.mjs`, Vale, mkdocs build | PR checks | — |

How deeply to check is decided by the page's risk: setup, tutorials and the API reference go up to `approved`; internal notes may stay `raw`.

## 5. Style and format

- **Terminology:** follow the decisions in [`termbase.csv`](termbase.csv): `translate`, `transliterate`, `keep` (leave in English).
- **Do not translate:** code, commands, paths, routes (`/api/v1/inquiries`), fields (`customer_name`), error `code`s (`PRODUCT_NOT_FOUND`), env variables, IDs (FR-, NFR-, D-, UC-, ADR-), commit hashes, product and tool names (Nogoolin, Supabase, Next.js). Translate the explanations (comments) inside code blocks; do not touch the code.
- **UI text:** the web UI is currently Mongolian only. In the English translation, write buttons and menu names as they appear on screen and give the English meaning in parentheses: **Хүсэлтүүд** (Inquiries).
- **Dates and times:** [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) `YYYY-MM-DD`.
- **Numbers and units:** numbers as digits, units separated from the number by a space (`5 MB`, `15 минут`).
- **Quotation marks:** «…» in Mongolian, "…" in English. Do not change quotes in code strings.
- **English style:** following [Google developer style guide — Write for a global audience](https://developers.google.com/style/translation): short sentences, active voice, address the reader as «you».
- **Evidence notes:** never soften or drop warnings such as «Төлөвлөсөн урсгал» (planned flow) or «шалгаагүй» (not checked) in translation.
- **Files:** UTF-8, without BOM.

## 6. CI and site

- [`scripts/i18n.mjs`](../scripts/i18n.mjs) `check`: the termbase's 5 columns, decisions, statuses, ≥ 20 rows; whether pages with the same name exist in `docs/en` and `docs/mn` (exit 1 if **missing**); lists translations whose source changed after `source_commit` as **outdated** (exit 1 with `--strict`).
- `glossary --check`: whether `docs/{en,mn}/glossary.md` matches `termbase.csv`.
- `.github/workflows/docs-i18n.yml` runs the two above on every PR and does `mkdocs build --strict`.
- Site: [`mkdocs.yml`](../mkdocs.yml) (MkDocs Material + `mkdocs-static-i18n`, versions pinned in [`requirements-docs.txt`](../requirements-docs.txt)). English is the default language; if a Mongolian page is missing, it falls back to English. It is hosted at `/docs/` on ICSI438 GitLab Pages.
- In a PR that changes the source, update the translation and set `source_commit` to the new commit. If this is not done in time, it shows as **outdated** on the site's «Translation status» page.

## 7. Open questions

- **Mongolian name for inquiry.** In the termbase it is «хүсэлт» (`draft`), the same as the admin UI. Always write HTTP request as «HTTP хүсэлт». «Захиалга» is the name for Order (`order.schema.ts`: cart, phone, SMS code), so it is not used for inquiry. The owner will decide the name again together with the ordering flow decision.

## Change history

| Version | Date | Change |
|---|---|---|
| v1.1 | 2026-12-10 | Project documents are translated too: `X.en.md` / `X.mn.md` next to the source; `i18n.mjs check` verifies the pairs (owner decision). |
| v1.0 | 2026-12-09 | Initial version (ICSI438 Sem14): `docs/en` + `docs/mn` parallel trees, BCP 47 tags, front matter and tier, ISO 18587 process, style, `i18n.mjs` CI, MkDocs site. |
