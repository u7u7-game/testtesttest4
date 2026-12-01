/* ========================================
   Phase 3 - 갤럭시 홈 화면 리디자인
   기존 phase3-phone.js 수정 없이 홈 화면 디자인만 변경
======================================== */
(() => {
  "use strict";

  const STYLE_ID = "phase3-home-realistic-style";
  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    /* 홈 화면에서만 배경이 상태바와 하단 탐색바까지 이어짐 */
    #phase3-phone-frame.p3-real-home-active {
      background: #13182b url("images/phone_wallpaper.jpg") center center / cover no-repeat !important;
    }

    #phase3-phone-frame.p3-real-home-active #phase3-phone-status {
      background: transparent !important;
      color: #ffffff !important;
    }

    #phase3-phone-frame.p3-real-home-active #phase3-phone-status .p3-status-icons {
      color: #ffffff !important;
    }

    #phase3-phone-frame.p3-real-home-active #phase3-phone-nav,
    #phase3-phone-frame.p3-real-home-active #phase3-phone-screen {
      background: transparent !important;
    }

    #phase3-phone-frame.p3-real-home-active .p3-home-bar {
      background: #ffffff !important;
    }

    /* 배경화면 위에 앱을 놓기 위해 예전 그라데이션은 제거 */
    #phase3-phone-screen .p3-home-screen {
      display: flex !important;
      flex: 1 !important;
      flex-direction: column !important;
      justify-content: flex-start !important;
      min-height: 0 !important;
      padding: 0 12px 8px !important;
      background: transparent !important;
      color: #ffffff !important;
    }

    /* 갤럭시처럼 앱 네 개가 한 줄에 정렬 */
    #phase3-phone-screen .p3-home-app-grid {
      display: grid !important;
      grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
      gap: 22px 4px !important;
      align-content: start !important;
      padding: 56px 0 0 !important;
    }

    #phase3-phone-screen .p3-home-app,
    #phase3-phone-screen .p3-home-dock-app {
      display: flex !important;
      flex-direction: column !important;
      justify-content: flex-start !important;
      align-items: center !important;
      min-width: 0 !important;
      margin: 0 !important;
      padding: 0 !important;
      gap: 5px !important;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      color: #ffffff !important;
      text-align: center !important;
    }

    /* 배경 색 사각형+단색 SVG 대신 준비한 고품질 PNG 사용 */
    #phase3-phone-screen .p3-home-app-icon,
    #phase3-phone-screen .p3-home-dock-icon {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      width: 61px !important;
      height: 61px !important;
      flex: 0 0 61px !important;
      padding: 0 !important;
      overflow: visible !important;
      border: none !important;
      border-radius: 0 !important;
      background: transparent !important;
      box-shadow: none !important;
    }

    #phase3-phone-screen .p3-home-app-icon img,
    #phase3-phone-screen .p3-home-dock-icon img {
      display: block !important;
      width: 100% !important;
      height: 100% !important;
      object-fit: contain !important;
      border: none !important;
      border-radius: 0 !important;
      background: transparent !important;
      box-shadow: none !important;
      pointer-events: none !important;
    }

    #phase3-phone-screen .p3-home-app-label {
      max-width: 86px !important;
      color: #ffffff !important;
      font-family: "Malgun Gothic", sans-serif !important;
      font-size: 10.5px !important;
      font-weight: 500 !important;
      line-height: 1.3 !important;
      letter-spacing: -0.3px !important;
      white-space: nowrap !important;
      text-shadow: 0 1px 3px rgba(0,0,0,.65) !important;
    }

    /* 갤럭시 홈 화면 페이지 위치 표시 */
    #phase3-phone-screen .p3-home-page-indicator {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      margin-top: auto;
      margin-bottom: 14px;
    }

    #phase3-phone-screen .p3-home-page-indicator span {
      display: block;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: rgba(255,255,255,.42);
    }

    #phase3-phone-screen .p3-home-page-indicator span:first-child {
      background: #ffffff;
    }

    /* 실제 갤럭시처럼 독은 투명하게, 아이콘 네 개만 배치 */
    #phase3-phone-screen .p3-home-dock {
      display: grid !important;
      grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
      gap: 4px !important;
      align-items: center !important;
      margin: 0 !important;
      padding: 0 0 11px !important;
      border: none !important;
      border-radius: 0 !important;
      background: transparent !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      box-shadow: none !important;
    }

    #phase3-phone-screen .p3-home-dock-icon {
      width: 63px !important;
      height: 63px !important;
      flex: 0 0 63px !important;
    }

    #phase3-phone-screen .p3-home-dock-label {
      display: none !important;
    }

    /* ========================================
   스마트폰 세로: 갤럭시 홈 아이콘 간격 조정
======================================== */
@media (max-width: 420px) and (orientation: portrait) {
  html[data-device-type="phone"] #phase3-phone-screen .p3-home-app-grid {
    gap: clamp(10px, 2dvh, 18px) 3px !important;
    padding-top: clamp(14px, 5dvh, 35px) !important;
  }

  html[data-device-type="phone"] #phase3-phone-screen .p3-home-app-icon {
    width: clamp(44px, 14vw, 58px) !important;
    height: clamp(44px, 14vw, 58px) !important;
    flex: 0 0 clamp(44px, 14vw, 58px) !important;
  }

  html[data-device-type="phone"] #phase3-phone-screen .p3-home-dock-icon {
    width: clamp(46px, 15vw, 61px) !important;
    height: clamp(46px, 15vw, 61px) !important;
    flex: 0 0 clamp(46px, 15vw, 61px) !important;
  }

  html[data-device-type="phone"] #phase3-phone-screen .p3-home-app-label {
    max-width: 100% !important;
    font-size: 10px !important;
    white-space: normal !important;
    overflow-wrap: anywhere;
  }

  html[data-device-type="phone"] #phase3-phone-screen .p3-home-page-indicator {
    margin-bottom: 8px;
  }
}

