---
title: "Орчуулгын дүрэм (MN ↔ EN)"
lang: mn-Cyrl
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-09
next_review: 2027-01-31
---

# Орчуулгын дүрэм (MN ↔ EN)

**Doc ID:** DOC-03 · **Хувилбар:** v1.0 draft · **Огноо:** 2026-12-09 · **Owner:** Тэнгис

Nogoolin-ийн хэрэглэгчид зориулсан баримтыг монгол, англи хоёр хэлээр хэрхэн хөтлөхийг тогтооно. Нэр томьёо нь [DOC-02 толь](glossary-en-mn.md)-д байна. ICSI438 Seminar 14-ийн хүрээнд гаргав.

## 1. Хамрах хүрээ

Хэрэглэгч шууд уншдаг хуудсуудыг л орчуулна. SRS, ADR, audit, phase-0 archive зэрэг дотоод баримтыг орчуулахгүй: эдгээрийг уншдаг хүмүүс (owner, хөгжүүлэгч, багш) нэг хэлээр уншдаг, хоёр хувилбар хөтлөх зардал нь ашгаасаа их.

| Эх (source of truth) | Эх хэл | Орчуулга | Орчуулгын хэл |
|---|---|---|---|
| `README.md` | `en` | [`docs/mn/README.md`](mn/README.md) | `mn-Cyrl` |
| `docs/user-guide/README.md` | `mn-Cyrl` | [`docs/en/user-guide/README.md`](en/user-guide/README.md) | `en` |
| `docs/user-guide/tutorials/first-inquiry.md` | `mn-Cyrl` | [`docs/en/user-guide/tutorials/first-inquiry.md`](en/user-guide/tutorials/first-inquiry.md) | `en` |
| `docs/user-guide/how-to/publish-product.md` | `mn-Cyrl` | [`docs/en/user-guide/how-to/publish-product.md`](en/user-guide/how-to/publish-product.md) | `en` |
| `docs/user-guide/how-to/handle-inquiry.md` | `mn-Cyrl` | [`docs/en/user-guide/how-to/handle-inquiry.md`](en/user-guide/how-to/handle-inquiry.md) | `en` |
| `docs/user-guide/how-to/add-product-images.md` | `mn-Cyrl` | [`docs/en/user-guide/how-to/add-product-images.md`](en/user-guide/how-to/add-product-images.md) | `en` |
| `docs/api/public-api.md` | `mn-Cyrl` | [`docs/en/api/public-api.md`](en/api/public-api.md) | `en` |

Эх нь үргэлж нэг л файл. Агуулгын өөрчлөлтийг эхэд хийж, дараа нь орчуулгыг шинэчилнэ. Орчуулгад шууд агуулга нэмэхгүй.

Орчуулга эхийнхээ хавтасны бүтцийг давтана (`docs/en/…`, `docs/mn/…`). Ингэснээр харьцангуй холбоос ижил хэвээр үлдэж, эх ↔ орчуулгыг замаар нь олно.

## 2. Хэлний шошго (BCP 47)

