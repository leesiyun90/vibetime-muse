# VibeTime · Muse

## Project Overview
- **Name**: VibeTime Muse Landing
- **Goal**: 뮤즈(참여자)용 비공개 서비스 소개 페이지. PPT 형식의 슬라이드 덱으로 14장의 슬라이드를 통해 VibeTime의 가치, 운영 방식, 보상 구조, 안전 정책을 차분하게 전달.
- **Tone**: Light minimal · 라이트 베이지 / 세리프 / 정제된 호흡
- **Audience**: 잠재 뮤즈 (모델, 인플루언서, 디자이너, 스타일리스트 등)

## URLs
- **Development**: https://3000-ioxvgget2bjx5dkcghwv1-ea026bf9.sandbox.novita.ai
- **Target Production**: https://landing.vibetime.life/muse (배포 예정)

## Deck Structure (14 slides)
1. **Hero** — 당신의 매력과 시간이 가치 있게 대우받는 자리
2. **Why VibeTime** — 좋은 자리는, 좋은 사람에게서 시작됩니다
3. **Session Types** — 6가지 자리 유형 (Dinner / Lounge / Party / Business / Casual / Content)
4. **Who We Look For** — 프로필보다, 그 사람이 만드는 분위기
5. **Value 01 — 검증된 호스트** — 실명/사전검수/매너이력
6. **Value 02 — 선택권** — 강제성 없음, 원하는 자리만
7. **Value 03 — Compensation** — Standard / Private / Signature 3-Tier
8. **How It Works** — 4-step 흐름 (지원 → 인터뷰 → 제안 → 참여/정산)
9. **Safety & Privacy** — 노출 차단, 외부 비공개, 무단공유 금지
10. **Benefits** — 6대 혜택 그리드
11. **For You** — 6개 페르소나 매칭
12. **FAQ** — 6개 자주 묻는 질문 (아코디언)
13. **Trust / Promise** — 누구나 들어올 수 없는 구조
14. **CTA** — 카카오톡 문의하기

## Features (구현 완료)
- **PPT-style 슬라이드 덱**: 14장의 전체 화면 슬라이드, 한 번에 한 장씩 노출
- **네비게이션**:
  - 키보드: ← → / PageUp PageDown / Space / Home / End
  - 마우스 휠 (throttled, 800ms 잠금)
  - 모바일 좌우 스와이프 (50px threshold)
  - 좌우 화살표 버튼
  - 하단 도트 클릭 점프
- **상단 진행률 바** + 카운터(01/14)
- **반응형**: 데스크탑 / 태블릿 / 모바일 (1024px / 640px 브레이크포인트)
- **라이트 미니멀 디자인**:
  - 컬러: `#faf8f4` (배경), `#9c7e4a` (액센트 골드), `#1a1a1a` (잉크)
  - 폰트: Noto Serif KR + Cormorant Garamond + Inter
- **CTA**: 카카오톡 문의 버튼 (현재 placeholder URL `https://pf.kakao.com/` — 실제 카카오톡 채널 URL로 교체 필요)

## Tech Stack
- **Framework**: Hono (Cloudflare Pages)
- **Build**: Vite + @hono/vite-build/cloudflare-pages
- **Frontend**: Vanilla JS + CSS (CDN: Google Fonts, Font Awesome)
- **Runtime**: Cloudflare Workers

## Data Architecture
- **Storage**: 없음 (정적 페이지)
- **Form 처리**: 별도 백엔드 없이 카카오톡 외부 채널로 핸드오프
- **이미지**: `/static/images/` (hero.jpg, muse.jpg, lifestyle.jpg)

## File Structure
```
webapp/
├── src/
│   ├── index.tsx        # Hono 메인 (전체 슬라이드 HTML 렌더링)
│   └── renderer.tsx     # JSX 렌더러
├── public/
│   ├── favicon.ico
│   └── static/
│       ├── style.css    # 디자인 시스템 + 슬라이드 레이아웃
│       ├── app.js       # 슬라이드 컨트롤러 (키보드/스와이프/휠)
│       └── images/      # hero / muse / lifestyle 이미지
├── ecosystem.config.cjs # PM2 설정
├── wrangler.jsonc       # Cloudflare Pages 설정
└── package.json
```

## User Guide
1. 페이지 진입 시 1번 슬라이드(Hero)부터 자동 노출
2. 키보드 ← → 또는 화면 좌우 화살표 버튼으로 이동
3. 모바일은 좌우 스와이프
4. 14번 슬라이드(CTA)에서 "카카오톡으로 문의하기" 클릭 → 외부 카카오 채널 이동

## Recommended Next Steps
1. **카카오톡 채널 URL 교체**: `src/index.tsx` 상단의 `KAKAO_URL` 상수를 실제 채널 URL로 변경
2. **호스트 페이지(`/host`) 추가**: 동일 톤으로 호스트용 랜딩 페이지도 동일 사이트에 추가 가능
3. **실제 무드 이미지 교체**: AI 생성 이미지 → 브랜드 자체 촬영 이미지로 교체
4. **세션 보상 금액 검토**: Compensation 슬라이드의 ₩ 범위는 placeholder이므로 실제 정책에 맞춰 조정 필요
5. **분석 도구**: GA4 / Plausible / Mixpanel 등 슬라이드별 도달률 추적
6. **다국어**: 영문(EN) 버전 토글 (Hono로 `/muse/en` 라우트 분기)
7. **Cloudflare Pages 배포**: `landing.vibetime.life/muse` 도메인 연결

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: ✅ 개발/스테이징 (Novita sandbox)
- **Production**: ❌ 미배포 (Cloudflare Pages 배포 시 `npm run deploy`)
- **Last Updated**: 2026-05-24
