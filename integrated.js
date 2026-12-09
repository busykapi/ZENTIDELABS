const backToTop = document.querySelector('.back-to-top');
function updateBackToTop() {
  backToTop.hidden = window.scrollY < 300;
}
addEventListener('scroll', updateBackToTop, { passive: true });
updateBackToTop();

const mobileMenuWidth = matchMedia('(max-width: 1024px)');
mobileMenuWidth.addEventListener('change', ({ matches }) => {
  const menu = document.querySelector('#site-menu');
  if (!matches && menu.open) menu.close();
});

// Preserve the production placement without making ad requests on preview hosts.
const placement = document.querySelector('.bottom-ad');
if (placement && ['zentidelabs.com', 'www.zentidelabs.com'].includes(location.hostname)) {
  const loader = document.createElement('script');
  loader.async = true;
  loader.crossOrigin = 'anonymous';
  loader.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + placement.dataset.adClient;
  document.head.append(loader);
  (window.adsbygoogle ||= []).push({});
}

const legalPage = document.querySelector('.legal-page');
if (legalPage) {
  const parameters = new URLSearchParams(location.search);
  const appName = (parameters.get('app') || parameters.get('title') || '').trim();
  const policyTitle = document.querySelector('#policyTitle');
  const termsTitle = document.querySelector('#terms-page-title');
  const documentHeading = policyTitle || termsTitle;
  if (documentHeading && appName) {
    documentHeading.textContent = documentHeading.textContent.replace(/^ZENTIDE LABS/, () => appName);
  }
  if (policyTitle && appName) {
    document.querySelector('#policySubTitle').textContent = '본 개인정보처리방침은 ' + appName + ' 및 ZENTIDE LABS가 제공하는 서비스에 적용됩니다.';
  }
  if (termsTitle && location.search) {
    for (const link of legalPage.querySelectorAll('.legal-nav a')) {
      const destination = new URL(link.href);
      destination.search = location.search;
      link.href = destination.href;
    }
  }
}

