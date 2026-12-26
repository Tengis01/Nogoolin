---
lang: en
translation_of: docs/mn/reference/public-api.md
source_commit: 21a6d7d5c3a39a913360af4ba6c07dc45095eccb
translation_tier: raw
title: "Public REST API Reference"
type: reference
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-26
next_review: 2027-01-09
---

**Language:** [Монгол](../../mn/reference/public-api.md) · English — tier **raw** ([translation guide](../../translation-guide.md)).

These seven operations can be called without signing in. The local base URL is `http://localhost:3001/api/v1`. This reference was checked against source, not a running server. See the [API index](../../api/README.en.md) for admin coverage and remaining backend compatibility routes.

## Common errors

Application errors use `{ "error": string, "code": string }`. Body and UUID path validation hooks also return `details`; the product query validator does not.

| HTTP | Code | Meaning |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Invalid input. Check the field rules below and `details` if present. |
| 404 | `CATEGORY_NOT_FOUND`, `PRODUCT_NOT_FOUND` | No matching resource for the operation. |
| 429 | `RATE_LIMIT_EXCEEDED` | Default: 100 requests per IP per 15 minutes, configurable via `RATE_LIMIT_GENERAL_MAX`. Inquiry submission has its own limit. |
| 500 | `INTERNAL` | Unexpected server error. Check server logs when running locally. |

## GET /health

`200 { status: "ok", timestamp, version }`. No parameters. Confirms that the process is running, not that the database is healthy. `timestamp` is an ISO 8601 string; `version` is a string.

## GET /settings/public

`200 { data: { delivery_enabled: boolean } }`. No parameters. Reports the stored flag, seeded as `false`. It does not indicate that an ordering or delivery API is implemented.

## GET /categories

`200 { data: Category[] }`. No parameters. Returns active categories in ascending `sort_order`.

`Category` fields: `id`, `name`, `slug`, `description` (nullable), `sort_order`, `is_active`, `created_at`, `updated_at`.

## GET /categories/{slug}

`200 { data: Category }`. The required `slug` is the category's URL name. An unknown or inactive category returns `404 CATEGORY_NOT_FOUND`.

## GET /products

`200 { data: Product[], meta: { page, limit, total, total_pages } }`. Published products only. `total_pages` is at least 1, even with no matches. All query parameters are optional; invalid values return `400 VALIDATION_ERROR`.

| Query parameter | Accepted values |
|---|---|
| `page` | Integer ≥ 1; defaults to 1. |
| `limit` | Integer 1–50; defaults to 12. |
| `category_id` | Category UUID. |
| `category_slug` | Category slug, 1–120 characters, lowercase letters and digits separated by hyphens. |
| `stock_status` | `in_stock`, `out_of_stock`, `pre_order`. |
| `is_featured` | Query string `true` or `false`. |
| `search` | String up to 200 characters. Matches names or search tags and also tries Cyrillic transliteration for Latin input. |
| `sort` | `newest` (default), `price_asc`, `price_desc`. |

## GET /products/{slug}

`200 { data: Product }`. The required `slug` is the product's URL name. A missing or unpublished product returns `404 PRODUCT_NOT_FOUND`.

List and detail responses include `images` in ascending `sort_order` and the joined `category`, which may be `null`. See [Publish a product](../how-to/publish-product.md) to check visibility.

## POST /inquiries

`201 { data: Inquiry }`. No sign-in or SMS code is required. Send JSON:

| Field | Type | Required | Rule |
|---|---|---|---|
| `customer_name` | string | Yes | At least two characters. |
| `phone` | string | Yes | Exactly eight digits; no country code, spaces or hyphens. |
| `message` | string | No | Optional in the API; required by the storefront form. |
| `product_id` | UUID or null | No | If non-null, the product must exist. |

The guest response includes `id`, `product_id`, `customer_id` (`null` for guests), `customer_name`, `phone`, `message`, `status` (`new`), `created_at` and `product` (a compact product object or `null`).

Invalid input returns `400 VALIDATION_ERROR`; an unknown `product_id` returns `404 PRODUCT_NOT_FOUND`. The default limit is three submissions per IP per hour (`RATE_LIMIT_INQUIRY_MAX`); exceeding it returns `429 RATE_LIMIT_EXCEEDED`.

See [Send your first inquiry](../tutorials/first-inquiry.md) and [Handle an inquiry](../how-to/handle-inquiry.md).