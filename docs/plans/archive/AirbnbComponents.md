---
kind: component
components: [Card, Callout, Checkbox, Chip, Dropdown, TextInput, Textarea]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=232-1780
facts_complete: true
open_questions: 0
---

# Airbnb UI Kit Components Plan

> 6 Figma section nodes from the Airbnb UI Kit. Each section contains multiple component instances.
> Existing starter components (Card, Checkbox, Tag, Dropdown, TextInput, Textarea) will be updated to match the Figma designs.
> Callout is a new component.

## 1. Request and Applied Rules

- Requested task: Implement 6 Figma designs from the Airbnb UI Kit and update Storybook
- Read common rules: `docs/ai-component-workflow.md` v1 / R01~R09
- Read spec: `docs/ai-design-system-spec.md` v1.1
- Figma file: Airbnb UI Kit (Community) · dvJLozynMkgs51Xpwgbwig
- Nodes: 232:1780 (Cards), 235:2642 (Callouts), 232:2608 (Checkboxes), 234:2569 (Chips), 233:1944 (Drop Down), 234:1624 (Inputs)
- Target code: Existing starter components in `src/components/`

## 2. Component Roles and AI Interpretation

| Item | Confirmed Facts | AI Interpretation | User Confirmation |
|---|---|---|---|
| Card role | Figma: "A card displays information and actions on a single topic" | Show stay listing info (location, dates, price, rating) with image | Pending |
| Callout role | Figma: "A callout highlights or emphasizes specific information" | Show reservation status or property highlights | Pending |
| Checkbox role | Figma: "A checkbox allows the user to select or deselect options" | Standard checkbox with optional label and subtext | Pending |
| Chip role | Figma: "A chip represents a small, manageable piece of information" | Filter/category selector or map price tag | Pending |
| Dropdown role | Figma: "A dropdown displays a list of options as a menu when clicked" | Select one option from a list | Pending |
| Input role | Figma: "An input allows users to enter or select data" | Text input with optional label, helper text, icon | Pending |

## 3. Existing Components and Change Scope

- **Card** (`src/components/Card/`): Exists as basic wrapper. Needs full redesign with image, heart, info, rating, pagination.
- **Checkbox** (`src/components/Checkbox/`): Exists with indeterminate/invalid/label. Needs visual update (border color, radius) + subtext support.
- **Tag** (`src/components/Tag/`): Exists with tone/size/dismissible. Figma "Chips" are simpler — rounded pills. May need new Chip component or update Tag.
- **Dropdown** (`src/components/Dropdown/`): Exists with full ARIA combobox. Needs visual update (border, radius, chevron style).
- **TextInput** (`src/components/TextInput/`): Exists with label/helper. Needs visual update (border, radius, placeholder color).
- **Textarea** (`src/components/Textarea/`): Exists with label/helper. Needs visual update (border, radius, placeholder color).
- **Callout**: New component. No existing match.

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Card instances (238:2494, 238:2517, 238:2379) | Card | Default Card, Map Card, Sleep Card | Cards (232:1780) | Card — update existing with `cardType` prop | confirmed |
| Callout instances (238:3070, 238:3071) | Callouts | Cancelation, Property Highlight | Callouts (235:2642) | Callout — new component with `variant` prop | confirmed |
| Checkbox instances (238:3143, 238:3146) | Checkboxes | Default | Checkboxes (232:2608) | Checkbox — update existing CSS | confirmed |
| Checkbox with label (238:3125) | Checkboxes with labels | Default | Checkboxes (232:2608) | Checkbox — add `subText` prop | confirmed |
| Chip instances (238:3303) | Chips | Default | Chips (234:2569) | Chip — new component | confirmed |
| Map Chip instances (238:3297) | Map Chips | Default | Chips (234:2569) | Chip — new component, `variant="map"` | confirmed |
| Drop Down instances (238:3327) | Drop Down | Default | Drop Down (233:1944) | Dropdown — update existing CSS | confirmed |
| Input instances (239:2544) | Inputs | Default | Inputs (234:1624) | TextInput — update existing CSS | confirmed |
| Textarea (239:2552) | Textarea | Default | Inputs (234:1624) | Textarea — update existing CSS | confirmed |

## 5. Figma States and Sizes

### Card (232:1780)

| Node ID / Combination | Read Basis | Event or State | Applied Area | Different from Base | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:2494 Default Card | get_design_context | Base | Card | 303×387, image + heart + info + rating + dots | Heart, Star, Dots | `cardType="default"` | Pending |
| 238:2517 Map Card | get_design_context | Variant | Card | 327×289, image + white bottom panel + elevation shadow | Heart, Close, Star, Dots | `cardType="map"` | Pending |
| 238:2379 Sleep Card | get_design_context | Variant | Card | 319×268, image + title + subtitle | None | `cardType="sleep"` | Pending |

