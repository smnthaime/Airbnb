# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-
- Mood words: clean, warm, travel-friendly

### Token intent

- Main action: Primary buttons use the Airbnb red/pink gradient for the main call-to-action (Reserve, Search)
- Text: Dark text (#222) for headings and body, secondary gray (#717171) for supporting text
- Notes from the documents: Typography uses SF Pro font family with sizes from 10pt (Micro Text) to 22pt (Header). Colors imported from Figma include Primary 01/02, Neutral 01-08, Shade 01/02, Accent, Error, Link, Discounts.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Button | Search button, Reserve button, Show more buttons | FR-002, FR-003 |
| Card | Stay cards, Reservation cards, Bedroom cards | FR-001, FR-003 |
| Chip | Category chips (Hotels, Motel, Guesthouse, Resort) | FR-005 |
| Tabs | Service tabs (All, Homes, Hotels…), Inspiration tabs | FR-005, FR-006 |
| Link | Footer links, "Become a Host", place links | FR-006 |
| IconButton | Globe button, menu button, heart icon, share icon | FR-004 |
| TextInput | "Where" search field | FR-002 |
| Text | All headings, labels, body copy | All stories |
| Typography | Foundation showcase | — |
| Accordion | FAQ sections (if added later) | — |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Home | Search bar, reservations, stays in Seoul, inspiration | Story 1, 4, 5 / FR-001, FR-002, FR-005, FR-006 |
| ListingDetail | /listing | Listing Detail | One stay with photos, details, bedrooms, reservation card | Story 2, 3 / FR-001, FR-003, FR-004 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, IconButton | "Become a Host" |
| Hero | Text, Tabs, TextInput, Button | "Start Your Trip with Airbnb", tabs: "All", "Homes", "Hotels", "Experience", "Services", fields: "Where" / "Search destinations", "Check-in" / "Add dates", "Check-out" / "Add dates", "Who" / "Add guests" |
| Your reservations | Card | "Your reservation", "CANCELED", "Reservation code: XMPQKAPZ6D", "tiny house, tiny farm" |
| Stay in Seoul | Text, Chip, Card | "Stay in Seoul", chips: "Hotels", "Motel", "Guesthouse", "Resort", stay: "Groveland, California · Yosemite National Park · Oct 23 - 28 · $289 night · 4.91" |
| Inspiration | Text, Tabs, Link, Button | "Inspiration for future getaways", tabs: "Popular", "Arts & culture", "Beach", "Mountains", "Outdoors", "Things to do", "Travel tips & inspiration", "Airbnb-friendly apartments", 17 place links, "Show more" |
| Footer | Link, Text | "Support", "Hosting", "Airbnb" columns, "© 2026 Airbnb, Inc.", "Privacy", "Terms", "Your Privacy Choices", "English (US)", "₩ KRW" |

#### ListingDetail (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, IconButton | "Become a Host", search pill: "Anywhere", "Any week", "Add guests" |
| Title row | Text, Button | "서면/전포역5분/최대8인/프라이빗독채/계단없음/조용한숙소/사잇길", "공유하기", "저장" |
| Photos | Card | "사진 모두 보기" |
| Summary | Text | "Entire home in Gangneung-si, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms" |
| Guest favourite | Text, Badge | "Guest favourite", "One of the most loved homes on Airbnb, according to guests", "4.98", "487 Reviews" |
| Highlights | Text, Link | 5 highlight rows, "Learn more about summaries" |
| Translation notice | Text, Link | "Some info has been automatically translated.", "Show original" |
| About this place | Text, Button | "This is' stay 2572…", "Show more" |
| Where you'll sleep | Text, Card | "Where you'll sleep", "Bedroom 1 · 1 queen bed", "Bedroom 2 · 1 queen bed" |
| Reservation card | Text, Button, Link | "$500" (crossed out), "$440 night", "4.99", "337 reviews", "CHECK-IN", "CHECKOUT", "GUESTS", "Reserve", "You won't be charged yet", "Total before taxes $2,400", "리스팅 신고하기" |
| Inspiration | Text, Tabs, Link, Button | Same as Home page |
| Footer | Link, Text | Same as Home page |

### Data and actions

- All data is demo/placeholder — no real API calls
- Search button filters stay cards by typed location text (client-side only)
- Heart icons toggle visually but are not persisted
- "Reserve" button navigates to /booking (page not built yet)
- Category chips and tabs change selected state visually only
