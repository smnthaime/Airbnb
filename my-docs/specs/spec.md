# Spec: Airbnb UI Kit Website

## User stories

### Story 1 — Search for stays (Priority: P1)

As a traveler, I want to search for stays by location so that I can find places to book.

Why P1: Core functionality — without search, users cannot find stays.

Acceptance scenarios:

1. Given the Home page is loaded, When I type a place in the "Where" field and click the search button, Then only stay cards matching that place are shown.
2. Given the Home page is loaded, When I type a place that matches no stays, Then "No stays found." is shown.

### Story 2 — View stay details (Priority: P1)

As a traveler, I want to view a listing's photos, details, and price so that I can decide whether to book it.

Why P1: Users need full information before booking.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When I view the page, Then I see photos, summary, highlights, bedrooms, and a reservation card with price breakdown.

### Story 3 — Reserve a stay (Priority: P1)

As a traveler, I want to reserve a stay from the listing page so that I can book my accommodation.

Why P1: The main conversion action of the site.

Acceptance scenarios:

1. Given I am on the Listing Detail page, When I click "Reserve", Then I go to the booking page (/booking).

### Story 4 — Browse stay categories (Priority: P2)

As a traveler, I want to filter stays by category (Hotels, Motel, Guesthouse, Resort) so that I can narrow my search.

Why P2: Helpful but not essential — search by location works without it.

Acceptance scenarios:

1. Given I am on the Home page, When I click a chip (e.g., "Hotels"), Then that chip becomes selected. The cards don't change.

### Story 5 — View inspiration destinations (Priority: P2)

As a traveler, I want to browse popular destinations so that I can get ideas for future trips.

Why P2: Discovery feature, not required for booking.

Acceptance scenarios:

1. Given I am on the Home page, When I view the Inspiration section, Then I see place links organized in columns under the "Popular" tab.

## Edge cases

- No stays match the search query → show "No stays found."
- Reservation card shows crossed-out original price when discount applies (e.g., "$500" crossed out, "$440" shown)
- Heart icon on stay cards and listing page toggles full/empty but is not saved after reload

## Functional requirements

- FR-001: The site MUST display stay cards with place, area, dates, price, and rating
- FR-002: Users MUST be able to search stays by typing a location
- FR-003: The site MUST show a reservation card with price breakdown on the listing page
- FR-004: Users MUST be able to toggle heart icons on stay cards and listing pages
- FR-005: The site MUST show category chips that can be selected (visual only, no filtering)
- FR-006: The site MUST display inspiration destination links organized by tabs

## Key entities

- Stay card: place, area, dates, price per night, rating, picture, heart icon, picture dots
- Reservation card: stay name, status (e.g., "CANCELED"), reservation code, picture
- Listing: title, photos (5), summary (location, guests, bedrooms, beds, bathrooms), highlights (5 rows), about text, bedrooms (2), price breakdown
- Inspiration place: place name, rental type (e.g., "Apartment rentals")

## Success criteria

- SC-001: Users can search for stays by location and see matching results
- SC-002: Users can view full listing details including photos, price, and reservation card
- SC-003: Users can click "Reserve" to proceed to booking

## Clarifications

### Session 2026-12-09

- Q: Which Figma file to use? → A: Use current Figma file (dvJLozynMkgs51Xpwgbwig - Airbnb-UI-Kit--Community) (chosen in chat)
- Q: How to handle missing images? → A: Proceed without images, use placeholder areas (chosen in chat)
- Q: Should I build the booking page? → A: Skip booking page, /booking link goes nowhere (chosen in chat)
