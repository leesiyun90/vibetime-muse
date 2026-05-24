import { Hono } from 'hono'

const app = new Hono()

const HERO_IMG = '/static/images/hero.jpg'
const MUSE_IMG = '/static/images/muse.jpg'
const LIFESTYLE_IMG = '/static/images/lifestyle.jpg'

// 카카오톡 문의 링크 (추후 실제 채널 URL로 교체)
const KAKAO_URL = 'https://pf.kakao.com/'

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>VibeTime · Muse</title>
<meta name="description" content="당신의 매력과 시간이 가치 있게 대우받는 자리. VibeTime Muse." />
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23faf8f4'/%3E%3Ctext x='16' y='22' font-family='Georgia,serif' font-size='18' font-style='italic' text-anchor='middle' fill='%239c7e4a'%3EV%3C/text%3E%3C/svg%3E" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Noto+Serif+KR:wght@300;400;500;600&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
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
    <span id="slideTotal">14</span>
  </div>
</header>

<!-- 프로그레스 바 -->
<div class="progress-bar">
  <div class="progress-fill" id="progressFill"></div>
</div>

<!-- 슬라이드 컨테이너 -->
<main class="deck" id="deck">

  <!-- SLIDE 1: HERO -->
  <section class="slide slide-hero" data-index="0">
    <div class="slide-bg">
      <img src="${HERO_IMG}" alt="" />
      <div class="bg-overlay"></div>
    </div>
    <div class="slide-content center">
      <p class="eyebrow">Private Access · For Muses</p>
      <h1 class="display">
        당신의 매력과 시간이<br/>
        <em>가치 있게 대우받는</em> 자리.
      </h1>
      <p class="lede">
        VibeTime은 검증된 호스트의 자리에<br/>
        뮤즈를 조용히 큐레이션합니다.
      </p>
      <div class="hero-meta">
        <span>Curated</span>
        <span class="dot"></span>
        <span>Private</span>
        <span class="dot"></span>
        <span>By Invitation</span>
      </div>
    </div>
  </section>

  <!-- SLIDE 2: 왜 뮤즈인가 -->
  <section class="slide" data-index="1">
    <div class="slide-content split">
      <div class="split-left">
        <p class="eyebrow">Why VibeTime</p>
        <h2 class="title-lg">
          좋은 자리는,<br/>
          좋은 사람에게서<br/>
          시작됩니다.
        </h2>
      </div>
      <div class="split-right">
        <p class="body-text">
          VibeTime은 단순한 매칭 앱이 아닙니다.
        </p>
        <p class="body-text">
          호스트가 만들고 싶은 시간에<br/>
          어울리는 분위기와 사람을 큐레이션합니다.
        </p>
        <p class="body-text">
          뮤즈는 그 자리의 분위기를 완성하는<br/>
          가장 중요한 존재입니다.
        </p>
        <p class="body-text muted">
          당신의 시간은,<br/>
          그만큼의 가치로 대우받아야 합니다.
        </p>
      </div>
    </div>
  </section>

  <!-- SLIDE 3: 어떤 자리에 가는가 -->
  <section class="slide" data-index="2">
    <div class="slide-content">
      <p class="eyebrow center-text">What Kind of Sessions</p>
      <h2 class="title-lg center-text">
        파인다이닝부터 라운지까지,<br/>
        결이 있는 자리만.
      </h2>
      <div class="session-grid">
        <div class="session-card">
          <span class="session-num">01</span>
          <h4>Private Dinner</h4>
          <p>조용하고 깊은 대화가<br/>필요한 저녁</p>
        </div>
        <div class="session-card">
          <span class="session-num">02</span>
          <h4>Lounge &amp; Bar</h4>
          <p>세련된 분위기의<br/>가벼운 자리</p>
        </div>
        <div class="session-card">
          <span class="session-num">03</span>
          <h4>Private Party</h4>
          <p>지인 모임 · 기념일<br/>프라이빗 이벤트</p>
        </div>
        <div class="session-card">
          <span class="session-num">04</span>
          <h4>Business Social</h4>
          <p>비즈니스 이후의<br/>자연스러운 마무리</p>
        </div>
        <div class="session-card">
          <span class="session-num">05</span>
          <h4>Casual Gathering</h4>
          <p>편안하지만<br/>결 좋은 자리</p>
        </div>
        <div class="session-card">
          <span class="session-num">06</span>
          <h4>Content Session</h4>
          <p>와인 · 음악 · 스타일<br/>주제가 있는 자리</p>
        </div>
      </div>
    </div>
  </section>

  <!-- SLIDE 4: 어떤 뮤즈 -->
  <section class="slide slide-image-left" data-index="3">
    <div class="image-half">
      <img src="${MUSE_IMG}" alt="" />
    </div>
    <div class="text-half">
      <p class="eyebrow">Who We Look For</p>
      <h2 class="title-lg">
        프로필보다,<br/>
        그 사람이 만드는<br/>
        분위기를 봅니다.
      </h2>
      <ul class="check-list">
        <li>대화를 자연스럽게 이어가는 사람</li>
        <li>리액션이 좋고 분위기를 읽는 사람</li>
        <li>자신만의 스타일과 감각이 있는 사람</li>
        <li>음악, 와인, 패션 등 콘텐츠가 있는 사람</li>
        <li>매너 있고 정돈된 결을 가진 사람</li>
      </ul>
      <p class="footnote">
        외적인 조건만으로 선별되지 않습니다.<br/>
        VibeTime이 보는 기준은, 결입니다.
      </p>
    </div>
  </section>

  <!-- SLIDE 5: 핵심 가치 1 - 검증된 호스트 -->
  <section class="slide" data-index="4">
    <div class="slide-content center">
      <p class="eyebrow">Value 01</p>
      <h2 class="title-xl">
        검증된 호스트만<br/>
        만나게 됩니다.
      </h2>
      <div class="value-detail">
        <p>
          VibeTime의 호스트는 본인 인증, 사전 검수,<br/>
          매너 이력 관리를 거친 회원만 활동합니다.
        </p>
        <p>
          누구나 들어올 수 없는 구조가<br/>
          뮤즈에게도 안전한 환경이 됩니다.
        </p>
      </div>
      <div class="value-tags">
        <span>실명 인증</span>
        <span>사전 검수</span>
        <span>매너 이력</span>
        <span>비매너 영구 차단</span>
      </div>
    </div>
  </section>

  <!-- SLIDE 6: 핵심 가치 2 - 선택권 -->
  <section class="slide" data-index="5">
    <div class="slide-content center">
      <p class="eyebrow">Value 02</p>
      <h2 class="title-xl">
        강제성은 없습니다.<br/>
        원하는 자리만 선택하세요.
      </h2>
      <div class="value-detail">
        <p>
          모든 세션 제안은<br/>
          뮤즈가 직접 수락 여부를 결정합니다.
        </p>
        <p>
          호스트 정보, 장소, 목적, 예상 분위기, 예산을<br/>
          미리 확인한 뒤 응할지 결정할 수 있습니다.
        </p>
        <p class="muted">
          맞지 않는 자리는 거절해도 괜찮습니다.<br/>
          어떤 페널티도 없습니다.
        </p>
      </div>
    </div>
  </section>

  <!-- SLIDE 7: 핵심 가치 3 - 수익 구조 -->
  <section class="slide" data-index="6">
    <div class="slide-content">
      <p class="eyebrow center-text">Value 03 · Compensation</p>
      <h2 class="title-lg center-text">
        시간에 대한 정당한 보상.
      </h2>
      <p class="subtitle center-text">
        세션 유형, 길이, 장소, 콘텐츠 기여도에 따라<br/>
        명확한 기준으로 책정됩니다.
      </p>

      <div class="comp-grid">
        <div class="comp-card">
          <div class="comp-tier">Standard</div>
          <div class="comp-range">₩ 30 – 50<span>만</span></div>
          <ul>
            <li>Lounge · Bar</li>
            <li>Casual Gathering</li>
            <li>2 – 3 시간</li>
          </ul>
        </div>
        <div class="comp-card featured">
          <div class="comp-tier">Private</div>
          <div class="comp-range">₩ 50 – 100<span>만</span></div>
          <ul>
            <li>Private Dinner</li>
            <li>Business Social</li>
            <li>2 – 4 시간</li>
          </ul>
        </div>
        <div class="comp-card">
          <div class="comp-tier">Signature</div>
          <div class="comp-range">₩ 100<span>만 +</span></div>
          <ul>
            <li>Private Party · Event</li>
            <li>Content Session</li>
            <li>장시간 · 특별 구성</li>
          </ul>
        </div>
      </div>
      <p class="footnote center-text">
        모든 정산은 세션 종료 후 영업일 기준 안내됩니다.<br/>
        교통/이동/스타일 케어 별도 지원 가능.
      </p>
    </div>
  </section>

  <!-- SLIDE 8: 운영 방식 -->
  <section class="slide" data-index="7">
    <div class="slide-content">
      <p class="eyebrow center-text">How It Works</p>
      <h2 class="title-lg center-text">
        조용하고 단정한 흐름.
      </h2>

      <div class="flow">
        <div class="flow-step">
          <div class="flow-num">01</div>
          <h4>비공개 지원</h4>
          <p>카카오톡으로 간단한<br/>프로필을 보내주세요.</p>
        </div>
        <div class="flow-arrow"><i class="fas fa-arrow-right-long"></i></div>
        <div class="flow-step">
          <div class="flow-num">02</div>
          <h4>승인 인터뷰</h4>
          <p>비대면 또는 대면으로<br/>짧은 컨택이 진행됩니다.</p>
        </div>
        <div class="flow-arrow"><i class="fas fa-arrow-right-long"></i></div>
        <div class="flow-step">
          <div class="flow-num">03</div>
          <h4>세션 제안</h4>
          <p>맞는 자리만<br/>비공개로 안내됩니다.</p>
        </div>
        <div class="flow-arrow"><i class="fas fa-arrow-right-long"></i></div>
        <div class="flow-step">
          <div class="flow-num">04</div>
          <h4>참여 &amp; 정산</h4>
          <p>편안하게 자리에.<br/>정산은 빠르고 명확하게.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- SLIDE 9: 안전과 프라이버시 -->
  <section class="slide slide-image-right" data-index="8">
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
        <li>실명 / 연락처는 외부 비공개</li>
        <li>모든 세션은 운영팀이 사전 검수</li>
        <li>이상 상황 발생 시 즉시 회수 가능</li>
        <li>비매너 호스트 영구 차단 정책</li>
        <li>SNS · 사진 무단 공유 금지 약정</li>
      </ul>
    </div>
    <div class="image-half">
      <img src="${LIFESTYLE_IMG}" alt="" />
    </div>
  </section>

  <!-- SLIDE 10: 뮤즈에게 좋은 점 -->
  <section class="slide" data-index="9">
    <div class="slide-content">
      <p class="eyebrow center-text">Benefits for Muses</p>
      <h2 class="title-lg center-text">
        지속할 수 있는 자리만<br/>
        제안합니다.
      </h2>

      <div class="benefit-grid">
        <div class="benefit-item">
          <i class="far fa-gem"></i>
          <h4>가치 있는 보상</h4>
          <p>시간에 맞는 명확한 정산 기준</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-circle-check"></i>
          <h4>선택의 자유</h4>
          <p>원하는 자리만 수락, 페널티 없음</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-eye-slash"></i>
          <h4>프라이버시 보장</h4>
          <p>비공개 운영 · 외부 노출 차단</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-user-circle"></i>
          <h4>검증된 호스트</h4>
          <p>인증 · 검수 통과 호스트만</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-compass"></i>
          <h4>결 있는 자리</h4>
          <p>결이 맞는 자리만 큐레이션</p>
        </div>
        <div class="benefit-item">
          <i class="far fa-handshake"></i>
          <h4>운영팀 보호</h4>
          <p>이슈 발생 시 즉시 개입</p>
        </div>
      </div>
    </div>
  </section>

  <!-- SLIDE 11: 이런 분에게 -->
  <section class="slide" data-index="10">
    <div class="slide-content">
      <p class="eyebrow center-text">For You</p>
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

  <!-- SLIDE 12: FAQ -->
  <section class="slide" data-index="11">
    <div class="slide-content">
      <p class="eyebrow center-text">FAQ</p>
      <h2 class="title-lg center-text">
        자주 묻는 질문.
      </h2>

      <div class="faq-list">
        <details>
          <summary>지원 자격이 어떻게 되나요?</summary>
          <p>나이, 직업, 외형보다 분위기와 결을 봅니다. 모델, 인플루언서, 디자이너, 스타일리스트 등 자신만의 콘텐츠가 있다면 더 좋습니다. 만 20세 이상이면 누구나 지원 가능합니다.</p>
        </details>
        <details>
          <summary>꼭 자주 활동해야 하나요?</summary>
          <p>아니요. 한 달에 한 번이어도, 분기에 한 번이어도 괜찮습니다. 본인의 페이스로 원하는 자리만 선택할 수 있습니다.</p>
        </details>
        <details>
          <summary>호스트와 1:1로만 만나나요?</summary>
          <p>아닙니다. 디너, 라운지, 파티, 비즈니스 소셜 등 자리 형태가 다양합니다. 매번 사전에 인원·형식이 안내되며 본인이 수락해야만 진행됩니다.</p>
        </details>
        <details>
          <summary>신분이 외부에 노출되지는 않나요?</summary>
          <p>실명·연락처는 호스트에게도 공개되지 않습니다. 운영팀을 통해 안내되며, 모든 호스트는 SNS·사진 무단 공유 금지 약정에 동의합니다.</p>
        </details>
        <details>
          <summary>정산은 어떻게 되나요?</summary>
          <p>세션 종료 후 영업일 기준 빠르게 정산됩니다. 사전 안내된 금액 외 별도 추가 부담은 없습니다.</p>
        </details>
        <details>
          <summary>중간에 그만둘 수 있나요?</summary>
          <p>물론입니다. 언제든 활동 중단을 요청하실 수 있고, 등록 정보 일체 삭제 요청도 가능합니다.</p>
        </details>
      </div>
    </div>
  </section>

  <!-- SLIDE 13: Trust -->
  <section class="slide" data-index="12">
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
    </div>
  </section>

  <!-- SLIDE 14: CTA -->
  <section class="slide slide-cta" data-index="13">
    <div class="slide-bg">
      <img src="${HERO_IMG}" alt="" />
      <div class="bg-overlay bg-overlay-strong"></div>
    </div>
    <div class="slide-content center">
      <p class="eyebrow">Apply Privately</p>
      <h2 class="display">
        조용히, 시작해보세요.
      </h2>
      <p class="lede">
        지원과 문의는 카카오톡으로만 받습니다.<br/>
        24시간 내 비공개로 회신드립니다.
      </p>
      <a href="${KAKAO_URL}" target="_blank" rel="noopener" class="cta-btn">
        <i class="fas fa-comment"></i>
        <span>카카오톡으로 문의하기</span>
      </a>
      <p class="cta-sub">
        모든 정보는 비공개로 관리됩니다.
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
  <span>← →</span> 키 또는 스와이프로 이동
</div>

<script src="/static/app.js"></script>
</body>
</html>`)
})

export default app
