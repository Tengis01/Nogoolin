---
title: "Орчуулгын дүрэм (MN ↔ EN)"
lang: mn-Cyrl
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-09
next_review: 2027-01-31
---

# Орчуулгын дүрэм (MN ↔ EN)

**Doc ID:** DOC-03 · **Хувилбар:** v1.1 draft · **Огноо:** 2026-12-10 · **Owner:** Тэнгис

Nogoolin-ийн хэрэглэгчид зориулсан баримтыг монгол, англи хоёр хэлээр хэрхэн хөтлөхийг тогтооно. Нэр томьёо нь [`termbase.csv`](termbase.csv)-д (DOC-02) байна. ICSI438 Seminar 14, Lab 14, Homework 14-ийн хүрээнд гаргав.

## 1. Бүтэц ба хамрах хүрээ

Бүх баримтыг хоёр хэлээр уншиж болдог байна (owner шийдвэр, 2026-12-10). Хэрэглэгчийн гарын авлага `docs/en` ба `docs/mn` зэрэгцээ модонд байна. Төслийн баримтын (SRS, traceability, архитектур, ADR, API, төсөл, дүрэм) орчуулга эх файлынхаа хажууд байна: эх нь `X.md`, монгол эхийн англи орчуулга нь `X.en.md`, англи эхийн монгол орчуулга нь `X.mn.md`. Front matter нь §3-тай ижил. Үе шаттайгаар хийнэ: эхлээд дээрх үндсэн баримт, дараа нь audit, судалгаа, phase-0 archive. Орчуулгагүй хуудас сайт дээр эх хэлээрээ, тэмдэглэлтэй харагдана.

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

Эдгээр хуудсын эх нь монгол, учир нь Nogoolin-ийн хэрэглэгчийн баримт анхнаасаа монголоор бичигдсэн. Root README л англи эхтэй. Хоёр модны файлын нэр яг ижил байх ёстой: хэл сэлгэгч болон CI нэрээр нь тулгадаг.

Эх нь үргэлж нэг л файл. Агуулгын өөрчлөлтийг эхэд хийж, дараа нь орчуулгыг шинэчилнэ. Орчуулгад шууд агуулга нэмэхгүй.

## 2. Хэлний шошго (BCP 47)

