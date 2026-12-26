# Tasks

## 1. Public shell and home
- [x] 1.1 Add scoped public tokens, font subsets, responsive assets and favicon; verify Mongolian glyphs, transparent cutouts and 200 responses with browser checks.
- [x] 1.2 Compose static hero, category row and featured sections from server data with shared navigation and footer. Test first visit without canvas, intro requests or blocking overlay, including navigation with failed data.

## 2. Browse and read
- [x] 2.1 Split catalog query state, toolbar, grid, cards and pagination into typed modules. Test category plus search, percent input, back navigation, loading, empty, failure and retry.
- [x] 2.2 Compose product gallery, information and actions; test valid slug metadata, absent photos, unpublished item, guest inquiry access and removal of public account and wishlist flows without synthetic checkout.
- [x] 2.4 Check featured selection (0/3/10), catalog access and FAQ without fixed order or delivery claims.
- [x] 2.5 Separate web unit and running-server smoke tests and wire both into PR checks.
- [x] 2.3 Add FAQ and /learn using existing Mongolian reference content. Test keyboard, dismissal, mobile swipe and direct question navigation.

## 3. Integrated verification
- [x] 3.1 Run web type-check, lint and production build; exercise public flows at 320, 360, 390, 768, 901 and 1440px with Playwright, including enlarged text, reduced motion, console errors and admin/auth navigation regressions. Compare with R4.9.1 and run the scoped UI detector.
- [x] 3.2 Verify populated home/list/detail responses on next start. Collect baseline Lighthouse traces for mobile and desktop, identifying actual LCP, transfer and blocking bottlenecks.
- [x] 3.3 Optimize measured bottlenecks, repeat checks and publish local lab evidence: one warm-up plus five cold samples per route/preset, median and range for all scores, LCP/CLS/TBT, versions, viewport, DPR, seed, revision and local changes. Record misses against 90/2500ms/0.1/200ms; never mark an error-page or failed target as a pass.

[Verification](verification.md): measurement complete; mobile home TBT **failed** the 200 ms target. Do not report a full performance pass.
