---
lang: en
translation_of: docs/mn/how-to/add-product-images.md
source_commit: 21a6d7d5c3a39a913360af4ba6c07dc45095eccb
translation_tier: raw
title: "Add images to a product"
type: how-to
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-26
next_review: 2027-01-09
---

**Language:** [Монгол](../../mn/how-to/add-product-images.md) · English — tier **raw** ([translation guide](../../translation-guide.md)).

## When to use this

Use this guide when creating a product. The admin web form does not edit existing products.
For an existing product, use `POST /api/v1/admin/products/{id}/images` with an admin
bearer token, `multipart/form-data` and a `files` part for each image.

## Prerequisites

- You are logged in with an account that has admin rights.
- Each image is JPG, JPEG, PNG or WebP, and no larger than 5 MiB. Submit at most 10 files per request.

## Steps

1. Open <http://localhost:3000/admin/products/new>.
2. Enter a name, choose a category and enter a positive price.
3. Drag your files onto the image field, or click the field and select them.
4. If the form rejects a file, select a corrected copy. Reorder accepted previews if needed.
5. Click **Хадгалах** (Save) or **Хадгалаад нийтлэх** (Save and publish).
   If the product saves but the upload fails, click **Зургийг дахин илгээх** (Retry images)
   instead of creating the product again.

## Verify

In the <http://localhost:3000/admin/products> list, the row of the product should show a
small version of the image (thumbnail). If no image appears, check in Studio's
**Table Editor → product_images** table whether a row was created.
