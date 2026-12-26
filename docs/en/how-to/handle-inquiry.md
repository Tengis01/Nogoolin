---
lang: en
translation_of: docs/mn/how-to/handle-inquiry.md
source_commit: 21a6d7d5c3a39a913360af4ba6c07dc45095eccb
translation_tier: raw
title: "Handle and close a new inquiry"
type: how-to
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-26
next_review: 2027-01-09
---

**Language:** [Монгол](../../mn/how-to/handle-inquiry.md) · English — tier **raw** ([translation guide](../../translation-guide.md)).

## When to use this

Use this guide when a customer sends an inquiry from a product page and a row with the
status **Шинэ** (New) appears in the admin **Хүсэлтүүд** (Inquiries) section. The goal
is to contact the customer and close the inquiry.

## Prerequisites

- Sign in with a provisioned [admin account](publish-product.md#prerequisites).
- At least one inquiry exists. Use the [tutorial](../tutorials/first-inquiry.md) to create a test inquiry.

## Steps

1. Open <http://localhost:3000/admin/inquiries>.
2. In the status filter, select **Шинэ** (New).
3. The phone number is in the row. Click **Дэлгэрэнгүй** (Details) to read the message.
4. Contact the customer, then click **Холбогдсон** (Contacted). Do not call a test number.
5. When the issue is resolved, find the row under **Холбогдсон** and click **Хаах** (Close).

If you closed an inquiry by mistake, **Дахин нээх** (Reopen) returns it to the
**Холбогдсон** (Contacted) status.

## Verify

Set the status filter to **Хаагдсан** (Closed). If the inquiry you closed appears in this
list and no longer appears under the **Шинэ** (New) filter, you are done.
