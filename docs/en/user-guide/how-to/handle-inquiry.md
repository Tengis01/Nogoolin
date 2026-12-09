---
lang: en
translation_of: docs/user-guide/how-to/handle-inquiry.md
source_commit: 912f930763edb0184f62a38591f01102feab96ef
translation_status: revision-pending
title: "Handle and close a new inquiry"
type: how-to
status: planned
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-07
next_review: 2026-12-21
---

**Language:** [Монгол](../../../user-guide/how-to/handle-inquiry.md) · English — translation of the Mongolian source at `912f930`; revision by a second person is pending ([translation guide](../../../translation-guide.md)).

> **Planned flow.** There is no fully working flow yet. This guide is based on
> [UC-ADM-009](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/docs/phase-0/03-use-cases.md#uc-adm-009--view-inquiry-list) and
> [UC-ADM-010](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/docs/phase-0/03-use-cases.md#uc-adm-010--update-inquiry-status).

## When to use this

Use this guide when a customer sends an inquiry from a product page and a row with the
status **Шинэ** (New) appears in the admin **Хүсэлтүүд** (Inquiries) section. The goal
is to contact the customer and close the inquiry.

## Prerequisites

- You are logged in with an account that has admin rights (see the SQL line in
  [Publish a product](publish-product.md)).
- At least one inquiry exists. To create one for testing, repeat step 7 of the
  [tutorial](../tutorials/first-inquiry.md).

## Steps

1. Open <http://localhost:3000/admin/inquiries>.
2. In the status filter, select **Шинэ** (New).
3. Click **Дэлгэрэнгүй** (Details) to read the customer's phone number and message.
4. Call the customer, then click **Холбогдсон** (Contacted).
5. When the issue is resolved, click **Хаах** (Close) on that row.

If you closed an inquiry by mistake, **Дахин нээх** (Reopen) returns it to the
**Холбогдсон** (Contacted) status.

## Verify

Set the status filter to **Хаагдсан** (Closed). If the inquiry you closed appears in this
list and no longer appears under the **Шинэ** (New) filter, you are done.
