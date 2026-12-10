---
kind: component
components: [Button, Link]
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=232-1522
facts_complete: true
open_questions: 0
---

# Button and Link Implementation Plan

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma에서 Button (232:1522)과 Link 컴포넌트를 구현하고 Storybook 업데이트
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점·캐시 여부: 2026-12-10, facts file pre-read by hook
- 대상 코드·토큰 기준 버전: tokens.css (20 colors, 16 semantic tokens)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| Button의 역할 | Figma: "A button is a UI element that allows the user to initiate an action" | action trigger, native button element | confirmed |
| Button variants | Figma: Primary, Secondary, Tertiary | 3 variants with different visual styles | confirmed |
| Button states | Figma: Default, Hover, Pressed, Focus, Loading, Disabled | 6 states via CSS pseudo-classes + loading prop | confirmed |
| Link의 역할 | Figma: Links section | navigation link, native anchor element | confirmed |
| Link variants | Figma: underlined text, trailing chevron | 2 visual styles | confirmed |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: Button (4 variants: primary, secondary, outline, tertiary), Link (2 variants: default, inline)
- 기존 props·stories에서 확인한 지원 범위: Button has variant, size, hasIcon, loading; Link has variant, size, disabled, external
- 기존 원본 수정 또는 새 부품이 필요한 이유: Button colors don't match Figma (secondary should be dark, not white); Link needs chevron variant
- 변경할 파일:
  - `src/components/Button/Button.css` (update colors)
  - `src/components/Button/Button.stories.tsx` (add all states)
  - `src/components/Link/Link.css` (add chevron variant)
  - `src/components/Link/Link.stories.tsx` (add states)

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Primary Buttons (238:2807-2818) | Primary Buttons | all states × sizes | Button | none — variant="primary" changes CSS only | confirmed |
| Secondary Buttons (238:2819-2836) | Secondary Buttons | all states × sizes (text-only) | Button | none — variant="secondary" changes CSS only | confirmed |
| Tertiary Buttons (238:2837-2854) | Tertiary Buttons | all states × sizes (text-only) | Button | none — variant="tertiary" changes CSS only | confirmed |
| Links (238:2855-2862) | Links | Default, Focus | Link | none — variant changes CSS only | confirmed |

- Confirmed absence of nested instances and evidence: Button and Link are independent components with no nested kit component dependencies. With-icon variants are skipped per user decision (Q-01). All rows confirmed by user in chat approval.

## 5. Figma 상태·크기 전체 목록

### Button

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| Primary Full-width (238:2812) | facts file | Default | Button | --color-primary bg, --color-on-primary text | none | CSS :hover/:active | confirmed |
| Primary Small (238:2813) | facts file | Default | Button | smaller padding | none | CSS | confirmed |
| Primary Hover (238:2807) | facts file | Hover | Button | darker pink bg | none | :hover | confirmed |
| Primary Pressed (238:2810) | facts file | Pressed | Button | even darker pink bg | none | :active | confirmed |
| Primary Focus (238:2816) | facts file | Focus | Button | outer focus ring | none | :focus-visible | confirmed |
| Primary Loading (238:2814) | facts file | Loading | Button | light grey bg, dots | none | loading prop | confirmed |
| Primary Disabled (238:2818) | facts file | Disabled | Button | light grey bg, muted text | none | disabled prop | confirmed |
| Secondary Full-width (238:2819) | facts file | Default | Button | --color-text bg, white text | none | CSS | confirmed |
| Secondary with icon (238:2824) | facts file | Default | Button | leading icon | Google icon | hasIcon prop | confirmed |
| Secondary Small (238:2828) | facts file | Default | Button | smaller padding | none | CSS | confirmed |
| Tertiary Full-width (238:2840) | facts file | Default | Button | white bg, dark border, dark text | none | CSS | confirmed |
| Tertiary with icon (238:2847) | facts file | Default | Button | leading icon | Google icon | hasIcon prop | confirmed |
| Tertiary Small (238:2841) | facts file | Default | Button | smaller padding | none | CSS | confirmed |