### Callout (235:2642)

| Node ID / Combination | Read Basis | Event or State | Applied Area | Different from Base | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:3071 Cancelation | get_design_context | Base | Callout | 361×165, border #DDD, "Your reservation" title, gray image, CANCELED red text | None | `variant="cancelation"` | Pending |
| 238:3070 Property Highlight | get_design_context | Variant | Callout | 349×86, border #DDD, text + diamond icon | Diamond SVG | `variant="propertyHighlight"` | Pending |

### Checkbox (232:2608)

| Node ID / Combination | Read Basis | Event or State | Applied Area | Different from Base | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:3143 Checkbox | get_design_context | Default | Checkbox | 24×24, white bg, border #C2C2C2, radius 4px | Check (when checked) | Update CSS | Pending |
| 238:3125 Checkbox with label | get_design_context | Default | Checkbox | 356×59, checkbox + label + subtext | Check (when checked) | Add `subText` prop | Pending |

### Chip (234:2569)

| Node ID / Combination | Read Basis | Event or State | Applied Area | Different from Base | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:3303 Chip | get_design_context | Default | Chip | 59×40, white bg, border #DDD, fully rounded, text | None | `variant="default"` | Pending |
| 238:3297 Map Chip | get_design_context | Variant | Chip | 44×29, white bg, elevation shadow, fully rounded, price text | None | `variant="map"` | Pending |

### Dropdown (233:1944)

| Node ID / Combination | Read Basis | Event or State | Applied Area | Different from Base | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 238:3327 Drop Down | get_design_context | Default | Dropdown | 520×51, border #B0B0B0, radius 8px, placeholder + chevron | Chevron SVG | Update CSS | Pending |

### Input (234:1624)

| Node ID / Combination | Read Basis | Event or State | Applied Area | Different from Base | Icon | Code API/CSS | Confirmed |
|---|---|---|---|---|---|---|---|
| 239:2544 Input | get_design_context | Default | TextInput | 520×51, border #B0B0B0, radius 8px, placeholder #717171 | Optional icon | Update CSS | Pending |
| 239:2552 Textarea | get_design_context | Default | Textarea | 661×126, border #B0B0B0, radius 8px, label + placeholder | Resize handle | Update CSS | Pending |

## 6. Colors, Alpha, Design Token Mapping

| Element / State | Figma Original Value | Primitive | Semantic / Role | CSS Interpretation | Match | Reason |
|---|---|---|---|---|---|---|
| Card image placeholder | #B0B0B0 | --color-neutral-06 | --color-text-disabled | bg: var(--color-neutral-06) | Yes | Matches |
| Card border (Map Card bottom) | #FFFFFF | --color-shade-01 | --color-surface | bg: var(--color-surface) | Yes | Matches |
| Card text primary | #222222 | --color-shade-02 | --color-text | color: var(--color-text) | Yes | Matches |
| Card text secondary | #5E5E5E | --color-neutral-08 | --color-text-secondary | color: var(--color-text-secondary) | Yes | Matches |
| Callout border | #DDDDDD | --color-neutral-03 | --color-border | border-color: var(--color-border) | Yes | Matches |
| Callout CANCELED text | #C13515 | --color-error-02 | --color-danger | color: var(--color-danger) | Yes | Matches |
| Callout diamond icon | #D03660 / #F6D7DF | --color-accent-02 / --color-accent-01 | --color-primary-active / --color-warning | stroke/fill | Yes | Matches |
| Checkbox border | #C2C2C2 | --color-neutral-05 | --color-border-strong | border-color: var(--color-border-strong) | Yes | Matches |
| Checkbox bg | #FFFFFF | --color-shade-01 | --color-surface | bg: var(--color-surface) | Yes | Matches |
| Chip border | #DDDDDD | --color-neutral-03 | --color-border | border-color: var(--color-border) | Yes | Matches |
| Chip text | #222222 | --color-shade-02 | --color-text | color: var(--color-text) | Yes | Matches |
| Dropdown/Input border | #B0B0B0 | --color-neutral-06 | --color-text-disabled | border-color: var(--color-text-disabled) | Yes | Matches |
| Input placeholder | #717171 | --color-neutral-07 | --color-text-secondary | color: var(--color-text-secondary) | Yes | Matches |
| Elevation 03 (Map Card shadow) | 0px 6px 16px #0000001F | --shadow-elevation-03 | --shadow-md | box-shadow | Yes | Matches |
| Elevation 02 (Map Chip shadow) | 0px 1px 5px -363px #00000030 | --shadow-elevation-02 | --shadow-sm | box-shadow | Yes | Matches |

## 7. Original Icons and Assets

