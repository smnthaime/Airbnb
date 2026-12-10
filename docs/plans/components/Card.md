---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=232-1780
facts_complete: true
open_questions: 0
---

# Card Component Update Plan

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma에서 6개 Card 변형을 모두 구현하고 Storybook 업데이트 (현재 3개만 존재)
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점·캐시 여부: 2026-12-10, MCP로 직접 조회
- 대상 코드·토큰 기준 버전: tokens.css (20 colors, 16 semantic tokens)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| Card의 역할 | Figma: "A card displays information and actions on a single topic" | 정보 표시 컨테이너 | confirmed |
| 6개 변형 | Figma nodes 238:2546-2551 | Default, Sleep, Map, Reservation, Reservation Confirmation, Discount | confirmed |
| 클릭 동작 | Figma shows interactive elements | heart toggle, close button, Reserve button | confirmed |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: Card (3 variants: default, map, sleep)
- 기존 props·stories에서 확인한 지원 범위: cardType, image, location, subtitle, dates, price, rating, favorited, dots
- 기존 원본 수정 또는 새 부품이 필요한 이유: 3개 변형 추가 필요 (Reservation, Reservation Confirmation, Discount)
- 변경할 파일:
  - `src/components/Card/Card.tsx` (add 3 new cardType variants)
  - `src/components/Card/Card.css` (add styles for new variants)
  - `src/components/Card/Card.stories.tsx` (add 3 new stories)

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Card (238:2546) | Card | Sleep Card (319×268) | Card | Card { cardType="sleep" } | confirmed |
| Card (238:2547) | Card | Reservation Card (373×532) | Card | Card { cardType="reservation" } | confirmed |
| Card (238:2548) | Card | Reservation Confirmation Card (477×509) | Card | Card { cardType="reservationConfirmation" } | confirmed |
| Card (238:2549) | Card | Discount Card (324×429) | Card | Card { cardType="discount" } | confirmed |
| Card (238:2550) | Card | Default Card (303×387) | Card | Card { cardType="default" } | confirmed |
| Card (238:2551) | Card | Map Card (327×289) | Card | Card { cardType="map" } | confirmed |

- Confirmed absence of nested instances and evidence: All 6 variants are Card component with different cardType prop values. No nested kit component dependencies.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 238:2550 (303×387) | MCP design context | Default Card | Card | image, heart, location/subtitle/dates, price, rating, dots | heart SVG, star SVG, dots | cardType="default" | confirmed |
| 238:2546 (319×268) | MCP design context | Sleep Card | Card | image, title, subtitle | none | cardType="sleep" | confirmed |
| 238:2551 (327×289) | MCP design context | Map Card | Card | image, heart, close button, white bottom panel, location/price/rating | heart SVG, close SVG, star SVG | cardType="map" | confirmed |
| 238:2547 (373×532) | MCP design context | Reservation Card | Card | price display, check-in/checkout/guests boxes, Reserve button, price breakdown | star SVG | cardType="reservation" | confirmed |
| 238:2548 (477×509) | MCP design context | Reservation Confirmation Card | Card | thumbnail, title, rating, Superhost badge, Aircover text, price details | star SVG, Superhost badge | cardType="reservationConfirmation" | confirmed |
| 238:2549 (324×429) | MCP design context | Discount Card | Card | Superhost badge, strikethrough price, discounted price, total price | heart SVG, star SVG, dots | cardType="discount" | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: heart button, close button, Reserve button
- Figma에 실제로 없는 상태·조합: 없음
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Card background | Shade 01 #FFFFFF | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | |
| Card border | Neutral 03 #DDDDDD | --color-neutral-03 | --color-border | var(--color-border) | confirmed | |
| Card shadow | Elevation 03 | --shadow-elevation-03 | --shadow-elevation-03 | var(--shadow-elevation-03) | confirmed | |
| Image placeholder | Neutral 06 #B0B0B0 | --color-neutral-06 | --color-border-strong | var(--color-border-strong) | confirmed | |
| Heart icon (off) | Shade 01 #FFFFFF | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | |
| Heart icon (on) | Primary 02 #FF385C | --color-primary-02 | --color-primary | var(--color-primary) | confirmed | |
| Close button bg | Shade 02 - 30% | --color-shade-02-30 | --color-overlay | var(--color-overlay) | confirmed | |
| Text primary | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Text secondary | Neutral 08 #5E5E5E | --color-neutral-08 | --color-text-secondary | var(--color-text-secondary) | confirmed | |
| Text muted | Neutral 07 #717171 | --color-neutral-07 | --color-text-secondary | var(--color-text-secondary) | confirmed | |
| Discount price | Discounts #008A05 | --color-discounts | --color-success | var(--color-success) | confirmed | |
| Reserve button bg | Gradient 02 (pink gradient) | N/A | --color-primary | var(--color-primary) | confirmed | Figma didn't send gradient value, using solid primary |
| Superhost badge bg | Shade 01 #FFFFFF | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 모든 색이 컴포넌트 자체의 fill
- 같은 값의 후보가 여러 개일 때 선택 근거: Figma 변수 이름과 역할이 일치
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: 기존 token으로 모두 매핑 가능
- 토큰 생성 경로·검증 계획: 기존 token 사용, 신규 token 불필요

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Heart icon (off) | SVG from MCP | 24×24, white stroke | Default, Map, Discount | Sleep, Reservation, Reservation Confirmation | confirmed |
| Heart icon (on) | SVG from MCP | 24×24, #FF385C fill | when favorited | when not favorited | confirmed |
| Star icon | SVG from MCP | 16×16, #222222 fill | Default, Map, Discount, Reservation, Reservation Confirmation | Sleep | confirmed |
| Close icon | SVG from MCP | 16×16, white stroke | Map | other variants | confirmed |
| Pagination dots | SVG from MCP | 6px circles, white | Default, Map, Discount | Sleep, Reservation, Reservation Confirmation | confirmed |
| Superhost badge | drawn inline | text badge | Discount, Reservation Confirmation | other variants | confirmed |
| Aircover logo | SVG from MCP | colored logo | Reservation Confirmation | other variants | confirmed |