const languageMenu = document.querySelector('.language-menu');
if (languageMenu) {
  const translations = new Map(Object.entries({
    "모바일 앱 · 웹 · 소프트웨어 개발 스튜디오": "Mobile App, Web & Software Studio",
    "앱 정보를 찾을 수 없습니다.": "App details could not be found.",
    "← 제품 목록": "← Products",
    "불러오는 중…": "Loading…",
    "앱 화면 미리보기": "App preview",
    "이전 앱 화면": "Previous screenshot",
    "다음 앱 화면": "Next screenshot",
    "플랫폼": "Platform",
    "카테고리": "Category",
    "상태": "Status",
    "사용 기술": "Technology",
    "주요 기능": "Key features",
    "싱크홀세이프 주요 기능": "SinkholeSafe features",
    "안전이동": "Safe Travel",
    "닫기": "Close",
    "앱 화면 확대": "Enlarged app screenshot",
    "지도에서 안전이동을 시작하면 주변 싱크홀 사고 이력을 살피면서 경로를 기록할 수 있어요.": "Start Safe Travel from the map to record your route and check nearby sinkhole history.",
    "이동 시작": "Start a trip",
    "안전이동을 켜고 출발하세요.": "Turn on Safe Travel before you set out.",
    "내 길 기록": "Record a route",
    "이동 경로·거리·시간을 기록하고, 이동을 마치면 내 길에 저장할 수 있어요.": "Record your route, distance, and travel time, then save the trip to My Routes.",
    "내 길에서 다시 보기": "Reopen a saved route",
    "이동을 끝내면 저장한 경로를 지도에서 다시 열 수 있어요.": "Open a saved route on the map after finishing a trip.",
    "내 길 따라가기": "Follow a saved route",
    "저장한 길과 현재 이동 경로를 지도에서 함께 보고, 길을 벗어나면 알림을 받을 수 있어요.": "See the saved route alongside your current path and receive an alert if you stray from it.",
    "내 길 점검": "Check a saved route",
    "저장한 길 주변의 최신 싱크홀 사고 이력을 이전 점검 결과와 비교해 달라진 내용을 확인할 수 있어요.": "Compare the latest published sinkhole incidents near your saved route with your previous check.",
    "이동이 멈추고 안내에 응답하지 않으면 안전이동은 자동으로 종료돼요.": "Safe Travel ends automatically if you stop moving and do not respond to the prompt.",
    "앱에서 사고 검색": "Search incidents in the app",
    "지도에서 돋보기를 누르고 지역이나 주소를 검색하면 해당 지역의 사고 이력을 찾아볼 수 있어요.": "Tap the magnifier and search for an area or address to find local incident records.",
    "주변 사고 확인": "Check nearby incidents",
    "지도에서 사고 위치와 상세정보를 확인하고, 반경 500m 이내 사고 지역에 진입하면 알림을 받을 수 있어요.": "View incident locations and details on the map and get an alert when you come within 500 meters of a recorded site.",
    "즐겨찾기": "Favorites",
    "자주 확인하는 장소를 저장하고, 다시 열 때 지도에서 바로 찾을 수 있어요.": "Save places you check often and quickly find them on the map later.",
    "신고 및 긴급 연락": "Reports and emergency contacts",
    "신고 내역을 확인하고, 필요할 때 112·119 전화나 문자로 연결할 수 있어요.": "Review reports and call or text 112 or 119 in South Korea when needed.",
    "지역별 싱크홀 발생 이력을 찾는 앱 검색 화면": "In-app search for sinkhole incidents by region",
    "싱크홀 사고 위치와 상세정보가 표시된 지도": "Map showing a sinkhole incident and its details",
    "관심 장소와 이동 버튼이 표시된 즐겨찾기 목록": "Favorites list with saved places",
    "신고 내역과 112·119 전화 및 문자 연결 버튼": "Report history with 112 and 119 call and text buttons",
    "Google Play에서 다운로드": "Download on Google Play",
    "App Store에서 보기": "View on the App Store",
    '홈': 'Home',
    '회사소개': 'About',
    '회사 소개': 'About',
    '개발분야': 'Development',
    '개발 분야': 'Development',
    '제품': 'Software',
    '소프트웨어': 'Software',
    '모바일 (Mobile)': 'Mobile',
    '웹 (Web)': 'Web',
    '문의': 'Contact',
    '본문 바로가기': 'Skip to content',
    '사이트 메뉴': 'Site menu',
    '모바일 앱 · 소프트웨어 개발 스튜디오': 'Mobile app and software studio',
    '내일의 변화를': 'We build',
    '개발합니다.': 'what comes next.',
    '사이트 검색': 'Search the site',
    '제품, 개발 분야, 회사 소개 검색': 'Search products, development, and about us',
    '검색': 'Search',
    '제품 보기': 'View software',
    '일상에 필요한 기술을 구현합니다.': 'We build technology for everyday life.',
    '젠타이드랩스는 모바일 앱과 웹을 개발하는 스튜디오입니다. 사용자가 필요한 기능에 빠르게 닿을 수 있도록 화면을 설계하고, 출시 이후에도 사용 흐름과 안정성을 살핍니다.': 'ZENTIDE LABS builds mobile apps and websites. We design interfaces that make essential features easy to find, and keep improving usability and reliability after launch.',
    '모바일 앱': 'Mobile apps',
    '기획과 화면 설계부터 모바일 앱 개발, 테스트, 출시 후 운영까지 이어서 진행합니다.': 'From planning and interface design to development, testing, launch, and ongoing support.',
    '반응형 웹사이트': 'Responsive websites',
    '회사와 제품을 소개하는 웹사이트를 데스크톱, 태블릿, 모바일 화면에 맞춰 개발합니다.': 'Company and product websites designed for desktop, tablet, and mobile.',
    'API 개발': 'API development',
    '앱과 웹에서 필요한 데이터를 주고받을 수 있도록 API를 설계하고, 외부 서비스 연동을 구현합니다.': 'API design and third-party integrations that connect apps and websites to the data they need.',
    '데스크톱 소프트웨어': 'Desktop software',
    '이미지 편집 도구나 업무용 프로그램처럼 PC에서 사용하는 응용 소프트웨어를 개발합니다.': 'Desktop applications such as image editing and business tools.',
    '전체 보기': 'View all',
    '싱크홀세이프': 'SinkholeSafe',
    '싱크홀세이프 상세 보기': 'View SinkholeSafe details',
    '싱크홀세이프 앱 화면': 'SinkholeSafe app screenshot',
    '생활 안전 · Android': 'Personal safety · Android',
    '싱크홀 사고 이력을 지도에서 확인하고 이동 경로를 기록하는 Android 앱입니다.': 'An Android app for viewing past sinkhole incidents on a map and recording your routes.',
    '앱 상세 보기': 'App details',
    '건강·운동': 'Health & fitness',
    '운동과 건강 습관을 기록하는 앱': 'Apps for tracking workouts and healthy habits',
    '소셜·커뮤니티': 'Social & community',
    '사람을 만나고 관심사를 나누는 앱': 'Apps for meeting people and sharing interests',
    '업무·생산성': 'Work & productivity',
    '일정과 할 일을 정리하는 앱': 'Apps for organizing schedules and tasks',
    '문의하기': 'Get in touch',
    '문의 남기기': 'Get in touch',
    '건의사항, 오류 신고, 프로젝트 관련 문의를 남겨주세요. 확인 후 순차적으로 회신드리겠습니다.': 'Send us suggestions, bug reports, or project inquiries. We’ll get back to you after reviewing your message.',
    '문의 유형': 'Inquiry type',
    '- 카테고리 선택 -': 'Select a category',
    '기타문의': 'Other',
    '작성자 / 이메일': 'Name / Email',
    '(선택) 스크린샷 url': 'Screenshot URL (optional)',
    '제목': 'Subject',
    '문의 내용': 'Message',
    '제목을 입력하세요': 'Enter a subject',
    '내용을 입력하세요': 'Enter your message',
    '비공개': 'Private',
    '전송': 'Send',
    '취소': 'Cancel',
    '이메일': 'Email',
    '개인정보처리방침': 'Privacy policy',
    '이용약관': 'Terms of use',
    '서비스 이용약관': 'Terms of service',
    '위치정보 이용약관': 'Location terms of use',
    '맨 위로': 'Back to top',
    '메뉴 열기': 'Open menu',
    '메뉴 닫기': 'Close menu',
    '광고': 'Advertisement',
    '젠타이드랩스는 빠르게 변화하는 디지털 환경에서 사용자의 일상에 실제로 도움이 되는 모바일 앱과 웹 서비스를 개발합니다.': 'ZENTIDE LABS builds mobile apps and web services that make everyday life easier in a changing digital world.',
    '이름에 담긴 뜻': 'What our name means',
    '파도 마크에 담긴 뜻': 'What our wave represents',
    '파도는 시대의 흐름을 뜻합니다. 변화 속에서 사람들이 필요로 하는 것을 빠르게 알아차리고, 일상에 도움이 되는 기술로 구현하겠다는 뜻을 담았습니다.': 'The wave represents the changing times. It reflects our aim to recognize what people need as the world changes and turn those needs into technology that helps in everyday life.',
    '끝에서 이어지는 새로운 시작': 'A new beginning after an ending',
    '창조와 새로운 세대': 'Creation and a new generation',
    '시대와 일상의 흐름': 'The currents of the times and of everyday life',
    '우리가 만드는 변화': 'The change we build',
    '작은 아이디어가 일상의 큰 변화를 만든다고 믿습니다. 누구나 쉽게 쓰는 서비스를 설계하고, 사용자 경험과 실용성을 바탕으로 오래 쓰이는 소프트웨어를 개발합니다.': 'We believe small ideas can make a big difference. We design accessible services and build lasting software around usability and practical needs.',
    '주요 개발 분야': 'What we develop',
    '웹사이트·웹 서비스': 'Websites and web services',
    'iOS·Android 앱과 React Native·Flutter 기반 크로스플랫폼 개발': 'iOS and Android apps, including cross-platform development with React Native and Flutter',
    '기업·개인용 반응형 웹사이트, 맞춤형 웹 서비스, 검색 최적화': 'Responsive sites for businesses and individuals, custom web services, and search optimization',
    '웹': 'Web',
    '웹과 소프트웨어': 'Web and software',
    '공개된 웹 제품이 없습니다.': 'No web products have been released yet.',
    '공개된 데스크톱 제품이 없습니다.': 'No desktop products have been released yet.'
  }));

  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (translations.has(node.data.trim()) && !languageMenu.contains(node)) {
      textNodes.push([node, node.data]);
    }
  }
  const attributes = [...document.querySelectorAll('[aria-label], [placeholder], [alt], input[type="submit"], input[type="button"]')]
    .flatMap(element => ['aria-label', 'placeholder', 'alt', ...(element.matches('input[type="submit"], input[type="button"]') ? ['value'] : [])]
      .map(name => [element, name, element.getAttribute(name)])
      .filter(([, , value]) => translations.has(value)));
  const originalTitle = document.title;
  const englishTitle = document.querySelector('main')?.dataset.titleEn || 'ZENTIDE LABS : Mobile Software Development';
  const languageLabel = languageMenu.querySelector('.language-current');

  function setLanguage(language) {
    const english = language === 'en';
    document.documentElement.lang = language;
    document.title = english ? englishTitle : originalTitle;
    languageLabel.textContent = english ? 'English' : '한국어';
    for (const [node, original] of textNodes) {
      node.data = english ? original.replace(original.trim(), translations.get(original.trim())) : original;
    }
    for (const [element, name, original] of attributes) {
      element.setAttribute(name, english ? translations.get(original) : original);
    }
    for (const button of languageMenu.querySelectorAll('[data-language]')) {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    }
    document.dispatchEvent(new Event('site-language-change'));
  }

  const savedLanguage = localStorage.getItem('zentide-language');
  setLanguage(savedLanguage || (navigator.language.startsWith('ko') ? 'ko' : 'en'));
  languageMenu.addEventListener('click', event => {
    const button = event.target.closest('[data-language]');
    if (!button) return;
    const language = button.dataset.language;
    setLanguage(language);
    localStorage.setItem('zentide-language', language);
    languageMenu.open = false;
    languageMenu.querySelector('summary').focus();
  });
}

