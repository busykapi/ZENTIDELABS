document.addEventListener("DOMContentLoaded", () => {

    let currentApp = null;
    let currentScreen = 0;
    let touchStartX = 0;

    const loading = document.getElementById("appLoading");
    const error = document.getElementById("appError");
    const detail = document.getElementById("appDetail");

    const screenContainer =
        document.getElementById("screenContainer");

    const dotsContainer =
        document.getElementById("screenDots");

    const currentCounter =
        document.getElementById("screenCurrent");

    const totalCounter =
        document.getElementById("screenTotal");


    /* ========================================
       앱 데이터 불러오기
    ======================================== */

    async function loadApp() {

        try {

            const params =
                new URLSearchParams(window.location.search);

            const appId = params.get("id");

            if (!appId) {
                showError();
                return;
            }


            const response =
                await fetch("forGit/apps.json");


            if (!response.ok) {
                throw new Error("apps.json load failed");
            }


            const apps = await response.json();
            console.log("URL appId =", appId);
            console.log("apps.json =", apps);


            currentApp =
                apps.find(app => app.id === appId);
            console.log("찾은 앱 =", currentApp);


            if (!currentApp) {
                showError();
                return;
            }


            renderApp();

        } catch (e) {

            console.error(e);

            showError();
        }

    }


    /* ========================================
       화면 렌더링
    ======================================== */

    function renderLocalizedDetails() {
        if (!currentApp) return;
        const english = document.documentElement.lang === "en";
        const sinkholeSafe = currentApp.id === "app001";
        const copy = english ? currentApp.english || currentApp : currentApp;
        const heading = sinkholeSafe
            ? (english ? "SinkholeSafe - Sinkhole Map" : "싱크홀세이프 - 싱크홀 지도")
            : copy.name;
        document.title = `ZENTIDE LABS : ${heading}`;
        document.getElementById("appName").textContent = heading;
        document.getElementById("appSubTitle").textContent = copy.subtitle || "";
        document.getElementById("appDescription").textContent = copy.description || "";
        document.getElementById("appPlatform").textContent = sinkholeSafe
            ? "Android / iOS"
            : currentApp.platform || "-";
        document.getElementById("appCategory").textContent = sinkholeSafe
            ? (english ? "Personal safety · Maps" : "생활 안전 · 지도")
            : currentApp.category || "-";
        document.getElementById("appStatus").textContent = sinkholeSafe
            ? (english ? "Released" : "출시")
            : currentApp.status || "-";

        const features = (copy.features || []).map(item => {
            const li = document.createElement("li");
            li.textContent = item;
            return li;
        });
        document.getElementById("appFeatures").replaceChildren(...features);
        document.getElementById("appIcon").alt = english ? `${copy.name} icon` : `${copy.name} 앱 아이콘`;
        for (const [index, image] of Array.from(screenContainer.children).entries()) {
            image.alt = english ? `${copy.name} screenshot ${index + 1}` : `${copy.name} 앱 화면 ${index + 1}`;
        }
    }

    function renderApp() {
        document.getElementById("sinkhole-guide").hidden = currentApp.id !== "app001";

        /* 아이콘 */

        const icon =
            document.getElementById("appIcon");

        icon.src = currentApp.icon || "";
        icon.alt =
            `${currentApp.name || "App"} icon`;


        /* TECH */

        const techContainer =
            document.getElementById("appTech");

        techContainer.innerHTML = "";

        (currentApp.tech || []).forEach(item => {

            const tag =
                document.createElement("span");

            tag.className = "tech-tag";
            tag.textContent = item;

            techContainer.appendChild(tag);

        });


        /* STORE */

        setStoreLink(
            "googlePlayLink",
            currentApp.googlePlay
        );

        setStoreLink(
            "appStoreLink",
            currentApp.appStore
        );


        /* 스크린샷 */

        renderScreens();
        renderLocalizedDetails();


        loading.hidden = true;
        error.hidden = true;
        detail.hidden = false;

    }


    /* ========================================
       STORE LINK
    ======================================== */

    function setStoreLink(id, url) {

        const element =
            document.getElementById(id);

        if (url) {

            element.href = url;
            element.hidden = false;

        } else {

            element.hidden = true;

        }

    }


    /* ========================================
       SCREENSHOT 생성
    ======================================== */

    function renderScreens() {

        screenContainer.innerHTML = "";
        dotsContainer.innerHTML = "";

        currentScreen = 0;


        const screens =
            currentApp.screens || [];


        totalCounter.textContent =
            screens.length;


        if (screens.length === 0) {

            screenContainer.innerHTML =
                `<div class="app-message">
                    Preview 준비중
                 </div>`;

            currentCounter.textContent = "0";

            return;
        }


        screens.forEach((src, index) => {

            /* 이미지 */

            const img =
                document.createElement("img");

            img.src = src;
            img.draggable = false;

            img.alt =
                `${currentApp.name} 앱 화면 ${index + 1}`;

            img.loading =
                index === 0 ? "eager" : "lazy";

            img.className =
                index === 0
                    ? "app-screen active"
                    : "app-screen";

            screenContainer.appendChild(img);


            /* DOT */

            const dot =
                document.createElement("button");

            dot.type = "button";

            dot.className =
                index === 0
                    ? "screen-dot active"
                    : "screen-dot";

            dot.setAttribute(
                "aria-label",
                `Screenshot ${index + 1}`
            );

            dot.addEventListener("click", () => {

                currentScreen = index;

                updateScreen();

            });


            dotsContainer.appendChild(dot);

        });


        currentCounter.textContent = "1";

    }


    /* ========================================
       SCREEN 변경
    ======================================== */

    function updateScreen() {

        const screens =
            document.querySelectorAll(".app-screen");

        const dots =
            document.querySelectorAll(".screen-dot");


        if (!screens.length)
            return;


        screens.forEach((screen, index) => {

            screen.classList.toggle(
                "active",
                index === currentScreen
            );

        });


        dots.forEach((dot, index) => {

            dot.classList.toggle(
                "active",
                index === currentScreen
            );

        });


        currentCounter.textContent =
            currentScreen + 1;

    }


    function nextScreen() {

        const length =
            currentApp?.screens?.length || 0;


        if (!length)
            return;


        currentScreen =
            (currentScreen + 1) % length;


        updateScreen();

    }


    function prevScreen() {

        const length =
            currentApp?.screens?.length || 0;


        if (!length)
            return;


        currentScreen =
            (currentScreen - 1 + length) % length;


        updateScreen();

    }


    /* ========================================
       버튼
    ======================================== */

    document
        .getElementById("screenNext")
        .addEventListener(
            "click",
            nextScreen
        );


    document
        .getElementById("screenPrev")
        .addEventListener(
            "click",
            prevScreen
        );


    /* ========================================
       키보드
    ======================================== */

    document.addEventListener(
        "keydown",
        e => {

            if (e.key === "ArrowRight")
                nextScreen();

            if (e.key === "ArrowLeft")
                prevScreen();

        }
    );


    /* ========================================
       모바일 SWIPE
    ======================================== */

    screenContainer.addEventListener(
        "touchstart",
        e => {

            touchStartX =
                e.changedTouches[0].screenX;

        },
        { passive: true }
    );


    screenContainer.addEventListener(
        "touchend",
        e => {

            const touchEndX =
                e.changedTouches[0].screenX;

            const diff =
                touchStartX - touchEndX;


            if (Math.abs(diff) < 50)
                return;


            if (diff > 0)
                nextScreen();
            else
                prevScreen();

        },
        { passive: true }
    );


    /* ========================================
       ERROR
    ======================================== */

    function showError() {

        loading.hidden = true;
        detail.hidden = true;
        error.hidden = false;

    }


    document.addEventListener("site-language-change", renderLocalizedDetails);

    const viewer = document.getElementById("guide-image-viewer");
    const enlargedImage = viewer.querySelector("img");
    for (const button of document.querySelectorAll(".guide-image-button")) {
        button.addEventListener("click", () => {
            const thumbnail = button.querySelector("img");
            const feature = button.closest("figure").querySelector("h3").textContent.trim();
            const section = document.getElementById("sinkhole-guide-title").textContent.trim();
            const title = `${section} > ${feature}`;
            const source = thumbnail.currentSrc || thumbnail.src;
            const width = Math.min(560, screen.availWidth);
            const height = Math.min(900, screen.availHeight);
            const left = Math.round(window.screenX + (window.outerWidth - width) / 2);
            const top = Math.round(window.screenY + (window.outerHeight - height) / 2);
            const url = new URL("feature-preview.html", location.href);
            url.search = new URLSearchParams({
                title,
                alt: thumbnail.alt,
                image: new URL(source).pathname.split("/").at(-1),
                lang: document.documentElement.lang
            });
            const popup = window.open(url.href, "_blank",
                `popup,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`);

            if (!popup) {
                viewer.querySelector("h2").textContent = title;
                enlargedImage.src = source;
                enlargedImage.alt = thumbnail.alt;
                viewer.showModal();
            }
        });
    }

    loadApp();

});
