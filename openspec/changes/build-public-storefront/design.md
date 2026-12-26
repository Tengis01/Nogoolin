# Design

## Context
See proposal.md. Next 15 App Router already has public server fetchers, list and detail pages, a client gallery, account navigation and wishlist. R4.9.1 is a visual reference, not source to embed. The user excludes intro from this iteration, not permanently from the product.

## Goals / Non-Goals
Keep route files as composition and metadata boundaries. Avoid parallel stores, new dependencies, prototype-only controls, global restyling of admin/auth, and changes to API contracts.

## Decisions
- Reuse `src/lib/api/public.ts` and shared Product/Category types. Map to narrow typed view props in `src/lib/storefront/` only where presentation differs. Retain no-store list and existing detail caching. Fetch independent data concurrently rather than waterfall client requests.
- Compose `app/page.tsx`, `app/products/(list)` and `app/products/[slug]` with existing `components/public` primitives. Separate home hero/category/featured sections, catalog toolbar/card/pagination, detail gallery/guidance, navigation and FAQ by responsibility. Use `/learn` for direct reading with a desktop index and accessible mobile drawer. Keep server content outside client controls; avoid a monolithic client root.
- Preserve R4.9.1 white surfaces, dark jade action and cream text, gold-brown price, Noto Serif/Sans and rounded icons. Scope token corrections to public pages: existing globals use legacy green. Preserve single-row chips and allow grid reflow at large type. No intro import, hidden canvas or 3D preload; leave intro sources untouched.
- Serve correctly sized transparent WebP/AVIF images, separate local licensed WOFF2 subsets covering Mongolian including Ө Ү and ₮, fixed aspect ratios, responsive sizes, only actual LCP image prioritized. Avoid inline base64 and unneeded font weights. Provide favicon, distinct metadata and keep sitemap/robots compatible.
- Use the existing products endpoint with `is_featured=true&limit=4`, independent of catalog pagination. Never substitute ordinary inventory. Use fixtures only for isolated tests. Keep guest inquiries and remove customer account controls. Do not promise delivery terms, activate checkout or simulate orders.

## Risks / Trade-offs
- Shared navigation and tokens → check admin login, guest inquiry and absence of customer account routes and actions.
- Fast empty responses distort lab scores → assert meaningful content and decoded photos before measurements. Label fixture vs API, record missing production evidence; no special Lighthouse rendering.
- Rendered API content differs from prototype → compare hierarchy and interaction on identical data where possible; retain missing-photo states.

## Migration Plan
Apply locally in route slices. Verify existing links and build after each slice. Roll back only affected route/component imports and assets from the reviewed diff if needed. No deployment or DB migration.
