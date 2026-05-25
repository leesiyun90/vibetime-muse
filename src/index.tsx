import { Hono } from 'hono'

const app = new Hono()

const HERO_IMG = '/static/images/hero.jpg'
const MUSE_IMG = '/static/images/muse.jpg'
const LIFESTYLE_IMG = '/static/images/lifestyle.jpg'

// 데스크탑/모바일 최적화 변형 (WebP)
const HERO_WEBP = '/static/images/hero.webp'
const MUSE_WEBP = '/static/images/muse.webp'
const LIFESTYLE_WEBP = '/static/images/lifestyle.webp'
const HERO_MOBILE_WEBP = '/static/images/hero-mobile.webp'
const MUSE_MOBILE_WEBP = '/static/images/muse-mobile.webp'
const LIFESTYLE_MOBILE_WEBP = '/static/images/lifestyle-mobile.webp'
const HERO_MOBILE_JPG = '/static/images/hero-mobile.jpg'
const MUSE_MOBILE_JPG = '/static/images/muse-mobile.jpg'
const LIFESTYLE_MOBILE_JPG = '/static/images/lifestyle-mobile.jpg'

// 모바일용 <picture> 헬퍼 — WebP 우선, 미지원 시 작은 JPG fallback.
// hero에는 priority=true 권장 (LCP 이미지)
function mPicture(opts: {
  webp: string;
  jpg: string;
  alt?: string;
  priority?: boolean;
  className?: string;
}): string {
  const { webp, jpg, alt = '', priority = false, className = '' } = opts;
  const loading = priority ? 'eager' : 'lazy';
  const fetchPriority = priority ? 'high' : 'auto';
  const cls = className ? ` class="${className}"` : '';
  return `<picture>
    <source srcset="${webp}" type="image/webp" />
    <img src="${jpg}" alt="${alt}" loading="${loading}" decoding="async" fetchpriority="${fetchPriority}"${cls} />
  </picture>`;
}

// 외부 연결 (실제 운영 시 교체)
const APPLY_FORM_URL = 'https://forms.gle/1mLhjYebTYPKAUdr7' // 인터뷰 신청 구글폼

// 모바일 UA 감지
function isMobileUA(ua: string): boolean {
  if (!ua) return false
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|SamsungBrowser/i.test(ua)
}

