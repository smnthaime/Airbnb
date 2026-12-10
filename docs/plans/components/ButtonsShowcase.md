---
kind: component
components: [ButtonsShowcase, Button]
revision: 2
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=232-1522&m=dev
facts_complete: true
open_questions: 0
---

# Buttons Showcase 컴포넌트 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 232:1522 (Buttons showcase section) 구현 + Storybook 업데이트
- Figma 파일·노드: Airbnb UI Kit Community, node 232:1522, 2026-11-26 hook pre-read
- 대상 코드: 기존 Button 컴포넌트 (`src/components/Button/`) 재사용

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: Buttons 섹션, 4개 버튼 타입 × 6개 상태 × 2개 크기 matrix | Foundation showcase 컴포넌트. Storybook에서 모든 버튼 변형을 한눈에 확인 | Foundation showcase (chosen in chat — earlier Typography session pattern) |
| 누를 수 있는 영역 | 각 버튼 인스턴스는 실제 Button 컴포넌트 | 클릭 가능 (Button의 기본 동작) | Confirmed |
| 키보드·포커스 범위 | Button 컴포넌트의 :focus-visible | Tab으로 포커스 이동 가능 | Confirmed |

## 3. 기존 부품과 변경 범위

- 기존 Button 컴포넌트 재사용: `src/components/Button/Button.tsx`
- variant 매핑:
  - Primary Buttons → `variant="primary"`
  - Secondary Buttons → `variant="secondary"`
  - Tertiary Buttons → `variant="outline"`
- Links → 별도 Link 컴포넌트 (이전 계획에서 다루음, 이 컴포넌트에서는 제외)
- 변경할 파일: `src/components/ButtonsShowcase/ButtonsShowcase.tsx` (신규), `.css` (신규), `.stories.tsx` (신규), `index.ts` (신규)

## 4. Nested parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Primary Buttons (238:2807~2818) | Primary Buttons | Default/Hover/Pressed/Focus/Loading/Disabled × Full-width/Small | Buttons (232:1522) | Button { variant="primary" } | confirmed |
| Secondary Buttons (238:2819~2836) | Secondary Buttons | Default/Hover/Pressed/Focus/Loading/Disabled × Full-width/Small | Buttons (232:1522) | Button { variant="secondary" } | confirmed |
| Tertiary Buttons (238:2837~2854) | Tertiary Buttons | Default/Hover/Pressed/Focus/Loading/Disabled × Full-width/Small | Buttons (232:1522) | Button { variant="outline" } | confirmed |
| Links (238:2855~2862) | Links | Default/Focus × Small/Medium, Subtle/Legal | Buttons (232:1522) | none — excluded from this showcase (separate Link component) | confirmed |

- Confirmed absence: Links는 별도 컴포넌트로 처리. 이 showcase에서는 Button 3개 타입만 표시.

## 5. Figma 상태·크기 전체 목록

Matrix 구조 (Figma 레이아웃 그대로):

| 열 (상태) | Default | Hover | Pressed | Focus | Loading | Disabled |
|---|---|---|---|---|---|---|
| 행 (크기) | Full-width (520px) / Small (91px) | 동일 | 동일 | 동일 | 동일 | 동일 |

3개 버튼 타입 (Primary/Secondary/Tertiary) × 6개 상태 × 2개 크기 = 36개 버튼 인스턴스

- Focus 상태: CSS :focus-visible로 처리 (prop 아님)
- Hover/Pressed 상태: CSS :hover/:active로 처리 (prop 아님)
- Loading 상태: Button에 `loading` prop 추가 필요 (기존 Button에 없음)
- Disabled 상태: native `disabled` 속성

## 6. 색·alpha·디자인 토큰 대응

기존 Button 컴포넌트의 토큰 매핑 사용:
- Primary: --color-primary background, --color-on-primary text
- Secondary: --color-surface-raised background, --color-text text, --color-border border
- Outline (Tertiary): transparent background, --color-border-strong border, --color-text text
- Disabled: --color-text-disabled

## 7. 공개 API와 실제 기능

ButtonsShowcase는 showcase 전용이므로 공개 API 최소화:
- prop 없음 (고정 레이아웃)
- 내부적으로 Button 컴포넌트 렌더

## 8. Q&A

질문 없음 — 모든 사실이 Figma에서 확인됨.

## 9. 검증 계획

| 확인 대상 | 검사 방법 |
|---|---|
| 36개 버튼 모두 표시 | Storybook Matrix story |
| 상태별 시각 차이 | computed style 대조 |
| Loading 상태 | Button에 loading prop 추가 후 확인 |
| Disabled 상태 | native disabled 확인 |

필수 명령: `pnpm ai:check ButtonsShowcase`, `pnpm ai:verify ButtonsShowcase`, `pnpm typecheck`, `pnpm ds:guard`