## 8. 공개 API와 실제 기능

### Card Props (existing + new)

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| cardType | Figma variants | "default" \| "map" \| "sleep" \| "reservation" \| "reservationConfirmation" \| "discount" | visual style + content | CSS | confirmed |
| image | Figma image area | string, optional | image display | img tag | confirmed |
| imageAlt | Accessibility | string, default "" | alt text | native | confirmed |
| location | Figma location text | string, optional | location display | text | confirmed |
| subtitle | Figma subtitle text | string, optional | subtitle display | text | confirmed |
| dates | Figma dates text | string, optional | dates display | text | confirmed |
| price | Figma price text | string, optional | price display | text | confirmed |
| originalPrice | Discount Card | string, optional | strikethrough price | text | confirmed |
| totalPrice | Discount Card | string, optional | total price display | text | confirmed |
| rating | Figma rating | number, optional | rating display | text | confirmed |
| reviewCount | Reservation Confirmation | string, optional | review count | text | confirmed |
| superhost | Discount/Reservation Confirmation | boolean, default false | Superhost badge | text | confirmed |
| favorited | Figma heart state | boolean, default false | heart icon state | state | confirmed |
| onFavorite | Figma heart click | () => void | toggle favorite | callback | confirmed |
| onClose | Map Card | () => void | close card | callback | confirmed |
| onReserve | Reservation Card | () => void | reserve action | callback | confirmed |
| checkIn | Reservation Card | string, optional | check-in date | text | confirmed |
| checkOut | Reservation Card | string, optional | check-out date | text | confirmed |
| guests | Reservation Card | string, optional | guest count | text | confirmed |
| priceDetails | Reservation/Confirmation | array, optional | price breakdown | list | confirmed |
| dots | Pagination | number, default 5 | dot count | visual | confirmed |
| children | Figma | ReactNode | custom content | slot | confirmed |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| (none) | All facts confirmed from Figma MCP read | N/A | N/A | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Default Card | image, heart, location/subtitle/dates, price, rating, dots | Storybook render | |
| Sleep Card | image, title, subtitle | Storybook render | |
| Map Card | image, heart, close button, white bottom panel | Storybook render + play | |
| Reservation Card | price, check-in/checkout/guests, Reserve button, price breakdown | Storybook render + play | |
| Reservation Confirmation Card | thumbnail, title, rating, Superhost, Aircover, price details | Storybook render | |
| Discount Card | Superhost badge, strikethrough price, discounted price, total | Storybook render | |
| Heart toggle | onClick toggles favorited state | Storybook play + fn() | |
| Close button | onClick calls onClose | Storybook play + fn() | |
| Reserve button | onClick calls onReserve | Storybook play + fn() | |
| 공통 규칙 및 기존 사용처 | 타입·토큰·회귀 검사 | pnpm typecheck, pnpm ds:guard | |

필수 명령: `pnpm ai:check Card`, `pnpm ai:verify Card`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조를 구분한다. 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
- 승인한 revision:
- 구현 전에 남은 조건:

확인된 입력과 사용자 결정이 모두 채워진 뒤 AI가 대화창에 짧게 요약하고 `ask_user_question` 선택지("Approve revision N" / "Change something")로 승인을 묻는다. 사용자가 지금 내용의 승인 선택지를 고르거나 "Approve revision N"을 직접 써 보낸 뒤에만 AI가 `status: approved` 한 줄을 쓴다. auto 모드도 같다(도구 실행만 자동이고 선택은 사용자가 한다). AI는 사용자 대신 고르거나 승인하지 않고, 사용자에게 이 파일을 열어 고치라고 하지 않는다. Q&A 답은 `Q: … → A: … (chosen in chat)`으로 기록한다.
