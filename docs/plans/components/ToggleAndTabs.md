---
kind: component
components: [Toggle, Tabs]
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=235-1860
facts_complete: true
open_questions: 0
---

# Toggle and Tabs Implementation Plan

> AI는 확인된 사실·해석·질문을 구분해 작성한다. 사용자 승인 전 구현 파일을 수정하지 않는다. `approved`는 사용자만 확정한다. 미해결 항목을 없애기 위해 사실이나 답변을 지어내지 않는다.

## 1. 요청과 적용 규칙

- 요청한 작업: Figma에서 Toggle (235:1860)과 Tabs (234:3963) 컴포넌트를 구현하고 Storybook을 업데이트
- 읽은 공통 규칙: `docs/ai-component-workflow.md` v1.0
- 읽은 스펙: `docs/ai-design-system-spec.md` v1.1
- Figma 파일·노드·조회 시점·캐시 여부: 2026-12-10, MCP로 직접 조회
- 대상 코드·토큰 기준 버전: tokens.css (20 colors, 16 semantic tokens)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| Toggle의 역할 | Figma: "A toggle allows the user to switch between two mutually exclusive options" | on/off 스위치, 네이티브 checkbox 사용 | confirmed |
| Toggle 클릭 동작 | Figma instances show on/off states | `checked` prop으로 제어, onChange 콜백 | confirmed |
| Tabs의 역할 | Figma: Underline Tabs (icon+label+underline), Pill Tabs (rounded container) | 탭 전환 UI, button 요소 사용 | confirmed |
| Tabs 클릭 동작 | Figma shows Default/Focus/Pressed states | onClick으로 활성 탭 변경, keyboard navigation | confirmed |

## 3. 기존 부품과 변경 범위

- 동일 역할의 기존 컴포넌트: Checkbox (유사한 패턴 - label, subText, native input)
- 기존 props·stories에서 확인한 지원 범위: Checkbox는 indeterminate, invalid, label, subText 지원
- 기존 원본 수정 또는 새 부품이 필요한 이유: Toggle과 Tabs는 새로운 컴포넌트
- 변경할 파일:
  - `src/components/Toggle/Toggle.tsx` (new)
  - `src/components/Toggle/Toggle.css` (new)
  - `src/components/Toggle/Toggle.stories.tsx` (new)
  - `src/components/Toggle/index.ts` (new)
  - `src/components/Tabs/Tabs.tsx` (new)
  - `src/components/Tabs/Tabs.css` (new)
  - `src/components/Tabs/Tabs.stories.tsx` (new)
  - `src/components/Tabs/index.ts` (new)

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Toggle (239:3239-3244) | Toggle | on/off, medium/large | Toggle | none — native button with custom styling | confirmed |
| Toggle with Labels (239:3227-3238) | Toggle with Labels | with/without subtext, medium/large | Toggle | none — label and subText rendered inline | confirmed |
| Underline Tabs (239:3069-3084) | Underline Tabs | Default/Focus/Pressed, with/without icon | Tabs | none — icon rendered inline via TabItem.icon prop | confirmed |
| Pill Tabs (239:3085-3087) | Pill Tabs | Default/Focus | Tabs | none — variant="pill" changes container styling | confirmed |

- Confirmed absence of nested instances and evidence: Toggle and Tabs are independent components with no cross-dependencies. Each renders its own internal structure without importing the other.

## 5. Figma 상태·크기 전체 목록

### Toggle

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 239:3239 (48x32) | MCP design context | Default, off | Toggle track | Neutral 06 track, Shade 01 thumb | none | :checked selector | confirmed |
| 239:3240 (52x36) | MCP metadata | Default, off, large | Toggle track | Neutral 06 track, Shade 01 thumb | none | :checked selector | confirmed |
| 239:3241 (48x32) | MCP metadata | Default, on | Toggle track | Shade 02 track, Shade 01 thumb | none | :checked selector | confirmed |
| 239:3242 (48x32) | MCP metadata | Focus, off | Toggle track | Neutral 06 track + focus ring | none | :focus-visible | confirmed |
| 239:3243 (48x32) | MCP metadata | Pressed, off | Toggle track | Neutral 06 track, scaled thumb | none | :active | confirmed |
| 239:3244 (52x36) | MCP metadata | Default, on, large | Toggle track | Shade 02 track, Shade 01 thumb | none | :checked selector | confirmed |

### Tabs