// ====================================================================
// MOBILE — 완전 별도의 long-form 페이지
// ====================================================================
function renderMobile(): string {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0, viewport-fit=cover" />
<meta name="theme-color" content="#faf8f4" />
<title>VibeTime · Muse</title>
<meta name="description" content="좋은 사람들과, 정당한 보상으로, 조용하고 안전하게. VibeTime Muse." />
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23faf8f4'/%3E%3Ctext x='16' y='22' font-family='Georgia,serif' font-size='18' font-style='italic' text-anchor='middle' fill='%239c7e4a'%3EV%3C/text%3E%3C/svg%3E" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<!-- LCP 이미지(hero) 최우선 로드 — WebP 우선, 미지원 시 imagesrcset 무시되고 href만 사용 -->
<link rel="preload" as="image" href="${HERO_MOBILE_JPG}" imagesrcset="${HERO_MOBILE_WEBP}" type="image/webp" fetchpriority="high" />
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Noto+Serif+KR:wght@300;400;500&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" media="print" onload="this.media='all'" />
<link href="/static/mobile.css?v=3" rel="stylesheet" />
</head>
<body>

<!-- 상단바 -->
<header class="m-topbar">
  <div class="m-brand">
    <span class="m-brand-mark">VibeTime</span>
    <span class="m-brand-divider">·</span>
    <span class="m-brand-sub">Muse</span>
  </div>
  <a href="${APPLY_FORM_URL}" target="_blank" rel="noopener" class="m-cta-mini">신청</a>
</header>

<main>

<!-- ============================================================ -->
<!-- 1. HERO                                                       -->
<!-- ============================================================ -->
<section class="m-hero">
  <div class="m-hero-bg">
    ${mPicture({ webp: HERO_MOBILE_WEBP, jpg: HERO_MOBILE_JPG, priority: true })}
  </div>
  <div class="m-hero-inner">
    <p class="m-eyebrow">By Invitation · For Muses Only</p>
    <h1 class="m-display">
      좋은 사람들과,<br/>
      <em>정당한 보상</em>으로,<br/>
      조용히 만날 수 있는 곳.
    </h1>
    <p class="m-lede">
      VibeTime은 승인 기반의 비공개 커뮤니티입니다.<br/>
      당신의 시간이, 당신의 결로 대접받습니다.
    </p>
    <div class="m-hero-meta">
      <span>Curated</span>
      <span class="dot"></span>
      <span>Private</span>
      <span class="dot"></span>
      <span>Approval-Based</span>
    </div>
  </div>
</section>

<!-- ============================================================ -->
<!-- 2. 진짜 문제                                                   -->
<!-- ============================================================ -->
<section class="m-section">
  <p class="m-eyebrow">A Quiet Truth</p>
  <h2 class="m-title">
    괜찮은 사람을<br/>
    괜찮은 자리에서 만나는 일은,<br/>
    <em>여전히 어렵습니다.</em>
  </h2>
  <div class="m-problem-list">
    <div class="m-problem-item">
      <span class="m-problem-label">데이팅 앱</span>
      <span class="m-problem-text">너무 가볍고 너무 공개적입니다</span>
    </div>
    <div class="m-problem-item">
      <span class="m-problem-label">지인 소개</span>
      <span class="m-problem-text">번거롭고, 거절하기 어렵습니다</span>
    </div>
    <div class="m-problem-item">
      <span class="m-problem-label">유흥 알바</span>
      <span class="m-problem-text">결도, 안전도, 자존감도 지키기 어렵습니다</span>
    </div>
    <div class="m-problem-item">
      <span class="m-problem-label">일상의 만남</span>
      <span class="m-problem-text">예측 불가능하고, 시간이 너무 듭니다</span>
    </div>
  </div>
  <p class="m-body muted" style="margin-top:24px">그래서 VibeTime이 만들어졌습니다.</p>
</section>

<!-- ============================================================ -->
<!-- 3. What VibeTime Is                                           -->
<!-- ============================================================ -->
<section class="m-section m-section-alt">
  <p class="m-eyebrow">What VibeTime Is</p>
  <h2 class="m-title">
    만남이 아닙니다.<br/>
    <em>큐레이션</em>입니다.
  </h2>
  <p class="m-body">
    VibeTime은 검증된 호스트가<br/>
    원하는 분위기·예산·목적의 자리를 요청하고,
  </p>
  <p class="m-body">
    그 자리에 어울리는 뮤즈를<br/>
    운영팀이 조용히 큐레이션하는 서비스입니다.
  </p>
  <p class="m-body">
    뮤즈는 사전에 모든 정보를 확인하고<br/>
    본인이 원할 때만 응하면 됩니다.
  </p>
  <p class="m-body muted">
    어색한 인사도, 불필요한 노출도,<br/>
    억지스러운 분위기도 없습니다.
  </p>
</section>

<!-- ============================================================ -->
<!-- 4. The Rooms                                                  -->
<!-- ============================================================ -->
<section class="m-section">
  <p class="m-eyebrow">The Rooms</p>
  <h2 class="m-title">결이 있는 자리만 큐레이션됩니다.</h2>
  <p class="m-subtitle">
    파인다이닝 한 곳, 라운지 한 잔, 캐주얼한 술자리까지.<br/>
    장소보다 자리의 결을 먼저 봅니다.
  </p>
  <div class="m-rooms">
    <div class="m-room">
      <span class="m-room-tag">Instant</span>
      <h4>NOW 1 : 1</h4>
      <p>지금 가능한 1:1 자리.<br/>일정에 갇히지 않는 자유로움.</p>
    </div>
    <div class="m-room">
      <span class="m-room-tag">Group</span>
      <h4>2 : 2 · 3 : 3</h4>
      <p>친구와 함께 가도 좋은,<br/>가벼운 그룹 세션.</p>
    </div>
    <div class="m-room">
      <span class="m-room-tag">Intimate</span>
      <h4>Private Dinner</h4>
      <p>조용한 대화가 흐르는<br/>한 끼의 저녁.</p>
    </div>
    <div class="m-room">
      <span class="m-room-tag">Refined</span>
      <h4>Lounge &amp; Bar</h4>
      <p>음악과 한 잔,<br/>분위기가 있는 자리.</p>
    </div>
    <div class="m-room">
      <span class="m-room-tag">Social</span>
      <h4>Business Social</h4>
      <p>비즈니스 이후<br/>자연스러운 마무리.</p>
    </div>
    <div class="m-room">
      <span class="m-room-tag">Themed</span>
      <h4>Content Session</h4>
      <p>와인 · 음악 · 스타일,<br/>주제가 있는 자리.</p>
    </div>
  </div>
</section>

<!-- ============================================================ -->
<!-- 5. 4 TIERS                                                    -->
<!-- ============================================================ -->
<section class="m-section m-section-alt">
  <p class="m-eyebrow">The Four Tiers</p>
  <h2 class="m-title">당신의 결에 맞는 등급이 있습니다.</h2>
  <p class="m-subtitle">
    VibeTime의 뮤즈는 네 개의 등급으로 구성됩니다.<br/>
    등급은 자리의 격을 정의하고, 보상의 기준이 됩니다.
  </p>
  <div class="m-tiers">
    <div class="m-tier">
      <div class="m-tier-en">Select</div>
      <div class="m-tier-kr">셀렉트</div>
      <div class="m-tier-tagline">입문 등급</div>
      <p class="m-tier-desc">NOW 1:1부터 2:2·3:3 파티까지<br/>모든 세션에 참여할 수 있습니다.</p>
      <ul class="m-tier-perks">
        <li>전 세션 참여 가능</li>
        <li>기본 보상 적용</li>
        <li>활동 이력 누적</li>
      </ul>
    </div>
    <div class="m-tier">
      <div class="m-tier-en">Privé</div>
      <div class="m-tier-kr">프리베</div>
      <div class="m-tier-tagline">초대 우선권</div>
      <p class="m-tier-desc">초대 우선권과 상위 자리 노출이<br/>늘어납니다.</p>
      <ul class="m-tier-perks">
        <li>초대 우선 매칭</li>
        <li>상위 자리 노출 +</li>
        <li>보상 레인지 상향</li>
      </ul>
    </div>
    <div class="m-tier m-tier-featured">
      <div class="m-tier-ribbon">Recommended</div>
      <div class="m-tier-en">Prestige</div>
      <div class="m-tier-kr">프레스티지</div>
      <div class="m-tier-tagline">테마 세션 접근</div>
      <p class="m-tier-desc">상위 호스트의 초대 우선권과<br/>테마 세션 접근권이 부여됩니다.</p>
      <ul class="m-tier-perks">
        <li>상위 호스트 우선 매칭</li>
        <li>테마 세션 전용 접근</li>
        <li>프리미엄 보상 레인지</li>
      </ul>
    </div>
    <div class="m-tier">
      <div class="m-tier-en">Maison</div>
      <div class="m-tier-kr">메종</div>
      <div class="m-tier-tagline">최고 등급</div>
      <p class="m-tier-desc">비공개 특별 자리와<br/>프리미엄 조건이 제공됩니다.</p>
      <ul class="m-tier-perks">
        <li>비공개 특별 자리</li>
        <li>프리미엄 조건 일체</li>
        <li>운영팀 1:1 케어</li>
      </ul>
    </div>
  </div>
  <p class="m-footnote">
    모든 등급은 운영팀의 인터뷰와 검수를 거쳐 배정됩니다.<br/>
    활동 이력에 따라 등급은 변경될 수 있습니다.
  </p>
</section>

<!-- ============================================================ -->
<!-- 6. 캡 + 매칭                                                   -->
<!-- ============================================================ -->
<section class="m-section">
  <p class="m-eyebrow">How Matching Works</p>
  <h2 class="m-title">위로는 캡, 아래로는 자유.</h2>
  <p class="m-subtitle">
    등급은 받을 수 있는 자리의 <em>상한</em>을 정합니다.<br/>
    그 아래는 언제든 자유롭게 선택할 수 있습니다.
  </p>
  <div class="m-cap">
    <div class="m-cap-row">
      <div class="m-cap-label"><span>Maison</span><span class="m-cap-note">모든 자리 접근</span></div>
      <div class="m-cap-bar"><div class="m-cap-fill" data-w="100%"></div></div>
    </div>
    <div class="m-cap-row">
      <div class="m-cap-label"><span>Prestige</span><span class="m-cap-note">테마 세션까지</span></div>
      <div class="m-cap-bar"><div class="m-cap-fill" data-w="78%"></div></div>
    </div>
    <div class="m-cap-row">
      <div class="m-cap-label"><span>Privé</span><span class="m-cap-note">상위 자리 일부</span></div>
      <div class="m-cap-bar"><div class="m-cap-fill" data-w="56%"></div></div>
    </div>
    <div class="m-cap-row">
      <div class="m-cap-label"><span>Select</span><span class="m-cap-note">기본 세션</span></div>
      <div class="m-cap-bar"><div class="m-cap-fill" data-w="34%"></div></div>
    </div>
  </div>
  <div class="m-match">
    <div class="m-match-card">
      <div class="m-match-num">A</div>
      <h4>당신이 지정합니다</h4>
      <p>원하는 등급의 호스트만 받겠다고 기준을 정해두면, 그 자리만 제안됩니다.</p>
    </div>
    <div class="m-match-card">
      <div class="m-match-num">B</div>
      <h4>상대가 지정합니다</h4>
      <p>호스트가 원하는 등급으로 초대를 보내고, 당신이 응할지 선택합니다.</p>
    </div>
  </div>
  <p class="m-footnote">어떤 경우에도 최종 수락은 본인의 선택입니다.</p>
</section>

<!-- ============================================================ -->
<!-- 7. 승인 기반 웹앱                                              -->
<!-- ============================================================ -->
<section class="m-section m-section-alt">
  <p class="m-eyebrow">Approval-Based Web App</p>
  <h2 class="m-title">승인된 사람만 들어올 수 있습니다.</h2>
  <div class="m-image-banner">
    ${mPicture({ webp: MUSE_MOBILE_WEBP, jpg: MUSE_MOBILE_JPG })}
  </div>
  <p class="m-body">
    VibeTime은 누구나 다운로드해서 쓰는<br/>
    오픈 플랫폼이 아닙니다.
  </p>
  <p class="m-body">
    비공개 인터뷰 신청 → 운영팀 검수 → 승인.<br/>
    승인된 분께만 웹앱 초대 링크를 보내드립니다.
  </p>
  <div class="m-steps">
    <div class="m-step">
      <span class="m-step-num">01</span>
      <div><strong>비공개 인터뷰 신청</strong>
        <p>구글폼으로 간단한 프로필을 제출해주세요. 외부에 노출되지 않습니다.</p>
      </div>
    </div>
    <div class="m-step">
      <span class="m-step-num">02</span>
      <div><strong>운영팀 인터뷰 &amp; 검수</strong>
        <p>비대면 또는 짧은 대면 미팅으로 결을 확인합니다.</p>
      </div>
    </div>
    <div class="m-step">
      <span class="m-step-num">03</span>
      <div><strong>등급 배정 &amp; 웹앱 초대</strong>
        <p>승인 시 등급이 배정되고 웹앱 링크가 발송됩니다.</p>
      </div>
    </div>
    <div class="m-step">
      <span class="m-step-num">04</span>
      <div><strong>자유로운 활동 &amp; 최대 익일 정산</strong>
        <p>제안을 받고 원하는 자리만 수락하세요. 정산은 최대 익일까지 완료됩니다.</p>
      </div>
    </div>
  </div>
</section>

<!-- ============================================================ -->
<!-- 8. COMPENSATION                                                -->
<!-- ============================================================ -->
<section class="m-section">
  <p class="m-eyebrow">Fair · Transparent · Fast</p>
  <h2 class="m-title">시간에 대한, <em>분명한 보상.</em></h2>
  <p class="m-lede">
    모든 세션은 사전 합의된 금액으로 시작되며,<br/>
    사후 변경되지 않습니다.<br/>
    구체적인 보상은 등급 배정 시 1:1로 안내드립니다.
  </p>
  <div class="m-pillars">
    <div class="m-pillar">
      <i class="far fa-handshake"></i>
      <h4>사전 합의</h4>
      <p>자리를 수락하기 전,<br/>호스트·장소·분위기·보상이<br/>모두 안내됩니다.</p>
    </div>
    <div class="m-pillar m-pillar-featured">
      <i class="far fa-clock"></i>
      <h4>최대 익일 정산</h4>
      <p>세션 종료 후<br/><strong>최대 익일</strong>까지<br/>정산이 완료됩니다.</p>
    </div>
    <div class="m-pillar">
      <i class="fas fa-car-side"></i>
      <h4>별도 지원</h4>
      <p>이동·교통·케어 비용은<br/>보상과 별도로<br/>지원됩니다.</p>
    </div>
  </div>
  <p class="m-footnote">
    구체 금액은 등급별·세션별로 다르며,<br/>
    승인 인터뷰 단계에서 직접 안내드립니다.
  </p>
</section>

<!-- ============================================================ -->
<!-- 9. CURATED HOSTS                                              -->
<!-- ============================================================ -->
<section class="m-section m-section-alt">
  <p class="m-eyebrow">Curated Hosts</p>
  <h2 class="m-title">검증된 호스트만 만나게 됩니다.</h2>
  <p class="m-body">
    VibeTime의 호스트는 실명 인증, 사전 검수,<br/>
    매너 이력 관리를 통과한 회원만 활동합니다.
  </p>
  <p class="m-body">
    누구나 들어올 수 없는 구조가<br/>
    뮤즈에게도 안전한 환경이 됩니다.
  </p>
  <div class="m-tags">
    <span><i class="fas fa-id-card"></i> 실명 인증</span>
    <span><i class="fas fa-magnifying-glass"></i> 사전 검수</span>
    <span><i class="fas fa-star-half-stroke"></i> 매너 이력 관리</span>
    <span><i class="fas fa-ban"></i> 비매너 영구 차단</span>
  </div>
</section>

<!-- ============================================================ -->
<!-- 10. CHOICE                                                    -->
<!-- ============================================================ -->
<section class="m-section">
  <p class="m-eyebrow">Your Choice, Always</p>
  <h2 class="m-title">
    강제는 없습니다.<br/>
    <em>원하는 자리만</em> 선택하세요.
  </h2>
  <p class="m-body">
    모든 세션은 호스트 정보, 장소, 목적, 분위기, 보상이<br/>
    사전에 안내된 뒤 당신의 수락으로 시작됩니다.
  </p>
  <p class="m-body">
    맞지 않으면 거절해도 됩니다.<br/>
    <strong>어떤 페널티도, 등급 하락도 없습니다.</strong>
  </p>
  <p class="m-body muted">
    한 달에 한 번이어도, 분기에 한 번이어도<br/>
    당신의 페이스대로 활동할 수 있습니다.
  </p>
</section>

<!-- ============================================================ -->
<!-- 11. SAFETY                                                    -->
<!-- ============================================================ -->
<section class="m-section m-section-alt">
  <p class="m-eyebrow">Safety &amp; Privacy</p>
  <h2 class="m-title">조용히, 그리고 안전하게.</h2>
  <div class="m-image-banner">
    ${mPicture({ webp: LIFESTYLE_MOBILE_WEBP, jpg: LIFESTYLE_MOBILE_JPG })}
  </div>
  <p class="m-body">
    뮤즈의 프로필은 승인된 호스트에게만<br/>
    제한적으로 공개됩니다.
  </p>
  <ul class="m-check">
    <li>실명 · 연락처 외부 비공개</li>
    <li>모든 세션 운영팀 사전 검수</li>
    <li>24시간 운영팀 안전 라인</li>
    <li>이상 상황 발생 시 즉시 회수</li>
    <li>SNS · 사진 무단 공유 금지 약정</li>
    <li>비매너 호스트 영구 차단 정책</li>
  </ul>
  <p class="m-footnote">VibeTime은 뮤즈의 안전을 첫 번째 기준으로 운영됩니다.</p>
</section>

<!-- ============================================================ -->
<!-- 12. WHO YOU ARE                                               -->
<!-- ============================================================ -->
<section class="m-section">
  <p class="m-eyebrow">If This Sounds Like You</p>
  <h2 class="m-title">이런 분과 함께합니다.</h2>
  <div class="m-foryou">
    <div class="m-foryou-item">
      <span class="m-foryou-num">01</span>
      <p>자신의 시간이 가치 있게 다뤄지길 원하는 분</p>
    </div>
    <div class="m-foryou-item">
      <span class="m-foryou-num">02</span>
      <p>유흥적 분위기보다 정제된 자리를 선호하는 분</p>
    </div>
    <div class="m-foryou-item">
      <span class="m-foryou-num">03</span>
      <p>대화와 분위기를 자연스럽게 만드는 분</p>
    </div>
    <div class="m-foryou-item">
      <span class="m-foryou-num">04</span>
      <p>모델 · 인플루언서 · 디자이너 · 스타일리스트 등<br/>자신만의 콘텐츠가 있는 분</p>
    </div>
    <div class="m-foryou-item">
      <span class="m-foryou-num">05</span>
      <p>본업 외에 결 좋은 부수입을 원하는 분</p>
    </div>
    <div class="m-foryou-item">
      <span class="m-foryou-num">06</span>
      <p>안전하고 조용한 환경에서만 활동하고 싶은 분</p>
    </div>
  </div>
</section>

<!-- ============================================================ -->
<!-- 13. BENEFITS                                                  -->
<!-- ============================================================ -->
<section class="m-section m-section-alt">
  <p class="m-eyebrow">Why Muses Choose VibeTime</p>
  <h2 class="m-title">이 자리에 머무를 이유.</h2>
  <div class="m-benefits">
    <div class="m-benefit"><i class="far fa-gem"></i><h4>분명한 보상</h4><p>등급별 명확한 정산</p></div>
    <div class="m-benefit"><i class="far fa-circle-check"></i><h4>선택의 자유</h4><p>원하는 자리만</p></div>
    <div class="m-benefit"><i class="far fa-eye-slash"></i><h4>프라이버시</h4><p>비공개 운영</p></div>
    <div class="m-benefit"><i class="far fa-user"></i><h4>검증 호스트</h4><p>인증·검수 통과</p></div>
    <div class="m-benefit"><i class="far fa-compass"></i><h4>결 있는 자리</h4><p>전체 큐레이션</p></div>
    <div class="m-benefit"><i class="far fa-handshake"></i><h4>운영팀 보호</h4><p>24시간 안전 라인</p></div>
    <div class="m-benefit"><i class="far fa-clock"></i><h4>유연한 페이스</h4><p>자유로운 활동</p></div>
    <div class="m-benefit"><i class="far fa-arrow-alt-circle-up"></i><h4>등급 성장</h4><p>활동에 따라</p></div>
    <div class="m-benefit"><i class="far fa-comment-dots"></i><h4>단정한 환경</h4><p>결 있는 사교</p></div>
  </div>
</section>

<!-- ============================================================ -->
<!-- 14. FAQ                                                       -->
<!-- ============================================================ -->
<section class="m-section">
  <p class="m-eyebrow">FAQ</p>
  <h2 class="m-title">자주 묻는 질문.</h2>
  <div class="m-faq">
    <details>
      <summary>지원하면 모두 받아주나요?</summary>
      <p>아니요. 모든 지원자는 운영팀 인터뷰와 검수를 거칩니다. 외모뿐 아니라 결, 매너, 대화의 흐름 등을 종합적으로 봅니다. 승인되신 분께만 웹앱 초대 링크가 발송됩니다.</p>
    </details>
    <details>
      <summary>등급은 어떻게 정해지나요?</summary>
      <p>승인 인터뷰 시 운영팀이 초기 등급(Select / Privé / Prestige / Maison)을 배정합니다. 이후 활동 이력, 호스트 평가, 매너 점수 등에 따라 등급이 상향될 수 있습니다. 하향은 비매너 누적 시에만 적용됩니다.</p>
    </details>
    <details>
      <summary>꼭 자주 활동해야 하나요?</summary>
      <p>아니요. 한 달에 한 번이어도, 분기에 한 번이어도 괜찮습니다. 활동 빈도가 등급에 페널티를 주지 않습니다. 본인의 페이스로 원하는 자리만 선택하시면 됩니다.</p>
    </details>
    <details>
      <summary>제 신분이 외부에 노출되지 않나요?</summary>
      <p>실명·연락처는 호스트에게도 공개되지 않습니다. 운영팀을 통해 안내되며, 모든 호스트는 SNS·사진 무단 공유 금지 약정에 동의합니다. 위반 시 즉시 영구 차단 및 법적 대응이 이뤄집니다.</p>
    </details>
    <details>
      <summary>거절하면 불이익이 있나요?</summary>
      <p>전혀 없습니다. 모든 세션은 본인의 수락으로만 시작되며, 거절은 등급·매칭·노출 어디에도 영향을 주지 않습니다. 단 사전 수락 후 직전 취소가 반복되면 매너 점수에 반영됩니다.</p>
    </details>
    <details>
      <summary>정산은 어떻게 받나요?</summary>
      <p>세션 종료 후 <strong>최대 익일</strong>까지 정산이 완료됩니다. 사전 안내된 금액 외에 추가 부담은 없으며, 교통·이동 비용은 별도로 지원됩니다.</p>
    </details>
    <details>
      <summary>중간에 그만둘 수 있나요?</summary>
      <p>물론입니다. 언제든 활동 중단을 요청하실 수 있고, 등록 정보 일체 삭제도 가능합니다. VibeTime은 들어오는 것보다 나가는 것이 자유로운 구조입니다.</p>
    </details>
    <details>
      <summary>유흥업과 무엇이 다른가요?</summary>
      <p>VibeTime은 유흥이 아닙니다. 호스트와 뮤즈 모두 동등한 사교 참여자이며, 운영팀이 사전·사후 모두 개입합니다. 신체 접촉·강요·과음 분위기는 운영 정책에 따라 즉시 차단되며, 위반 호스트는 영구 차단됩니다.</p>
    </details>
  </div>
</section>

<!-- ============================================================ -->
<!-- 15. NUMBERS                                                   -->
<!-- ============================================================ -->
<section class="m-section m-section-alt">
  <p class="m-eyebrow">VibeTime in Numbers</p>
  <h2 class="m-title">조용하지만, 확실하게.</h2>
  <div class="m-numbers">
    <div class="m-number">
      <div class="m-number-val" data-target="98" data-suffix="%">98<span>%</span></div>
      <div class="m-number-label">뮤즈 재참여율</div>
      <p>한 번 활동한 뮤즈가<br/>다시 참여하는 비율</p>
    </div>
    <div class="m-number">
      <div class="m-number-val" data-target="100" data-suffix="%">100<span>%</span></div>
      <div class="m-number-label">사전 검수율</div>
      <p>모든 세션이 운영팀의<br/>사전 검수를 거칩니다</p>
    </div>
    <div class="m-number">
      <div class="m-number-val" data-target="24" data-suffix="h">24<span>h</span></div>
      <div class="m-number-label">안전 라인</div>
      <p>운영팀<br/>24시간 상시 대응</p>
    </div>
    <div class="m-number">
      <div class="m-number-val" data-target="0" data-suffix="">0</div>
      <div class="m-number-label">정보 외부 유출</div>
      <p>실명·연락처·사진 모두<br/>비공개 처리</p>
    </div>
  </div>
  <p class="m-footnote">* 운영 정책 기준 수치이며, 분기별로 갱신됩니다.</p>
</section>

<!-- ============================================================ -->
<!-- 16. TRUST                                                     -->
<!-- ============================================================ -->
<section class="m-section m-section-dark">
  <p class="m-eyebrow">Our Promise</p>
  <h2 class="m-title">
    누구나 들어올 수 없는 구조가<br/>
    누구에게나 말할 수 없는<br/>
    <em>만족을 만듭니다.</em>
  </h2>
  <p class="m-lede" style="color:#d8d0bf">
    VibeTime은 뮤즈의 시간과 결을<br/>
    가장 먼저 지킵니다.
  </p>
  <div class="m-promise-tags">
    <span>승인 기반</span>
    <span class="dot"></span>
    <span>실명 검수</span>
    <span class="dot"></span>
    <span>운영팀 보호</span>
    <span class="dot"></span>
    <span>비공개 운영</span>
  </div>
</section>

<!-- ============================================================ -->
<!-- 17. CTA                                                       -->
<!-- ============================================================ -->
<section class="m-cta">
  <div class="m-cta-bg">
    ${mPicture({ webp: HERO_MOBILE_WEBP, jpg: HERO_MOBILE_JPG })}
  </div>
  <div class="m-cta-inner">
    <p class="m-eyebrow">Apply for Interview</p>
    <h2 class="m-display">
      조용히,<br/>
      <em>시작해보세요.</em>
    </h2>
    <p class="m-lede">
      모든 지원은 비공개 인터뷰 신청서로만 받습니다.<br/>
      24시간 내 운영팀이 비공개로 회신드립니다.<br/>
      승인되신 분께만 웹앱 초대 링크가 발송됩니다.
    </p>
    <a href="${APPLY_FORM_URL}" target="_blank" rel="noopener" class="m-cta-btn">
      <i class="fas fa-feather"></i>
      <span>인터뷰 신청하기</span>
    </a>
    <p class="m-cta-sub">
      모든 정보는 비공개로 관리되며,<br/>
      지원했다는 사실 자체가 외부에 노출되지 않습니다.
    </p>
  </div>
</section>

</main>

<footer class="m-footer">
  <p>VibeTime · Muse — By Invitation Only</p>
</footer>

<script src="/static/mobile.js?v=3" defer></script>
</body>
</html>`
}

app.get('/', (c) => {
  const isPrint = c.req.query('print') === '1'
  const forceMobile = c.req.query('m') === '1'
  const forceDesktop = c.req.query('d') === '1'
  const ua = c.req.header('user-agent') || ''
  const useMobile = !isPrint && !forceDesktop && (forceMobile || isMobileUA(ua))

  if (useMobile) {
    return c.html(renderMobile())
  }

  return c.html(`<!DOCTYPE html>
<html lang="ko" class="${isPrint ? 'print-mode' : ''}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<meta name="theme-color" content="#faf8f4" />
<title>VibeTime · Muse</title>
<meta name="description" content="좋은 사람들과, 정당한 보상으로, 조용하고 안전하게. VibeTime Muse." />
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23faf8f4'/%3E%3Ctext x='16' y='22' font-family='Georgia,serif' font-size='18' font-style='italic' text-anchor='middle' fill='%239c7e4a'%3EV%3C/text%3E%3C/svg%3E" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Noto+Serif+KR:wght@200;300;400;500;600&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
<link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet" />
<link href="/static/style.css" rel="stylesheet" />
</head>
<body>

<!-- 상단 고정 헤더 -->
<header class="top-bar">
  <div class="brand">
    <span class="brand-mark">VibeTime</span>
    <span class="brand-divider">·</span>
    <span class="brand-sub">Muse</span>
  </div>
  <div class="counter">
    <span id="slideCurrent">01</span>
    <span class="counter-divider">/</span>
    <span id="slideTotal">17</span>
  </div>
</header>

<!-- 프로그레스 바 -->
<div class="progress-bar">
  <div class="progress-fill" id="progressFill"></div>
</div>

<!-- 슬라이드 컨테이너 -->
<main class="deck" id="deck">

  <!-- ====================================================== -->
  <!-- SLIDE 1 · HERO                                          -->
  <!-- ====================================================== -->
  <section class="slide slide-hero" data-index="0">
    <div class="slide-bg">
      <picture><source srcset="${HERO_WEBP}" type="image/webp" /><img src="${HERO_IMG}" alt="" decoding="async" fetchpriority="high" /></picture>
      <div class="bg-overlay"></div>
    </div>
    <div class="slide-content center reveal">
      <p class="eyebrow">By Invitation · For Muses Only</p>
      <h1 class="display">
        좋은 사람들과,<br/>
        <em>정당한 보상</em>으로,<br/>
        조용히 만날 수 있는 곳.
      </h1>
      <p class="lede">
        VibeTime은 승인 기반의 비공개 커뮤니티입니다.<br/>
        당신의 시간이, 당신의 결로 대접받습니다.
      </p>
      <div class="hero-meta">
        <span>Curated</span>
        <span class="dot"></span>
        <span>Private</span>
        <span class="dot"></span>
        <span>Approval-Based</span>
      </div>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 2 · 진짜 문제 (공감)                              -->
  <!-- ====================================================== -->
  <section class="slide" data-index="1">
    <div class="slide-content center">
      <p class="eyebrow">A Quiet Truth</p>
      <h2 class="title-xl">
        괜찮은 사람을<br/>
        괜찮은 자리에서 만나는 일은,<br/>
        <em>여전히 어렵습니다.</em>
      </h2>
      <div class="problem-list">
        <div class="problem-item">
          <span class="problem-label">데이팅 앱</span>
          <span class="problem-text">너무 가볍고 너무 공개적입니다</span>
        </div>
        <div class="problem-item">
          <span class="problem-label">지인 소개</span>
          <span class="problem-text">번거롭고, 거절하기 어렵습니다</span>
        </div>
        <div class="problem-item">
          <span class="problem-label">유흥 알바</span>
          <span class="problem-text">결도, 안전도, 자존감도 지키기 어렵습니다</span>
        </div>
        <div class="problem-item">
          <span class="problem-label">일상의 만남</span>
          <span class="problem-text">예측 불가능하고, 시간이 너무 듭니다</span>
        </div>
      </div>
      <p class="lede muted" style="margin-top:32px">
        그래서 VibeTime이 만들어졌습니다.
      </p>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 3 · What VibeTime Is                               -->
  <!-- ====================================================== -->
  <section class="slide" data-index="2">
    <div class="slide-content split">
      <div class="split-left">
        <p class="eyebrow">What VibeTime Is</p>
        <h2 class="title-lg">
          만남이 아닙니다.<br/>
          <em>큐레이션</em>입니다.
        </h2>
      </div>
      <div class="split-right">
        <p class="body-text">
          VibeTime은 검증된 호스트가<br/>
          원하는 분위기·예산·목적의 자리를 요청하고,
        </p>
        <p class="body-text">
          그 자리에 어울리는 뮤즈를<br/>
          운영팀이 조용히 큐레이션하는 서비스입니다.
        </p>
        <p class="body-text">
          뮤즈는 사전에 모든 정보를 확인하고<br/>
          본인이 원할 때만 응하면 됩니다.
        </p>
        <p class="body-text muted">
          어색한 인사도, 불필요한 노출도,<br/>
          억지스러운 분위기도 없습니다.
        </p>
      </div>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 4 · The Rooms (세션 유형)                          -->
  <!-- ====================================================== -->
  <section class="slide" data-index="3">
    <div class="slide-content">
      <p class="eyebrow center-text">The Rooms</p>
      <h2 class="title-lg center-text">
        결이 있는 자리만 큐레이션됩니다.
      </h2>
      <p class="subtitle center-text">
        파인다이닝 한 곳, 라운지 한 잔, 캐주얼한 술자리까지.<br/>
        장소보다 자리의 결을 먼저 봅니다.
      </p>

      <div class="rooms-grid">
        <div class="room-card">
          <span class="room-tag">Instant</span>
          <h4>NOW 1 : 1</h4>
          <p>지금 가능한 1:1 자리.<br/>일정에 갇히지 않는 자유로움.</p>
        </div>
        <div class="room-card">
          <span class="room-tag">Group</span>
          <h4>2 : 2 · 3 : 3</h4>
          <p>친구와 함께 가도 좋은,<br/>가벼운 그룹 세션.</p>
        </div>
        <div class="room-card">
          <span class="room-tag">Intimate</span>
          <h4>Private Dinner</h4>
          <p>조용한 대화가 흐르는<br/>한 끼의 저녁.</p>
        </div>
        <div class="room-card">
          <span class="room-tag">Refined</span>
          <h4>Lounge &amp; Bar</h4>
          <p>음악과 한 잔,<br/>분위기가 있는 자리.</p>
        </div>
        <div class="room-card">
          <span class="room-tag">Social</span>
          <h4>Business Social</h4>
          <p>비즈니스 이후<br/>자연스러운 마무리.</p>
        </div>
        <div class="room-card">
          <span class="room-tag">Themed</span>
          <h4>Content Session</h4>
          <p>와인 · 음악 · 스타일,<br/>주제가 있는 자리.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 5 · 4 TIERS (핵심)                                 -->
  <!-- ====================================================== -->
  <section class="slide slide-tiers" data-index="4">
    <div class="slide-content">
      <p class="eyebrow center-text">The Four Tiers</p>
      <h2 class="title-lg center-text">
        당신의 결에 맞는 등급이 있습니다.
      </h2>
      <p class="subtitle center-text">
        VibeTime의 뮤즈는 네 개의 등급으로 구성됩니다.<br/>
        등급은 자리의 격을 정의하고, 보상의 기준이 됩니다.
      </p>

      <div class="tier-grid">

        <div class="tier-card">
          <div class="tier-head">
            <div class="tier-name-en">Select</div>
            <div class="tier-name-kr">셀렉트</div>
          </div>
          <div class="tier-tagline">입문 등급</div>
          <p class="tier-desc">
            NOW 1:1부터 2:2·3:3 파티까지<br/>
            모든 세션에 참여할 수 있습니다.
          </p>
          <ul class="tier-perks">
            <li>전 세션 참여 가능</li>
            <li>기본 보상 적용</li>
            <li>활동 이력 누적</li>
          </ul>
        </div>

        <div class="tier-card">
          <div class="tier-head">
            <div class="tier-name-en">Privé</div>
            <div class="tier-name-kr">프리베</div>
          </div>
          <div class="tier-tagline">초대 우선권</div>
          <p class="tier-desc">
            초대 우선권과 상위 자리 노출이<br/>
            늘어납니다.
          </p>
          <ul class="tier-perks">
            <li>초대 우선 매칭</li>
            <li>상위 자리 노출 +</li>
            <li>보상 레인지 상향</li>
          </ul>
        </div>

        <div class="tier-card highlight">
          <div class="tier-ribbon">Recommended</div>
          <div class="tier-head">
            <div class="tier-name-en">Prestige</div>
            <div class="tier-name-kr">프레스티지</div>
          </div>
          <div class="tier-tagline">테마 세션 접근</div>
          <p class="tier-desc">
            상위 호스트의 초대 우선권과<br/>
            테마 세션 접근권이 부여됩니다.
          </p>
          <ul class="tier-perks">
            <li>상위 호스트 우선 매칭</li>
            <li>테마 세션 전용 접근</li>
            <li>프리미엄 보상 레인지</li>
          </ul>
        </div>

        <div class="tier-card maison">
          <div class="tier-head">
            <div class="tier-name-en">Maison</div>
            <div class="tier-name-kr">메종</div>
          </div>
          <div class="tier-tagline">최고 등급</div>
          <p class="tier-desc">
            비공개 특별 자리와<br/>
            프리미엄 조건이 제공됩니다.
          </p>
          <ul class="tier-perks">
            <li>비공개 특별 자리</li>
            <li>프리미엄 조건 일체</li>
            <li>운영팀 1:1 케어</li>
          </ul>
        </div>

      </div>
      <p class="footnote center-text">
        모든 등급은 운영팀의 인터뷰와 검수를 거쳐 배정됩니다.<br/>
        활동 이력에 따라 등급은 변경될 수 있습니다.
      </p>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 6 · 양방향 매칭 + 캡 구조                          -->
  <!-- ====================================================== -->
  <section class="slide" data-index="5">
    <div class="slide-content">
      <p class="eyebrow center-text">How Matching Works</p>
      <h2 class="title-lg center-text">
        위로는 캡, 아래로는 자유.
      </h2>
      <p class="subtitle center-text">
        등급은 받을 수 있는 자리의 <em>상한</em>을 정합니다.<br/>
        그 아래는 언제든 자유롭게 선택할 수 있습니다.
      </p>

      <!-- 캡 다이어그램 -->
      <div class="cap-diagram">
        <div class="cap-row cap-maison">
          <span class="cap-label">Maison</span>
          <div class="cap-bar"><div class="cap-fill" style="width:100%"></div></div>
          <span class="cap-note">모든 자리 접근</span>
        </div>
        <div class="cap-row cap-prestige">
          <span class="cap-label">Prestige</span>
          <div class="cap-bar"><div class="cap-fill" style="width:78%"></div></div>
          <span class="cap-note">테마 세션까지</span>
        </div>
        <div class="cap-row cap-prive">
          <span class="cap-label">Privé</span>
          <div class="cap-bar"><div class="cap-fill" style="width:56%"></div></div>
          <span class="cap-note">상위 자리 일부</span>
        </div>
        <div class="cap-row cap-select">
          <span class="cap-label">Select</span>
          <div class="cap-bar"><div class="cap-fill" style="width:34%"></div></div>
          <span class="cap-note">기본 세션</span>
        </div>
      </div>

      <!-- 양방향 매칭 -->
      <div class="match-flow">
        <div class="match-side">
          <div class="match-num">A</div>
          <h4>당신이 지정합니다</h4>
          <p>
            원하는 등급의 호스트만 받겠다고<br/>
            기준을 정해두면, 그 자리만 제안됩니다.
          </p>
        </div>
        <div class="match-divider">
          <i class="fas fa-arrows-left-right"></i>
        </div>
        <div class="match-side">
          <div class="match-num">B</div>
          <h4>상대가 지정합니다</h4>
          <p>
            호스트가 원하는 등급으로 초대를 보내고,<br/>
            당신이 응할지 선택합니다.
          </p>
        </div>
      </div>

      <p class="footnote center-text">
        어떤 경우에도 최종 수락은 본인의 선택입니다.
      </p>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 7 · 승인 기반 웹앱                                 -->
  <!-- ====================================================== -->
  <section class="slide slide-image-left" data-index="6">
    <div class="image-half">
      <picture><source srcset="${MUSE_WEBP}" type="image/webp" /><img src="${MUSE_IMG}" alt="" loading="lazy" decoding="async" /></picture>
    </div>
    <div class="text-half">
      <p class="eyebrow">Approval-Based Web App</p>
      <h2 class="title-lg">
        승인된 사람만<br/>
        들어올 수 있습니다.
      </h2>
      <p class="body-text">
        VibeTime은 누구나 다운로드해서 쓰는<br/>
        오픈 플랫폼이 아닙니다.
      </p>
      <p class="body-text">
        비공개 인터뷰 신청 → 운영팀 검수 → 승인.<br/>
        승인된 분께만 웹앱 초대 링크를 보내드립니다.
      </p>
      <div class="app-steps">
        <div class="app-step">
          <span class="app-num">01</span>
          <div>
            <strong>비공개 인터뷰 신청</strong>
            <p>구글폼으로 간단한 프로필을 제출해주세요. 외부에 노출되지 않습니다.</p>
          </div>
        </div>
        <div class="app-step">
          <span class="app-num">02</span>
          <div>
            <strong>운영팀 인터뷰 &amp; 검수</strong>
            <p>비대면 또는 짧은 대면 미팅으로 결을 확인합니다.</p>
          </div>
        </div>
        <div class="app-step">
          <span class="app-num">03</span>
          <div>
            <strong>등급 배정 &amp; 웹앱 초대</strong>
            <p>승인 시 등급이 배정되고 웹앱 링크가 발송됩니다.</p>
          </div>
        </div>
        <div class="app-step">
          <span class="app-num">04</span>
          <div>
            <strong>자유로운 활동 &amp; 최대 익일 정산</strong>
            <p>제안을 받고 원하는 자리만 수락하세요. 정산은 최대 익일까지 완료됩니다.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 8 · COMPENSATION (가치 메시지)                     -->
  <!-- ====================================================== -->
  <section class="slide" data-index="7">
    <div class="slide-content center">
      <p class="eyebrow">Fair · Transparent · Fast</p>
      <h2 class="title-xl">
        시간에 대한,<br/>
        <em>분명한 보상.</em>
      </h2>
      <p class="lede">
        모든 세션은 사전 합의된 금액으로 시작되며,<br/>
        사후 변경되지 않습니다.<br/>
        구체적인 보상은 등급 배정 시 1:1로 안내드립니다.
      </p>

      <div class="pillar-grid">
        <div class="pillar-card">
          <div class="pillar-icon"><i class="far fa-handshake"></i></div>
          <h4>사전 합의</h4>
          <p>
            자리를 수락하기 전,<br/>
            호스트 · 장소 · 분위기 · 보상이<br/>
            모두 안내됩니다.
          </p>
        </div>
        <div class="pillar-card pillar-featured">
          <div class="pillar-icon"><i class="far fa-clock"></i></div>
          <h4>최대 익일 정산</h4>
          <p>
            세션 종료 후<br/>
            <strong>최대 익일</strong>까지<br/>
            정산이 완료됩니다.
          </p>
        </div>
        <div class="pillar-card">
          <div class="pillar-icon"><i class="fas fa-car-side"></i></div>
          <h4>별도 지원</h4>
          <p>
            이동 · 교통 · 케어 비용은<br/>
            보상과 별도로<br/>
            지원됩니다.
          </p>
        </div>
      </div>

      <p class="footnote center-text">
        구체 금액은 등급별·세션별로 다르며,<br/>
        승인 인터뷰 단계에서 직접 안내드립니다.
      </p>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 9 · CURATED HOSTS                                  -->
  <!-- ====================================================== -->
  <section class="slide" data-index="8">
    <div class="slide-content center">
      <p class="eyebrow">Curated Hosts</p>
      <h2 class="title-xl">
        검증된 호스트만<br/>
        만나게 됩니다.
      </h2>
      <div class="value-detail">
        <p>
          VibeTime의 호스트는 실명 인증, 사전 검수,<br/>
          매너 이력 관리를 통과한 회원만 활동합니다.
        </p>
        <p>
          누구나 들어올 수 없는 구조가<br/>
          뮤즈에게도 안전한 환경이 됩니다.
        </p>
      </div>
      <div class="value-tags">
        <span><i class="fas fa-id-card"></i> 실명 인증</span>
        <span><i class="fas fa-magnifying-glass"></i> 사전 검수</span>
        <span><i class="fas fa-star-half-stroke"></i> 매너 이력 관리</span>
        <span><i class="fas fa-ban"></i> 비매너 영구 차단</span>
      </div>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 10 · CHOICE (선택권)                               -->
  <!-- ====================================================== -->
  <section class="slide" data-index="9">
    <div class="slide-content center">
      <p class="eyebrow">Your Choice, Always</p>
      <h2 class="title-xl">
        강제는 없습니다.<br/>
        <em>원하는 자리만</em> 선택하세요.
      </h2>
      <div class="value-detail">
        <p>
          모든 세션은 호스트 정보, 장소, 목적, 분위기, 보상이<br/>
          사전에 안내된 뒤 당신의 수락으로 시작됩니다.
        </p>
        <p>
          맞지 않으면 거절해도 됩니다.<br/>
          <strong>어떤 페널티도, 등급 하락도 없습니다.</strong>
        </p>
        <p class="muted">
          한 달에 한 번이어도, 분기에 한 번이어도<br/>
          당신의 페이스대로 활동할 수 있습니다.
        </p>
      </div>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 11 · SAFETY                                        -->
  <!-- ====================================================== -->
  <section class="slide slide-image-right" data-index="10">
    <div class="text-half">
      <p class="eyebrow">Safety &amp; Privacy</p>
      <h2 class="title-lg">
        조용히, 그리고<br/>
        안전하게.
      </h2>
      <p class="body-text">
        뮤즈의 프로필은 승인된 호스트에게만<br/>
        제한적으로 공개됩니다.
      </p>
      <ul class="check-list">
        <li>실명 · 연락처 외부 비공개</li>
        <li>모든 세션 운영팀 사전 검수</li>
        <li>24시간 운영팀 안전 라인</li>
        <li>이상 상황 발생 시 즉시 회수</li>
        <li>SNS · 사진 무단 공유 금지 약정</li>
        <li>비매너 호스트 영구 차단 정책</li>
      </ul>
      <p class="footnote">
        VibeTime은 뮤즈의 안전을 첫 번째 기준으로 운영됩니다.
      </p>
    </div>
    <div class="image-half">
      <picture><source srcset="${LIFESTYLE_WEBP}" type="image/webp" /><img src="${LIFESTYLE_IMG}" alt="" loading="lazy" decoding="async" /></picture>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 12 · WHO YOU ARE                                   -->
  <!-- ====================================================== -->
  <section class="slide" data-index="11">
    <div class="slide-content">
      <p class="eyebrow center-text">If This Sounds Like You</p>
      <h2 class="title-lg center-text">
        이런 분과 함께합니다.
      </h2>
      <div class="for-you-list">
        <div class="for-you-item">
          <span class="num">01</span>
          <p>자신의 시간이 가치 있게 다뤄지길 원하는 분</p>
        </div>
        <div class="for-you-item">
          <span class="num">02</span>
          <p>유흥적 분위기보다 정제된 자리를 선호하는 분</p>
        </div>
        <div class="for-you-item">
          <span class="num">03</span>
          <p>대화와 분위기를 자연스럽게 만드는 분</p>
        </div>
        <div class="for-you-item">
          <span class="num">04</span>
          <p>모델 · 인플루언서 · 디자이너 · 스타일리스트 등<br/>자신만의 콘텐츠가 있는 분</p>
        </div>
        <div class="for-you-item">
          <span class="num">05</span>
          <p>본업 외에 결 좋은 부수입을 원하는 분</p>
        </div>
        <div class="for-you-item">
          <span class="num">06</span>
          <p>안전하고 조용한 환경에서만 활동하고 싶은 분</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 13 · BENEFITS                                      -->
  <!-- ====================================================== -->
  <section class="slide" data-index="12">
    <div class="slide-content">
      <p class="eyebrow center-text">Why Muses Choose VibeTime</p>
      <h2 class="title-lg center-text">
        이 자리에 머무를 이유.
      </h2>

      <div class="benefit-grid">
        <div class="benefit-item">
          <i class="far fa-gem"></i>
          <h4>분명한 보상</h4>
          <p>등급별 명확한 정산 기준</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-circle-check"></i>
          <h4>선택의 자유</h4>
          <p>원하는 자리만, 페널티 없이</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-eye-slash"></i>
          <h4>프라이버시 보장</h4>
          <p>비공개 운영 · 외부 노출 차단</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-user-circle"></i>
          <h4>검증된 호스트</h4>
          <p>인증·검수 통과 회원만</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-compass"></i>
          <h4>결 있는 자리</h4>
          <p>호스트·장소·분위기까지 큐레이션</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-handshake"></i>
          <h4>운영팀 보호</h4>
          <p>24시간 안전 라인 상시 가동</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-clock"></i>
          <h4>유연한 페이스</h4>
          <p>한 달에 한 번도, 매주도 자유</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-arrow-up-from-bracket"></i>
          <h4>등급 성장</h4>
          <p>활동에 따라 상위 등급 진입</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-comment-dots"></i>
          <h4>단정한 환경</h4>
          <p>유흥이 아닌, 결 있는 사교</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 14 · FAQ                                           -->
  <!-- ====================================================== -->
  <section class="slide" data-index="13">
    <div class="slide-content">
      <p class="eyebrow center-text">FAQ</p>
      <h2 class="title-lg center-text">
        자주 묻는 질문.
      </h2>

      <div class="faq-list">
        <details>
          <summary>지원하면 모두 받아주나요?</summary>
          <p>아니요. 모든 지원자는 운영팀 인터뷰와 검수를 거칩니다. 외모뿐 아니라 결, 매너, 대화의 흐름 등을 종합적으로 봅니다. 승인되신 분께만 웹앱 초대 링크가 발송됩니다.</p>
        </details>
        <details>
          <summary>등급은 어떻게 정해지나요?</summary>
          <p>승인 인터뷰 시 운영팀이 초기 등급(Select / Privé / Prestige / Maison)을 배정합니다. 이후 활동 이력, 호스트 평가, 매너 점수 등에 따라 등급이 상향될 수 있습니다. 하향은 비매너 누적 시에만 적용됩니다.</p>
        </details>
        <details>
          <summary>꼭 자주 활동해야 하나요?</summary>
          <p>아니요. 한 달에 한 번이어도, 분기에 한 번이어도 괜찮습니다. 활동 빈도가 등급에 페널티를 주지 않습니다. 본인의 페이스로 원하는 자리만 선택하시면 됩니다.</p>
        </details>
        <details>
          <summary>제 신분이 외부에 노출되지 않나요?</summary>
          <p>실명·연락처는 호스트에게도 공개되지 않습니다. 운영팀을 통해 안내되며, 모든 호스트는 SNS·사진 무단 공유 금지 약정에 동의합니다. 위반 시 즉시 영구 차단 및 법적 대응이 이뤄집니다.</p>
        </details>
        <details>
          <summary>거절하면 불이익이 있나요?</summary>
          <p>전혀 없습니다. 모든 세션은 본인의 수락으로만 시작되며, 거절은 등급·매칭·노출 어디에도 영향을 주지 않습니다. 단 사전 수락 후 직전 취소가 반복되면 매너 점수에 반영됩니다.</p>
        </details>
        <details>
          <summary>정산은 어떻게 받나요?</summary>
          <p>세션 종료 후 <strong>최대 익일</strong>까지 정산이 완료됩니다. 사전 안내된 금액 외에 추가 부담은 없으며, 교통·이동 비용은 별도로 지원됩니다.</p>
        </details>
        <details>
          <summary>중간에 그만둘 수 있나요?</summary>
          <p>물론입니다. 언제든 활동 중단을 요청하실 수 있고, 등록 정보 일체 삭제도 가능합니다. VibeTime은 들어오는 것보다 나가는 것이 자유로운 구조입니다.</p>
        </details>
        <details>
          <summary>유흥업과 무엇이 다른가요?</summary>
          <p>VibeTime은 유흥이 아닙니다. 호스트와 뮤즈 모두 동등한 사교 참여자이며, 운영팀이 사전·사후 모두 개입합니다. 신체 접촉·강요·과음 분위기는 운영 정책에 따라 즉시 차단되며, 위반 호스트는 영구 차단됩니다.</p>
        </details>
      </div>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 15 · NUMBERS                                       -->
  <!-- ====================================================== -->
  <section class="slide" data-index="14">
    <div class="slide-content">
      <p class="eyebrow center-text">VibeTime in Numbers</p>
      <h2 class="title-lg center-text">
        조용하지만, 확실하게.
      </h2>

      <div class="numbers-grid">
        <div class="number-item">
          <div class="num-value">98<span>%</span></div>
          <div class="num-label">뮤즈 재참여율</div>
          <p>한 번 활동한 뮤즈가 다시 참여하는 비율</p>
        </div>
        <div class="number-item">
          <div class="num-value">100<span>%</span></div>
          <div class="num-label">사전 검수율</div>
          <p>모든 세션이 운영팀의 사전 검수를 거칩니다</p>
        </div>
        <div class="number-item">
          <div class="num-value">24<span>h</span></div>
          <div class="num-label">안전 라인</div>
          <p>운영팀 24시간 상시 대응</p>
        </div>
        <div class="number-item">
          <div class="num-value">0<span></span></div>
          <div class="num-label">정보 외부 유출</div>
          <p>실명·연락처·사진 모두 비공개 처리</p>
        </div>
      </div>
      <p class="footnote center-text">
        * 운영 정책 기준 수치이며, 분기별로 갱신됩니다.
      </p>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 16 · TRUST                                         -->
  <!-- ====================================================== -->
  <section class="slide" data-index="15">
    <div class="slide-content center">
      <p class="eyebrow">Our Promise</p>
      <h2 class="title-xl">
        누구나 들어올 수 없는 구조가<br/>
        누구에게나 말할 수 없는<br/>
        <em>만족을 만듭니다.</em>
      </h2>
      <p class="lede">
        VibeTime은 뮤즈의 시간과 결을<br/>
        가장 먼저 지킵니다.
      </p>
      <div class="promise-tags">
        <span>승인 기반</span>
        <span class="dot"></span>
        <span>실명 검수</span>
        <span class="dot"></span>
        <span>운영팀 보호</span>
        <span class="dot"></span>
        <span>비공개 운영</span>
      </div>
    </div>
  </section>

  <!-- ====================================================== -->
  <!-- SLIDE 17 · CTA                                           -->
  <!-- ====================================================== -->
  <section class="slide slide-cta" data-index="16">
    <div class="slide-bg">
      <picture><source srcset="${HERO_WEBP}" type="image/webp" /><img src="${HERO_IMG}" alt="" loading="lazy" decoding="async" /></picture>
      <div class="bg-overlay bg-overlay-strong"></div>
    </div>
    <div class="slide-content center">
      <p class="eyebrow">Apply for Interview</p>
      <h2 class="display">
        조용히,<br/>
        <em>시작해보세요.</em>
      </h2>
      <p class="lede">
        모든 지원은 비공개 인터뷰 신청서로만 받습니다.<br/>
        24시간 내 운영팀이 비공개로 회신드립니다.<br/>
        승인되신 분께만 웹앱 초대 링크가 발송됩니다.
      </p>
      <a href="${APPLY_FORM_URL}" target="_blank" rel="noopener" class="cta-btn cta-btn-form">
        <i class="fas fa-feather"></i>
        <span>인터뷰 신청하기</span>
      </a>
      <p class="cta-sub">
        모든 정보는 비공개로 관리되며,<br/>
        지원했다는 사실 자체가 외부에 노출되지 않습니다.
      </p>
    </div>
  </section>

</main>

<!-- 좌우 네비게이션 -->
<button class="nav-btn nav-prev" id="navPrev" aria-label="이전 슬라이드">
  <i class="fas fa-chevron-left"></i>
</button>
<button class="nav-btn nav-next" id="navNext" aria-label="다음 슬라이드">
  <i class="fas fa-chevron-right"></i>
</button>

<!-- 하단 도트 -->
<div class="dots" id="dots"></div>

<!-- 하단 힌트 -->
<div class="hint" id="hint">
  <span>← →</span> 또는 스와이프로 이동
</div>

<script src="/static/app.js"></script>
</body>
</html>`)
})

export default app
