---
kind: component
component: Accordion
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=229-2428&m=dev
facts_complete: true
open_questions: 0
---

# Accordion 컴포넌트 업데이트 계획

## 1. 요청과 적용 규칙

- 요청한 작업: Figma node 229:2428 (Accordion) 구현 + Storybook 업데이트
- Figma 파일·노드: Airbnb UI Kit Community, node 229:2428, 2026-11-26 hook pre-read + MCP 조회
- 기존 Accordion 컴포넌트 업데이트 (starter → Figma 디자인)

## 2. 컴포넌트의 역할과 AI의 해석

| 항목 | 확인된 사실과 출처 | AI의 해석 | 사용자의 확정/정정 |
|---|---|---|---|
| 부품의 역할 | Figma: Accordion 섹션, 제목 클릭 시 내용 펼침/접기 | 기존 Accordion과 동일 — WAI-ARIA accordion pattern | Confirmed (기존 구현 유지) |
| 누를 수 있는 영역 | 제목 행 전체 (title + chevron) | 기존 trigger button과 동일 | Confirmed |
| 키보드·포커스 범위 | ↑↓ Home End로 제목 간 이동, Enter/Space로 펼침/접기 | 기존 onKeyDown과 동일 | Confirmed |

## 3. 기존 부품과 변경 범위

- 기존 Accordion: `src/components/Accordion/Accordion.tsx`, `.css`, `.stories.tsx`
- API 변경 없음 — items 기반 API 유지
- CSS 업데이트: Figma 디자인에 맞게 typography와 spacing 조정
- Stories 업데이트: Figma Accordion 내용으로 샘플 데이터 교체

## 4. Nested parts

없음 — Accordion은 자체적으로 title/chevron/content를 렌더링. 외부 컴포넌트 의존 없음.

## 5. Figma 상태·크기 전체 목록

| 상태 | 설명 | CSS 처리 |
|---|---|---|
| Closed | 제목만 표시, chevron 아래 방향 | aria-expanded="false" | Confirmed |
| Open (state=true) | 내용 표시, chevron 회전 | aria-expanded="true" | Confirmed (Recommended) (chosen in chat) |
| Hover | trigger 배경 변화 | :hover 의사클래스 | Confirmed |
| Focus | trigger 포커스 링 | :focus-visible 의사클래스 | Confirmed |
| Disabled | 비활성화 | disabled 속성 | Confirmed |

크기: Figma는 단일 크기만 보여줌 (title 22px, content 18px). 기존 sm/md/lg 유지.

## 6. 색·alpha·디자인 토큰 대응

| 요소 | Figma 값 | 기존 토큰 | 매핑 |
|---|---|---|---|
| 제목 색 | #222222 | --color-text | 일치 |
| 내용 색 | #717171 | --color-text-secondary | 일치 |
| border | #DDDDDD | --color-border | 일치 |
| 링크 색 | #222222 | --color-text | 일치 |
| chevron | #222222 | --color-text | 기존 --color-text-secondary에서 변경 필요 |

## 7. 원본 아이콘·asset

| asset | Figma 노드 | 크기 | 색상 | 확인 여부 |
|---|---|---|---|---|
| Chevron (Medium) | 208:3208 / 232:2152 | 16×16 | #222 | 기존 SVG chevron과 동일 |

## 8. 공개 API와 실제 기능

API 변경 없음. 기존 AccordionProps 유지.

## 9. Q&A

질문 없음.

## 10. 검증 계획

| 확인 대상 | 검사 방법 |
|---|---|
| 펼침/접기 동작 | Storybook play: click trigger → content 표시 확인 |
| 키보드 네비게이션 | Tab/↑↓/Enter 테스트 |
| Typography | computed style: title 22px, content 18px |
| Chevron 회전 | aria-expanded="true" 시 180° 회전 |

필수 명령: `pnpm ai:check Accordion`, `pnpm ai:verify Accordion`, `pnpm typecheck`, `pnpm ds:guard`
