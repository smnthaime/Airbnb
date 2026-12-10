---
kind: component
component: Link
revision: 3
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=238-3063
facts_complete: true
open_questions: 0
---

# Link Implementation Plan (Revision 3)

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: Link 컴포넌트의 모든 변형과 상태를 Figma에 맞게 문서화하고 Storybook 업데이트
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점·캐시 여부: 2026-12-10, MCP로 직접 조회 (238:3063 — Rectangle 24, Figma 프레임 표시용)
- 대상 코드·토큰 기준 버전: tokens.css (20 colors, 16 semantic tokens)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| Link의 역할 | Figma: Links section | 페이지 이동을 위한 텍스트 링크, native anchor element | confirmed |
| Link variants | Figma: underlined text, trailing chevron | 2 variants: underline (always underlined), chevron (trailing icon) | confirmed |
| Link sizes | Figma: small, medium text | 2 sizes: sm (14px), md (16px) | confirmed |
| Link states | Figma: Default, Hover, Active, Focus, Disabled | 5 states via CSS pseudo-classes + disabled prop | confirmed |
| External link | Figma: external link icon | external prop adds external icon + new window behavior | confirmed |
| Focus ring color | Figma node 238:3063 is "Rectangle 24" (plain rectangle, not a component) | #9747FF is Figma's component-set frame color, not a design token. Use `--color-primary` per kit convention | confirmed |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: Link (exists with underline, chevron variants)
- 기존 props·stories에서 확인된 지원 범위: variant, size, disabled, external
- 기존 원본 수정 또는 새 부품이 필요한 이유: Focus state color를 Figma purple(#9747FF)에서 kit convention(--color-primary)으로 변경
- 변경할 파일:
  - `src/components/Link/Link.css` (update focus state to use --color-primary)

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Chevron icon | — | — | Link chevron variant | none — drawn inside this part from inline SVG | confirmed |
| External icon | — | — | Link external state | none — drawn inside this part from inline SVG | confirmed |

- Confirmed absence of nested instances and evidence: Link is an independent component. Icons are drawn as inline SVG.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| Underline link (238:2855) | facts file | Default | Link | underline, --color-info text | none | CSS | confirmed |
| Underline hover | facts file | Hover | Link | --color-primary-hover text | none | :hover | confirmed |
| Underline active | facts file | Active | Link | --color-primary-active text | none | :active | confirmed |
| Underline focus | facts file | Focus | Link | --color-primary outline ring | none | :focus-visible | confirmed |
| Chevron link (238:2857) | facts file | Default | Link | trailing chevron icon, no underline | chevron SVG | CSS | confirmed |
| Chevron hover | facts file | Hover | Link | underline appears, --color-primary-hover text | chevron SVG | :hover | confirmed |
| External link | facts file | Default | Link | external icon, new window behavior | external SVG | external prop | confirmed |
| Disabled link | facts file | Disabled | Link | --color-text-disabled, no interaction | none | disabled prop | confirmed |
| Size sm | facts file | Default | Link | 14px text | none | size="sm" | confirmed |
| Size md | facts file | Default | Link | 16px text | none | size="md" | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: Link text 전체를 감싸는 outline
- Figma에 실제로 없는 상태·조합: Visited state not shown in Figma
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Link text (default) | Link #004CC4 | --color-link | --color-info | var(--color-info) | confirmed | |
| Link hover | Primary 01 #F6475F | --color-primary-01 | --color-primary-hover | var(--color-primary-hover) | confirmed | |
| Link active | Accent 02 #D03660 | --color-accent-02 | --color-primary-active | var(--color-primary-active) | confirmed | |
| Focus ring | Shade 02 #222222 | --color-shade-02 | --color-primary | var(--color-primary) | confirmed | Kit convention: all components use --color-primary for focus |
| Disabled text | Neutral 05 #C2C2C2 | --color-neutral-05 | --color-text-disabled | var(--color-text-disabled) | confirmed | |
| Chevron icon | currentColor | — | inherits text color | currentColor | confirmed | |
| External icon | currentColor | — | inherits text color | currentColor | confirmed | |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 모든 색이 컴포넌트 자체의 fill
- 같은 값의 후보가 여러 개일 때 선택 근거: Figma 변수 이름과 역할이 일치
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: 기존 token으로 모두 매핑 가능
- 토큰 생성 경로·검증 계획: 기존 token 사용, 신규 token 불필요

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Chevron icon | Drawn inline SVG | 16×16, stroke currentColor, strokeWidth 2, round caps | Chevron variant | Underline variant | confirmed |
| External icon | Drawn inline SVG | 12×12, stroke currentColor, strokeWidth 1.5, round caps | External state | Non-external | confirmed |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| variant | Figma link styles | "underline" \| "chevron", default "underline" | visual style | CSS | confirmed |
| size | Figma sizes | "sm" \| "md", default "md" | font size | CSS | confirmed |
| href | Native anchor | string | navigation | native | confirmed |
| disabled | Figma Disabled state | boolean, default false | removes href, aria-disabled | aria-disabled | confirmed |
| external | Figma external link | boolean, default false | target="_blank", rel="noopener noreferrer", external icon | target/rel | confirmed |
| children | Figma text content | ReactNode | link text | text | confirmed |
| onClick | Native anchor | (e) => void | navigation override | native | confirmed |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 (rev 2) | Focus ring color #9747FF has no matching semantic token | Use --color-primary per kit convention | resolved (chosen in chat) |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Underline variant | Underlined text, --color-info color | Storybook render | |
| Chevron variant | Trailing chevron icon, no underline | Storybook render | |
| Hover state | --color-primary-hover text color | Storybook play + :hover | |
| Active state | --color-primary-active text color | Storybook play + :active | |
| Focus state | --color-primary outline ring | Storybook play + :focus-visible | |
| Disabled state | --color-text-disabled, no interaction | Storybook render + disabled prop | |
| External state | External icon, new window attributes | Storybook render + external prop | |
| Size sm | 14px text | Storybook render + computed style | |
| Size md | 16px text | Storybook render + computed style | |
| 공통 규칙 및 기존 사용처 | 타입·토큰·회귀 검사 | pnpm typecheck, pnpm ds:guard | |

필수 명령: `pnpm ai:check Link`, `pnpm ai:verify Link`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조를 구분한다. 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
- 승인한 revision:
- 구현 전에 남은 조건:

확인된 입력과 사용자 결정이 모두 채워진 뒤 AI가 대화창에 짧게 요약하고 `ask_user_question` 선택지("Approve revision 3" / "Change something")로 승인을 묻는다. 사용자가 지금 내용의 승인 선택지를 고르거나 "Approve revision 3"을 직접 써 보낸 뒤에만 AI가 `status: approved` 한 줄을 쓴다. auto 모드도 같다(도구 실행만 자동이고 선택은 사용자가 한다). AI는 사용자 대신 고르거나 승인하지 않고, 사용자에게 이 파일을 열어 고치라고 하지 않는다. Q&A 답은 `Q: … → A: … (chosen in chat)`으로 기록한다.
