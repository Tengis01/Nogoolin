# Proposal

## Why
The current home mounts HeroIntro above a catalog placeholder. The owner chose R4.9.1 for the real frontend, excluding intro. Its single-file prototype scored 31/33/33 on mobile; transferring that document to Next would preserve the problem.

## What Changes
- Build the existing public routes as modular server-rendered pages with a static Хоймор hero, shared navigation, categories, catalog, details, FAQ and Танин мэдэхүй.
- Preserve public API reads and guest inquiries. Remove customer accounts and saved items from web (D-16, D-35). Test the web in CI without enabling deployment.
- Optimize media, fonts and JS, then measure populated production routes on mobile and desktop.

## Capabilities
### New Capabilities
- `storefront-browsing`: browse, search, inspect and understand the public catalog without an intro gate.

### Modified Capabilities
None.

## Impact
Scope: apps/web public routes, assets, components and tests. No admin redesign, native app, deployments, schema changes, real orders, SMS, or delivery. Preserve intro sources for later. Contacts and choice data remain unconfirmed; do not invent them. D-30 does not authorize removing FR-INQ-100. No production result is claimed here.
