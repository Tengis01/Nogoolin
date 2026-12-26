---
lang: en
translation_of: docs/mn/how-to/publish-product.md
source_commit: 21a6d7d5c3a39a913360af4ba6c07dc45095eccb
translation_tier: raw
title: "Publish a product that does not appear in the catalog"
type: how-to
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-26
next_review: 2027-01-09
---

**Language:** [Монгол](../../mn/how-to/publish-product.md) · English — tier **raw** ([translation guide](../../translation-guide.md)).

## When to use this

Use this guide when you created a product in the admin section but it does not appear
in the public catalog, or when `GET /api/v1/products/{slug}` returns
`404 PRODUCT_NOT_FOUND`. The public API returns only published products, so the
product has most likely stayed in the **Ноорог** (Draft) status.

## Prerequisites

- Supabase, the API and the web app are running ([tutorial](../tutorials/first-inquiry.md)).
- Sign in at <http://localhost:3000/login> with a provisioned admin account.
  No admin account is seeded; the local environment owner must provision one.

## Steps

1. Open <http://localhost:3000/admin/products>.
2. Filter by **Ноорог** (Draft) or **Архивласан** (Archived), as appropriate.
3. On the row of the product you want to publish, click **Нийтлэх** (Publish).
4. If the row disappears under the old filter, select **Нийтэлсэн** (Published) to find it.

## Verify

Find the product in the [public catalog](http://localhost:3000/products) and open it.
Use the last path segment of the product page URL as the slug:

```bash
curl -i http://localhost:3001/api/v1/products/replace_with_product_slug
```

Expect `200 OK` with a `data` object. If you cannot find the product in the catalog,
clear the filters and confirm the product is **Нийтэлсэн**. For a `404`, check that the slug matches the product URL.
