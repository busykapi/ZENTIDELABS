const dialog = document.querySelector('#site-menu');
document.querySelector('.menu-toggle').addEventListener('click', () => dialog.showModal());
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => dialog.close()));

const search = document.querySelector('.search');
if (search) {
  const results = document.querySelector('.results');
  const pages = [
    ['싱크홀세이프', 'SinkholeSafe', search.dataset.products || '#products'],
    ['제품', 'Products', search.dataset.products || '#products'],
    ['개발 분야', 'Development', '#development'],
    ['회사 소개', 'About', search.dataset.company || '#company'],
    ['문의', 'Contact', search.dataset.contact || '#contact']
  ];

  function normalizeSearch(text) {
    return text.toLowerCase().replace(/\s+/g, '');
  }

  function showSearchResults(submitted = false) {
    const query = normalizeSearch(new FormData(search).get('query'));
    results.replaceChildren();
    if (!query) {
      results.hidden = true;
      return;
    }
    const english = document.documentElement.lang === 'en';
    const matches = pages
      .map(([korean, translated, href]) => [english ? translated : korean, href])
      .filter(([label]) => normalizeSearch(label).includes(query));
    for (const [label, href] of matches) {
      const link = document.createElement('a');
      link.textContent = label;
      link.href = href;
      link.addEventListener('click', () => { results.hidden = true; });
      results.append(link);
    }
    if (!matches.length && submitted) {
      results.textContent = english ? 'No results found.' : '검색 결과가 없습니다.';
    }
    results.hidden = !matches.length && !submitted;
  }

  search.addEventListener('submit', event => {
    event.preventDefault();
    showSearchResults(true);
  });
  search.addEventListener('input', () => showSearchResults());
  document.addEventListener('site-language-change', () => {
    if (!results.hidden) showSearchResults();
  });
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