| Figma 노드 ID / 조합 | 읽기 근거 | 발생 이벤트 또는 지속 상태 | 적용 영역 | 기본 상태와 다른 값·구조 | 아이콘 유무 | 코드 API/CSS 연결 | 확정 여부 |
|---|---|---|---|---|---|---|---|
| 239:3069 (40x65) | MCP design context | Default, with icon | Underline Tab | Icon + label + underline | Dome icon | [data-active] | confirmed |
| 239:3074 (60x75) | MCP design context | Focus, with icon | Underline Tab | Icon + label + focus border | Dome icon | :focus-visible | confirmed |
| 239:3073 (40x49) | MCP design context | Pressed, with icon | Underline Tab | Icon + label, no underline | Dome icon | :active | confirmed |
| 239:3085 (310x41) | MCP design context | Default | Pill Tabs container | Neutral 02 bg, rounded | none | [data-active] | confirmed |
| 239:3086 (310x41) | MCP design context | Focus | Pill Tabs container | Active tab: Shade 01 bg + focus border | none | :focus-visible | confirmed |

- Focus 링이 감싸는 정확한 범위와 근거: Toggle은 track 전체, Underline Tab은 icon+label 전체, Pill Tab은 개별 tab button
- Figma에 실제로 없는 상태·조합: Disabled 상태는 Figma에 명시적으로 표시되지 않음 (네이티브 disabled는 지원)
- 미조회/실패/잘린 응답과 필요한 추가 조회: 없음

## 6. 색·alpha·디자인 토큰 대응

| 요소 / 상태 | Figma 원본 값·alpha / 변수 ID | primitive | semantic / 역할 | 생성 CSS의 해석 값 | 값·역할 일치 여부 | 미확정 또는 새 매핑 필요 사유 |
|---|---|---|---|---|---|---|
| Toggle track off | Neutral 06 #B0B0B0 | --color-neutral-06 | --color-border | var(--color-border) | confirmed | |
| Toggle track on | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Toggle thumb | Shade 01 #FFFFFF | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | |
| Toggle focus ring | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Tab text | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Tab underline | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Tab focus border | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Pill bg inactive | Neutral 02 #EBEBEB | --color-neutral-02 | --color-bg | var(--color-bg) | confirmed | |
| Pill bg active | Shade 01 #FFFFFF | --color-shade-01 | --color-surface | var(--color-surface) | confirmed | |
| Toggle label text | Shade 02 #222222 | --color-shade-02 | --color-text | var(--color-text) | confirmed | |
| Toggle subtext | Neutral 08 #5E5E5E | --color-neutral-08 | --color-text-secondary | var(--color-text-secondary) | confirmed | |

- 컴포넌트 fill과 Figma 부모 배경을 구분한 결과: 모든 색이 컴포넌트 자체의 fill, 부모 배경과 무관
- 같은 값의 후보가 여러 개일 때 선택 근거: Figma 변수 이름과 역할이 일치
- 신규 token의 사용처와 기존 token으로 처리할 수 없는 이유: 기존 token으로 모두 매핑 가능
- 토큰 생성 경로·검증 계획: 기존 token 사용, 신규 token 불필요

## 7. 원본 아이콘·asset

| asset / Figma 노드 | 원본 파일/벡터 경로 또는 해시 | 크기·색·stroke·회전 | 나타나는 상태·조합 | 나타나지 않는 상태·조합 | 확인 여부 |
|---|---|---|---|---|---|
| Dome icon (235:1803) | SVG from MCP | 24x24, Shade 02 stroke | Underline Tab Default/Focus/Pressed | Pill Tab, Toggle | confirmed |

- Toggle과 Pill Tab은 아이콘 없음
- Underline Tab은 선택적 아이콘 (icon prop으로 제어)

## 8. 공개 API와 실제 기능

### Toggle

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| checked | Figma on/off states | boolean, default false | track color 변경 | native checkbox | confirmed |
| onChange | Figma click interaction | (e) => void | 부모 상태 업데이트 | native | confirmed |
| label | Figma "Translation" text | string, optional | label 표시 | native label | confirmed |
| subText | Figma subtext | string, optional | subtext 표시 | native | confirmed |
| size | Figma 48x32, 52x36 | "medium" \| "large", default "medium" | track 크기 변경 | CSS | confirmed |
| disabled | Native requirement | boolean, default false | opacity, pointer-events | native disabled | confirmed |

