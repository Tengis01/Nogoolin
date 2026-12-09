---
lang: en
translation_of: docs/api/public-api.md
source_commit: 912f930763edb0184f62a38591f01102feab96ef
translation_status: revision-pending
title: "Public REST API Reference"
type: reference
status: planned
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-07
next_review: 2026-12-21
---

**Language:** [Монгол](../../api/public-api.md) · English — translation of the Mongolian source at `912f930`; revision by a second person is pending ([translation guide](../../translation-guide.md)).

> **Target contract.** Nogoolin does not yet have a flow that works from start to finish.
> This page describes the contract written in [06-api-spec](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/docs/phase-0/06-api-spec.yaml) and in the controllers and Zod schemas of commit `56b7c4e`
> (2026-11-10). The responses were not checked against a running
> server.

Scope: the 11 non-admin routes under `/api/v1`. The admin routes are in
[Sem5 OpenAPI (Redoc)](https://icsi438-nogoolin-442a5f.gitlab.io/sem5/renderers/redoc.html), and the 44 service-level symbols are in
[Sem6 TypeDoc](https://icsi438-nogoolin-442a5f.gitlab.io/sem6/reference/index.html).

## Prerequisite checks

Check these three before you call any endpoint.

| # | Check | Command | Expected result |
|---|---|---|---|
| P1 | API is running | `curl -s http://localhost:3001/api/v1/health` | `{"status":"ok",...}` |
| P2 | Base URL | — | `http://localhost:3001/api/v1` (local) |
| P3 | Access token (for 🔒 routes) | `curl -s -X POST 'http://127.0.0.1:54321/auth/v1/token?grant_type=password' -H "apikey: $SUPABASE_ANON_KEY" -H 'Content-Type: application/json' -d '{"email":"your_email@example.com","password":"your_password"}'` | `access_token` in the JSON |

Routes marked 🔒 require the header `Authorization: Bearer <access_token>`.
An access token is valid for 15 minutes.

## Common errors

Every error has the shape `{ "error": string, "code": string }`. Validation errors
also include a `details` field.

| HTTP | code | When | What to do |
|---|---|---|---|
| 400 | `VALIDATION_ERROR` | The body, query or path parameter does not match the schema (for example, an ID that is not a UUID) | Find the field in `details` and fix it |
| 401 | `UNAUTHORIZED` | A 🔒 route has no token, or the token is invalid or expired | Get a new token with P3 |
| 404 | `*_NOT_FOUND` | The slug or ID was not found, or the item is not published | Check the slug or ID |
| 429 | `RATE_LIMIT_EXCEEDED` | General limit: 100 HTTP requests per IP address per 15 minutes | Wait, then send again |
| 500 | `INTERNAL` | Unknown server error | Check the server log |

## GET /health

`GET /api/v1/health` → `200`

**Parameters:** none. **Returns:** `{ status: "ok", timestamp: string (ISO 8601), version: string }`.

| HTTP | code | Reason |
|---|---|---|
| 429 | `RATE_LIMIT_EXCEEDED` | General limit |

**Used in:** [Tutorial, step 6](../user-guide/tutorials/first-inquiry.md).
Source: [health.controller.ts](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/backend/api/src/controllers/health.controller.ts).

## GET /settings/public

`GET /api/v1/settings/public` → `200 { data: { delivery_enabled: boolean } }`

**Parameters:** none. Tells the client whether the delivery feature is enabled.

| HTTP | code | Reason |
|---|---|---|
| 429 | `RATE_LIMIT_EXCEEDED` | General limit |

**Used in:** no how-to guide yet.
Source: [settings.controller.ts](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/backend/api/src/controllers/settings.controller.ts).

## GET /categories

`GET /api/v1/categories` → `200 { data: Category[] }` — active categories, ordered by `sort_order`.

**Parameters:** none. **Category:** `id, name, slug, description | null, sort_order, is_active, created_at, updated_at`.

| HTTP | code | Reason |
|---|---|---|
| 429 | `RATE_LIMIT_EXCEEDED` | General limit |

**Used in:** no how-to guide yet.
Source: [category.controller.ts](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/backend/api/src/controllers/category.controller.ts).

## GET /categories/{slug}

`GET /api/v1/categories/{slug}` → `200 { data: Category }`

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `slug` | path | string | yes | URL name of the category |

| HTTP | code | Reason |
|---|---|---|
| 404 | `CATEGORY_NOT_FOUND` | The category does not exist or is inactive |

**Used in:** no how-to guide yet.

## GET /products

`GET /api/v1/products` → `200 { data: Product[], meta }` — published products only.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `page` | query | integer ≥ 1 | no | Default 1 |
| `limit` | query | integer 1–50 | no | Default 12 |
| `category_id` | query | UUID | no | Filter by category |
| `category_slug` | query | slug | no | Filter by category |
| `stock_status` | query | `in_stock` \| `out_of_stock` \| `pre_order` | no | Filter by stock |
| `is_featured` | query | boolean | no | Featured products |
| `search` | query | string ≤ 200 | no | Search in Cyrillic, Latin or English |
| `sort` | query | `newest` \| `price_asc` \| `price_desc` | no | Default `newest` |

| HTTP | code | Reason |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Invalid query parameter |

**Used in:** [Publish a product](../user-guide/how-to/publish-product.md).
Source: [product.controller.ts](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/backend/api/src/controllers/product.controller.ts).

## GET /products/{slug}

`GET /api/v1/products/{slug}` → `200 { data: Product }` — with images and category.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `slug` | path | string | yes | URL name of the product |

| HTTP | code | Reason |
|---|---|---|
| 404 | `PRODUCT_NOT_FOUND` | Does not exist, or is not `published` |

**Used in:** [Publish a product → Verify](../user-guide/how-to/publish-product.md),
[Add images](../user-guide/how-to/add-product-images.md).

## POST /inquiries

`POST /api/v1/inquiries` → `201 { data: Inquiry }` — a guest or a logged-in user.

| Field | Type | Required | Rule |
|---|---|---|---|
| `customer_name` | string | yes | ≥ 2 characters |
| `phone` | string | yes | `^\d{8}$` (exactly 8 digits) |
| `message` | string | no | — |
| `product_id` | UUID \| null | no | If given, the product must exist |

With a token, `customer_id` is linked; without one, the sender is a guest (`customer_id: null`).
The returned `Inquiry`: `id, product_id, customer_id, customer_name, phone, message, status ("new"), created_at`.

| HTTP | code | Reason |
|---|---|---|
| 400 | `VALIDATION_ERROR` | The name is too short or the phone format is wrong |
| 404 | `PRODUCT_NOT_FOUND` | `product_id` was not found |
| 429 | `RATE_LIMIT_EXCEEDED` | More than 3 per hour from one IP address |

**Used in:** [Tutorial, step 7](../user-guide/tutorials/first-inquiry.md),
[Handle an inquiry](../user-guide/how-to/handle-inquiry.md).
Source: [inquiry.controller.ts](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/backend/api/src/controllers/inquiry.controller.ts).
Note: since 2026-10-30 (D-10, `8efd908`), both the web form and the API require exactly 8 digits; `+976`, spaces and hyphens return `400`.

## GET /inquiries/mine 🔒

`GET /api/v1/inquiries/mine` → `200 { data: Inquiry[] }` — your own inquiries only.

| HTTP | code | Reason |
|---|---|---|
| 401 | `UNAUTHORIZED` | No token, or the token is invalid |

**Used in:** no how-to guide yet.

## GET /cart 🔒

`GET /api/v1/cart` → `200 { data: CartItem[] }` — a "view later" list, newest first.
Not an order: there is no quantity, price or checkout.

**Legacy:** in SRS v2.7 (D-14, 2026-11-08) the wishlist requirement became Won't; the `/cart` endpoints remain in the code but will not be developed further.

| HTTP | code | Reason |
|---|---|---|
| 401 | `UNAUTHORIZED` | No token, or the token is invalid |

**Used in:** no how-to guide yet.
Source: [cart.controller.ts](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/backend/api/src/controllers/cart.controller.ts).

## POST /cart 🔒

`POST /api/v1/cart` → `201 { data: CartItem }` — adding the same product again does not create a duplicate.

| Field | Type | Required | Rule |
|---|---|---|---|
| `product_id` | UUID | yes | No other fields are allowed (`strict`) |

| HTTP | code | Reason |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Not a UUID, or has extra fields |
| 401 | `UNAUTHORIZED` | No token, or the token is invalid |
| 404 | `PRODUCT_NOT_FOUND` | Does not exist, or is not published |

**Used in:** no how-to guide yet.

## DELETE /cart/{productId} 🔒

`DELETE /api/v1/cart/{productId}` → `204` — also `204` when the item does not exist.

| Parameter | In | Type | Required | Description |
|---|---|---|---|---|
| `productId` | path | UUID | yes | Product to remove from the list |

| HTTP | code | Reason |
|---|---|---|
| 400 | `VALIDATION_ERROR` | `productId` is not a UUID |
| 401 | `UNAUTHORIZED` | No token, or the token is invalid |

**Used in:** no how-to guide yet.
