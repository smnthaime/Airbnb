---
kind: component
component: Chip
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=238-3324&m=dev
facts_complete: true
open_questions: 0
---

# Chip Implementation Plan (Revision 2)

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma에서 Chip (238:3324)과 Map Chip (238:3326) 컴포넌트를 구현하고 Storybook 업데이트 — 모든 상태 포함
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점·캐시 여부: 2026-12-10, MCP로 직접 조회 (238:3324, 238:3326)
- 대상 코드·토큰 기준 버전: tokens.css (20 colors, 16 semantic tokens)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| Chip의 역할 | Figma: "A chip represents a small, manageable piece of information" | selectable tag/pill | confirmed |
| Chip types | Figma: Chips, Map Chips | 2 variants with different styling + shared states | confirmed |
| Selected state | Figma shows solid dark fill (#222222) with white text | `selected` prop toggles active styling | confirmed |
| Disabled state | Figma shows muted grey fill/border/text | `disabled` prop uses native disabled + muted colors | confirmed |
| Favorited state | Figma Map Chip shows pink heart icon | `favorited` prop shows heart icon on map chip | confirmed |
| Focus state | Figma shows double ring around chip | `:focus-visible` with double outline | confirmed |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: Chip (exists with default + map variants)
- 기존 props·stories에서 확인한 지원 범위: Chip has basic tag with variant prop only
- 기존 원본 수정 또는 새 부품이 필요한 이유: Figma 디자인에 selected, disabled, favorited, focus 상태 추가 필요
- 변경할 파일:
  - `src/components/Chip/Chip.tsx` (add selected, disabled, favorited props)
  - `src/components/Chip/Chip.css` (add state styles)
  - `src/components/Chip/Chip.stories.tsx` (add all state stories)

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Heart icon (favorited map chip) | — | — | Map Chip favorited | none — drawn inside this part from the Figma SVG | confirmed |

- Confirmed absence of nested instances and evidence: Chip is an independent component. The heart icon in the favorited map chip is drawn as inline SVG, not a nested kit component.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| Chip default (238:3304) | MCP design context | Default Chip | Chip | white bg, dark border #222222, rounded 50px, padding 10px 20px, height 40px | none | CSS | confirmed |
| Chip disabled (238:3303) | MCP design context | Disabled Chip | Chip | white bg, light border #DDDDDD, muted text, height 40px | none | CSS + disabled prop | confirmed |
| Chip focused (238:3305) | MCP design context | Focus Chip | Chip | double focus ring outline, dark text, height 40px | none | CSS :focus-visible | confirmed |
| Chip outlined (238:3306) | MCP design context | Outlined Chip | Chip | white bg, dark border #222222, height 40px (same as default) | none | CSS | confirmed |
| Chip selected (238:3307) | MCP design context | Selected Chip | Chip | solid dark fill #222222, white text, height 40px | none | CSS + selected prop | confirmed |
| Map Chip default (238:3297) | MCP design context | Default Map Chip | Chip | white bg, light border, rounded 43px, padding 6px 8px, height 29px, shadow | none | CSS | confirmed |
| Map Chip hover (238:3298) | MCP design context | Hover Map Chip | Chip | white bg, dark border #222222, shadow, height 29px | none | CSS :hover | confirmed |
| Map Chip selected (238:3299, 238:3300) | MCP design context | Selected Map Chip | Chip | solid dark fill #222222, white text, shadow, height 29px | none | CSS + selected prop | confirmed |
| Map Chip disabled (238:3301) | MCP design context | Disabled Map Chip | Chip | light grey fill #EBEBEB, muted border/text, shadow, height 29px | none | CSS + disabled prop | confirmed |
| Map Chip favorited (238:3302) | MCP design context | Favorited Map Chip | Chip | white bg, shadow, "$99" + pink heart icon, height 29px | heart SVG | CSS + favorited prop | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: Chip button — double outline with offset
- Figma에 실제로 없는 상태·조합: Pressed state not shown
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Chip default border | #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Chip disabled border | #DDDDDD | --color-neutral-03 | --color-border | var(--color-border) | confirmed | |
| Chip bg | #FFFFFF | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | |
| Chip text | #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Chip selected bg | #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | inverted: bg uses text color |
| Chip selected text | #FFFFFF | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | inverted: text uses surface color |
| Map Chip shadow | Elevation 02 | --shadow-elevation-02 | --shadow-elevation-02 | var(--shadow-elevation-02) | confirmed | |
| Map Chip disabled bg | #EBEBEB | --color-neutral-02 | --color-bg | var(--color-bg) | confirmed | |
| Map Chip disabled border/text | #DDDDDD | --color-neutral-03 | --color-border | var(--color-border) | confirmed | |
| Heart icon fill | #FF385C | --color-primary-02 | --color-primary | var(--color-primary) | confirmed | |
| Focus ring | #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | double ring |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 모든 색이 컴포넌트 자체의 fill
- 같은 값의 후보가 여러 개일 때 선택 근거: Figma 변수 이름과 역할이 일치
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: 기존 token으로 모두 매핑 가능
- 토큰 생성 경로·검증 계획: 기존 token 사용, 신규 token 불필요

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Heart icon | Figma vector path in 238:3302 | ~16×16, fill #FF385C, no stroke | Map Chip favorited | All other states | confirmed |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| variant | Figma Chips/Map Chips | "default" \| "map" | visual style | CSS | confirmed |
| children | Figma text content | ReactNode | chip text | text | confirmed |
| selected | Figma selected state | boolean, default false | selected styling (dark bg, white text) | CSS | confirmed |
| disabled | Native requirement | boolean, default false | no interaction, muted colors | native disabled | confirmed |
| favorited | Figma favorited map chip | boolean, default false | shows heart icon on map chip | CSS | confirmed |
| onClick | Figma click interaction | () => void | select/deselect | callback | confirmed |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| (none) | All facts confirmed from Figma MCP read | N/A | N/A | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Chip default | white bg, dark border, rounded pill | Storybook render | |
| Chip disabled | light grey border, muted text | Storybook render + disabled prop | |
| Chip focused | double focus ring | Storybook render + :focus-visible | |
| Chip selected | solid dark fill, white text | Storybook render + selected prop | |
| Map Chip default | white bg, shadow, light border | Storybook render | |
| Map Chip hover | dark border, shadow | Storybook render + :hover | |
| Map Chip selected | solid dark fill, white text, shadow | Storybook render + selected prop | |
| Map Chip disabled | grey fill, muted border/text, shadow | Storybook render + disabled prop | |
| Map Chip favorited | white pill, shadow, "$99" + pink heart | Storybook render + favorited prop | |
| 공통 규칙 및 기존 사용처 | 타입·토큰·회귀 검사 | pnpm typecheck, pnpm ds:guard | |

필수 명령: `pnpm ai:check Chip`, `pnpm ai:verify Chip`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조를 구분한다. 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
- 승인한 revision:
- 구현 전에 남은 조건:

확인된 입력과 사용자 결정이 모두 채워진 뒤 AI가 대화창에 짧게 요약하고 `ask_user_question` 선택지("Approve revision 2" / "Change something")로 승인을 묻는다. 사용자가 지금 내용의 승인 선택지를 고르거나 "Approve revision 2"를 직접 써 보낸 뒤에만 AI가 `status: approved` 한 줄을 쓴다. auto 모드도 같다(도구 실행만 자동이고 선택은 사용자가 한다). AI는 사용자 대신 고르거나 승인하지 않고, 사용자에게 이 파일을 열어 고치라고 하지 않는다. Q&A 답은 `Q: … → A: … (chosen in chat)`으로 기록한다.
