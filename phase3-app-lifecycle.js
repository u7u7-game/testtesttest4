
/* ========================================
   Phase 3 - 앱 공통 실행 및 화면 복원
   대상: 두들스토어, 음성녹음, 통화, 메시지
======================================== */

(() => {
  "use strict";

  if (window.p3AppLifecycleReady) return;
  window.p3AppLifecycleReady = true;

  const appTypes = [
    {
      id: "store",
      icon: "store",
      screen: ".p3-store-shell",
      bg: "#ffffff"
    },
    {
      id: "recorder",
      icon: "recorder",
      screen: ".p3-rec-shell",
      bg: "#f7f7f9"
    },
    {
      id: "calls",
      icon: "phone",
      screen: ".p3-call-header",
      bg: "#ffffff"
    },
    {
      id: "messages",
      icon: "messages",
      screen: ".p3-list-scroll, #p3-father-chat, #p3-other-chat",
      bg: "#ffffff"
    }
  ];

  const savedScreens = new Map();
  const openingClicks = new WeakMap();

  let openingAnimation = null;

  function getScreen() {
    return document.getElementById("phase3-phone-screen");
  }

  function getOpenApp(screen) {
    if (!screen) return null;

    return appTypes.find(app =>
      screen.querySelector(app.screen)
    ) || null;
  }

  /* ========================================
     홈으로 나가기 전 화면 저장
  ======================================== */

  function rememberApp(screen, app) {
    const scrolls = [...screen.querySelectorAll("*")]
      .filter(element =>
        element.scrollTop !== 0 ||
        element.scrollLeft !== 0
      )
      .map(element => ({
        element,
        top: element.scrollTop,
        left: element.scrollLeft
      }));

    savedScreens.set(app.id, {
      nodes: [...screen.childNodes],
      scrolls
    });
  }

  /* ========================================
     저장된 화면 복원
  ======================================== */

  function restoreApp(screen, saved) {
    screen.replaceChildren(...saved.nodes);

    const restoreScrolls = () => {
      for (const { element, top, left } of saved.scrolls) {
        if (!screen.contains(element)) continue;

        element.scrollTop = top;
        element.scrollLeft = left;
      }
    };

    restoreScrolls();
    requestAnimationFrame(restoreScrolls);
  }

  /* ========================================
     앱 아이콘에서 화면이 확대되는 연출
  ======================================== */

  function animateOpening(screen, iconRect, app) {
    if (!screen.animate || !iconRect) return;

    openingAnimation?.cancel();

    const screenRect = screen.getBoundingClientRect();

    if (!screenRect.width || !screenRect.height) return;

    const x = iconRect.left - screenRect.left;
    const y = iconRect.top - screenRect.top;

    const scaleX = iconRect.width / screenRect.width;
    const scaleY = iconRect.height / screenRect.height;

    const oldOverflow = screen.style.overflow;
    const oldOrigin = screen.style.transformOrigin;
    const oldBackground = screen.style.backgroundColor;

    screen.style.overflow = "hidden";
    screen.style.transformOrigin = "top left";
    screen.style.backgroundColor = app.bg;

    const animation = screen.animate(
      [
        {
          transform:
            `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})`,
          borderRadius: "22px",
          opacity: 0.95
        },
        {
          transform: "translate(0px, 0px) scale(1, 1)",
          borderRadius: "0px",
          opacity: 1
        }
      ],
      {
        duration: 420,
        easing: "cubic-bezier(0.2, 0.75, 0.2, 1)",
        fill: "both"
      }
    );

    openingAnimation = animation;

    const cleanup = () => {
      screen.style.overflow = oldOverflow;
      screen.style.transformOrigin = oldOrigin;
      screen.style.backgroundColor = oldBackground;

      if (openingAnimation === animation) {
        openingAnimation = null;
      }
    };

    animation.onfinish = cleanup;
    animation.oncancel = cleanup;
  }

  /* ========================================
     앱 실행 / 홈 버튼 클릭 감지
  ======================================== */

  document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;

    const screen = getScreen();
    if (!screen) return;

    /* 홈 버튼 클릭 */
    const homeButton = event.target.closest(
      '[data-p3-action="home"]'
    );

    if (homeButton?.closest("#phase3-phone-frame")) {
      openingAnimation?.cancel();

      const app = getOpenApp(screen);

      if (app) {
        rememberApp(screen, app);
      }

      return;
    }

    /* 홈 화면의 앱 아이콘 클릭 */
    const homeIcon = event.target.closest(
      ".p3-home-app, .p3-home-dock-app"
    );

    if (!homeIcon?.closest(".p3-home-screen")) return;

    const icon = homeIcon.querySelector(
      ".p3-home-app-icon, .p3-home-dock-icon"
    );

    const app = appTypes.find(item =>
      icon?.classList.contains(item.icon)
    );

    if (!app) return;

    openingClicks.set(event, {
      app,
      iconRect: icon.getBoundingClientRect()
    });

  }, true);

  /* ========================================
     기존 앱 실행 후 화면 복원 / 확대
  ======================================== */

  document.addEventListener("click", event => {
    const opening = openingClicks.get(event);

    if (!opening) return;

    const screen = getScreen();
    if (!screen) return;

    const saved = savedScreens.get(opening.app.id);

    if (saved) {
      restoreApp(screen, saved);
    } else if (!screen.querySelector(opening.app.screen)) {
      return;
    }

    animateOpening(
      screen,
      opening.iconRect,
      opening.app
    );
  });

})();
