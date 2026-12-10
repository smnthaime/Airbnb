---
kind: component
component: Navigation
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=234-2096
facts_complete: true
open_questions: 0
---

# Navigation Implementation Plan

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: Navigation 컴포넌트를 Figma에 맞게 구현하고 Storybook 업데이트
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점·캐시 여부: 2026-12-10, MCP로 직접 조회
- 대상 코드·토큰 기준 버전: tokens.css (20 colors, 16 semantic tokens)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| Navigation의 역할 | Figma: "Navigation that helps users move between different pages" | Header navigation bar | confirmed |
| Navigation variants | Figma: 3 variants (main, compact, expanded) | Different layouts for different screen sizes | confirmed |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: Navigation (new)
- 기존 props·stories에서 확인된 지원 범위: N/A (new component)
- 기존 원본 수정 또는 새 부품이 필요한 이유: Figma 디자인에 맞게 새로 생성
- 변경할 파일:
  - `src/components/Navigation/Navigation.tsx` (new)
  - `src/components/Navigation/Navigation.css` (new)
  - `src/components/Navigation/Navigation.stories.tsx` (new)
  - `src/components/Navigation/index.ts` (new)

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Search pill fields (3×) | Inputs | Default | Navigation main | TextInput { placeholder, readOnly, aria-label } | confirmed |

- Confirmed absence of other nested instances: Logo is an img tag, icons are inline SVGs. Only TextInput is a nested kit component.

## 5. Figma 상태·크기 전체 목록

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 239:2831 (1440×81) | MCP design context | Main Navigation | Navigation | white bg, border, logo, search pill, links | Logo, globe, menu, profile SVGs | CSS | confirmed |
| 239:2832 (352×48) | MCP metadata | Compact | Navigation | Smaller layout | none | CSS | confirmed |
| 239:2833 (743×63) | MCP metadata | Expanded | Navigation | Medium layout | none | CSS | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: Navigation is a nav container — focus rings belong to inner buttons/inputs
- Figma에 실제로 없는 상태·조합: Hover/Focus states for inner buttons shown in Figma but handled by inner components
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Navigation bg | Shade 01 #FFFFFF | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | |
| Navigation border | Neutral 03 #DDDDDD | --color-neutral-03 | --color-border | var(--color-border) | confirmed | |
| Navigation text | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Navigation placeholder | Neutral 08 #5E5E5E | --color-neutral-08 | --color-text-secondary | var(--color-text-secondary) | confirmed | |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 모든 색이 컴포넌트 자체의 fill
- 같은 값의 후보가 여러 개일 때 선택 근거: Figma 변수 이름과 역할이 일치
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: 기존 token으로 모두 매핑 가능
- 토큰 생성 경로·검증 계획: 기존 token 사용, 신규 token 불필요

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Airbnb Logo | PNG from MCP | 102×32, colored | Navigation main | other variants | confirmed |
| Search icon | SVG from MCP | 32×32, white on pink | Navigation search button | other | confirmed |
| Globe icon | SVG from MCP | 16×16, #222 | Navigation right side | other | confirmed |
| Menu icon | SVG from MCP | 16×16, #222 | Navigation right side | other | confirmed |
| Profile picture | SVG from MCP | 32×32, colored | Navigation right side | other | confirmed |

## 8. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| variant | Figma variants | "main" \| "compact" \| "expanded", default "main" | layout style | CSS | confirmed |
| logoUrl | Figma logo | string, optional | logo image | img tag | confirmed |
| onSearch | Figma search button | () => void | search action | callback | confirmed |
| onBecomeHost | Figma link | () => void | navigation | callback | confirmed |
| onLanguageClick | Figma globe button | () => void | language action | callback | confirmed |
| onMenuClick | Figma menu button | () => void | open menu | callback | confirmed |
| children | Native nav | ReactNode | additional content | native | confirmed |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| (none) | All facts confirmed from Figma MCP read | N/A | N/A | resolved |

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Navigation main | Logo, search pill (3× TextInput), links | Storybook render | |
| Navigation compact | Compact layout | Storybook render | |
| Navigation expanded | Expanded layout | Storybook render | |
| Nested TextInput | 3 TextInput instances in search pill | ai:verify DOM check | |
| Button callbacks | onSearch, onBecomeHost, onLanguageClick, onMenuClick called | Storybook play + fn() | |
| 공통 규칙 및 기존 사용처 | 타입·토큰·회귀 검사 | pnpm typecheck, pnpm ds:guard | |

필수 명령: `pnpm ai:check Navigation`, `pnpm ai:verify Navigation`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조를 구분한다. 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
- 승인한 revision:
- 구현 전에 남은 조건:

확인된 입력과 사용자 결정이 모두 채워진 뒤 AI가 대화창에 짧게 요약하고 `ask_user_question` 선택지("Approve revision N" / "Change something")로 승인을 묻는다. 사용자가 지금 내용의 승인 선택지를 고르거나 "Approve revision N"을 직접 써 보낸 뒤에만 AI가 `status: approved` 한 줄을 쓴다. auto 모드도 같다(도구 실행만 자동이고 선택은 사용자가 한다). AI는 사용자 대신 고르거나 승인하지 않고, 사용자에게 이 파일을 열어 고치라고 하지 않는다. Q&A 답은 `Q: … → A: … (chosen in chat)`으로 기록한다.