const route = document.querySelector('.hero-route');
const heroVideo = document.querySelector('.hero-video');
if (route && heroVideo) {
  const hero = route.closest('.hero');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function sizePhoneToCodingWindow() {
    const { videoWidth, videoHeight, clientWidth, clientHeight } = heroVideo;
    if (!videoWidth || !videoHeight || !clientWidth || !clientHeight) return;

    // Project the source window bounds into the centered, cover-fitted video.
    const portrait = videoHeight > videoWidth;
    const scale = Math.max(clientWidth / videoWidth, clientHeight / videoHeight);
    const codingTop = portrait ? 133 : 144;
    const codingHeight = portrait ? 264 : 453;
    const videoTop = (clientHeight - videoHeight * scale) / 2;
    const phoneTopFraction = 7 / 700;
    const phoneHeightFraction = 686 / 700;
    const phoneHeight = codingHeight * scale / phoneHeightFraction;
    route.style.setProperty('--matched-phone-top', (videoTop + codingTop * scale - phoneTopFraction * phoneHeight) + 'px');
    route.style.setProperty('--matched-phone-height', phoneHeight + 'px');
  }

  heroVideo.addEventListener('loadedmetadata', sizePhoneToCodingWindow);
  new ResizeObserver(sizePhoneToCodingWindow).observe(heroVideo);
  sizePhoneToCodingWindow();

  const routePath = route.querySelector('.hero-route-path');
  const routeDot = route.querySelector('.hero-route-dot');
  const routeLength = routePath.getTotalLength();

  const loopFadeStart = 23.5;
  const loopResumeTime = .625;

  function syncRoute(time = heroVideo.currentTime) {
    const fadeStart = 3.78;
    const fadeEnd = 4.08;
    const returningToOpening = time >= loopFadeStart;
    const openingTime = returningToOpening ? time - loopFadeStart : time;
    const opacity = returningToOpening
      ? Math.min(1, openingTime / (loopResumeTime - 1 / 24))
      : Math.max(0, Math.min(1, (fadeEnd - time) / (fadeEnd - fadeStart)));
    const active = opacity > 0;
    route.style.opacity = opacity;
    hero.classList.toggle('hero--route-active', active);
    if (!active) return;

    const progress = reducedMotion.matches ? 0 : Math.min(1, Math.max(0, openingTime / 3.72));
    const point = routePath.getPointAtLength(progress * routeLength);
    routeDot.setAttribute('cx', point.x);
    routeDot.setAttribute('cy', point.y);
  }

  function syncPlayback() {
    syncRoute();
  }

  for (const event of ['loadeddata', 'timeupdate', 'playing', 'pause', 'seeking']) {
    heroVideo.addEventListener(event, syncPlayback);
  }

  if ('requestVideoFrameCallback' in heroVideo) {
    function onVideoFrame(_now, { mediaTime }) {
      syncRoute(mediaTime);
      heroVideo.requestVideoFrameCallback(onVideoFrame);
    }
    heroVideo.requestVideoFrameCallback(onVideoFrame);
  }

  heroVideo.addEventListener('ended', () => {
    const playbackToggle = hero.querySelector('.motion-toggle');
    if (playbackToggle?.dataset.playing === 'false' || reducedMotion.matches) return;
    heroVideo.currentTime = loopResumeTime;
    syncRoute(loopResumeTime);
    heroVideo.play().catch(syncPlayback);
  });

  reducedMotion.addEventListener('change', syncPlayback);
  syncRoute();
}
