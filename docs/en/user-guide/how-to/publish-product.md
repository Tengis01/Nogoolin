---
lang: en
translation_of: docs/user-guide/how-to/publish-product.md
source_commit: 912f930763edb0184f62a38591f01102feab96ef
translation_status: revision-pending
title: "Publish a product that does not appear in the catalog"
type: how-to
status: planned
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-07
next_review: 2026-12-21
---

**Language:** [Монгол](../../../user-guide/how-to/publish-product.md) · English — translation of the Mongolian source at `912f930`; revision by a second person is pending ([translation guide](../../../translation-guide.md)).

> **Planned flow.** There is no fully working flow yet. This guide is based on
> [UC-ADM-004](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/docs/phase-0/03-use-cases.md#uc-adm-004--publish-or-archive-product)
> and describes how to work once the flow is ready.

## When to use this

Use this guide when you created a product in the admin section but it does not appear
in the public catalog, or when `GET /api/v1/products/{slug}` returns
`404 PRODUCT_NOT_FOUND`. The public API returns only published products, so the
product has most likely stayed in the **Ноорог** (Draft) status.

## Prerequisites

- Supabase, the API and the web app are running ([tutorial](../tutorials/first-inquiry.md)).
- Your account has admin rights. In the local environment, run this once in Studio's
  **SQL Editor** (<http://127.0.0.1:54323>):

```sql
update public.users set role = 'admin' where email = 'your_email@example.com';
```

## Steps

1. Open <http://localhost:3000/admin/products>.
2. In the status filter, select **Ноорог** (Draft).
3. On the row of the product you want to publish, click **Нийтлэх** (Publish).
4. If a confirmation dialog appears, confirm.

## Verify

Call the public API with the product's slug:

```bash
curl -i http://localhost:3001/api/v1/products/replace_with_product_slug
```

If you get `200 OK` and a `data` object in the body, the product should appear in the
catalog. If you still get `404`, check the slug again in the admin table.
