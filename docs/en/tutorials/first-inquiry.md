---
lang: en
translation_of: docs/mn/tutorials/first-inquiry.md
source_commit: 21a6d7d5c3a39a913360af4ba6c07dc45095eccb
translation_tier: raw
title: "Send your first inquiry"
type: tutorial
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-26
next_review: 2027-01-09
---

**Language:** [Монгол](../../mn/tutorials/first-inquiry.md) · English — tier **raw** ([translation guide](../../translation-guide.md)).

Send a test question about a product from your local storefront. This creates an inquiry, not an order. No customer sign-in or SMS code is required.

## Prepare the local environment

From a checkout of this version of Nogoolin, use Node.js 20+, pnpm 9.15.0 and running Docker. From the repository root:

```bash
pnpm install --frozen-lockfile
pnpm exec supabase start
```

Set `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY` in the API process environment using the local Supabase URL and keys. Keep the service-role key server-only. Run `pnpm dev:api` from the root. Check `curl -fsS http://localhost:3001/api/v1/health` for `"status":"ok"`; this confirms that the API process is listening, not that the database is healthy.

For the web app, set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in `apps/web/.env.local` using the same local URL and anon key. Leave `NEXT_PUBLIC_API_URL` unset to use the local API default. Run `pnpm dev:web` from the root in a separate terminal. Never put the service-role key in the web configuration or commit keys.

## Send a question

1. Open <http://localhost:3000/products> in a signed-out browser. If the catalog is empty, ask the local admin to add and [publish a test product](../how-to/publish-product.md).
2. Open the product and click **Хүсэлт илгээх** (Send inquiry).
3. Enter a test name of at least two characters, an eight-digit test phone number such as `99112233`, and a message such as `Туршилтын хүсэлт`.
4. Click **Хүсэлт илгээх**. Look for **Хүсэлт илгээгдлээ** (Inquiry sent) and the displayed reference number.

In local Supabase Studio (<http://127.0.0.1:54323>), open **Table Editor → inquiries** and check that your test row has `status = new` and the selected `product_id`. The displayed reference number is not the database UUID.

## Send a general inquiry through the API

To test without the web app or a product, run:

```bash
curl -i http://localhost:3001/api/v1/inquiries \
  -H 'Content-Type: application/json' \
  -d '{"customer_name":"Тест хэрэглэгч","phone":"99112233","message":"Туршилтын хүсэлт"}'
```

Expect `201 Created`, with `data.id` and `data.status: "new"`. The default limit is three submissions per IP per hour; exceeding it returns `429 RATE_LIMIT_EXCEEDED`. See the [API reference](../reference/public-api.md#post-inquiries) or [handle the test inquiry in the admin inbox](../how-to/handle-inquiry.md).