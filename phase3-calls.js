
/* ========================================
   Phase 3 - 갤럭시 통화 기록
======================================== */

(() => {
  "use strict";

  const style = document.createElement("style");
  style.id = "p3-calls-style";


  style.textContent = `


/* 전화 제목 옆 아이콘 */
#phase3-phone-screen .p3-call-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

#phase3-phone-screen .p3-call-title svg {
  width: 19px;
  height: 19px;
  flex-shrink: 0;
  color: #252830;
}

/* 검색, 더보기 아이콘 오른쪽 정렬 */
#phase3-phone-screen .p3-call-header .p3-call-toolbar-icons {
  margin-left: auto;
}



    /* 통화 앱 상단 헤더 */
    #phase3-phone-screen .p3-call-header {
      height: 60px !important;
      min-height: 60px !important;
      flex: 0 0 60px !important;
      padding: 0 14px !important;

      display: flex !important;
      align-items: center !important;
      gap: 6px !important;

      background: #ffffff;
      border-bottom: 1px solid #f0f1f4;
    }

    #phase3-phone-screen .p3-call-title {
      font-size: 18px !important;
      font-weight: 600 !important;
      line-height: 1.3 !important;
      color: #20242a !important;
    }

    /* 최근기록 / 오른쪽 검색, 더보기 */
    #phase3-phone-screen .p3-call-toolbar {
      flex: 0 0 52px;
      display: flex;
      align-items: center;
      justify-content: space-between;

      padding: 0 22px 0 20px;
      background: #ffffff;
    }

    #phase3-phone-screen .p3-call-section-name {
      color: #2375bc;
      font-size: 14px;
      font-weight: 600;
      text-decoration: underline;
      text-underline-offset: 5px;
    }

    #phase3-phone-screen .p3-call-toolbar-icons {
      display: flex;
      align-items: center;
      gap: 19px;
      color: #252830;
    }

    #phase3-phone-screen .p3-call-toolbar-icons svg {
      display: block;
      width: 19px;
      height: 19px;
    }

    /* 통화 기록 스크롤 영역 */
    #phase3-phone-screen .p3-call-scroll {
      flex: 1;
      min-height: 0;
      overflow-y: auto;

      padding: 5px 13px 12px;
      background: #f7f7fa;

      scrollbar-width: thin;
      scrollbar-color: #b5b9c0 transparent;
    }

    /* 갤럭시 스타일 회색 스크롤바 */
    #phase3-phone-screen .p3-call-scroll::-webkit-scrollbar {
      width: 4px !important;
      background: transparent !important;
    }

    #phase3-phone-screen .p3-call-scroll::-webkit-scrollbar-thumb {
      background: #b5b9c0 !important;
      border-radius: 999px !important;
      border: none !important;
    }

    #phase3-phone-screen .p3-call-scroll::-webkit-scrollbar-button {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }

    /* 날짜 구분 */
    #phase3-phone-screen .p3-call-day {
      font-size: 13px;
      font-weight: 600;
      color: #878b92;
      margin: 16px 7px 9px;
    }

    /* 개별 통화기록 */
    #phase3-phone-screen .p3-call-row {
      min-height: 61px;
      display: flex;
      align-items: center;
      gap: 11px;

      padding: 10px 13px;
      margin-bottom: 6px;

      border-radius: 18px;
      background: #ffffff;
      color: #252830;
    }

    /* 통화 유형 아이콘 */
    #phase3-phone-screen .p3-call-type {
      flex: 0 0 25px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #858c97;
    }

    /* 부재중 전화는 빨간색 */
    #phase3-phone-screen .p3-call-type.missed {
      color: #cf4f55;
    }

    #phase3-phone-screen .p3-call-type svg {
      width: 18px;
height: 18px;
      display: block;
    }


/* 부재중 아이콘 크기와 세로 위치 보정 */

#phase3-phone-screen .p3-call-type.missed svg {
  transform: translateY(0px) scale(1.1);
  transform-origin: center center;
}



    /* 이름 또는 전화번호 */
    #phase3-phone-screen .p3-call-name {
      flex: 1;
      min-width: 0;

      font-size: 15px;
      font-weight: 500;
      line-height: 1.3;

      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    /* 통화 시간 */
    #phase3-phone-screen .p3-call-time {
      flex-shrink: 0;
      font-size: 11px;
      color: #969aa2;
      white-space: nowrap;
    }

        /* 전화 앱 하단 탭 */
    #phase3-phone-screen .p3-call-tabs {
      flex: 0 0 53px;
      display: flex;
      align-items: center;
      justify-content: space-around;
      padding: 2px 6px 0;
      border-top: 1px solid #eff0f3;
      background: #ffffff;
    }

    #phase3-phone-screen .p3-call-tab {
      color: #989ca3;
      font-size: 13px;
      font-weight: 500;
    }

    #phase3-phone-screen .p3-call-tab.active {
      color: #252830;
      font-weight: 700;
      padding-bottom: 4px;
      border-bottom: 2px solid #252830;
    }

    /* ========================================
       통화 기록 앱 - 스마트폰 반응형
       PC 및 태블릿의 기존 디자인 유지
    ======================================== */

    /* 통화 기록 목록 스크롤 */
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-call-scroll {
      min-height: 0;
      overflow-x: hidden;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior-y: contain;
      padding: 5px 8px 12px;
    }

    /* 통화 기록 카드 */
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-call-row {
      min-width: 0;
      min-height: 58px;
      gap: 8px;
      padding: 10px 9px;
    }

    /* 긴 이름과 전화번호 줄바꿈 */
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-call-name {
      min-width: 0;
      white-space: normal;
      overflow: visible;
      text-overflow: clip;
      overflow-wrap: anywhere;
      line-height: 1.4;
    }

    /* 오른쪽 통화 시간 유지 */
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-call-time {
      flex: 0 0 auto;
      font-size: 11px;
      white-space: nowrap;
    }

    /* 통화 앱 뒤로가기 터치 영역 */
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-call-header .p3-back {
      min-width: 40px;
      min-height: 40px;
      touch-action: manipulation;
    }

    /* ========================================
       스마트폰 가로 모드
       낮은 화면에서도 통화 기록 공간 확보
    ======================================== */

    @media (orientation: landscape) and (max-height: 500px) {

      /* 통화 앱 상단 헤더 높이 축소 */
      html[data-device-type="phone"]
      #phase3-phone-screen .p3-call-header {
        height: 46px !important;
        min-height: 46px !important;
        flex: 0 0 46px !important;
        padding: 0 10px !important;
      }

      /* 하단 탭 높이 축소 */
      html[data-device-type="phone"]
      #phase3-phone-screen .p3-call-tabs {
        flex: 0 0 42px;
        padding-top: 0;
      }

      /* 날짜 구분 간격 조절 */
      html[data-device-type="phone"]
      #phase3-phone-screen .p3-call-day {
        margin: 9px 5px 6px;
      }

      /* 통화 기록 카드 높이 조절 */
      html[data-device-type="phone"]
      #phase3-phone-screen .p3-call-row {
        min-height: 48px;
        padding: 7px 9px;
        margin-bottom: 4px;
      }
    }
      
  `;

  document.head.appendChild(style);

  /* ========================================
     임시 통화 기록 데이터
     게임 속 날짜: 2018년 8월 18일
  ======================================== */

  
const callGroups = [
  {
    label: "어제",
    calls: [
      { name: "발신자표시제한", time: "오후 2:42", type: "missed" },
      { name: "발신자표시제한", time: "오후 2:38", type: "missed" },
      { name: "발신자표시제한", time: "오후 2:35", type: "missed" },
      { name: "발신자표시제한", time: "오후 2:33", type: "missed" },
      { name: "발신자표시제한", time: "오후 2:31", type: "missed" },
      { name: "발신자표시제한", time: "오후 2:29", type: "missed" },
      { name: "안심손해보험", time: "오후 1:26", type: "received" }
    ]
  },
  {
    label: "8월 16일 목요일",
    calls: [
      { name: "아버지", time: "오후 7:07", type: "received" },
      { name: "어머니", time: "오후 6:31", type: "received" },
      { name: "아버지", time: "오후 5:52", type: "outgoing" }
    ]
  },
  
{
  label: "8월 14일 화요일",
  calls: [
    { name: "안심손해보험", time: "오전 11:03", type: "received" }
  ]
},
{
  label: "8월 13일 월요일",
  calls: [
    { name: "02-0300-3763", time: "오전 11:42", type: "missed" }
  ]
},

  {
    label: "8월 2일 목요일",
    calls: [
      { name: "아버지", time: "오후 9:15", type: "received" }
    ]
  },
  {
    label: "7월 31일 화요일",
    calls: [
      { name: "02-0900-0009", time: "오후 4:51", type: "missed" },
      { name: "02-0800-4127", time: "오후 1:24", type: "missed" },
      { name: "070-4000-8352", time: "오전 11:06", type: "missed" },
      { name: "02-0700-2986", time: "오전 9:35", type: "missed" }
    ]
  }
];


  /* ========================================
     문자 및 전화번호 안전하게 출력
  ======================================== */

  function p3CallEscape(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);
  }

  /* ========================================
     통화 유형 아이콘
  ======================================== */

 

function p3CallIcon(type) {

  // 부재중 전화: 가로 수화기 + 꺾인 화살표
  


if (type === "missed") {
  return `
    <svg viewBox="0 0 24 24"
         fill="none"
         xmlns="http://www.w3.org/2000/svg"
         aria-hidden="true">

      <!-- 오른쪽에서 내려와 왼쪽 위로 튕기는 V자 화살표 -->
      <path
        d="M19.6 5.2L12.9 11.3Q12 12.1 11.1 11.3L4.5 5.2M4.5 9V5.2H8.5"
        stroke="#AD3429"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />

      <!-- 둥근 가로 수화기 -->
      <path
        d="M3.1 18.4V17.3C3.1 16.1 3.72 15.16 4.82 14.77C9.43 13 14.57 13 19.18 14.77C20.28 15.16 20.9 16.1 20.9 17.3V18.4C20.9 19.18 20.34 19.76 19.55 19.76H16.95C16.33 19.76 15.82 19.38 15.68 18.78L15.26 17.09C13.09 16.54 10.91 16.54 8.74 17.09L8.32 18.78C8.18 19.38 7.67 19.76 7.05 19.76H4.45C3.66 19.76 3.1 19.18 3.1 18.4Z"
        fill="#AD3429"
      />

    </svg>
  `;
}




  // 발신 전화: 오른쪽 위 방향 화살표
  const arrow = type === "outgoing"
    ? '<path d="M15 3.5h5.5V9M20.5 3.5l-6.5 6.5"/>'
    : '<path d="M14 3.5v6h6M20 3.5l-6 6"/>';

  // 발신 및 수신 전화: 기울어진 수화기
  return `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="#AD3429"
         stroke-width="2"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">

      <path
        d="M4.5 8.7c1.3 5.4 5.4 9.5 10.8 10.8l2-2a1 1 0 0 1 1.1-.2l2.4 1.1c.4.2.6.5.6.9v2.1c0 .6-.5 1.1-1.1 1.1C10.1 22.5 1.5 13.9 1.5 3.7c0-.6.5-1.1 1.1-1.1h2.1c.4 0 .7.2.9.6l1.1 2.4a1 1 0 0 1-.2 1.1z"
        fill="#AD3429"
        stroke="none"
      />

      ${arrow}
    </svg>
  `;
}


  /* ========================================
     오른쪽 검색 / 더보기 아이콘
  ======================================== */

  const p3CallSearchIcon = `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.9"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">
      <circle cx="11" cy="11" r="7.5"/>
      <path d="m16.5 16.5 4.5 4.5"/>
    </svg>
  `;

  const p3CallMoreIcon = `
    <svg viewBox="0 0 24 24"
         fill="currentColor"
         aria-hidden="true">
      <circle cx="12" cy="5" r="1.65"/>
      <circle cx="12" cy="12" r="1.65"/>
      <circle cx="12" cy="19" r="1.65"/>
    </svg>
  `;

  /* ========================================
     통화 기록 화면 생성
  ======================================== */

  function renderCalls() {
    const screen = document.getElementById("phase3-phone-screen");

    if (!screen) return;

    const logHTML = callGroups.map(group => `
      <div class="p3-call-day">
        ${p3CallEscape(group.label)}
      </div>

      ${group.calls.map(item => `
        <div class="p3-call-row">
          <span class="p3-call-type ${item.type}">
            ${p3CallIcon(item.type)}
          </span>

          <span class="p3-call-name">
            ${p3CallEscape(item.name)}
          </span>

          <span class="p3-call-time">
            ${p3CallEscape(item.time)}
          </span>
        </div>
      `).join("")}
    `).join("");

    screen.innerHTML = `
      
<header class="p3-list-top p3-call-header">

  <button
    class="p3-back"
    type="button"
    data-p3-action="home"
    aria-label="휴대폰 홈 화면으로"
  >‹</button>

  
<!-- 전화 제목 -->
<div class="p3-list-top-title p3-call-title">
  <span>전화</span>
</div>


  <!-- 검색 / 더보기 -->
  <span class="p3-call-toolbar-icons" aria-hidden="true">
    ${p3CallSearchIcon}
    ${p3CallMoreIcon}
  </span>

</header>


      <!-- 통화기록 목록 -->
      <main class="p3-call-scroll" aria-label="통화 기록">
        ${logHTML}
      </main>

      <!-- 하단 전화 앱 탭 -->
      <div class="p3-call-tabs">
        <span class="p3-call-tab">키패드</span>
        <span class="p3-call-tab active">최근기록</span>
        <span class="p3-call-tab">연락처</span>
      </div>
    `;
  }

  /* ========================================
     홈 화면의 통화 아이콘 연결
  ======================================== */

  document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;

    const dockButton = event.target.closest(".p3-home-dock-app");

    if (!dockButton) return;

    const phoneIcon = dockButton.querySelector(
      ".p3-home-dock-icon.phone"
    );

    if (!phoneIcon) return;

    renderCalls();
  });

})();
