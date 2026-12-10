---
status: archived
cadence: frozen
lang: en
translation_of: docs/requirements/requirements.md
source_commit: d25820af9ed2e6fd8ec58ed40ae3083082e37e8b
translation_tier: raw
---

# Five testable requirements

> **Archived (frozen).** This document is a historical source and is not updated. Current source: [SRS v2](srs-v2.md).

**Nogoolin · M2 / US-2.2 · Tengis · 2026-09-15 · v0.1 / draft**

FR are functional requirements; NFR are quality/constraint requirements. The IDs below are the IDs of this new set; they do not replace the long Phase 0 IDs. The course notation is used: `must` = mandatory, `shall` = mandatory within the applicable scope, `may` = optional. All five here are `must`. Owner: **Tengis**. Source interview: **not conducted**; the sources are repo files and my own analysis. Pass/fail are planned criteria; the tests were not run as part of this work.

## FR-01

**Store an inquiry · Priority: must · Verification: Test (T-01)**

When a guest or a logged-in user submits an inquiry with a valid name, phone, optional message and product ID, the system **must** store one new inquiry and return a confirmation with `201`, a unique ID and `status=new`.

**T-01:** prepare a published product in the local database and an IP that has not reached the rate limit. Send `POST /api/v1/inquiries` with the name `Тэнгис`, the test phone `99112233`, an optional message and the product ID. Pass if, for both the guest and the customer condition, the result is 201, one row added, status=new, customer_id=null for the guest and the customer's own ID for the customer. With a 1-character name or phone `abc`: 400, no row added; with a well-formed UUID of a non-existent product: 404, no row added. Fail if any expectation does not match. The full phone format is in the [shared schema](../../packages/validation-schemas/src/common.ts).

**Source:** [Phase 0 FR-INQ-001…003](../phase-0/02-requirements.md), [inquiry schema](../../packages/validation-schemas/src/inquiry.schema.ts), [controller](../../backend/api/src/controllers/inquiry.controller.ts). No email field is included; message is optional in the API. **Status:** implementation and test sources exist; evidence of a new run is pending.

## FR-02

**Store wishlist state · Priority: must · Verification: Test (T-02)**

When a logged-in user saves a published product, views their list or removes it, the system **must** keep a state with at most one saved record per user-product pair.

**T-02:** when user A adds product P twice with `POST /api/v1/cart`, each request returns 201, and P appears exactly once in `GET /api/v1/cart`. After reloading the page, P is still saved. Pass if calling `DELETE /api/v1/cart/P` twice returns 204 both times and P is absent in the following GET. A guest request returns 401; a request to add a draft/non-existent product returns 404. Fail if any expectation does not match. This is a wishlist and contains no quantity, total price or checkout.

**Source:** [cart controller](../../backend/api/src/controllers/cart.controller.ts), [cart repository](../../backend/api/src/repositories/supabase/cart.repository.ts), [wishlist page](../../apps/web/src/app/wishlist/page.tsx), [20260726120000 migration](../../supabase/migrations/20260726120000_inquiry_customer_and_cart.sql). **Status:** implementation and test sources exist; runtime pending. Phase 0 had no standalone FR for the wishlist; it was reconstructed from the current code.

## NFR-01

**Isolate users' data · Priority: must · Verification: Inspection (I-01)**

When the wishlist and inquiry history are read/changed with Customer A's session, the system **must** ensure that another customer B's private rows are not included in the response and are not changed; a guest gets 401 for these protected actions. Only an authenticated admin can reach the admin inbox.

**I-01:** check the controller → service → repository and RLS of the protected cart GET/POST/DELETE, inquiry mine GET, and admin inquiry GET/PATCH. Pass if it is shown for every route that the owner ID comes from the authenticated session, not from the user's body/query; that cart is filtered by `user_id` and inquiry by `customer_id`; that insert assigns the session's ID; and that RLS and the admin role guard exist. Fail if one protected route has no ownership/role check. Do not blindly require a `user_id` filter for the public catalog or guest inquiry create.

**Supporting test:** create two customers A/B and check that B's ID never appears in A's response, that B's saved product stays when A removes one, and that a customer gets 403 for the admin inbox. **Source:** [security §9](../phase-0/08-security.md#9-idor-prevention), [P-NG-01 / W1 link](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem2/wiki/persona-and-pivot.md), the two repositories and the migration above. **Status:** the static path was checked; the full I-01 checklist and two-customer runtime evidence are pending.

## NFR-02

**Reach the catalog without assets · Priority: must · Verification: Test (T-03)**

When the home page 3D asset is not configured, the system **must** show a placeholder, and when WebGL is unavailable or reduced-motion is active, it **must** show a static hero, keeping the catalog reachable for the user.

**T-03:** in a browser at desktop 1440×900 and mobile size 390×844, clear sessionStorage and check each of the following: (a) GLB URL not configured — the placeholder is shown; (b) WebGL unavailable — static hero; (c) reduced-motion — the animated intro is skipped. When the intro is shown, skip appears within 1 second of navigation start and clicking it goes to the home state. Pass if in every condition `/products` opens through the product link and the list is shown; fail on a blank screen, locked scroll or unreachable catalog. Record the browser/version, local build and measured time. Recovery from a wrong URL/404 asset is a separate gap and is not considered a confirmed implementation of this requirement.

**Source:** [WF-INTRO-03/05/06/07](../phase-0/07-uiux-wireframes.md), [hero-intro](../../apps/web/src/components/intro/hero-intro.tsx), [deity](../../apps/web/src/components/intro/deity.tsx), [P-NG-02](https://gitlab.com/Tengis01/icsi438-nogoolin/-/blob/main/sem2/wiki/persona-and-pivot.md). **Status:** code exists; new browser evidence pending.

## NFR-03

**Test gate before deploy · Priority: must · Verification: Inspection (I-02)**

The system **must** ensure that the API production deploy starts only when the required integration tests of that commit have actually run and finished successfully, and the production container build has succeeded. Each of these conditions blocks the deploy: a test fails, all integration tests are skipped, or the Docker build fails.

**I-02:** check the CI configuration, test entry point, job dependencies and the CI logs of three negative cases. Pass if for each of test fail / DB unavailable or all-skipped / Docker build fail the deploy job is skipped or blocked, and in the successful case the deploy becomes eligible only after both checks. This review does not require running a production deploy. Also check whether paths that bypass CI, such as auto-deploy, are closed in Phase 6.

**Source:** [NFR-MAIN-005/006](../phase-0/02-requirements.md), [deployment §8.4](../phase-0/09-deployment.md), [api workflow](../../.github/workflows/api-deploy.yml), [test skip branch](../../backend/api/tests/inquiry-cart.integration.test.ts), [Dockerfile](../../backend/api/Dockerfile). **Status: gap / planned (W09).** The `lint-and-test → docker-build → deploy` chain exists, but the tests skip when there is no DB, and the workflow does not start local Supabase. Therefore the gate is not considered fully implemented. The web workflow has no test command; this NFR applies to the API, and extending it to web is a next requirement.
