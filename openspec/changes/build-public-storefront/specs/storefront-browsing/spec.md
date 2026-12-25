# Storefront browsing

## Purpose
Let guests discover published Nogoolin products and read Mongolian guidance without waiting for an animated introduction.

## ADDED Requirements

### Requirement: Direct entry
The storefront SHALL render the static jade hero, catalog entry and single-row categories without a blocking intro or 3D downloads.

#### Scenario: First visit
- **WHEN** a guest opens the home page in a fresh browser
- **THEN** catalog navigation is immediately available without dismissing anything and no intro scene is requested

#### Scenario: Featured selection
- **WHEN** the catalog contains zero, three or ten published featured products
- **THEN** the storefront SHALL show no featured section, three cards or four cards respectively, keeping the catalog link in every case

### Requirement: Catalog navigation
The catalog SHALL support shareable category, search and pagination state and distinguish empty results from unavailable data.

#### Scenario: Restore results
- **WHEN** a shopper opens a product from filtered results and returns
- **THEN** the search, category and page are preserved

#### Scenario: No match
- **WHEN** a query including a literal percent sign has no results
- **THEN** a Mongolian empty state offers to clear filters without a crash

#### Scenario: Service failure
- **WHEN** the catalog request fails
- **THEN** an error with a retry action replaces the results rather than sample inventory

### Requirement: Product information
The storefront SHALL show only published details, with product-specific metadata, photos, available guidance and guest inquiries. Sign-in SHALL be admin-only, without customer registration, profiles or saved items on the web.

#### Scenario: Published item
- **WHEN** a guest opens a valid product URL
- **THEN** the title, price, accessible gallery and guidance correspond to the requested item without a simulated order confirmation

#### Scenario: Unpublished product
- **WHEN** the product service returns not found
- **THEN** the guest sees a not-found state and a link back to the catalog

### Requirement: Reading and accessibility
The storefront SHALL keep shopping FAQ separate from Танин мэдэхүй and support keyboard, touch and reduced motion with white content surfaces.

#### Scenario: Narrow screen
- **WHEN** a reader enters the guide on mobile
- **THEN** the first answer is visible and the question list opens by button or right swipe, with focus restored on dismissal

#### Scenario: Enlarged catalog text
- **WHEN** a visitor doubles product text at 320px
- **THEN** prices, stock and controls remain readable without overlap or page overflow

### Requirement: Performance baseline
The populated home, catalog and detail pages SHALL each target a median Lighthouse Performance of at least 90 on mobile and desktop, LCP at most 2500 ms, CLS at most 0.1 and lab TBT at most 200 ms.

#### Scenario: Production measurement
- **WHEN** each route and preset has one excluded warm-up and five cold samples
- **THEN** the report records median, minimum, maximum, environment, data source and any missed targets, excluding error pages from success claims