### Tabs

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| variant | Figma Underline/Pill | "underline" \| "pill", default "underline" | 렌더링 방식 변경 | CSS | confirmed |
| activeTab | Figma active state | string (tab id) | active tab 표시 | CSS [data-active] | confirmed |
| onTabChange | Figma click interaction | (tabId) => void | 활성 탭 변경 | native button | confirmed |
| children | Figma tab items | Tab[] | 탭 목록 렌더링 | native | confirmed |
| disabled | Native requirement | boolean, default false | opacity, pointer-events | native disabled | confirmed |

### Tabs.Tab (sub-component)

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 / 결과 | 키보드·disabled 처리 | 사용자 확정 |
|---|---|---|---|---|---|
| id | Tab identification | string, required | activeTab 매칭 | native | confirmed |
| label | Figma tab text | string, required | 탭 텍스트 | native | confirmed |
| icon | Figma Dome icon | ReactNode, optional | 아이콘 표시 | SVG | confirmed |
| disabled | Per-tab disable | boolean, default false | opacity, no click | native disabled | confirmed |

## 9. Q&A와 사용자 결정

| 질문 ID | 미확정 항목과 근거 | 선택지 / 각 선택의 영향 | 사용자 답 | 해결 상태 |
|---|---|---|---|---|
| Q-01 | Toggle nested instances | One component vs separate | One Toggle component | resolved |
| Q-02 | Tabs facts file | MCP now vs new message | Use MCP now | resolved |

답을 받으면 사실·상태·토큰·API 표도 함께 갱신한다. 모든 필요한 질문이 해결된 경우에만 `open_questions: 0`을 기록한다. 사용자의 새 수정이 기존 승인 내용을 바꾸면 revision을 올리고 재검토 상태로 바꾼다.

## 10. 검증 계획

| 확인 대상 | 원본의 기대 결과 | 검사 방법 | 완료 증거 |
|---|---|---|---|
| Toggle 기본 상태 | Neutral 06 track, Shade 01 thumb | Storybook render + computed style | |
| Toggle on 상태 | Shade 02 track, Shade 01 thumb | Storybook render + computed style | |
| Toggle focus | 2px Shade 02 ring | Storybook play + :focus-visible | |
| Toggle with labels | Label + optional subtext + toggle | Storybook render | |
| Toggle sizes | 48x32 (medium), 52x36 (large) | Storybook render + computed style | |
| Underline Tab default | Icon + label + underline | Storybook render | |
| Underline Tab focus | Focus border around icon+label | Storybook play + :focus-visible | |
| Underline Tab pressed | No underline | Storybook play + :active | |
| Pill Tab default | Neutral 02 bg, rounded | Storybook render | |
| Pill Tab active | Shade 01 bg, focus border | Storybook render + [data-active] | |
| Tab click | onTabChange called | Storybook play + fn() assertion | |
| Toggle click | onChange called | Storybook play + fn() assertion | |
| Keyboard navigation | Tab/Space works | Storybook play + userEvent | |
| Disabled state | No interaction, opacity | Storybook render + play | |
| 공통 규칙 및 기존 사용처 | 타입·토큰·회귀 검사 | pnpm typecheck, pnpm ds:guard | |

필수 명령: `pnpm ai:check Toggle`, `pnpm ai:verify Toggle`, `pnpm ai:check Tabs`, `pnpm ai:verify Tabs`, `pnpm typecheck`, `pnpm ds:guard`. 명령 검사와 시각 원본 대조를 구분한다. 아직 수행하지 않은 검사는 통과라고 적지 않는다.

## 11. 사용자 검토

- 계획 내용에 대한 사용자 수정·결정:
- 승인한 revision:
- 구현 전에 남은 조건:

확인된 입력과 사용자 결정이 모두 채워진 뒤 AI가 대화창에 짧게 요약하고 `ask_user_question` 선택지("Approve revision N" / "Change something")로 승인을 묻는다. 사용자가 지금 내용의 승인 선택지를 고르거나 "Approve revision N"을 직접 써 보낸 뒤에만 AI가 `status: approved` 한 줄을 쓴다. auto 모드도 같다(도구 실행만 자동이고 선택은 사용자가 한다). AI는 사용자 대신 고르거나 승인하지 않고, 사용자에게 이 파일을 열어 고치라고 하지 않는다. Q&A 답은 `Q: … → A: … (chosen in chat)`으로 기록한다.
