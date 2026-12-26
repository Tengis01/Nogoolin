---
lang: mn-Cyrl
title: "Public REST API Reference"
type: reference
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-26
next_review: 2027-01-09
---

**Хэл:** Монгол · [English](../../en/reference/public-api.md)

Эдгээр долоон үйлдлийг нэвтрэхгүйгээр дуудаж болно. Локал үндсэн хаяг: `http://localhost:3001/api/v1`. Лавлахыг эх кодтой тулгасан; ажиллаж буй сервер дээр шалгаагүй. Админ API болон backend-д үлдсэн чиглүүлэлтийн талаар [API баримтын жагсаалтаас](../../api/README.md) үзнэ үү.

## Нийтлэг алдаа

Аппын алдаа `{ "error": string, "code": string }` хэлбэртэй. Хүсэлтийн бие болон замын UUID-г шалгах hook `details` буцаана; бүтээгдэхүүний query шалгалт энэ талбарыг буцаахгүй.

| HTTP | Код | Утга |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Утга буруу. Доорх дүрэм болон байвал `details`-ийг шалгана. |
| 404 | `CATEGORY_NOT_FOUND`, `PRODUCT_NOT_FOUND` | Тухайн үйлдэлд таарах өгөгдөл олдсонгүй. |
| 429 | `RATE_LIMIT_EXCEEDED` | Анхдагч хязгаар: нэг IP-аас 15 минутад 100 хүсэлт. `RATE_LIMIT_GENERAL_MAX`-аар тохируулна. Хүсэлт илгээх үйлдэл тусдаа хязгаартай. |
| 500 | `INTERNAL` | Серверийн гэнэтийн алдаа. Локал орчинд серверийн логийг шалгана. |

## GET /health

`200 { status: "ok", timestamp, version }`. Параметргүй. API процесс ажиллаж байгааг шалгахаас өгөгдлийн сангийн төлөвийг шалгахгүй. `timestamp` нь ISO 8601 тэмдэгт мөр, `version` нь тэмдэгт мөр.

## GET /settings/public

`200 { data: { delivery_enabled: boolean } }`. Параметргүй. Хадгалсан тохиргоог буцаана; анхдагч утга нь `false`. Захиалга, хүргэлтийн API хэрэгжсэн гэсэн үг биш.

## GET /categories

`200 { data: Category[] }`. Параметргүй. Идэвхтэй ангиллуудыг `sort_order` өсөх дарааллаар буцаана.

`Category`-ийн талбарууд: `id`, `name`, `slug`, `description` (`null` байж болно), `sort_order`, `is_active`, `created_at`, `updated_at`.

## GET /categories/{slug}

`200 { data: Category }`. `slug` нь заавал өгөх ангиллын URL нэр. Байхгүй эсвэл идэвхгүй ангилалд `404 CATEGORY_NOT_FOUND` буцаана.

## GET /products

`200 { data: Product[], meta: { page, limit, total, total_pages } }`. Зөвхөн нийтэлсэн бүтээгдэхүүн буцаана. Үр дүн хоосон байсан ч `total_pages` хамгийн багадаа 1. Query параметрүүд бүгд сонголтот; буруу утгад `400 VALIDATION_ERROR` буцаана.

| Query параметр | Хүлээн авах утга |
|---|---|
| `page` | Бүхэл тоо ≥ 1; анхдагч 1. |
| `limit` | 1–50 бүхэл тоо; анхдагч 12. |
| `category_id` | Ангиллын UUID. |
| `category_slug` | Ангиллын slug: 1–120 тэмдэгт, жижиг латин үсэг ба цифр, зураасаар тусгаарлана. |
| `stock_status` | `in_stock`, `out_of_stock`, `pre_order`. |
| `is_featured` | Query-д `true` эсвэл `false` тэмдэгт мөр. |
| `search` | 200 хүртэл тэмдэгт. Нэр эсвэл хайлтын шошгоор хайна. Латинаар бичвэл кирилл галигийг мөн хайна. |
| `sort` | `newest` (анхдагч), `price_asc`, `price_desc`. |

## GET /products/{slug}

`200 { data: Product }`. `slug` нь заавал өгөх бүтээгдэхүүний URL нэр. Байхгүй эсвэл нийтлээгүй бүтээгдэхүүнд `404 PRODUCT_NOT_FOUND` буцаана.

Жагсаалт, дэлгэрэнгүй хариултад `images` нь `sort_order` өсөх дарааллаар ирнэ. Холбосон `category` нь `null` байж болно. [Бүтээгдэхүүн нийтлэх](../how-to/publish-product.md) заавраар харагдаж байгаа эсэхийг шалгана.

## POST /inquiries

`201 { data: Inquiry }`. Нэвтрэх эсвэл SMS код оруулах шаардлагагүй. JSON хүсэлт илгээнэ:

| Талбар | Төрөл | Заавал | Дүрэм |
|---|---|---|---|
| `customer_name` | string | Тийм | Хоёроос доошгүй тэмдэгт. |
| `phone` | string | Тийм | Яг найман цифр; улсын код, зай, зураасгүй. |
| `message` | string | Үгүй | API-д сонголтот; веб маягтад заавал бөглөнө. |
| `product_id` | UUID эсвэл null | Үгүй | `null` биш бол тухайн бүтээгдэхүүн байх ёстой. |

Зочны хариунд `id`, `product_id`, `customer_id` (зочинд `null`), `customer_name`, `phone`, `message`, `status` (`new`), `created_at`, `product` (бүтээгдэхүүний товч объект эсвэл `null`) ирнэ.

Буруу утгад `400 VALIDATION_ERROR`, `product_id` олдохгүй бол `404 PRODUCT_NOT_FOUND` буцаана. Анхдагч хязгаар нь нэг IP-аас цагт гурван хүсэлт (`RATE_LIMIT_INQUIRY_MAX`); хэтэрвэл `429 RATE_LIMIT_EXCEEDED` буцаана.

[Эхний хүсэлтээ илгээх](../tutorials/first-inquiry.md), [Хүсэлт хариуцах](../how-to/handle-inquiry.md) зааврыг үзнэ үү.