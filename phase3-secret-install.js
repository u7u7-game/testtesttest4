
(() => {
  "use strict";

  if (window.p3SecretInstallLoaded) return;
  window.p3SecretInstallLoaded = true;
  
window.p3SecretFriendInstalled = window.P3_DEV_SECRET_INSTALLED === true;


  const DURATION = 3000;
  const CIRCLE_LENGTH = 2 * Math.PI * 19;

  
let state = window.p3SecretFriendInstalled ? "installed" : "ready";

    let startedAt = 0;
  let playHomeAppearAnimation = false;

  /* =========================
     비밀친구 설치 디자인
  ========================= */

  const style = document.createElement("style");

  style.textContent = `
    /* 설치 전 버튼 */
    #phase3-phone-screen .p3-store-history-action:not(:disabled) {
      cursor: pointer !important;
    }

    #phase3-phone-screen .p3-store-history-action:disabled {
      cursor: default !important;
    }

    /* 설치 중: 초록 버튼 대신 원형 게이지 */
    #phase3-phone-screen .p3-store-history-action.p3-secret-progress-button {
      position: relative;
      
width: 44px;
height: 44px;
flex: 0 0 44px;

      padding: 0 !important;
      border: none !important;
      border-radius: 50%;
      background: transparent !important;
      box-shadow: none !important;
      color: #485348;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: default !important;
    }

    /* 원형 진행 게이지 */
    #phase3-phone-screen .p3-secret-progress-svg {
      position: absolute;
      
width: 44px;
height: 44px;

      inset: 0;
      pointer-events: none;
    }

    /* 원형 게이지 배경 */
    #phase3-phone-screen .p3-secret-progress-track {
      fill: none;
      stroke: #dbe2d8;
      stroke-width: 3.5;
    }

    /* 실제로 채워지는 초록색 게이지 */
    #phase3-phone-screen .p3-secret-progress-fill {
      fill: none;
      stroke: #7cb342;
      stroke-width: 3.5;
      stroke-linecap: round;
      stroke-dasharray: 119.38;
      stroke-dashoffset: 119.38;
    }

    /* 게이지 중앙의 숫자 */
    #phase3-phone-screen .p3-secret-progress-percent {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: -0.4px;
      color: #465443;
      font-family: inherit;
      pointer-events: none;
    }

    /* 설치 완료 버튼 */
    #phase3-phone-screen .p3-secret-installed .p3-store-history-action {
      background: #dce3d8 !important;
      color: #687366 !important;
      cursor: default !important;
    }

       /* 홈 화면에 새 아이콘 등장 */
    #phase3-phone-screen [data-p3-secret-friend] {
      cursor: default;
    }

    /* 비밀친구 앱 최초 등장 애니메이션 */
    #phase3-phone-screen .p3-home-app.p3-secret-appear {
      animation: p3SecretFriendPopIn 560ms ease-out both;
      transform-origin: center center;
    }

    @keyframes p3SecretFriendPopIn {
      0% {
        opacity: 0;
        transform: scale(0.25);
      }

      65% {
        opacity: 1;
        transform: scale(1.12);
      }

      83% {
        transform: scale(0.96);
      }

      100% {
        opacity: 1;
        transform: scale(1);
      }
    }

  `;

  document.head.appendChild(style);

  /* =========================
     설치 진행률 계산
  ========================= */

  function getInstallPercent() {
    if (state === "ready") return 0;
    if (state === "installed") return 100;

    const elapsed = performance.now() - startedAt;

    return Math.min(
      100,
      Math.max(0, Math.floor((elapsed / DURATION) * 100))
    );
  }

  /* =========================
     원형 게이지 생성 및 갱신
  ========================= */

  function updateProgressButton(button) {
    if (!button.classList.contains("p3-secret-progress-button")) {
      button.classList.add("p3-secret-progress-button");

      button.innerHTML = `
        <svg class="p3-secret-progress-svg"
             viewBox="0 0 48 48"
             aria-hidden="true">

          <circle
            class="p3-secret-progress-track"
            cx="24"
            cy="24"
            r="19"
          />

          <circle
            class="p3-secret-progress-fill"
            cx="24"
            cy="24"
            r="19"
            transform="rotate(-90 24 24)"
          />
        </svg>

        <span class="p3-secret-progress-percent">0%</span>
      `;
    }

    const percent = getInstallPercent();

    const percentText = button.querySelector(
      ".p3-secret-progress-percent"
    );

    const progressCircle = button.querySelector(
      ".p3-secret-progress-fill"
    );

    if (percentText && percentText.textContent !== `${percent}%`) {
      percentText.textContent = `${percent}%`;
    }

    if (progressCircle) {
      progressCircle.style.strokeDashoffset =
        String(CIRCLE_LENGTH * (1 - percent / 100));
    }
  }

  /* =========================
     설치 내역 화면 갱신
  ========================= */

  function updateHistory() {
    const item = document.querySelector(
      "#phase3-phone-screen .p3-store-history-item"
    );

    const button = item?.querySelector(
      ".p3-store-history-action"
    );

    const icon = item?.querySelector(
      ".p3-store-history-icon.secretfriend"
    );

    if (!item || !button || !icon) return;

    const installing = state === "installing";
    const installed = state === "installed";

    if (
      item.classList.contains("p3-secret-installed") !== installed
    ) {
      item.classList.toggle("p3-secret-installed", installed);
    }

    if (installing) {
      /* 설치 중에는 원형 게이지 표시 */
      updateProgressButton(button);

      if (!button.disabled) {
        button.disabled = true;
      }

    } else {
      /* 설치 전 / 설치 완료 */
      if (button.classList.contains("p3-secret-progress-button")) {
        button.classList.remove("p3-secret-progress-button");
      }

      const label = installed ? "설치됨" : "설치";

      if (button.textContent !== label) {
        button.textContent = label;
      }

      if (button.disabled !== installed) {
        button.disabled = installed;
      }
    }
  }

  /* =========================
     설치 완료 후 홈 아이콘 추가
  ========================= */

  function updateHome() {
    if (state !== "installed") return;

    const grid = document.querySelector(
      "#phase3-phone-screen .p3-home-app-grid"
    );

    if (!grid || grid.querySelector("[data-p3-secret-friend]")) {
      return;
    }

    const button = document.createElement("button");

        button.type = "button";
    button.className = "p3-home-app";
    button.dataset.p3SecretFriend = "";
    button.style.cursor = "default";

    // 설치 후 처음 홈 화면에 나타날 때만 애니메이션 적용
    if (playHomeAppearAnimation) {
      button.classList.add("p3-secret-appear");
      playHomeAppearAnimation = false;
    }

    button.innerHTML = `
      <span class="p3-home-app-icon secretfriend"
            aria-hidden="true">

        <img
          src="images/secret_friend.png"
          alt=""
          draggable="false"
        >

      </span>

      

<span class="p3-home-app-label">비밀친구</span>


    `;

    
grid.appendChild(button);

  }

  /* =========================
     화면 상태 동기화
  ========================= */

  function syncScreen() {
    updateHistory();
    updateHome();
  }

  /* =========================
     설치 게이지 애니메이션
  ========================= */

  function animateInstall() {
    if (state !== "installing") return;

    const percent = getInstallPercent();

    if (percent >= 100) {
      
            /* 100% 도달하면 설치 완료 */
      state = "installed";
      window.p3SecretFriendInstalled = true;
      playHomeAppearAnimation = true;

      syncScreen();
      return;
    }

    /* 숫자와 원을 함께 갱신 */
    updateHistory();

    requestAnimationFrame(animateInstall);
  }

  /* =========================
     설치 버튼 클릭
  ========================= */

  document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;
    if (state !== "ready") return;

    const button = event.target.closest(
      "#phase3-phone-screen .p3-store-history-action"
    );

    if (!button) return;

    state = "installing";
    startedAt = performance.now();

    syncScreen();

    requestAnimationFrame(animateInstall);
  });

  /* =========================
     화면이 다시 열려도 상태 유지
  ========================= */

  function start() {
    const observer = new MutationObserver(syncScreen);

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    syncScreen();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, {
      once: true
    });
  } else {
    start();
  }
})();