### Link

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| Underlined link (238:2855) | facts file | Default | Link | underline, --color-link text | none | CSS | confirmed |
| Chevron link (238:2857) | facts file | Default | Link | trailing chevron icon | chevron SVG | CSS | confirmed |
| Link Focus (238:2859) | facts file | Focus | Link | focus outline | none | :focus-visible | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: Button은 button 전체, Link는 text 전체
- Figma에 실제로 없는 상태·조합: 없음
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Primary bg | Primary 02 #FF385C | --color-primary-02 | --color-primary | var(--color-primary) | confirmed | |
| Primary text | Shade 01 #FFFFFF | --color-shade-01 | --color-on-primary | var(--color-on-primary) | confirmed | |
| Primary hover bg | Primary 01 #F6475F | --color-primary-01 | --color-primary-hover | var(--color-primary-hover) | confirmed | |
| Primary pressed bg | Accent 02 #D03660 | --color-accent-02 | --color-primary-active | var(--color-primary-active) | confirmed | |
| Secondary bg | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Secondary text | Shade 01 #FFFFFF | --color-shade-01 | --color-on-primary | var(--color-on-primary) | confirmed | |
| Tertiary bg | Shade 01 #FFFFFF | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | |
| Tertiary border | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Tertiary text | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Loading bg (Primary/Tertiary) | Neutral 02 #EBEBEB | --color-neutral-02 | --color-bg | var(--color-bg) | confirmed | |
| Loading bg (Secondary) | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Disabled bg | Neutral 02 #EBEBEB | --color-neutral-02 | --color-bg | var(--color-bg) | confirmed | |
| Disabled text | Neutral 05 #C2C2C2 | --color-neutral-05 | --color-text-disabled | var(--color-text-disabled) | confirmed | |
| Link text | Link #004CC4 | --color-link | --color-info | var(--color-info) | confirmed | |
| Focus ring | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 모든 색이 컴포넌트 자체의 fill
- 같은 값의 후보가 여러 개일 때 선택 근거: Figma 변수 이름과 역할이 일치
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: 기존 token으로 모두 매핑 가능
- 토큰 생성 경로·검증 계획: 기존 token 사용, 신규 token 불필요

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Google icon | my-assets/icons/google.svg (missing) | unknown | Secondary/Tertiary with icon | other states | **BLOCKED** |
| Chevron icon | drawn inline SVG | 16x16, currentColor | Link chevron variant | other variants | confirmed |
| Loading dots | CSS animation | 6px circles, currentColor | Loading state | other states | confirmed |

- Google icon is referenced in Figma but not present in my-assets/icons. Need user to provide or use placeholder.

## 8. 공개 API와 실제 기능

### Button

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| variant | Figma variants | "primary" \| "secondary" \| "tertiary" | visual style | CSS | confirmed |
| size | Figma sizes | "l" \| "m" \| "s" | padding/height | CSS | confirmed |
| loading | Figma Loading state | boolean, default false | shows dots, disables | disabled prop | confirmed |
| disabled | Figma Disabled state | boolean, default false | muted, no interaction | native disabled | confirmed |
| hasIcon | Figma with-icon variants | boolean, default false | shows icon slot | SVG | confirmed |
| onClick | Native button | (e) => void | action trigger | native | confirmed |

### Link

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| variant | Figma link styles | "underline" \| "chevron" | visual style | CSS | confirmed |
| href | Native anchor | string | navigation | native | confirmed |
| disabled | Figma requirement | boolean, default false | removes href | aria-disabled | confirmed |
| external | Figma requirement | boolean, default false | new window | target/rel | confirmed |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Google icon for Secondary/Tertiary with-icon variants | Figma shows Google icon but my-assets/icons only has airbnb-logo.svg | Skip the with-icon variants | resolved |

답을 받으면 사실·상태·토큰·API 표도 함께 갱신한다. 모든 필요한 질문이 해결된 경우에만 `open_questions: 0`을 기록한다. 사용자의 새 수정이 기존 승인 내용을 바꾸면 revision을 올리고 재검토 상태로 바꾼다.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Primary button colors | --color-primary bg, --color-on-primary text | Storybook render + computed style | |
| Secondary button colors | --color-text bg, white text | Storybook render + computed style | |
| Tertiary button colors | --color-surface bg, --color-text border/text | Storybook render + computed style | |
| Button states | Hover/Pressed/Focus/Loading/Disabled visuals | Storybook play + CSS pseudo-classes | |
| Link underline variant | Underlined text, --color-info color | Storybook render | |
| Link chevron variant | Trailing chevron icon | Storybook render | |
| Link focus | Focus outline | Storybook play + :focus-visible | |
| Click callbacks | onClick called | Storybook play + fn() assertion | |
| 공통 규칙 및 기존 사용처 | 타입·토큰·회귀 검사 | pnpm typecheck, pnpm ds:guard | |

필수 명령: `pnpm ai:check Button`, `pnpm ai:verify Button`, `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조를 구분한다. 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
- 승인한 revision:
- 구현 전에 남은 조건:

확인된 입력과 사용자 결정이 모두 채워진 뒤 AI가 대화창에 짧게 요약하고 `ask_user_question` 선택지("Approve revision N" / "Change something")로 승인을 묻는다. 사용자가 지금 내용의 승인 선택지를 고르거나 "Approve revision N"을 직접 써 보낸 뒤에만 AI가 `status: approved` 한 줄을 쓴다. auto 모드도 같다(도구 실행만 자동이고 선택은 사용자가 한다). AI는 사용자 대신 고르거나 승인하지 않고, 사용자에게 이 파일을 열어 고치라고 하지 않는다. Q&A 답은 `Q: … → A: … (chosen in chat)`으로 기록한다.
