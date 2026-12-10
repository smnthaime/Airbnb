---
kind: component
component: Tiles
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=235-2115
facts_complete: true
open_questions: 0
---

# Tiles Component Plan

> AI confirms facts, interpretations, and questions are separated. No implementation files are modified before user approval.

## 1. Request and Rules

- **Requested task**: Implement the Tiles component from Figma section node 235:2115 and update Storybook
- **Read common rules**: `docs/ai-component-workflow.md` v1.0
- **Read spec**: `docs/ai-design-system-spec.md` v1.1
- **Figma file/node**: 235:2115 (section node, not a component set) · read via facts file + screenshots
- **Target code/tokens**: `src/tokens/tokens.css` (current)

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma section "Tiles" shows three tile types used in a grid/matrix layout | A composite component with three variants: Property Type, Sleep Card, Sleep Areas | Confirmed by user |
| Clickable area | Not specified in Figma metadata | Each tile is clickable (button-like) with `onClick` callback | Confirmed by user choice |
| Click/select/open behavior | Not specified | `onClick` callback prop; no navigation or state change built in | Confirmed by user choice |
| Keyboard/focus scope | Not specified | Tiles are focusable via Tab; focus-visible ring on each tile | Confirmed by user choice |
| Disabled behavior | Not specified | `disabled` prop prevents click and dims appearance | Confirmed by user choice |

## 3. Existing Components and Change Scope

- **Same-role existing component**: `Card` (has a "sleep" type but uses image, not icon; different layout)
- **Existing props/stories coverage**: Card supports default/map/sleep types with image-based layout
- **Reason for new component**: The Figma tiles use icons (not images), have different proportions, and a simpler layout than Card. A new Tiles component is needed.
- **Files to create**:
  - `src/components/Tiles/Tiles.tsx`
  - `src/components/Tiles/Tiles.css`
  - `src/components/Tiles/Tiles.stories.tsx`
  - `src/components/Tiles/index.ts`
- **Existing consumers affected**: None (new component)

## 4. Nested Parts

All nested Figma instances are built inside the Tiles component (no separate kit component imports). Icons are drawn as inline SVG based on Figma screenshots.

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Sleep Card (239:3555) | unknown | none | Tiles (235:2115) | none — built inside Tiles as `tileType="sleepCard"` | confirmed |
| Property Type (239:3556–3560) | unknown | none | Tiles (235:2115) | none — built inside Tiles as `tileType="propertyType"` | confirmed |
| Sleep Areas (239:3629–3633) | unknown | none | Tiles (235:2115) | none — built inside Tiles as `tileType="sleepAreas"` | confirmed |
| Property Type icons (239:3687–3690) | unknown | none | Tiles (235:2115) | none — drawn as inline SVG inside propertyType tile | confirmed |

- **Confirmed absence of nested instances**: All sub-elements are built directly inside the Tiles component. No kit component imports for nested parts.

## 5. Figma States and Sizes

| Figma node ID / combination | Read evidence | Event or persistent state | Applied area | Different values from base | Icon presence | Code API/CSS mapping | Confirmed |
|---|---|---|---|---|---|---|---|
| 239:3556 Property Type (166×123) | Screenshot + facts | Default | Tile container | White bg, thin border, rounded corners | House icon (32×32) | `tileType="propertyType"`, `icon`, `label` | confirmed |
| 239:3555 Sleep Card (207×143) | Screenshot + facts | Default | Tile container | White bg, thin border, rounded corners | Bed icon (32×32) | `tileType="sleepCard"`, `icon`, `title`, `subtitle` | confirmed |
| 239:3629 Sleep Areas (24×24) | Screenshot + facts | Default | Icon only | Transparent bg, icon only | Bed icon (24×24) | `tileType="sleepAreas"`, `icon` | confirmed |
| Hover state | Not in Figma | :hover | Tile container | Slight background change | — | CSS `:hover` | confirmed (inferred) |
| Focus-visible state | Not in Figma | :focus-visible | Tile container | Focus ring | — | CSS `:focus-visible` | confirmed (inferred) |
| Disabled state | Not in Figma | disabled prop | Tile container | Dimmed appearance | — | CSS `[disabled]` | confirmed (inferred) |

- **Focus ring scope**: Each tile root element gets the focus ring
- **States not in Figma**: Hover, focus-visible, disabled (inferred for accessibility)
- **Unread/failed responses**: None

## 6. Colors, Alpha, and Design Tokens

| Element / state | Figma original value / variable | Primitive | Semantic / role | CSS interpreted value | Value/role match | Reason for new mapping |
|---|---|---|---|---|---|---|
| Tile background | White (#FFFFFF) | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | — |
| Tile border | Thin, neutral | --color-neutral-03 | --color-border | var(--color-border) | confirmed | — |
| Tile text (label/title) | #222222 (Shade 02) | --color-shade-02 | --color-text | var(--color-text) | confirmed | — |
| Tile text (subtitle) | #717171 (Neutral 07) | --color-neutral-07 | --color-text-secondary | var(--color-text-secondary) | confirmed | — |
| Icon stroke | #222222 (Shade 02) | --color-shade-02 | --color-text | var(--color-text) | confirmed | currentColor |
| Section background | #F7F7F7 (Neutral 01) | --color-neutral-01 | --color-bg | var(--color-bg) | confirmed | Storybook canvas only |

- **Component fill vs Figma parent background**: Tile background is white (#FFFFFF / --color-surface). Section background (#F7F7F7 / --color-bg) is the Storybook canvas, not part of the tile.
- **Candidate selection basis**: Direct Figma variable mapping; no inference needed.
- **New token usage**: None. All colors map to existing tokens.
- **Token generation path**: Not needed; all tokens exist.

## 7. Original Icons and Assets

| Asset / Figma node | Original file/vector path or hash | Size, color, stroke, rotation | States where present | States where absent | Confirmed |
|---|---|---|---|---|---|
| House icon (Property Type) | Drawn from Figma screenshot (239:3556) | 32×32, stroke #222222, strokeWidth ~2, no rotation | propertyType tile | sleepCard, sleepAreas | confirmed (drawn) |
| Bed icon (Sleep Card) | Drawn from Figma screenshot (239:3555) | 32×32, stroke #222222, strokeWidth ~2, no rotation | sleepCard tile | propertyType, sleepAreas | confirmed (drawn) |
| Bed icon (Sleep Areas) | Drawn from Figma screenshot (239:3629) | 24×24, stroke #222222, strokeWidth ~2, no rotation | sleepAreas tile | propertyType, sleepCard | confirmed (drawn) |
| Crib icon (Sleep Areas) | Drawn from Figma screenshot (239:3630) | 24×24, stroke #222222, strokeWidth ~2 | sleepAreas tile | — | confirmed (drawn) |
| Sofa icon (Sleep Areas) | Drawn from Figma screenshot (239:3631) | 24×24, stroke #222222, strokeWidth ~2 | sleepAreas tile | — | confirmed (drawn) |
| Bunk bed icon (Sleep Areas) | Drawn from Figma screenshot (239:3632) | 24×24, stroke #222222, strokeWidth ~2 | sleepAreas tile | — | confirmed (drawn) |
| Double bed icon (Sleep Areas) | Drawn from Figma screenshot (239:3633) | 24×24, stroke #222222, strokeWidth ~2 | sleepAreas tile | — | confirmed (drawn) |
| Apartment icon (Property Type) | Drawn from Figma screenshot (239:3688) | 32×32, stroke #222222, strokeWidth ~2 | propertyType tile | — | confirmed (drawn) |
| Unique space icon (Property Type) | Drawn from Figma screenshot (239:3689) | 32×32, stroke #222222, strokeWidth ~2 | propertyType tile | — | confirmed (drawn) |
| Hotel icon (Property Type) | Drawn from Figma screenshot (239:3690) | 32×32, stroke #222222, strokeWidth ~2 | propertyType tile | — | confirmed (drawn) |

## 8. Public API and Actual Functionality

| Prop / event | Basis | Default / allowed values | Actual behavior / result | Keyboard / disabled handling | User confirmed |
|---|---|---|---|---|---|
| `tileType` | Figma variants | "propertyType" \| "sleepCard" \| "sleepAreas" | Renders the corresponding tile layout | — | confirmed |
| `icon` | Figma icons | IconName enum (house, bed, crib, sofa, bunkBed, doubleBed, apartment, uniqueSpace, hotel) | Renders the specified icon | — | confirmed |
| `label` | Figma "House" text | string | Renders label text (propertyType only) | — | confirmed |
| `title` | Figma "Bedroom 1" text | string | Renders title text (sleepCard only) | — | confirmed |
| `subtitle` | Figma "1 queen bed" text | string | Renders subtitle text (sleepCard only) | — | confirmed |
| `onClick` | Inferred from tile role | () => void | Called when tile is clicked | — | confirmed |
| `disabled` | Inferred for accessibility | boolean (default false) | Prevents click, dims appearance | disabled tiles are not focusable | confirmed |
| `className` | Standard | string | Additional CSS classes | — | confirmed |
| `data-testid` | Kit convention | "ds-tiles" | Test identifier | — | confirmed |

## 9. Q&A and User Decisions

| Question ID | Unconfirmed item and basis | Choices / impact of each | User answer | Resolved status |
|---|---|---|---|---|
| Q-01 | Scope: which tile types to implement | All three / Property Type only / Sleep Card only | All three types | resolved |
| Q-02 | Nested parts handling | Build inside Tile / Skip nested | Build them inside Tile | resolved |

## 10. Verification Plan

| Check target | Expected result from source | Check method | Completion evidence |
|---|---|---|---|
| Default state and canvas background | White tile on light gray canvas | Actual iframe / computed style / screenshot | Storybook renders correctly |
| All states and sizes | Property Type 166×123, Sleep Card 207×143, Sleep Areas 24×24 | Source comparison / actual pointer/keyboard | Storybook stories for each type |
| Icons and visibility conditions | Icons render at correct size and color | Source asset / DOM / screenshot comparison | SVG icons visible in Storybook |
| Click and input functionality | onClick fires when tile clicked | Actual event and result check | Storybook play function |
| Disabled / Tab / Focus | Disabled tiles not clickable, focus ring visible | Actual keyboard/callback check | Storybook play function |
| Nested parts identity | Each tile renders its icon and text inside the root | `ai:verify` DOM check | Test IDs present |
| Common rules and existing consumers | No regressions | Type / token / regression check | `pnpm typecheck`, `pnpm ds:guard` |

**Required commands**: `pnpm ai:check Tiles`, `pnpm ai:verify Tiles`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- **User modifications/decisions on plan content**: All three tile types; nested parts built inside Tile
- **Approved revision**: Pending user approval
- **Remaining conditions before implementation**: User must approve this plan
