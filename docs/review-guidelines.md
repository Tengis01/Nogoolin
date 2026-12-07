---
owner: "@Tengis01"
cadence: release
last_reviewed: 2026-12-07
next_review: 2027-01-31
---

# Баримтын review-ийн дүрэм

**Doc ID:** DOC-01 · **Хувилбар:** v0.1 draft · **Огноо:** 2026-12-07 · **Owner:** Тэнгис

Nogoolin-ийн баримтыг хэн хариуцах, хэзээ шалгах, PR-ийг яаж review хийхийг тогтооно. Эх: ICSI438 Week 13 guide, [audit report](audit-report.md).

## 1. Үүрэг

Төсөл нэг хөгжүүлэгчтэй тул доорх бүх үүргийг Тэнгис гүйцэтгэнэ. Peer review байхгүй; review-ийг owner өөрөө хийнэ гэж үнэнээр тэмдэглэнэ.

| Үүрэг | Хариуцлага | Artifact |
|---|---|---|
| Documentation lead | Inventory, CODEOWNERS, freshness metric, RFC | [`.github/CODEOWNERS`](../.github/CODEOWNERS), [audit report](audit-report.md) |
| Area owner | Хуудасны техникийн үнэн зөв байдал, PR батлах | Front matter `owner`, `last_reviewed`, `next_review` |
| PR author | Код ба баримтыг нэг PR-д шинэчлэх (DoD) | Код + Markdown diff |
| QA / CI gatekeeper | Clean clone, Vale, link check, stale-date | Docs CI |

## 2. Review-ийн давтамж (cadence)

| `cadence` | Хэзээ | Жишээ |
|---|---|---|
| `sprint` | Sprint бүр (2 долоо хоног) | Root README, setup, идэвхтэй API reference |
| `release` | Release эсвэл улирал бүр | SRS, traceability, arc42, ADR, goals |
| `frozen` | Шалгахгүй; `status: archived`, одоогийн эх руу холбоос | `docs/phase-0/`, v1 баримтууд |

Хуудас бүр YAML front matter-тэй: `owner`, `cadence`, `last_reviewed`, `next_review`. TypeDoc-д ордог хуудсанд `title` бичихгүй: TypeDoc хуудасны файлын нэрийг солиж Pages URL-ийг эвдэнэ ([#13](https://github.com/Tengis01/Nogoolin/issues/13)).

## 3. Reviewer checklist (doc PR бүрт)

- [ ] **Код ба баримтын нийцэл:** команд, flag, endpoint, config key нь PR-ийн кодтой таарна.
- [ ] **Ажиллах эсэх:** шинэ эсвэл өөрчилсөн командыг далд мэдлэггүйгээр ажиллуулж шалгасан; шалгаагүй бол PR-д бичсэн.
- [ ] **Metadata ба холбоос:** `owner`, `last_reviewed`, `next_review` шинэчлэгдсэн; Vale болон дотоод холбоосын шалгалт давсан.
- [ ] **DoD:** хэрэглэгч эсвэл API-ийн зан төлөв өөрчлөгдсөн бол холбогдох баримт **ижил PR-д** шинэчлэгдсэн.
- [ ] **D-17:** зөвхөн одоогийн төлөв; «Өмнөх» мөр, зурсан текст байхгүй; хувилбартай баримтад changelog мөр.
- [ ] **AI:** AI-аар бичсэн текст бол commit/PR-д хэрэгсэл, загвар, огноо, ICSI438 ai-log-ийн холбоос; автоматаар merge хийхгүй.

## 4. Definition of Done (W9-ийн шинэчлэл)

W9-ийн DoD ([ICSI438 sem9](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem9/README.md)) дээр нэмэх баримтын хаалт:

1. Зан төлөв, CLI эсвэл API өөрчилсөн PR нь холбогдох баримтыг **ижил PR-д** шинэчилнэ. Reviewer код ба баримтын diff-ийг хоёуланг нь шалгана.
2. Өөрчлөгдсөн хуудасны `last_reviewed`, `next_review` шинэчлэгдсэн.
3. Vale, дотоод холбоос, stale-date шалгалт ногоон.

## 5. RFC (бүтцийн том өөрчлөлт)

Хэсэг хасах, баримтыг нэгтгэх, хавтасны бүтэц өөрчлөх, баримтыг archive болгох үед:

1. **Санал:** GitHub issue, label `rfc`: юуг, яагаад, нөлөөлөх хуудас, холбоос.
2. **Санал авах хугацаа:** 3 хоног (ганцаараа бол owner өөрөө дахин уншиж шалгана).
3. **Шийдвэр:** issue-д бичиж, том бол [DECISIONS.md](../agent-context/DECISIONS.md)-д D-xx болгоно; дараа нь PR.

## 6. Freshness metric

| Metric | Зорилт | Хэмжих арга |
|---|---|---|
| Open Red Items | 0 | `rag:red` label-тэй нээлттэй issue-ийн тоо |
| Cadence Coverage | ≥ 90% | `node scripts/docs-freshness.mjs`: `next_review` нь өнгөрөөгүй Active хуудас / нийт Active хуудас; хэтэрсэн бол CI (`docs-freshness.yml`) унана |
