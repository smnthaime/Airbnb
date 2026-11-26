---
kind: tokens
revision: 1
status: approved
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: 08d6f4d4efa976ae5846b9cefa382811ad6bb20e236e9b2b8c4a2275f5ccbb45
content_hash: d88a6ef8ba42aa09f618e3b610eee228dde51e4a059171930454fb0a95fbef81
open_questions: 0
---
# Color role plan — Airbnb UI Kit

## Imported primitives (20 colors from Figma)

| Token | Value | Figma name |
|-------|-------|------------|
| shade-01 | #FFFFFF | Shade 01 |
| shade-02 | #222222 | Shade 02 |
| shade-02-5 | #222222 5% | Shade 02 - 5% |
| shade-02-30 | #222222 30% | Shade 02 - 30% |
| neutral-01 | #F7F7F7 | Neutral 01 |
| neutral-02 | #EBEBEB | Neutral 02 |
| neutral-03 | #DDDDDD | Neutral 03 |
| neutral-04 | #D3D3D3 | Neutral 04 |
| neutral-05 | #C2C2C2 | Neutral 05 |
| neutral-06 | #B0B0B0 | Neutral 06 |
| neutral-07 | #717171 | Neutral 07 |
| neutral-08 | #5E5E5E | Neutral 08 |
| primary-01 | #F6475F | Primary 01 |
| primary-02 | #FF385C | Primary 02 |
| accent-01 | #F6D7DF | Accent 01 |
| accent-02 | #D03660 | Accent 02 |
| error-01 | #FEF8F6 | Error 01 |
| error-02 | #C13515 | Error 02 |
| discounts | #008A05 | Discounts |
| link | #004CC4 | Link |

<!-- token-mappings:start -->
| 역할 | 학생 primitive | 가져온 Figma 노드 번호 | 원시 값 | 근거 |
|---|---|---|---|---|
| bg | neutral-01 | 245:3518 | #F7F7F7 | Neutral 01 — lightest neutral, page background behind white cards |
| surface | shade-01 | 245:3518 | #FFFFFF | Shade 01 — white card/panel surface |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | Shade 01 — elevated surfaces (modals, popovers) also white, distinguished by shadow |
| border | neutral-03 | 245:3518 | #DDDDDD | Neutral 03 — default divider and input border |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | Neutral 05 — emphasized border on focus or hover |
| text | shade-02 | 245:3518 | #222222 | Shade 02 — primary text color |
| text-secondary | neutral-07 | 245:3518 | #717171 | Neutral 07 — secondary/muted text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | Neutral 05 — disabled/unavailable text |
| primary | primary-02 | 245:3518 | #FF385C | Primary 02 — Airbnb Rausch, main CTA and brand action |
| primary-hover | primary-01 | 245:3518 | #F6475F | Primary 01 — slightly darker red for hover state |
| primary-active | accent-02 | 245:3518 | #D03660 | Accent 02 — darkest red for pressed/active state |
| on-primary | shade-01 | 245:3518 | #FFFFFF | Shade 01 — white text/icons on primary buttons |
| danger | error-02 | 245:3518 | #C13515 | Error 02 — destructive actions and error messages |
| success | discounts | 245:3518 | #008A05 | Discounts — the only green in the palette, maps to success |
| warning | accent-01 | 245:3518 | #F6D7DF | AI proposal — no amber/yellow in palette; Accent 01 used as light warning background. No Figma semantic declares "warning". |
| info | link | 245:3518 | #004CC4 | Link — blue, used for informational messages and links |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 14.85:1 | pass |
| text | surface | 15.91:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.56:1 | pass |
| text-secondary | surface | 4.88:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.66:1 | disabled (exempt) |
| text-disabled | surface | 1.78:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.18:1 | pass |
| danger | surface | 5.54:1 | pass |
| warning | bg | 1.25:1 | warning |
| warning | surface | 1.34:1 | warning |
| success | bg | 4.23:1 | warning |
| success | surface | 4.53:1 | pass |
| info | bg | 6.92:1 | pass |
| info | surface | 7.42:1 | pass |
<!-- token-contrast:end -->

## Q&A

Q: Warning role — the palette has no amber/yellow color. The AI proposes accent-01 (#F6D7DF, light pink) as a warning background, but this is not a traditional warning color. Options: keep accent-01 as a light background hint, or leave warning unassigned until a Figma color is added. → A: Use these roles (AI proposal, chosen in chat)