/* ========================================
   스마트폰 가로: 낮은 높이에서도 모든 앱 표시
======================================== */
@media (orientation: landscape) and (max-height: 500px) {
  html[data-device-type="phone"] #phase3-phone-screen .p3-home-screen {
    display: grid !important;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    grid-template-rows: minmax(0, 1fr);
    align-items: center !important;
    gap: 10px !important;
    padding: 8px 12px !important;
    overflow-x: hidden;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  html[data-device-type="phone"] #phase3-phone-screen .p3-home-app-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    width: 100%;
    min-width: 0;
    gap: 8px 4px !important;
    padding: 0 !important;
  }

  html[data-device-type="phone"] #phase3-phone-screen .p3-home-dock {
    grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
    width: 100%;
    min-width: 0;
    gap: 4px !important;
    padding: 0 !important;
    align-self: center;
  }

  html[data-device-type="phone"] #phase3-phone-screen .p3-home-app-icon,
  html[data-device-type="phone"] #phase3-phone-screen .p3-home-dock-icon {
    width: clamp(38px, 13dvh, 50px) !important;
    height: clamp(38px, 13dvh, 50px) !important;
    flex: 0 0 clamp(38px, 13dvh, 50px) !important;
  }

  html[data-device-type="phone"] #phase3-phone-screen .p3-home-app,
  html[data-device-type="phone"] #phase3-phone-screen .p3-home-dock-app {
    gap: 3px !important;
  }

  html[data-device-type="phone"] #phase3-phone-screen .p3-home-app-label {
    max-width: 100% !important;
    font-size: 9px !important;
    line-height: 1.2 !important;
    white-space: normal !important;
    overflow-wrap: anywhere;
  }

  html[data-device-type="phone"] #phase3-phone-screen .p3-home-page-indicator {
    display: none !important;
  }
}
  
  `;
  document.head.appendChild(style);

  /* 앱 이름과 연결된 이미지 - 기능과 클릭 이벤트는 원본 유지 */
  const iconFiles = [
    [".p3-home-app-icon.store", "phone_store.png"],
    [".p3-home-app-icon.notes", "phone_notes.png"],
    [".p3-home-app-icon.contacts", "phone_contacts.png"],
    [".p3-home-app-icon.gallery", "phone_gallery.png"],
    [".p3-home-app-icon.recorder", "phone_recorder.png"],
    [".p3-home-dock-icon.phone", "phone_call.png"],
    [".p3-home-dock-icon.messages", "phone_messages.png"],
    [".p3-home-dock-icon.internet", "phone_internet.png"],
    [".p3-home-dock-icon.settings", "phone_settings.png"]
  ];

  function updateHomeAppearance() {
    const frame = document.getElementById("phase3-phone-frame");
    if (!frame) return;

    const home = frame.querySelector(".p3-home-screen");
    const active = Boolean(home);
    if (frame.classList.contains("p3-real-home-active") !== active) {
      frame.classList.toggle("p3-real-home-active", active);
    }
    if (!home) return;


/* 홈 화면 앱별 클릭 가능 여부 설정 */

const activeApps = ["store", "recorder", "phone", "messages", "secretfriend"];


home.querySelectorAll(
  ".p3-home-app, .p3-home-dock-app"
).forEach(button => {

  const icon = button.querySelector(
    ".p3-home-app-icon, .p3-home-dock-icon"
  );

  const isActive = activeApps.some(app =>
    icon?.classList.contains(app)
  );

  // 사용하지 않는 앱은 클릭 비활성화
  button.disabled = !isActive;

  // 마우스 커서 구분
  button.style.setProperty(
    "cursor",
    isActive ? "pointer" : "default",
    "important"
  );

  // 비활성화해도 아이콘은 흐려지지 않도록
  button.style.setProperty("opacity", "1", "important");

});


    for (const [selector, fileName] of iconFiles) {
      const holder = home.querySelector(selector);
      if (!holder || holder.querySelector("img[data-p3-real-icon]")) continue;

      const img = document.createElement("img");
      img.src = "images/" + fileName;
      img.alt = "";
      img.setAttribute("data-p3-real-icon", "");
      img.draggable = false;
      holder.replaceChildren(img);
    }

    const dock = home.querySelector(".p3-home-dock");
    if (dock && !home.querySelector(".p3-home-page-indicator")) {
      const dots = document.createElement("div");
      dots.className = "p3-home-page-indicator";
      dots.setAttribute("aria-hidden", "true");
      dots.innerHTML = "<span></span><span></span><span></span>";
      dock.before(dots);
    }
  }

  function watchHome() {
    updateHomeAppearance();
    const observer = new MutationObserver(updateHomeAppearance);
    observer.observe(document.body, {childList: true, subtree: true});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", watchHome, {once: true});
  } else {
    watchHome();
  }
})();