| Asset / Figma Node | Source | Size, Color, Stroke, Rotation | States | Confirmed |
|---|---|---|---|---|
| Heart icon (Card) | Figma SVG | 24×24, outline | Default, Map, Sleep Cards | Pending |
| Star icon (Card) | Figma SVG | 16×16, filled | Default, Map Cards | Pending |
| Pagination dots (Card) | Figma SVG | 49×6 | Default, Map Cards | Pending |
| Close icon (Map Card) | Figma SVG | 24×24 | Map Card | Pending |
| Diamond icon (Callout) | Figma SVG | 32×32, #D03660/#F6D7DF | Property Highlight | Pending |
| Chevron icon (Dropdown) | Figma SVG | 16×16 | Dropdown | Pending |
| Resize handle (Textarea) | Figma SVG | 7×7 | Textarea | Pending |

## 8. Public API and Actual Functionality

| Prop / Event | Basis | Default / Allowed | Actual Action | Keyboard / Disabled | User Confirmed |
|---|---|---|---|---|---|
| Card: `cardType` | Figma variants | "default" \| "map" \| "sleep" | Renders different layout | N/A | Pending |
| Card: `image` | Figma image area | string (URL) | Shows image or placeholder | N/A | Pending |
| Card: `onFavorite` | Heart icon click | () => void | Toggle favorite | N/A | Pending |
| Card: `location`, `subtitle`, `dates`, `price`, `rating` | Figma text | string | Display text | N/A | Pending |
| Callout: `variant` | Figma variants | "cancelation" \| "propertyHighlight" | Renders different layout | N/A | Pending |
| Callout: `title`, `status`, `stayName`, `reservationCode` | Figma text | string | Display text (cancelation) | N/A | Pending |
| Callout: `message`, `icon` | Figma content | ReactNode | Display content (property highlight) | N/A | Pending |
| Checkbox: `subText` | Figma subtext | string | Display below label | N/A | Pending |
| Chip: `variant` | Figma variants | "default" \| "map" | Renders different style | N/A | Pending |
| Chip: `children` | Figma text | ReactNode | Display text | N/A | Pending |
| Chip: `onClick` | Figma clickable | () => void | Select/deselect | N/A | Pending |
| Dropdown: visual update | Figma design | N/A | Update border, radius, chevron | N/A | Pending |
| TextInput: visual update | Figma design | N/A | Update border, radius, placeholder | N/A | Pending |
| Textarea: visual update | Figma design | N/A | Update border, radius, placeholder | N/A | Pending |

## 9. Q&A and User Decisions

| Question ID | Unconfirmed Item | Choices / Impact | User Answer | Status |
|---|---|---|---|---|
| Q-01 | Should existing components be updated in place or new ones created? | A: Update in place / B: Create new alongside | Update in place (chosen in chat) | resolved |
| Q-02 | For "Chips" — update Tag or create new Chip? | A: Update Tag / B: Create new Chip | New Chip component (chosen in chat) | resolved |
| Q-03 | For Card images — img with src or colored div? | A: img with src prop / B: Colored div only | img with src prop (chosen in chat) | resolved |
| Q-04 | What should the new Callout component be named? | A: Callout / B: ReservationCard | Callout (chosen in chat) | resolved |

## 10. Verification Plan

| Check Target | Expected Result | Method | Evidence |
|---|---|---|---|
| Card Default state | 303×387, image + heart + info + rating + dots | Storybook render + computed style | Screenshot |
| Card Map state | 327×289, white bottom panel + elevation shadow | Storybook render + computed style | Screenshot |
| Card Sleep state | 319×268, image + title + subtitle | Storybook render | Screenshot |
| Callout Cancelation | 361×165, border, "Your reservation", CANCELED red | Storybook render | Screenshot |
| Callout Property Highlight | 349×86, border, text + diamond icon | Storybook render | Screenshot |
| Checkbox Default | 24×24, white bg, #C2C2C2 border, 4px radius | Storybook render | Screenshot |
| Checkbox with label | Checkbox + label + subtext | Storybook render | Screenshot |
| Chip Default | 59×40, white bg, #DDD border, fully rounded | Storybook render | Screenshot |
| Chip Map | 44×29, white bg, elevation shadow, fully rounded | Storybook render | Screenshot |
| Dropdown Default | 520×51, #B0B0B0 border, 8px radius, chevron | Storybook render | Screenshot |
| Input Default | 520×51, #B0B0B0 border, 8px radius, placeholder | Storybook render | Screenshot |
| Textarea Default | 661×126, #B0B0B0 border, 8px radius, label + placeholder | Storybook render | Screenshot |
| All components | `pnpm ai:check`, `pnpm ai:verify`, `pnpm typecheck`, `pnpm ds:guard` | CLI commands | Pass |

## 11. User Review

- User modifications to plan:
- Approved revision:
- Remaining conditions before implementation:
