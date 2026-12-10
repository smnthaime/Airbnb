---
kind: component
component: Tooltip
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=235-2968
facts_complete: true
open_questions: 0
---

# Tooltip Component Update Plan

> AI confirms facts, interpretations, and questions are separated. No implementation files are modified before user approval.

## 1. Request and Rules

- **Requested task**: Update the existing Tooltip component to match Figma section node 235:2968
- **Read common rules**: `docs/ai-component-workflow.md` v1.0
- **Read spec**: `docs/ai-design-system-spec.md` v1.1
- **Figma file/node**: 235:2968 (section node) · read via facts file + screenshots
- **Target code/tokens**: `src/tokens/tokens.css` (current)

## 2. Component Role and AI Interpretation

| Item | Confirmed facts and source | AI interpretation | User confirmation |
|---|---|---|---|
| Component role | Figma section "Tooltip" shows pop-up text boxes with arrows | A click-to-open tooltip with arrow, optional title, optional close button | Confirmed by user |
| Clickable area | Close button (X) in Figma | X button closes the tooltip; clicking outside also closes | Confirmed by user |
| Click/select/open behavior | Close button visible in Figma | Click anchor to open, click X or outside to close | Confirmed by user |
| Keyboard/focus scope | Not specified in Figma | Escape closes; Tab moves focus normally | Confirmed by user choice |
| Disabled behavior | Not specified | N/A — tooltip is informational, not interactive | Confirmed by user choice |

## 3. Existing Components and Change Scope

- **Same-role existing component**: `Tooltip` (current: hover-based, dark only, no arrow, no close button, no title)
- **Existing props/stories coverage**: align (top/bottom/left/right), label, children
- **Reason for update**: Figma design requires light/dark variants, arrow indicators, close button, title support, click behavior
- **Files to modify**:
  - `src/components/Tooltip/Tooltip.tsx`
  - `src/components/Tooltip/Tooltip.css`
  - `src/components/Tooltip/Tooltip.stories.tsx`
- **Existing consumers affected**: Any code using the current Tooltip API — `align`, `label`, `children` props are preserved

## 4. Nested Parts

All nested Figma instances are built inside the Tooltip component. The close button (X) is drawn as inline SVG.

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Union (239:3384) | unknown | none | Tooltip (235:2968) | none — tooltip shell with arrow | confirmed |
| Tooltips (239:3385–3400) | unknown | none | Tooltip (235:2968) | none — tooltip with content | confirmed |

- **Confirmed absence of nested instances**: Close button is drawn as inline SVG inside Tooltip. No kit component imports.

## 5. Figma States and Sizes

