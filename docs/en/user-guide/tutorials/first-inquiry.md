---
lang: en
translation_of: docs/user-guide/tutorials/first-inquiry.md
source_commit: 912f930763edb0184f62a38591f01102feab96ef
translation_status: revision-pending
title: "Send your first inquiry: the planned Nogoolin flow"
type: tutorial
status: planned
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-07
next_review: 2026-12-21
---

**Language:** [Монгол](../../../user-guide/tutorials/first-inquiry.md) · English — translation of the Mongolian source at `912f930`; revision by a second person is pending ([translation guide](../../../translation-guide.md)).

> **Planned flow.** Nogoolin does not yet have a flow that works fully from start to
> finish. This page is based on [UC-G-007](https://github.com/Tengis01/Nogoolin/blob/56b7c4eab4f5be154e70b091b5e1ed885057db81/docs/phase-0/03-use-cases.md#uc-g-007--submit-product-inquiry),
> the README and the code structure at commit `56b7c4e`, and describes what a new user
> should do once the flow is complete. The commands have not been run from start to
> finish on this version.

By the end of this tutorial, the Nogoolin API runs on your computer and the local
database contains one inquiry (a request to buy) with the status `new`.
There are 8 steps.

## Prerequisites

Check all of the following before you start.

| Requirement | Version | Check command |
|---|---|---|
| Git | any | `git --version` |
| Node.js | 20 or later | `node --version` |
| pnpm | 9.x (`packageManager: pnpm@9.15.0`) | `pnpm --version` |
| Docker | running, and your user has access | `docker info --format '{{.ServerVersion}}'` |
| curl | any | `curl --version` |

Ports `3001` and `54321`–`54324` must also be free. If `docker info` replies
`permission denied`, set up your access to Docker first.

## Steps

### 1. Get the code and switch to the described version

```bash
git clone https://github.com/Tengis01/Nogoolin.git
cd Nogoolin
git checkout 56b7c4eab4f5be154e70b091b5e1ed885057db81
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Start local Supabase

```bash
pnpm exec supabase start
```

This command starts Postgres, Auth, Storage and Studio on Docker and runs the
migrations in `supabase/migrations/`. At the end it prints the `anon key` and the
`service_role key`.

### 4. Create the environment file

```bash
cp .env.example .env
```

Open `.env` and copy two values from the output of step 3:

```bash
SUPABASE_ANON_KEY=replace_with_anon_key_from_step_3
SUPABASE_SERVICE_ROLE_KEY=replace_with_service_role_key_from_step_3
```

`SUPABASE_SERVICE_ROLE_KEY` is a server-only key that bypasses RLS. Do not commit
`.env` to Git.

### 5. Start the API

The API does not read `.env` by itself, so load it into the shell first:

```bash
set -a && source .env && set +a
pnpm dev:api
```

If the configuration is incomplete, the API should stop with
`Invalid environment configuration — ...` and name the missing variable.

### 6. Check that the API is alive

Open a new terminal:

```bash
curl -s http://localhost:3001/api/v1/health
```

Expected response: `{"status":"ok", ...}`.

### 7. Send your first inquiry

```bash
curl -i -X POST http://localhost:3001/api/v1/inquiries \
  -H 'Content-Type: application/json' \
  -d '{"customer_name":"Тест хэрэглэгч","phone":"99112233","message":"Ногоон Дарь эх байгаа юу?"}'
```

The expected response is `201 Created`, and the body contains `"status":"new"` and a
new `id`. As planned, one IP address can send at most 3 inquiries per hour; above that
you get `429 RATE_LIMIT_EXCEEDED`.

### 8. See the result in the database

Open <http://127.0.0.1:54323> (Supabase Studio) in a browser and select the
**Table Editor → inquiries** table. You should see a row with the `id` from step 7 and
`status = new`.

## What you did

In the planned flow, you start Nogoolin's backend (Postgres, Auth, API) locally and
create an inquiry as a guest. This row is the starting point for the next how-to guides.

## Next steps

- [Handle and close a new inquiry](../how-to/handle-inquiry.md)
- [Publish a product to the catalog](../how-to/publish-product.md)
- [Public API reference](../../api/public-api.md#post-inquiries)
