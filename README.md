# VibeTime · Muse Landing (v2)

## Project Overview
- **Name**: VibeTime Muse Landing
- **Goal**: 뮤즈(참여자) 입장의 비공개 서비스 제안서. 17장 슬라이드 덱으로 "좋은 사람들과 정당한 보상으로 안전하게 만날 수 있다"를 유혹하듯 설득.
- **Tone**: Light minimal — 베이지/세리프/골드 액센트, 정제된 호흡
- **Audience**: 잠재 뮤즈 (모델, 인플루언서, 디자이너, 스타일리스트 등)

## URLs
- **Development**: https://3000-ioxvgget2bjx5dkcghwv1-ea026bf9.sandbox.novita.ai
- **Target Production**: https://landing.vibetime.life/muse

## Deck Structure (v2 — 17 slides)
1. **Hero** — "좋은 사람들과, 정당한 보상으로, 조용히"
2. **A Quiet Truth** — 기존 옵션(데이팅앱/소개/유흥)의 한계 공감
3. **What VibeTime Is** — "만남이 아닙니다. 큐레이션입니다."
4. **The Rooms** — 6개 세션 (NOW 1:1 / 2:2·3:3 / Private Dinner / Lounge / Business / Content)
5. **The Four Tiers** ★ — Select / Privé / Prestige / Maison (메인 슬라이드, Maison 다크 디자인)
6. **How Matching Works** ★ — 캡 다이어그램 + 양방향 매칭 (내가 지정 ↔ 상대가 지정)
7. **Approval-Based Web App** — 카톡 지원 → 인터뷰 → 등급배정 → 웹앱 초대 (4-step)
8. **Compensation** — 4-tier × 3-type 보상 테이블
9. **Curated Hosts** — 검증된 호스트만
10. **Your Choice, Always** — 강제 없음, 페널티 없음
11. **Safety & Privacy** — 6대 안전 정책
12. **If This Sounds Like You** — 6개 페르소나
13. **Why Muses Choose VibeTime** — 9대 혜택 그리드
14. **FAQ** — 8개 아코디언
15. **VibeTime in Numbers** — 카운트업 애니메이션 (98% / 100% / 24h / 0)
16. **Our Promise** — Trust 메시지
17. **CTA** — 카카오톡 지원하기

## Features (v2 구현 완료)
- **PPT-style 17장 슬라이드 덱** (한 장씩 풀스크린 노출)
- **네비게이션**: ←/→ · PageUp/Down · Space · Home/End · 화살표 버튼 · 도트 · 마우스휠 · 스와이프
- **상단 진행률 바** + 카운터(01/17)
- **애니메이션**:
  - 슬라이드 전환 (slide-in fade)
  - 캡 다이어그램 바 (등급별 0% → 목표% 순차 채움)
  - Numbers 카운트업 (0 → 98%, 0 → 100% 등)
  - 컨텐츠 reveal (페이드업, 순차 딜레이)
- **Tier 카드**: Maison은 다크모드(블랙+골드), Prestige는 Recommended 리본
- **Compensation 테이블**: Prestige 행 강조, 모바일은 카드형으로 자동 전환
- **반응형**: 1180px / 1024px / 640px 3단 브레이크포인트
- **콘솔 에러 0개** 검증 완료

## Tech Stack
- **Framework**: Hono (Cloudflare Pages)
- **Build**: Vite + @hono/vite-build/cloudflare-pages
- **Frontend**: Vanilla JS + CSS (CDN: Google Fonts — Noto Serif KR + Cormorant Garamond + Inter, Font Awesome)
- **Runtime**: Cloudflare Workers

## Data Architecture
- **Storage**: 없음 (정적 제안 페이지)
- **Form**: 별도 백엔드 없이 카카오톡 채널로 핸드오프
- **Assets**: `/static/images/` (hero / muse / lifestyle .jpg)

## File Structure
```
webapp/
├── src/
│   ├── index.tsx        # 17장 슬라이드 HTML 전체
│   └── renderer.tsx
├── public/
│   └── static/
│       ├── style.css    # 디자인 시스템 + 슬라이드 레이아웃 (v2)
│       ├── app.js       # 슬라이드 컨트롤러 + 애니메이션
│       └── images/
├── ecosystem.config.cjs
└── wrangler.jsonc
```

## ⚠️ 배포 전 반드시 교체 필요
1. **카카오톡 채널 URL**: `src/index.tsx` 상단 `KAKAO_URL` 상수
2. **Compensation 금액 레인지 (Slide 08)**: 현재 placeholder
   - Select: ₩30-50만 / Privé: ₩50-120만 / Prestige: ₩80-200만+ / Maison: ₩200-400만+
3. **Numbers 수치 (Slide 15)**: 98% / 100% / 24h / 0 — 실제 운영 데이터로 교체
4. **무드 이미지 3장**: AI 생성본 → 브랜드 자체 촬영본 권장
5. **테마 세션 / 프리미엄 조건 구체 정의**: Prestige/Maison 등급 혜택 상세는 운영 정책 확정 후 보강

## User Guide
1. 진입 시 1번 슬라이드(Hero) 자동 노출
2. 키보드 ← → 또는 화면 양쪽 화살표 버튼으로 이동
3. 모바일은 좌우 스와이프
4. FAQ 슬라이드는 각 질문 클릭 시 답변 펼침
5. 마지막 17번 슬라이드 "카카오톡으로 지원하기" → 외부 카카오 채널

## Recommended Next Steps
1. **카카오톡 채널 URL & 보상 레인지 확정 후 교체**
2. **호스트용 페이지** `/host` 라우트로 동일 사이트에 추가
3. **영문 토글** `/muse?lang=en` (Cormorant 폰트는 그대로 활용 가능)
4. **GA4 / Mixpanel 슬라이드별 도달률 트래킹**
5. **Cloudflare Pages 배포** → `landing.vibetime.life` 커스텀 도메인 연결
6. **OG 이미지 / 메타 태그** 보강 (카카오톡 공유 시 미리보기)

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: ✅ 개발 (Novita sandbox 가동 중)
- **Production**: ❌ 미배포 — `npm run deploy`로 배포 가능
- **Last Updated**: 2026-05-24 (v2)