- Хэлийг [BCP 47](https://www.rfc-editor.org/info/bcp47) (RFC 5646)-ийн шошгоор front matter-ийн `lang`-д тэмдэглэнэ.
- Англи: `en`. [IANA registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry)-д `en`-д `Suppress-Script: Latn` байгаа тул script subtag нэмэхгүй.
- Монгол: `mn-Cyrl`. `mn` нь `Suppress-Script`-гүй (монгол хэлийг кирилл ба монгол бичгээр бичдэг) тул бичгийг `Cyrl`-ээр ялгана ([W3C: Language tags](https://www.w3.org/International/articles/language-tags/)).
- Сайтын HTML-д MkDocs Material-ийн locale `mn` (`<html lang="mn">`) ордог. Theme нь `mn-Cyrl` locale-гүй тул энэ зөрүүг хүлээн зөвшөөрөв.

## 3. Front matter ба tier

Эх хуудас `lang`-тай. Орчуулга нэмж гурван талбартай:

```yaml
lang: en
translation_of: docs/mn/how-to/handle-inquiry.md   # эхийн repo-root зам
source_commit: 0123abc…                             # эхийг хамгийн сүүлд өөрчилсөн commit (бүтэн hash)
translation_tier: raw                               # raw | reviewed | approved
```

| Tier | Утга |
|---|---|
| `raw` | Засваргүй машин орчуулга |
| `reviewed` | Termbase-тэй тулгаж шалгасан; засвар бүр verification log-д бичигдсэн |
| `approved` | Owner (эх хэлтэн, домэйны эзэн) баталсан |

`owner`, `cadence`, `last_reviewed`, `next_review`, `type`, `status` нь эхтэй ижил ([review-guidelines](review-guidelines.md)). `title`-ийг орчуулна. Сайт дээр орчуулга бүрийн эхэнд tier-тэй тэмдэглэл гарна (`scripts/mkdocs_hooks.py`).

## 4. Процесс

AI ноорог ашигладаг тул [ISO 18587:2017](https://www.iso.org/standard/62970.html) (машин орчуулгыг хүн засах, post-editing)-ийн санааг дагана. Стандартын бүтэн текстийг (төлбөртэй) уншаагүй.

| # | Алхам | Нотолгоо | Tier |
|---|---|---|---|
| 1 | Бэлтгэл: эх, termbase, энэ дүрмийг prompt-д өгнө | ICSI438 `sem14/prompts/` | — |
| 2 | Машин орчуулга | ICSI438 `sem14/runs/<id>/` — prompt, засваргүй output, загвар, огноо | `raw` |
| 3 | Termbase-тэй тулгаж засах: нэр томьёо, орхигдол, утга, код хэвээр эсэх, байгалийн найруулга | Verification log (засвар бүр) | `reviewed` |
| 4 | Owner батлах | Verification log-ийн гарын үсэг, огноо | `approved` |
| 5 | CI ногоон: `scripts/i18n.mjs`, Vale, mkdocs build | PR checks | — |

Хуудасны эрсдэлээр нь хэр гүн шалгахыг шийднэ: setup, tutorial, API reference нь `approved` хүртэл явна; дотоод тэмдэглэл `raw` байж болно.

## 5. Найруулга ба формат

- **Нэр томьёо:** [`termbase.csv`](termbase.csv)-ийн шийдвэрийг дагана: `translate` (орчуулна), `transliterate` (галиглана), `keep` (англиар үлдээнэ).
- **Орчуулахгүй:** код, command, path, route (`/api/v1/inquiries`), field (`customer_name`), алдааны `code` (`PRODUCT_NOT_FOUND`), env хувьсагч, ID (FR-, NFR-, D-, UC-, ADR-), commit hash, бүтээгдэхүүн ба хэрэгслийн нэр (Nogoolin, Supabase, Next.js). Code block-ийн доторх тайлбарыг (comment) орчуулна, кодыг хөндөхгүй.
- **UI текст:** вэб UI одоогоор зөвхөн монгол. Англи орчуулгад товч, цэсний нэрийг дэлгэцэн дээр харагдаж буйгаар нь бичиж, англи утгыг хаалтад өгнө: **Хүсэлтүүд** (Inquiries).
- **Огноо, цаг:** [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) `YYYY-MM-DD`.
- **Тоо, нэгж:** тоог цифрээр, нэгжийг тоотой зайгаар (`5 MB`, `15 минут`).
- **Хашилт:** монголд «…», англид "…". Кодын string-ийн хашилтыг өөрчлөхгүй.
- **Англи найруулга:** [Google developer style guide — Write for a global audience](https://developers.google.com/style/translation)-ийн дагуу богино өгүүлбэр, идэвхтэй хэвшил, уншигчид «you» гэж хандана.
- **Нотолгооны тэмдэглэл:** «Төлөвлөсөн урсгал», «шалгаагүй» зэрэг анхааруулгыг хэзээ ч зөөлрүүлж, хасаж орчуулахгүй.
- **Файл:** UTF-8, BOM-гүй.

## 6. CI ба сайт

- [`scripts/i18n.mjs`](../scripts/i18n.mjs) `check`: termbase-ийн 5 багана, шийдвэр, төлөв, ≥ 20 мөр; `docs/en` ба `docs/mn`-д ижил нэртэй хуудас байгаа эсэх (**missing** бол exit 1); эх нь `source_commit`-оос хойш өөрчлөгдсөн орчуулгыг **outdated** гэж жагсаана (`--strict` үед exit 1).
- `glossary --check`: `docs/{en,mn}/glossary.md` нь `termbase.csv`-тэй таарч байгаа эсэх.
- `.github/workflows/docs-i18n.yml` нь PR бүр дээр дээрх хоёрыг ажиллуулж, `mkdocs build --strict` хийнэ.
- Сайт: [`mkdocs.yml`](../mkdocs.yml) (MkDocs Material + `mkdocs-static-i18n`, хувилбарыг [`requirements-docs.txt`](../requirements-docs.txt)-д түгжсэн). Англи нь default хэл; монгол хуудас байхгүй бол англи руу fallback хийнэ. ICSI438 GitLab Pages-ийн `/docs/`-д байршина.
- Эх өөрчлөгдсөн PR дотор орчуулгыг шинэчилж, `source_commit`-ийг шинэ commit болгоно. Амжихгүй бол сайтын «Translation status» хуудсанд **outdated** гэж харагдана.

## 7. Нээлттэй асуулт

- **Inquiry-ийн монгол нэр.** Termbase-д admin UI-тай ижил «хүсэлт» (`draft`). HTTP request-ийг үргэлж «HTTP хүсэлт» гэж бичнэ. «Захиалга» нь Order-ийн нэр (`order.schema.ts`: сагс, утас, SMS код) тул inquiry-д хэрэглэхгүй. Owner захиалгын урсгалын шийдвэртэйгээ хамт нэрийг дахин шийднэ.

## Өөрчлөлтийн түүх

| Хувилбар | Огноо | Өөрчлөлт |
|---|---|---|
| v1.1 | 2026-12-10 | Төслийн баримтыг мөн орчуулна: `X.en.md` / `X.mn.md` эхийнхээ хажууд, `i18n.mjs check` хосыг шалгана (owner шийдвэр). |
| v1.0 | 2026-12-09 | Анхны хувилбар (ICSI438 Sem14): `docs/en` + `docs/mn` зэрэгцээ мод, BCP 47 шошго, front matter ба tier, ISO 18587 процесс, найруулга, `i18n.mjs` CI, MkDocs сайт. |
