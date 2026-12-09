---
lang: en
translation_of: docs/user-guide/how-to/add-product-images.md
source_commit: 912f930763edb0184f62a38591f01102feab96ef
translation_status: revision-pending
title: "Add images to a product"
type: how-to
status: planned
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-07
next_review: 2026-12-21
---

**Language:** [Монгол](../../../user-guide/how-to/add-product-images.md) · English — translation of the Mongolian source at `912f930`; revision by a second person is pending ([translation guide](../../../translation-guide.md)).

> **Planned flow.** There is no fully working flow yet. This guide is based on
> [UC-ADM-005](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/docs/phase-0/03-use-cases.md#uc-adm-005--upload-product-images).

## When to use this

Use this guide when a product card appears in the catalog without an image, or when
you need to attach images while creating a new product.

## Prerequisites

- You are logged in with an account that has admin rights.
- Each image is JPG, JPEG, PNG or WebP, and one file is no larger than 5 MB.

## Steps

1. Open <http://localhost:3000/admin/products/new>.
2. Fill in the required fields, such as the name and the category.
3. Drag your files onto the image field, or click the field and select them.
4. If a file has the wrong format or is larger than 5 MB, remove it from the list and select again.
5. Click **Хадгалах** (Save).

## Verify

In the <http://localhost:3000/admin/products> list, the row of the product should show a
small version of the image (thumbnail). If no image appears, check in Studio's
**Table Editor → product_images** table whether a row was created.
