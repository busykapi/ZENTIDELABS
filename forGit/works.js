let slideIndex = 0;
let slideIndex1 = 1;
let timer;
window.addEventListener("load", function() {
    showSlidesAuto();
});

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

/*추가 앱 슬라이드*/
// Next1/previous1 controls
function plusSlides1(n) {
  showSlides1(slideIndex1 += n);
  n > 0 ? nextPage() : prevPage();
}

// Next2/previous2 controls
function plusSlides2(n) {
  const lastPage = Math.max(0, Math.ceil(filterProducts(apps2).length / getPageSize()) - 1);
  currentPage2 = Math.max(0, Math.min(lastPage, currentPage2 + n));
  renderApps2();
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
  clearTimeout(timer);
}

/*추가 앱 슬라이드*/
/*Next1/previous1 controls*/
function showSlides1(n) {

  let slides1 = document.getElementsByClassName("mySlides1");

  if (n > slides1.length) {slideIndex1 = 1}
  if (n < 1) {slideIndex1 = slides1.length}
  for (let j = 0; j < slides1.length; j++) {
    slides1[j].style.display = "none";
  }

  slides1[slideIndex1-1].style.display = "block";
}

function showSlidesAuto() {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) {slideIndex = 1}
  slides[slideIndex-1].style.display = "block";
  timer = setTimeout(showSlidesAuto, 5000); // Change image every 2 seconds
}



/*추가*/
let apps = [];
let apps2 = [];
let currentPage = 0;
let currentPage2 = 0;

const grid = document.getElementById("appGrid");
const grid2 = document.getElementById("appGrid2");
const productQuery = document.getElementById("product-query");
const productStatus = document.getElementById("product-search-status");

let submittedQuery = "";
let productsLoaded = false;

function filterProducts(products, query = submittedQuery) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter(product => {
    const aliases = product.id === "app001" ? "싱크홀 세이프 sinkholesafe sinkhole safe" : "";
    const searchable = [product.name, product.id, product.subtitle, aliases].join(" ").toLowerCase();
    return terms.every(term => searchable.includes(term));
  });
}

const searchPreview = document.getElementById("product-search-preview");

function renderSearchPreview() {
  const query = productQuery.value.trim();
  searchPreview.replaceChildren();
  if (query && productsLoaded) {
    const matches = [...filterProducts(apps, query), ...filterProducts(apps2, query)];
    for (const product of matches.slice(0, 5)) {
      const item = document.createElement("li");
      if (product.status === "Released") {
        const link = document.createElement("a");
        link.href = `appDetail.html?id=${encodeURIComponent(product.id)}`;
        link.textContent = product.name;
        item.append(link);
      } else {
        item.textContent = product.name;
      }
      searchPreview.append(item);
    }
  }
  searchPreview.hidden = !searchPreview.childElementCount;
}

productQuery.addEventListener("input", renderSearchPreview);
productQuery.addEventListener("focus", renderSearchPreview);
document.getElementById("product-search-form").addEventListener("keydown", event => {
  if (event.key === "Escape") searchPreview.hidden = true;
});
document.addEventListener("click", event => {
  if (!event.target.closest("#product-search-form")) searchPreview.hidden = true;
});

document.getElementById("product-search-form").addEventListener("submit", event => {
  event.preventDefault();
  submittedQuery = productQuery.value.trim();
  searchPreview.hidden = true;
  if (productsLoaded) renderProductSearch();
});

function renderProductSearch() {
  currentPage = 0;
  currentPage2 = 0;
  renderApps();
  renderApps2();
  const count = filterProducts(apps).length + filterProducts(apps2).length;
  productStatus.hidden = !submittedQuery;
  productStatus.textContent = count ? `검색 결과 ${count}개` : "일치하는 제품이 없습니다. 제품 이름을 확인해 주세요.";
}


function getPageSize() {
  const w = window.innerWidth;

  // 모바일/태블릿: 3x2 = 6개
  if (w <= 1024) return 6;

  // PC: 5x2 = 10개
  return 10;
}


if (!grid){console.log("실패")}

async function initApps() {
  const res = await fetch("forGit/apps.json");
  apps = await res.json(); // 배열
  renderApps();
}

async function initApps2() {
  const res2 = await fetch("forGit/apps2.json");
  apps2 = await res2.json(); // 배열
  renderApps2();
}

function renderApps() {
  if (!grid) return;

  const filteredApps = filterProducts(apps);
  const pageSize = getPageSize();
  const lastPage = Math.max(0, Math.ceil(filteredApps.length / pageSize) - 1);
  currentPage = Math.min(currentPage, lastPage);
  document.querySelector('#prevBtn').disabled = currentPage === 0;
  document.querySelector('#nextBtn').disabled = currentPage === lastPage;
  const start = currentPage * pageSize;
  const end = start + pageSize;
  const pageApps = filteredApps.slice(start, end);

  grid.innerHTML = pageApps.map(app => `
    <a class="item"
       href="${app.status === 'Released'
         ? `appDetail.html?id=${encodeURIComponent(app.id)}`
         : '#'}"
       data-status="${app.status || 'Preparing'}">

      <div class="circle">
        <img src="${app.icon}" alt="${app.name}">
      </div>

      <p class="name">${app.name}</p>
      ${app.status === "Released" ? '<span class="product-detail-link">앱 상세 보기 <span aria-hidden="true"></span></span>' : ''}
    </a>
  `).join("");
}
function renderApps2() {
  if (!grid2) return;

  const filteredWeb = filterProducts(apps2);
  const pageSize2 = getPageSize();
  const lastPage = Math.max(0, Math.ceil(filteredWeb.length / pageSize2) - 1);
  currentPage2 = Math.min(currentPage2, lastPage);
  document.querySelector('.prev2').disabled = currentPage2 === 0;
  document.querySelector('.next2').disabled = currentPage2 === lastPage;
  const start2 = currentPage2 * pageSize2;
  const end2 = start2 + pageSize2;
  const pageApps2 = filteredWeb.slice(start2, end2);

  grid2.innerHTML = pageApps2.map(app2 => `
    <a class="item" href="detail.html?id=${encodeURIComponent(app2.id)}">
      <div class="circle">
        <img src="${app2.icon}" alt="${app2.name}">
      </div>
      <p class="name">${app2.name}</p>
    </a>
  `).join("");
}


/* 준비중 앱 클릭 방지 */
document.addEventListener("click", (e) => {

  const a = e.target.closest("a.item");

  if (!a) return;

  if (a.dataset.status !== "Released") {

    e.preventDefault();

    alert(
      "서비스 준비중입니다.\n곧 찾아뵙겠습니다."
    );
  }

});



// 슬라이드 화살표랑 연결
function nextPage() {
  const totalPages = Math.ceil(filterProducts(apps).length / getPageSize());
  if (currentPage < totalPages - 1) {
    currentPage++;
    renderApps();
  }
}

function prevPage() {
  if (currentPage > 0) {
    currentPage--;
    renderApps();
  }
}

window.addEventListener("DOMContentLoaded", async () => {
  // 1) 앱 데이터 로드 & 첫 페이지 렌더
  await Promise.all([initApps(), initApps2()]);

  // 2) 앱 슬라이드/섹션 첫 화면 보이게
  showSlides1(1);
  productsLoaded = true;
  if (submittedQuery) renderProductSearch();
  else if (document.activeElement === productQuery) renderSearchPreview();

});


let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    currentPage = 0;
    currentPage2 = 0;
    renderApps();
    renderApps2();
  }, 150);
});





