# R5.1 verification — 2026-12-26

PR #38, `feat/public-storefront-r5`. Local checks run Dec 25; archived reports rechecked Dec 26, no new performance run. Comparison with R4.9.1: static jade hero instead of an intro, white product surfaces, category row and direct guide reading retained. Real API-shaped fixtures replace embedded prototype data. No synthetic checkout or customer account actions. This is not pixel parity or owner sign-off.

- 18 web units, one running-server smoke, lint/type-check (both tsc) and production build passed. Playwright at 320/360/390/768/901/1440 px: no reported overflow or page errors; doubled type at 320, reduced motion, query/back, failed data and retry, gallery fallback, guide keyboard/swipe/FAQ, guest form access. Intentional `/products/unpublished` 404 explains console error. Removed `/signup`, `/profile`, `/wishlist` returned 404; `/admin` redirected to login. Scoped detector returned no findings. No authenticated session, live DB, order or real device verification.
- Initial-load work: exclude intro/Three.js, subset fonts and resize store images; separate navigation interactions from server-rendered content. Do not attribute score differences to a single change. On home-mobile sample 1 the LCP element was the optimized tara.webp hero. Script evaluation (527 ms) and style/layout (417 ms) led main-thread work; not proof of a particular blocking script. Home-mobile median transfer 419242 bytes.

## Local Lighthouse, post-D-16

Next 15.5.20 production build, Node 26.9.0, Lighthouse 13.9.1, Chrome for Testing 155.0.8059.12, Playwright 1.64.0-alpha-1790635538000. Dirty `18d82b87f1c621da834abeb7d101e87b660bacae`, stable snapshot during collection, before web commit `dc17fd0`. R4.9.1 seed served separately on loopback, including featured filter/limit. Routes `/`, `/products`, `/products/nogoon-dari-ekh`. Mobile 412×823 DPR 1.75, 150 ms RTT, 1638.4 Kbps, 4× CPU; desktop 1350×940 DPR 1, 40 ms, 10240 Kbps, 1×. Simulated; excluded sample 0, then five fresh Chrome storage samples per group. Server and optimizer caches may be warm. All 36 JSON reports passed HTTP audit and showed a populated fixture image HTTP 200. Not field INP.

Median [min–max], rounded. Accessibility, Best Practices and SEO each 100 [100–100] for every group.

| Route/preset | Performance | LCP ms | CLS | TBT ms |
|---|---|---|---|---|
| Home mobile | 93 [91–94] | 1439 [1435–1441] | .00431 [.00431–.00431] | **308.5 [277–377]** |
| Home desktop | 100 [100–100] | 329 [327–335] | .00626 [.00599–.00626] | 5 [.5–12.5] |
| Catalog mobile | 99 [98–99] | 1660 [1659–2161] | .00015 [.00015–.00019] | 90.5 [78.5–102] |
| Catalog desktop | 100 [100–100] | 453 [370–481] | .00024 [.00024–.00109] | 1.5 [0–7] |
| Detail mobile | 97 [94–98] | 2261 [2113–2264] | .00047 [.00038–.00047] | 124.83 [98–242.41] |
| Detail desktop | 100 [100–100] | 471 [468–476] | .00161 [.00116–.00161] | 6 [2–11] |

**Miss:** Home mobile exceeded the 200 ms median TBT target in every measured sample. All other medians met Performance ≥90, LCP ≤2500 ms, CLS ≤0.1 and TBT ≤200 ms. Measurement complete does not mean the performance target passed. Profile long tasks before further changes; repeat that group after a fix.

Local evidence under `~/.local/share/nogoolin-proto/ui-review/NG-R5.1-Lighthouse/`: baseline `baseline/20261225T040813.097845Z/`, post-D-16 `final/20261225T091415.361895Z/` (summary.md, manifest.json, preflight.json, individual reports). Do not rely on temporary scratch scripts surviving.
