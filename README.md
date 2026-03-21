# leolinked-blog

개인 포트폴리오 사이트. Next.js App Router 기반의 정적 사이트로 빌드됩니다.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Static Export)
- **Language**: TypeScript 5 (strict mode)
- **Styling**: Tailwind CSS 4
- **Runtime**: Node.js

## 로컬 개발

```bash
npm install
npm run dev
```

`http://localhost:3000` 에서 확인.

## 빌드

```bash
npm run build
```

빌드 결과물은 `/out` 디렉토리에 생성됩니다 (`output: "export"` 설정).

## 콘텐츠 수정

콘텐츠는 `src/data/` 아래 데이터 파일로 관리합니다.

| 파일 | 내용 |
|------|------|
| `src/data/profile.ts` | 이름, 직함, 내비게이션/소셜 링크 |
| `src/data/about.ts` | 자기소개 요약, 하이라이트 항목 |
| `src/data/projects.ts` | 프로젝트 목록 |
| `src/data/techstack.ts` | 기술 스택 및 숙련도 |

## 기타

```bash
npm run lint   # ESLint 검사
```