- Хэлийг [BCP 47](https://www.rfc-editor.org/info/bcp47) (RFC 5646)-ийн шошгоор тэмдэглэнэ. Front matter-ийн `lang` болон HTML-ийн `lang` attribute ижил утгатай.
- Англи: `en`. [IANA registry](https://www.iana.org/assignments/language-subtag-registry/language-subtag-registry)-д `en`-д `Suppress-Script: Latn` байгаа тул script subtag нэмэхгүй.
- Монгол: `mn-Cyrl`. `mn` нь `Suppress-Script`-гүй (монгол хэлийг кирилл ба монгол бичгээр бичдэг) тул бичгийг `Cyrl`-ээр ялгана ([W3C: Language tags](https://www.w3.org/International/articles/language-tags/)). Улсын subtag (`-MN`) нэмэхгүй.

## 3. Front matter

Эх хуудас `lang`-тай. Орчуулга нэмж гурван талбартай:

```yaml
lang: en
translation_of: docs/user-guide/how-to/handle-inquiry.md   # эхийн repo-root зам
source_commit: 0123abc…                                     # эхийг хамгийн сүүлд өөрчилсөн commit (бүтэн hash)
translation_status: revision-pending                        # revision-pending | revised
```

`owner`, `cadence`, `last_reviewed`, `next_review`, `type`, `status` нь эхтэй ижил ([review-guidelines](review-guidelines.md)). `title`-ийг орчуулна.

## 4. Процесс

AI ноорог ашигладаг тул процесс нь хоёр стандартын хослол: [ISO 18587:2017](https://www.iso.org/standard/62970.html) (машин орчуулгын post-editing) ба [ISO 17100:2015](https://www.iso.org/standard/59149.html) (орчуулгын үйлчилгээ)-ийн алхмууд. Стандартын бүтэн текстийг (төлбөртэй) уншаагүй; алхмын нэр, тодорхойлолтыг ISO 17100-ийн [албан ёсны preview](https://cdn.standards.iteh.ai/samples/59149/e4d013e55e06445488dcc2f7ef7f3d6f/ISO-17100-2015.pdf) (§2.2.5–2.2.8, §5.3)-оос авав.

| # | Алхам | Хэн | Нотолгоо |
|---|---|---|---|
| 1 | Бэлтгэл: эх, толь, энэ дүрмийг AI-д өгнө | Owner | ICSI438 `sem14/prompts/`, `sem14/inputs/` |
| 2 | Ноорог (machine translation) | AI | ICSI438 `sem14/runs/<id>/output/` — засваргүй |
| 3 | Бүрэн post-editing + check: утга, орхигдол, толь, код хэвээр эсэх | Owner (Тэнгис) | PR diff (run ↔ repo), PR-ийн checklist |
| 4 | Revision: эх ↔ орчуулгыг хоёр хэлээр харьцуулах, **өөр хүн** | Хоёр дахь хүн | PR review, `translation_status: revised` |
| 5 | Эцсийн шалгалт: CI (Vale, freshness, холбоос) ногоон | CI + owner | PR checks |

Хоёр дахь хүн олдоогүй бол 4-р алхмыг хийсэн гэж бичихгүй. `translation_status: revision-pending` хэвээр үлдэнэ.

## 5. Найруулга ба формат

- **Орчуулахгүй:** код, command, path, route (`/api/v1/inquiries`), field (`customer_name`), алдааны `code` (`PRODUCT_NOT_FOUND`), env хувьсагч, ID (FR-, NFR-, D-, UC-, ADR-), commit hash, бүтээгдэхүүн ба хэрэгслийн нэр (Nogoolin, Supabase, Next.js). Code block-ийн доторх тайлбарыг (comment) орчуулна, кодыг хөндөхгүй.
- **UI текст:** вэб UI одоогоор зөвхөн монгол. Англи орчуулгад товч, цэсний нэрийг дэлгэцэн дээр харагдаж буйгаар нь бичиж, англи утгыг хаалтад өгнө: **Хүсэлтүүд** (Inquiries). Монгол орчуулгад англи UI текстийг мөн хэвээр нь үлдээнэ.
- **Огноо, цаг:** [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) `YYYY-MM-DD`. «December 9» гэх мэт хэлээс хамаарсан хэлбэр хэрэглэхгүй.
- **Тоо, нэгж:** тоог цифрээр, нэгжийг тоотой зайгаар (`5 MB`, `15 минут`). Мянгатын тусгаарлагч хэрэглэхгүй.
- **Хашилт:** монголд «…», англид "…". Кодын string-ийн хашилтыг өөрчлөхгүй.
- **Англи найруулга:** [Google developer style guide — Write for a global audience](https://developers.google.com/style/translation)-ийн дагуу богино өгүүлбэр, идэвхтэй хэвшил, одоо цаг, уншигчид «you» гэж хандана. Vale-ийн хориотой үг (`simply`, `obviously`, `just works`) хэрэглэхгүй.
- **Монгол найруулга:** эхийн найруулгыг дагана; уншигчид «та»-гаар хандана.
- **Нотолгооны тэмдэглэл:** «Төлөвлөсөн урсгал», «шалгаагүй» зэрэг анхааруулгыг хэзээ ч зөөлрүүлж, хасаж орчуулахгүй.

## 6. Синк ба freshness

- Эх өөрчлөгдсөн PR дотор орчуулгыг шинэчилж, `source_commit`-ийг шинэ commit болгоно. Амжихгүй бол PR-д тэмдэглэнэ; орчуулга «хоцорсон» гэж CI-д харагдана.
- [`scripts/docs-freshness.mjs`](../scripts/docs-freshness.mjs) нь орчуулга бүрийн `source_commit`-оос хойш эх нь өөрчлөгдсөн эсэхийг `git log`-оор шалгаж, «Translations behind source»-д жагсаана. `--strict-translations` өгвөл алдаа (exit 1) болно; энгийн горимд эхийн PR-ийг хаахгүй.
- Хоцорсон орчуулгыг унших хүн мэдэхийн тулд орчуулга бүрийн эхэнд эх рүү холбоос байна.

## 7. Нээлттэй асуулт

- **Inquiry-ийн монгол нэр.** DOC-02 v0.1 «Асуулга» гэсэн боловч admin UI (`apps/web/src/app/admin/layout.tsx`: «Хүсэлтүүд») ба user guide «хүсэлт» гэж бичдэг. «Хүсэлт» нь HTTP request-ийн нэртэй давхцдаг (public-api.md: «15 минутад 100 хүсэлт»). Owner шийдтэл англи орчуулгад «inquiry»-г хэрэглэж, монгол эхийг өөрчлөхгүй.

## Өөрчлөлтийн түүх

| Хувилбар | Огноо | Өөрчлөлт |
|---|---|---|
| v1.0 | 2026-12-09 | Анхны хувилбар (ICSI438 Sem14): хүрээ, BCP 47 шошго, front matter, ISO 18587/17100 процесс, найруулга, синк. |
