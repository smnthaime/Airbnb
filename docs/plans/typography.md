---
kind: typography
revision: 1
status: review-required
source_url: https://www.figma.com/design/dvJLozynMkgs51Xpwgbwig/Airbnb-UI-Kit--Community-?node-id=245-3517&m=dev
typography_hash: pending
base_hash: pending
content_hash: pending
open_questions: 0
font_check: confirmed
---
# Typography 변경 계획 — Airbnb UI Kit 글자 스타일 적용

Figma 파일/노드·조회 시점: Airbnb UI Kit Community, node 245:3517 (Typography), 2026-11-26 MCP 조회.
학생이 선택한 대표 글꼴: SF Pro (Figma 원본). 컴퓨터 기본 Apple 시스템 글꼴이며 Windows에서는 대체 글꼴로 렌더됩니다.

가져온 파일의 `typography.styles`에서 16개 스타일을 확인했습니다. 아래 표에는 **바꿀 기존 토큰만** 한 번씩 적습니다. 나머지는 유지합니다.

<!-- typography-mappings:start -->
| 기존 CSS 토큰 | Figma 스타일 이름 | 필드 | 원본 값 | 단위/참조 확인 | 근거 |
|---|---|---|---|---|---|
| --font-sans | Body Copy/18pt Semibold | fontFamily | "SF Pro" | - | 모든 스타일이 SF Pro 사용 |
| --text-body-2 | Body Copy/14pt Regular | size | 14 | px | 본문 작은 크기 |
| --text-body-1 | Body Copy/16pt Regular | size | 16 | px | 본문 기본 크기 |
| --text-title | Header/22pt Semibold | size | 22 | px | 제목 크기 |
| --font-weight-regular | Body Copy/16pt Regular | weight | 400 | - | Regular = 400 |
| --font-weight-medium | Body Copy/18pt Medium | weight | 510 | - | Medium = 510 |
| --leading-normal | Body Copy/18pt Regular | lineHeight | 24 | px → 1.333 | 24px / 18px = 1.333 |
<!-- typography-mappings:end -->

추가 필요 토큰 (기존에 없음):
- `--text-type-10pt`: 10px (Micro Text)
- `--text-type-12pt`: 12px (Body Copy 12pt)
- `--text-type-13pt`: 13px (Body Copy 13pt)
- `--text-type-18pt`: 18px (Body Copy 18pt)
- `--font-weight-semibold`: 590 (Semibold)
- `--leading-none`: 1.0 (lineHeight 100% 스타일용)

| 질문 | 선택지·영향 | 학생 답 | 상태 |
|---|---|---|---|
| 대표 글꼴 SF Pro는 Windows에서 대체 글꼴로 렌더됩니다. Storybook → Foundation → Typography 에서 Loaded 로 보이지 않아도 계속 진행할까요? | 예 (Recommended): SF Pro를 토큰에 기록하고 대체 글꼴로 렌더 / 아니오: 다른 글꼴로 변경 | 예, SF Pro 사용 (chosen in chat) | resolved |

학생 확인: SF Pro는 Apple 시스템 글꼴입니다. Windows에서는 브라우저가 대체 글꼴(예: Segoe UI)을 사용합니다. Storybook → Foundation → Typography 에서 Loaded 로 보이지 않아도 됩니다. AI가 "Storybook → Foundation → Typography 에서 그 글꼴이 Loaded 로 보이나요?"를 선택지로 묻고, 학생이 "예"를 고른 뒤에만 AI가 `font_check: confirmed`로 바꿉니다. 이 경우 SF Pro는 시스템 글꼴이므로 "예" 선택이 적합합니다.

질문에 실제 답을 반영한 뒤 `open_questions: 0`으로 갱신합니다. 색 역할 적용을 먼저 끝내고 `pnpm ds:apply-token-plan docs/plans/typography.md --prepare`로 원본·기본 토큰·내용 해시와 변경 값을 확인합니다. 이 명령은 승인하지 않습니다. 준비 뒤 AI가 바뀔 값을 대화창에 요약하고 "Approve revision N" / "Change something"으로 묻습니다. 학생이 승인을 고른 뒤에만 AI가 `status: approved` 한 줄을 쓰고 같은 명령에서 `--prepare`를 빼고 적용합니다. 승인 후 수정은 revision을 올려 다시 검토합니다.

적용 시 `.ds/typography.json`에 선택 근거가 저장되고 `ds:tokens`가 CSS를 재생성합니다. 직접 JSON/CSS를 고치지 않습니다. 실제 브라우저의 글꼴·줄높이·레이아웃을 확인하고 영향을 받는 부품은 다시 검수합니다.

## Typography 컴포넌트 계획 (별도)

Typography 노드 245:3517은 컴포넌트가 아닌 Showcase 섹션입니다. Storybook Foundation 페이지에 모든 16개 텍스트 스타일을 표시하는 컴포넌트를 만듭니다.

컴포넌트 이름: **Typography** (showcase component, not interactive)
소스: Figma node 245:3517
파일: `src/components/Typography/Typography.tsx`, `Typography.css`, `Typography.stories.tsx`

표시할 16개 스타일:
1. Header/22pt Regular — h2 태그, 22px, weight 400
2. Header/22pt Semibold — h2 태그, 22px, weight 590
3. Body Copy/18pt Regular — p 태그, 18px, weight 400, lineHeight 1.333
4. Body Copy/18pt Medium — p 태그, 18px, weight 510, lineHeight 1.333
5. Body Copy/18pt Semibold — p 태그, 18px, weight 590
6. Body Copy/16pt Regular — p 태그, 16px, weight 400
7. Body Copy/16pt Semibold — p 태그, 16px, weight 590
8. Body Copy/16pt Regular Underlined — p 태그, 16px, weight 400, underline
9. Body Copy/14pt Regular — p 태그, 14px, weight 400
10. Body Copy/14pt Semibold — p 태그, 14px, weight 590
11. Body Copy/13pt Regular — p 태그, 13px, weight 400
12. Body Copy/13pt Semibold — p 태그, 13px, weight 590
13. Body Copy/12pt Regular — span 태그, 12px, weight 400
14. Body Copy/12pt Semibold — span 태그, 12px, weight 590
15. Body Copy/12pt Semibold Underlined — span 태그, 12px, weight 590, underline
16. Micro Text/10pt Semibold — span 태그, 10px, weight 590

각 스타일은 레이블(스타일 이름)과 샘플 텍스트("The quick brown fox")를 함께 표시합니다.