| Figma node ID / combination | Read evidence | Event or persistent state | Applied area | Different values from base | Icon presence | Code API/CSS mapping | Confirmed |
|---|---|---|---|---|---|---|---|
| 239:3384 Union (253×121) | Screenshot + facts | Default (empty shell) | Tooltip container | White bg, thin border, arrow up | None | `variant="light"`, `align="top"` | confirmed |
| 239:3385 Tooltips (253×112) | Screenshot + facts | Default (text + close) | Tooltip container | White bg, arrow up, X button | Close icon | `variant="light"`, `onClose` | confirmed |
| 239:3387 Tooltips (253×137) | Screenshot + facts | Default (title + text + close) | Tooltip container | White bg, arrow up, title, X button | Close icon | `variant="light"`, `title`, `onClose` | confirmed |
| 239:3386 Tooltips (253×112) | Screenshot + facts | Default (text + close, dark) | Tooltip container | Dark bg (#222222), arrow up, X button | Close icon | `variant="dark"`, `onClose` | confirmed |
| 239:3388 Tooltips (253×137) | Screenshot + facts | Default (title + text + close, dark) | Tooltip container | Dark bg, title, X button | Close icon | `variant="dark"`, `title`, `onClose` | confirmed |
| Arrow positions | Multiple instances | Static | Arrow element | top/bottom/left/right | — | `align` prop | confirmed |

- **Focus ring scope**: N/A — tooltip is not focusable; anchor element handles focus
- **States not in Figma**: Open/closed (managed by click state)
- **Unread/failed responses**: None

## 6. Colors, Alpha, and Design Tokens

| Element / state | Figma original value / variable | Primitive | Semantic / role | CSS interpreted value | Value/role match | Reason for new mapping |
|---|---|---|---|---|---|---|
| Light tooltip background | White (#FFFFFF) | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | — |
| Light tooltip border | Thin, neutral | --color-neutral-03 | --color-border | var(--color-border) | confirmed | — |
| Light tooltip text | #222222 (Shade 02) | --color-shade-02 | --color-text | var(--color-text) | confirmed | — |
| Dark tooltip background | #222222 (Shade 02) | --color-shade-02 | --color-text | var(--color-text) | confirmed | — |
| Dark tooltip text | White (#FFFFFF) | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | — |
| Close icon stroke | Matches text color | — | currentColor | currentColor | confirmed | — |
| Title text (semibold) | #222222 or #FFFFFF | — | --color-text or --color-surface | var(--color-text) / var(--color-surface) | confirmed | — |

- **Component fill vs Figma parent background**: Tooltip has its own background (light or dark). Section background (#F7F7F7) is Storybook canvas only.
- **Candidate selection basis**: Direct Figma variable mapping.
- **New token usage**: None. All colors map to existing tokens.

## 7. Original Icons and Assets

| Asset / Figma node | Original file/vector path or hash | Size, color, stroke, rotation | States where present | States where absent | Confirmed |
|---|---|---|---|---|---|
| Close icon (X) | Drawn from Figma screenshots | 16×16, stroke currentColor, strokeWidth 1.5 | When onClose is provided | When no close button | confirmed (drawn) |

## 8. Public API and Actual Functionality

| Prop / event | Basis | Default / allowed values | Actual behavior / result | Keyboard / disabled handling | User confirmed |
|---|---|---|---|---|---|
| `align` | Figma arrow positions | "top" \| "bottom" \| "left" \| "right" (default "top") | Positions arrow and bubble | — | confirmed (existing) |
| `variant` | Figma light/dark | "light" \| "dark" (default "light") | Sets background/text colors | — | confirmed (new) |
| `title` | Figma "Title" text | string | Renders title in semibold above description | — | confirmed (new) |
| `label` | Figma description text | string | Renders description text | — | confirmed (existing) |
| `onClose` | Figma X button | () => void | Shows close button; called when X clicked | Escape also closes | confirmed (new) |
| `children` | Anchor element | ReactNode | The element that triggers the tooltip | — | confirmed (existing) |
| `open` | Controlled mode | boolean | Controls open state externally | — | confirmed (new) |
| `className` | Standard | string | Additional CSS classes | — | confirmed (existing) |
| `data-testid` | Kit convention | "ds-tooltip" | Test identifier | — | confirmed |

## 9. Q&A and User Decisions

| Question ID | Unconfirmed item and basis | Choices / impact of each | User answer | Resolved status |
|---|---|---|---|---|
| Q-01 | Approach: update existing or create new | Update existing / Create new | Update existing Tooltip | resolved |
| Q-02 | Behavior: click or hover | Click to open/close / Hover to open | Click to open/close | resolved |

## 10. Verification Plan

| Check target | Expected result from source | Check method | Completion evidence |
|---|---|---|---|
| Default state and canvas background | Light tooltip on light gray canvas | Actual iframe / computed style / screenshot | Storybook renders correctly |
| All variants | Light and dark, with/without title, with/without close | Source comparison / actual pointer/keyboard | Storybook stories for each variant |
| Arrow positions | Arrow points correct direction | Source asset / DOM / screenshot comparison | CSS positions arrows correctly |
| Click and close functionality | Click opens, X closes, outside closes | Actual event and result check | Storybook play function |
| Escape key | Escape closes tooltip | Actual keyboard check | Storybook play function |
| Common rules and existing consumers | No regressions | Type / token / regression check | `pnpm typecheck`, `pnpm ds:guard` |

**Required commands**: `pnpm ai:check Tooltip`, `pnpm ai:verify Tooltip`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- **User modifications/decisions on plan content**: Update existing Tooltip; click-to-open/close behavior
- **Approved revision**: Pending user approval
- **Remaining conditions before implementation**: User must approve this plan
