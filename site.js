const dialog = document.querySelector('#site-menu');
document.querySelector('.menu-toggle').addEventListener('click', () => dialog.showModal());
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => dialog.close()));

const search = document.querySelector('.search');
if (search) {
  const results = document.querySelector('.results');
  const pages = [
    ['제품 · SinkholeSafe', search.dataset.products || '#products', '앱 안드로이드 android 싱크홀 싱크홀세이프 지도 위치 기록 안전 제품'],
    ['개발 분야', '#development', '앱 웹 IT 지도 위치 서비스 기획 개발 모바일 반응형 홈페이지'],
    ['회사 소개', search.dataset.company || '#company', '젠타이드랩스 ZENTIDE LABS 회사 스튜디오'],
    ['연락처', search.dataset.contact || '#contact', '문의 연락처 이메일 메일 contact']
  ];

  search.addEventListener('submit', event => {
    event.preventDefault();
    const query = new FormData(search).get('query').trim().toLowerCase();
    results.replaceChildren();
    if (!query) {
      results.hidden = true;
      return;
    }
    const matches = pages.filter(([label, , keywords]) =>
      query.split(/\s+/).every(word => (label + ' ' + keywords).toLowerCase().includes(word))
    );
    for (const [label, href] of matches) {
      const link = document.createElement('a');
      link.textContent = label;
      link.href = href;
      link.addEventListener('click', () => { results.hidden = true; });
      results.append(link);
    }
    if (!matches.length) results.textContent = '검색 결과가 없습니다.';
    results.hidden = false;
  });

  search.addEventListener('input', () => { results.hidden = true; });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') results.hidden = true;
  });
}

const sectionLinks = [...document.querySelectorAll('.section-nav a')];
function highlightSection() {
  const readingLine = innerHeight * .55;
  const active = sectionLinks.findLast(link => document.querySelector(link.hash).getBoundingClientRect().top <= readingLine);
  sectionLinks.forEach(link => {
    if (link === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', highlightSection, { passive: true });
addEventListener('resize', highlightSection);
highlightSection();
