---
kind: component
component: Typography
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=245-3517&m=dev
facts_complete: true
open_questions: 0
---

# Typography 컴포넌트 구현 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 245:3517 (Typography showcase) 구현 + Storybook 업데이트
- Figma 파일·노드: Airbnb UI Kit Community, node 245:3517, 2026-11-26 MCP 조회
- 대상 코드·토큰 기준 버전: tokens.css에 --font-type-* 토큰 16개 생성됨 (pnpm ds:figma로 자동 생성)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: Typography 섹션, 16개 텍스트 스타일 표시 | Foundation showcase 컴포넌트. Storybook에서 모든 텍스트 스타일을 한눈에 확인 | Foundation showcase (chosen in chat) |
| 누를 수 있는 영역 | 정적 텍스트 표시만 | 클릭/상호작용 없음 | No interaction (chosen in chat) |
| 키보드·포커스 범위 | 정적 텍스트 | Tab 대상 아님 | No interaction (chosen in chat) |

## 3. 기존 부품과 변경 범위

- 기존 Text 컴포넌트: body/body-sm/title 3개 variant. Typography는 별도 showcase 컴포넌트로 생성.
- 변경할 파일: `src/components/Typography/Typography.tsx` (신규), `Typography.css` (신규), `Typography.stories.tsx` (신규), `index.ts` (신규)

## 4. Nested parts

없음 — 순수 텍스트 표시 컴포넌트.

## 5. Figma 상태·크기 전체 목록

16개 텍스트 스타일 (모두 static, 상태 변화 없음):

| Figma 스타일 | 크기 | weight | lineHeight | CSS 토큰 매핑 |
|---|---|---|---|---|
| Header/22pt Regular | 22px | 400 | 100% | --text-type-header-22pt-regular |
| Header/22pt Semibold | 22px | 590 | 100% | --text-type-header-22pt-semibold |
| Body Copy/18pt Regular | 18px | 400 | 24px | --text-type-body-copy-18pt-regular |
| Body Copy/18pt Medium | 18px | 510 | 24px | --text-type-body-copy-18pt-medium |
| Body Copy/18pt Semibold | 18px | 590 | 100% | --text-type-body-copy-18pt-semibold |
| Body Copy/16pt Regular | 16px | 400 | 100% | --text-type-body-copy-16pt-regular |
| Body Copy/16pt Semibold | 16px | 590 | 100% | --text-type-body-copy-16pt-semibold |
| Body Copy/16pt Regular Underlined | 16px | 400 | 100% + underline | --text-type-body-copy-16pt-regular-underlined |
| Body Copy/14pt Regular | 14px | 400 | 100% | --text-type-body-copy-14pt-regular |
| Body Copy/14pt Semibold | 14px | 590 | 100% | --text-type-body-copy-14pt-semibold |
| Body Copy/13pt Regular | 13px | 400 | 100% | --text-type-body-copy-13pt-regular |
| Body Copy/13pt Semibold | 13px | 590 | 100% | --text-type-body-copy-13pt-semibold |
| Body Copy/12pt Regular | 12px | 400 | 100% | --text-type-body-copy-12pt-regular |
| Body Copy/12pt Semibold | 12px | 590 | 100% | --text-type-body-copy-12pt-semibold |
| Body Copy/12pt Semibold Underlined | 12px | 590 | 100% + underline | --text-type-body-copy-12pt-semibold-underlined |
| Micro Text/10pt Semibold | 10px | 590 | 100% | --text-type-mirco-text-10pt-semibold |

## 6. 색·alpha·디자인 토큰 대응

모든 텍스트: --color-text (Shade 02: #222222). 별도 색 변화 없음.

## 7. 공개 API와 실제 기능

| prop / 이벤트 | 근거 | 기본값·허용값 | 실제 동작 |
|---|---|---|---|
| children | 텍스트 내용 | ReactNode | 표시할 텍스트 |
| variant | 16개 스타일 중 선택 | "body-copy-16pt-regular" | 해당 typography 토큰 적용 |
| as | HTML 태그 | "span" | span/p/h1~h6 |

## 8. Q&A

질문 없음 — 모든 사실이 Figma에서 확인됨.

## 9. 검증 계획

| 확인 대상 | 검사 방법 |
|---|---|
| 16개 스타일 모두 표시 | Storybook Matrix story |
| 토큰 참조 | computed style 대조 |
| Underlined 스타일 | text-decoration 확인 |

필수 명령: `pnpm ai:check Typography`, `pnpm ai:verify Typography`, `pnpm typecheck`, `pnpm ds:guard`
