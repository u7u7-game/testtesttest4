(() => {
  "use strict";

  if (document.getElementById("p3-store-style")) return;

  const style = document.createElement("style");
  style.id = "p3-store-style";
  style.textContent = `
    /* =========================
       doodle 스토어
    ========================= */

    #phase3-phone-screen .p3-store-shell {
      position: relative;
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #f2f2f2;
      color: #222;
      overflow: hidden;
    }

    /* 상단 헤더 */
    #phase3-phone-screen .p3-store-header {
      flex: 0 0 56px;
      min-height: 56px;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 0 14px;
      background: #455a64;
      color: #fff;
    }

    #phase3-phone-screen .p3-store-header-title {
      font-size: 18px;
      font-weight: 500;
      letter-spacing: -0.02em;
    }

    #phase3-phone-screen .p3-store-header-actions {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 16px;
      color: #fff;
    }

    #phase3-phone-screen .p3-store-icon-btn {
      border: none;
      background: transparent;
      padding: 0;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: inherit;
    }

    #phase3-phone-screen .p3-store-icon-btn svg {
      width: 20px;
      height: 20px;
      display: block;
    }

    /* 본문 스크롤 */
    #phase3-phone-screen .p3-store-scroll {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      background: #f2f2f2;
      scrollbar-width: thin;
      scrollbar-color: #b8bcc2 transparent;
    }

    #phase3-phone-screen .p3-store-scroll::-webkit-scrollbar {
      width: 4px !important;
      background: transparent !important;
    }

    #phase3-phone-screen .p3-store-scroll::-webkit-scrollbar-thumb {
      background: #b8bcc2 !important;
      border-radius: 999px !important;
      border: none !important;
    }

    #phase3-phone-screen .p3-store-scroll::-webkit-scrollbar-button {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }

    /* 카테고리 버튼 */
    #phase3-phone-screen .p3-store-cats {
      padding: 8px;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      background: #ffffff;
      border-bottom: 1px solid #e8e8e8;
    }

    #phase3-phone-screen .p3-store-cat {
      min-height: 38px;
      border: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 12px;
      color: #fff;
      font-size: 13px;
      font-weight: 500;
      cursor: default;
    }

    #phase3-phone-screen .p3-store-cat.green { background: #7cb342; }
    #phase3-phone-screen .p3-store-cat.red { background: #ef5350; }
    #phase3-phone-screen .p3-store-cat.blue { background: #29b6f6; }

    #phase3-phone-screen .p3-store-cat svg {
      width: 17px;
      height: 17px;
      display: block;
      opacity: 0.95;
    }

    /* 섹션 */
    #phase3-phone-screen .p3-store-section {
      margin-top: 8px;
      padding: 10px 10px 12px;
      background: #ffffff;
      border-top: 1px solid #e8e8e8;
      border-bottom: 1px solid #e8e8e8;
    }

    #phase3-phone-screen .p3-store-section-head {
      display: flex;
      align-items: center;
      margin-bottom: 10px;
      gap: 8px;
    }

    #phase3-phone-screen .p3-store-section-title {
      font-size: 17px;
      font-weight: 700;
      color: #20242a;
      letter-spacing: -0.03em;
    }

    #phase3-phone-screen .p3-store-section-sub {
      margin-top: 2px;
      font-size: 12px;
      color: #8b9098;
    }

    #phase3-phone-screen .p3-store-more {
      margin-left: auto;
      border: none;
      background: #689f38;
      color: #fff;
      font-size: 11px;
      font-weight: 700;
      padding: 4px 9px;
      cursor: default;
    }

    /* 앱 카드 가로목록 */
    #phase3-phone-screen .p3-store-app-row {
      display: flex;
      gap: 10px;
      overflow-x: auto;
      padding-bottom: 2px;
    }

    #phase3-phone-screen .p3-store-app-row::-webkit-scrollbar {
      display: none;
    }

    #phase3-phone-screen .p3-store-app-card {
      width: 86px;
      flex: 0 0 86px;
      cursor: default;
    }

    #phase3-phone-screen .p3-store-thumb {
      width: 86px;
      height: 86px;
      background: linear-gradient(180deg, #d9dde4 0%, #b9c0c9 100%);
      border: 1px solid #d6d6d6;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 6px;
      color: #fff;
      font-size: 13px;
      font-weight: 700;
      text-align: center;
      line-height: 1.2;
      padding: 6px;
      box-sizing: border-box;
    }

    #phase3-phone-screen .p3-store-thumb.blue { background: linear-gradient(180deg, #71c6ff 0%, #3393f6 100%); }
    #phase3-phone-screen .p3-store-thumb.dark { background: linear-gradient(180deg, #464a56 0%, #171a21 100%); }
    #phase3-phone-screen .p3-store-thumb.steel { background: linear-gradient(180deg, #dce3ea 0%, #7f97b0 100%); }
    #phase3-phone-screen .p3-store-thumb.gold { background: linear-gradient(180deg, #9c7749 0%, #2c1d14 100%); }
    #phase3-phone-screen .p3-store-thumb.purple { background: linear-gradient(180deg, #9b84ff 0%, #5b4cc8 100%); }
    #phase3-phone-screen .p3-store-thumb.green { background: linear-gradient(180deg, #7ddc9f 0%, #33a85f 100%); }

    #phase3-phone-screen .p3-store-app-title {
      font-size: 11.5px;
      line-height: 1.25;
      color: #262a31;
      min-height: 28px;
      word-break: keep-all;
    }

    #phase3-phone-screen .p3-store-app-meta {
      margin-top: 2px;
      font-size: 10px;
      color: #9aa0a8;
      line-height: 1.25;
    }

    #phase3-phone-screen .p3-store-stars {
      margin-top: 2px;
      font-size: 9px;
      color: #444;
      letter-spacing: 0.04em;
    }

    #phase3-phone-screen .p3-store-price {
      margin-top: 1px;
      font-size: 10px;
      color: #77a33f;
      font-weight: 700;
    }

    /* 사이드 메뉴 */
    #phase3-phone-screen .p3-store-drawer-backdrop {
      position: absolute;
      inset: 0;
      background: rgba(0,0,0,0.22);
      z-index: 30;
    }

    #phase3-phone-screen .p3-store-drawer-backdrop[hidden] {
      display: none !important;
    }

    #phase3-phone-screen .p3-store-drawer {
      position: absolute;
      top: 0;
      left: 0;
      width: 76%;
      max-width: 260px;
      height: 100%;
      background: #ffffff;
      z-index: 31;
      box-shadow: 4px 0 20px rgba(0,0,0,0.18);
      display: flex;
      flex-direction: column;
      transform: translateX(-100%);
      transition: transform 0.22s ease;
    }

    #phase3-phone-screen .p3-store-drawer.is-open {
      transform: translateX(0);
    }

    #phase3-phone-screen .p3-store-drawer-top {
      padding: 20px 16px 14px;
      background: #607d8b;
      color: #fff;
    }

    #phase3-phone-screen .p3-store-drawer-title {
      font-size: 18px;
      font-weight: 700;
      letter-spacing: -0.03em;
    }

    #phase3-phone-screen .p3-store-drawer-sub {
      margin-top: 4px;
      font-size: 12px;
      opacity: 0.9;
    }

    #phase3-phone-screen .p3-store-menu {
      padding: 10px 0;
    }

    
/* 기본 메뉴: 클릭 불가능 */
#phase3-phone-screen .p3-store-menu-btn {
  width: 100%;
  border: none;
  background: transparent;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  font-size: 15px;
  color: #252830;
  cursor: default !important;
  text-align: left;
}

/* 설치 내역만 클릭 가능 */
#phase3-phone-screen .p3-store-menu-btn[data-p3-store-nav="history"] {
  cursor: pointer !important;
}

/* 설치 내역에만 마우스 호버 효과 */
#phase3-phone-screen .p3-store-menu-btn[data-p3-store-nav="history"]:hover {
  background: #f5f6f8;
}


    #phase3-phone-screen .p3-store-menu-btn svg {
      width: 18px;
      height: 18px;
      display: block;
      color: #6d737c;
      flex-shrink: 0;
    }

    /* 설치 내역 화면 */
    
#phase3-phone-screen .p3-store-history-top {
  flex: 0 0 49px;
  min-height: 49px;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 0 11px;
  background: #455a64;
  color: #fff;
}


    #phase3-phone-screen .p3-store-history-title {
      font-size: 18px;
      font-weight: 500;
      letter-spacing: -0.02em;
    }

    #phase3-phone-screen .p3-store-history-scroll {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      background: #f4f4f4;
      padding: 8px 0 10px;
      scrollbar-width: thin;
      scrollbar-color: #b8bcc2 transparent;
    }

    #phase3-phone-screen .p3-store-history-scroll::-webkit-scrollbar {
      width: 4px !important;
      background: transparent !important;
    }

    #phase3-phone-screen .p3-store-history-scroll::-webkit-scrollbar-thumb {
      background: #b8bcc2 !important;
      border-radius: 999px !important;
    }

    #phase3-phone-screen .p3-store-history-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 11px 14px;
      background: #fff;
      border-bottom: 1px solid #ececec;
    }

    #phase3-phone-screen .p3-store-history-icon {
      width: 46px;
      height: 46px;
      flex: 0 0 46px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      text-align: center;
      line-height: 1.15;
    }

    #phase3-phone-screen .p3-store-history-icon.blue { background: linear-gradient(180deg, #6ebfff 0%, #2f86ee 100%); }
    #phase3-phone-screen .p3-store-history-icon.pink { background: linear-gradient(180deg, #ff90b0 0%, #f2558a 100%); }
    #phase3-phone-screen .p3-store-history-icon.gray { background: linear-gradient(180deg, #9fa8b2 0%, #6b7480 100%); }
    #phase3-phone-screen .p3-store-history-icon.green { background: linear-gradient(180deg, #86dca7 0%, #38a85f 100%); }

    
#phase3-phone-screen .p3-store-history-main {
  flex: 1;
  min-width: 0;
  transform: translateY(2px);
}


    #phase3-phone-screen .p3-store-history-name {
      font-size: 14px;
      font-weight: 600;
      color: #232830;
      line-height: 1.25;
    }

    #phase3-phone-screen .p3-store-history-meta {
      margin-top: 1px;
      font-size: 11px;
      color: #8a9098;
      line-height: 1.35;
    }

    #phase3-phone-screen .p3-store-history-action {
      border: none;
      background: #7cb342;
      color: #fff;
      font-size: 11px;
      font-weight: 700;
      padding: 6px 10px;
      cursor: default;
      flex-shrink: 0;
    }

        /* =========================
       비밀 친구 전용 아이콘
    ========================= */
    #phase3-phone-screen .p3-store-history-icon.secretfriend {
      background: radial-gradient(circle at 50% 30%, #1f1b2e 0%, #0b0b10 68%, #000 100%);
      border-radius: 14px;
      position: relative;
      overflow: hidden;
      box-shadow:
        inset 0 1px 0 rgba(255,255,255,0.08),
        0 2px 6px rgba(0,0,0,0.2);
    }

    /* 가면 전체 실루엣 */
    #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-mask {
      position: absolute;
      left: 50%;
      top: 50%;
      width: 28px;
      height: 30px;
      transform: translate(-50%, -52%);
      background: linear-gradient(180deg, #a95cff 0%, #6b2fd6 55%, #46208f 100%);
      clip-path: polygon(
        18% 8%,
        82% 8%,
        92% 28%,
        84% 62%,
        65% 88%,
        50% 98%,
        35% 88%,
        16% 62%,
        8% 28%
      );
      box-shadow:
        inset 0 2px 2px rgba(255,255,255,0.18),
        inset 0 -3px 5px rgba(0,0,0,0.25);
    }

    /* 이마 포인트 */
    #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-mark {
      position: absolute;
      left: 50%;
      top: 5px;
      width: 8px;
      height: 8px;
      transform: translateX(-50%) rotate(45deg);
      background: rgba(255,255,255,0.28);
      border-radius: 1px;
    }

    /* 눈 */
    #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-eye {
      position: absolute;
      top: 12px;
      width: 7px;
      height: 5px;
      background: #0b0b10;
      border-radius: 50% 50% 45% 45%;
      opacity: 0.95;
    }

    #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-eye.left {
      left: 6px;
      transform: rotate(-12deg);
    }

    #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-eye.right {
      right: 6px;
      transform: rotate(12deg);
    }

    /* 입 또는 장식선 느낌 */
    #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-mouth {
      position: absolute;
      left: 50%;
      bottom: 7px;
      width: 10px;
      height: 2px;
      transform: translateX(-50%);
      background: rgba(255,255,255,0.22);
      border-radius: 999px;
    }

  `;
  document.head.appendChild(style);


style.textContent += `
  /* 비밀 친구 전용 아이콘 */
  #phase3-phone-screen .p3-store-history-icon.secretfriend {
    background: radial-gradient(circle at 50% 30%, #1f1b2e 0%, #0b0b10 68%, #000 100%);
    border-radius: 14px;
    position: relative;
    overflow: hidden;
    box-shadow:
      inset 0 1px 0 rgba(255,255,255,0.08),
      0 2px 6px rgba(0,0,0,0.2);
  }

  /* 가면 전체 실루엣 */
  #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-mask {
    position: absolute;
    left: 50%;
    top: 50%;
    width: 28px;
    height: 30px;
    transform: translate(-50%, -52%);
    background: linear-gradient(180deg, #a95cff 0%, #6b2fd6 55%, #46208f 100%);
    clip-path: polygon(
      18% 8%,
      82% 8%,
      92% 28%,
      84% 62%,
      65% 88%,
      50% 98%,
      35% 88%,
      16% 62%,
      8% 28%
    );
    box-shadow:
      inset 0 2px 2px rgba(255,255,255,0.18),
      inset 0 -3px 5px rgba(0,0,0,0.25);
  }

  /* 이마 장식 */
  #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-mark {
    position: absolute;
    left: 50%;
    top: 5px;
    width: 8px;
    height: 8px;
    transform: translateX(-50%) rotate(45deg);
    background: rgba(255,255,255,0.28);
    border-radius: 1px;
  }

  /* 눈 */
  #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-eye {
    position: absolute;
    top: 12px;
    width: 7px;
    height: 5px;
    background: #0b0b10;
    border-radius: 50% 50% 45% 45%;
    opacity: 0.95;
  }

  #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-eye.left {
    left: 6px;
    transform: rotate(-12deg);
  }

  #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-eye.right {
    right: 6px;
    transform: rotate(12deg);
  }

  /* 입 장식선 */
  #phase3-phone-screen .p3-store-history-icon.secretfriend .p3-secret-mouth {
    position: absolute;
    left: 50%;
    bottom: 7px;
    width: 10px;
    height: 2px;
    transform: translateX(-50%);
    background: rgba(255,255,255,0.22);
    border-radius: 999px;
  }
`;



/* ========================================
   2018년 갤럭시 Play 스토어 스타일 보정
======================================== */

style.textContent += `
  /* 상단바 */
  #phase3-phone-screen .p3-store-header {
    flex: 0 0 49px;
    min-height: 49px;
    padding: 0 11px;
    gap: 11px;
    background: #455a64;
  }

  #phase3-phone-screen .p3-store-header-title {
    font-size: 15px;
    font-weight: 500;
  }

  /* 카테고리 버튼 배치 */
  #phase3-phone-screen .p3-store-cats {
    padding: 6px;
    gap: 5px;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    background: #ffffff;
  }

  #phase3-phone-screen .p3-store-cat {
  min-height: 40px;
  padding: 0 13px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;

  border: 1px solid rgba(0, 0, 0, 0.07);
  border-radius: 1px;

  color: #ffffff;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.15px;
}

  #phase3-phone-screen .p3-store-cat.green {
    background: #699d3c;
  }

  #phase3-phone-screen .p3-store-cat.red {
    background: #e94341;
  }

  #phase3-phone-screen .p3-store-cat.blue {
    background: #08a5e4;
  }

  #phase3-phone-screen .p3-store-cat svg {
  width: 25px;
  height: 25px;
  flex-shrink: 0;
  display: block;
  opacity: 1;
}

  /* 추천 섹션 */
  #phase3-phone-screen .p3-store-section {
    margin-top: 7px;
    padding: 11px 8px 12px;
    background: #ffffff;
  }

  #phase3-phone-screen .p3-store-section-head {
    margin-bottom: 9px;
  }

  #phase3-phone-screen .p3-store-section-title {
    font-size: 14px;
    font-weight: 700;
    letter-spacing: -0.3px;
  }

  #phase3-phone-screen .p3-store-section-sub {
    font-size: 10px;
    margin-top: 3px;
  }

  #phase3-phone-screen .p3-store-more {
    padding: 4px 8px;
    border-radius: 1px;
    font-size: 10px;
    background: #689f38;
  }

  /* 게임 표지 카드 */
  #phase3-phone-screen .p3-store-app-row {
    gap: 7px;
  }

  #phase3-phone-screen .p3-store-app-card {
    width: calc((100% - 14px) / 3);
    flex: 0 0 calc((100% - 14px) / 3);
    min-width: 0;
  }

  #phase3-phone-screen .p3-store-thumb {
    width: 100%;
    height: auto;
    aspect-ratio: 1 / 1;
    padding: 0;
    margin-bottom: 6px;
    border: 1px solid #d8d8d8;
    border-radius: 2px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  }

  #phase3-phone-screen .p3-store-thumb svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  #phase3-phone-screen .p3-store-app-title {
    font-size: 11px;
    line-height: 1.35;
    min-height: 29px;
  }

  #phase3-phone-screen .p3-store-app-meta {
    font-size: 9px;
  }

  #phase3-phone-screen .p3-store-stars {
    font-size: 10px;
    letter-spacing: -0.2px;
  }
`;


/* ========================================
   doodle 스토어 전체 폰트 크기 조절
======================================== */

style.textContent += `
  /* 스토어 상단 제목 */
  #phase3-phone-screen .p3-store-header-title {
    font-size: 18px;
  }

  /* 앱 / 게임 / 영화 / 도서 */
  #phase3-phone-screen .p3-store-cat {
    font-size: 14px;
  }

  /* 추천 게임 섹션 제목 */
  #phase3-phone-screen .p3-store-section-title {
    font-size: 17px;
  }

  /* 섹션 아래 설명 */
  #phase3-phone-screen .p3-store-section-sub {
    font-size: 12px;
  }

  /* 더보기 버튼 */
  #phase3-phone-screen .p3-store-more {
    font-size: 12px;
  }

  /* 게임 썸네일 아래 제목 */
  #phase3-phone-screen .p3-store-app-title {
    font-size: 13px;
    line-height: 1.4;
    
min-height: 0;

  }

  /* 게임 개발사 정보 */
  #phase3-phone-screen .p3-store-app-meta {
    font-size: 11px;
  }

  /* 게임 별점 */
  #phase3-phone-screen .p3-store-stars {
  margin-top: 0;
    font-size: 12px;
  }


/* 개발사 정보가 비어 있으면 여백 제거 */
#phase3-phone-screen .p3-store-app-meta:empty {
  display: none;
}

/* 제목과 별점을 가깝게 */
#phase3-phone-screen .p3-store-stars {
  font-size: 12px;
  margin-top: 1px;
}


  /* 게임 가격 */
  #phase3-phone-screen .p3-store-price {
    font-size: 12px;
  }

  /* 왼쪽 메뉴 제목 */
  #phase3-phone-screen .p3-store-drawer-title {
    font-size: 19px;
  }

  /* 왼쪽 메뉴 항목 */
  #phase3-phone-screen .p3-store-menu-btn {
    font-size: 15px;
  }

  /* 설치 내역 제목 */
  #phase3-phone-screen .p3-store-history-title {
    font-size: 18px;
  }

  /* 설치 내역의 앱 이름 */
  #phase3-phone-screen .p3-store-history-name {
    font-size: 15px;
  }

  /* 설치 날짜 및 설명 */
  #phase3-phone-screen .p3-store-history-meta {
    font-size: 12px;
  }

    /* 설치 버튼 */
  #phase3-phone-screen .p3-store-history-action {
    font-size: 12px;
  }

  /* ========================================
     Doodle 스토어: 모바일·태블릿 터치 대응
     PC 기본 디자인은 유지
  ======================================== */

  /* 앱 목록은 가로로 스와이프, 스토어 본문은 세로 스크롤 */
  html:is([data-device-type="phone"], [data-device-type="tablet"])
  #phase3-phone-screen .p3-store-app-row {
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x proximity;
    overscroll-behavior-x: contain;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 9px;
  }

  html:is([data-device-type="phone"], [data-device-type="tablet"])
  #phase3-phone-screen .p3-store-scroll,
  html:is([data-device-type="phone"], [data-device-type="tablet"])
  #phase3-phone-screen .p3-store-history-scroll {
    min-height: 0;
    overscroll-behavior-y: contain;
    -webkit-overflow-scrolling: touch;
  }

    /* ========================================
     스마트폰 전용: Doodle 스토어 상단바 정렬
     PC와 태블릿의 기존 디자인 유지
  ======================================== */

  /* 스토어 홈과 설치 내역의 상단바 높이 통일 */
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-store-header,
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-store-history-top {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;

    height: 52px;
    min-height: 52px;
    flex: 0 0 52px;

    padding: 0 12px;
    box-sizing: border-box;
  }

  /* 메뉴와 뒤로가기 버튼의 위치 통일 */
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-store-header > .p3-store-icon-btn,
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-store-history-top > .p3-store-icon-btn {
    display: flex;
    align-items: center;
    justify-content: center;

    flex: 0 0 32px;
    width: 32px;
    height: 40px;
    min-height: 40px;

    margin: 0;
    padding: 0;
    border: none;
    background: transparent;

    touch-action: manipulation;
  }

  /* 제목 시작 위치와 세로 정렬 통일 */
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-store-header-title,
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-store-history-title {
    min-width: 0;
    margin: 0;
    padding: 0;
    text-align: left;
    line-height: 1.3;
  }

  /* 검색 및 더보기 아이콘은 오른쪽 끝 */
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-store-header-actions {
    margin-left: auto;
  }

  /* 태블릿의 기존 터치 영역 유지 */
  html[data-device-type="tablet"]
  #phase3-phone-screen .p3-store-icon-btn {
    min-width: 42px;
    min-height: 42px;
    touch-action: manipulation;
  }

  /* 설치 내역과 메뉴의 글자·버튼이 겹치지 않도록 */
  html:is([data-device-type="phone"], [data-device-type="tablet"])
  #phase3-phone-screen .p3-store-history-main {
    min-width: 0;
  }

  html:is([data-device-type="phone"], [data-device-type="tablet"])
  #phase3-phone-screen .p3-store-history-name,
  html:is([data-device-type="phone"], [data-device-type="tablet"])
  #phase3-phone-screen .p3-store-history-meta,
  html:is([data-device-type="phone"], [data-device-type="tablet"])
  #phase3-phone-screen .p3-store-app-title {
    overflow-wrap: anywhere;
    white-space: normal;
  }

  html:is([data-device-type="phone"], [data-device-type="tablet"])
  #phase3-phone-screen .p3-store-history-action {
    min-height: 40px;
    padding: 6px 9px;
    white-space: nowrap;
  }

  html:is([data-device-type="phone"], [data-device-type="tablet"])
  #phase3-phone-screen .p3-store-drawer {
    width: min(280px, calc(100% - 32px));
    max-width: none;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  html:is([data-device-type="phone"], [data-device-type="tablet"])
  #phase3-phone-screen .p3-store-menu-btn {
    min-height: 46px;
    touch-action: manipulation;
  }

  /* 스마트폰 세로: 게임 표지가 너무 작아지지 않게 */
  @media (orientation: portrait) and (max-width: 600px) {
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-store-app-card {
      width: clamp(105px, 42%, 150px);
      flex: 0 0 clamp(105px, 42%, 150px);
      scroll-snap-align: start;
    }

    html[data-device-type="phone"]
    #phase3-phone-screen .p3-store-app-title {
      font-size: 12px;
      line-height: 1.45;
    }

    html[data-device-type="phone"]
    #phase3-phone-screen .p3-store-section-head {
      min-width: 0;
      gap: 6px;
    }

    html[data-device-type="phone"]
    #phase3-phone-screen .p3-store-history-item {
      min-width: 0;
      gap: 7px;
      padding: 10px 9px;
    }
  }

  /* 스마트폰 가로: 낮은 높이를 위해 카테고리 한 줄 배치 */
  @media (orientation: landscape) and (max-height: 500px) {
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-store-header,
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-store-history-top {
      flex-basis: 44px;
      min-height: 44px;
    }

    html[data-device-type="phone"]
    #phase3-phone-screen .p3-store-cats {
      grid-template-columns: repeat(4, minmax(0, 1fr));
      padding: 5px;
      gap: 5px;
    }

    html[data-device-type="phone"]
    #phase3-phone-screen .p3-store-cat {
      min-width: 0;
      min-height: 36px;
      justify-content: center;
      padding: 0 4px;
    }

    html[data-device-type="phone"]
    #phase3-phone-screen .p3-store-app-card {
      width: clamp(110px, 25%, 145px);
      flex: 0 0 clamp(110px, 25%, 145px);
      scroll-snap-align: start;
    }
  }

`;



  function p3Esc(v) {
    return String(v).replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);
  }

  const iconMenu = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round">
      <path d="M4 7.5h16M4 12h16M4 16.5h16"/>
    </svg>
  `;

  const iconSearch = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="7"/>
      <path d="m20 20-4.1-4.1"/>
    </svg>
  `;

  const iconMore = `
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="5" r="1.7"/>
      <circle cx="12" cy="12" r="1.7"/>
      <circle cx="12" cy="19" r="1.7"/>
    </svg>
  `;

  const iconArrowBack = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
      <path d="M15 18 9 12l6-6"/>
    </svg>
  `;

  
/* 앱 - 안드로이드 로봇 */
const iconAndroid = `
  <svg viewBox="0 0 28 28" fill="none"
       xmlns="http://www.w3.org/2000/svg"
       aria-hidden="true">
    <path d="M8.3 11a5.7 5.7 0 0 1 11.4 0H8.3Z"
          fill="white"/>
    <rect x="8.3" y="11.6" width="11.4" height="8.1"
          rx="1.2" fill="white"/>
    <rect x="6" y="12" width="1.7" height="7.3"
          rx="0.85" fill="white"/>
    <rect x="20.3" y="12" width="1.7" height="7.3"
          rx="0.85" fill="white"/>
    <rect x="10" y="19" width="2" height="4"
          rx="1" fill="white"/>
    <rect x="16" y="19" width="2" height="4"
          rx="1" fill="white"/>
    <path d="m10 6.4-1.4-2.1M18 6.4l1.4-2.1"
          stroke="white" stroke-width="1.5"
          stroke-linecap="round"/>
    <circle cx="11.5" cy="9" r="0.75" fill="#699d3c"/>
    <circle cx="16.5" cy="9" r="0.75" fill="#699d3c"/>
  </svg>
`;

/* 게임 - 게임패드 */
const iconGamepad = `
  <svg viewBox="0 0 28 28" fill="none"
       xmlns="http://www.w3.org/2000/svg"
       aria-hidden="true">
    <path
      d="M8.2 10.3h11.6c1.9 0 3.2 1 3.8 2.7l1 3.1
         c.7 2.3-1.4 4.2-3.3 3l-2.9-2H11.6l-2.9 2
         c-1.9 1.2-4-.7-3.3-3l1-3.1c.6-1.7 1.9-2.7 3.8-2.7Z"
      stroke="white"
      stroke-width="1.9"
      stroke-linejoin="round"/>
    <path d="M9.5 13.2v4.2M7.4 15.3h4.2"
          stroke="white"
          stroke-width="1.8"
          stroke-linecap="round"/>
    <circle cx="18.6" cy="14.1" r="1.1" fill="white"/>
    <circle cx="21.1" cy="16.6" r="1.1" fill="white"/>
  </svg>
`;

/* 영화 - 필름 */
const iconMovie = `
  <svg viewBox="0 0 28 28" fill="none"
       xmlns="http://www.w3.org/2000/svg"
       aria-hidden="true">
    <rect x="5" y="4" width="18" height="20"
          rx="1.2" stroke="white" stroke-width="2"/>
    <path d="M10 4v20M18 4v20"
          stroke="white" stroke-width="1.8"/>
    <path d="M5 9h5M5 14h5M5 19h5
             M18 9h5M18 14h5M18 19h5"
          stroke="white" stroke-width="1.8"/>
    <path d="m12 10 5 4-5 4V10Z" fill="white"/>
  </svg>
`;

/* 도서 - 펼친 책 */
const iconBook = `
  <svg viewBox="0 0 28 28" fill="none"
       xmlns="http://www.w3.org/2000/svg"
       aria-hidden="true">
    <path
      d="M4.5 6.5c3.7-1.3 6.7-1.2 9.5.6v15
         c-2.8-1.8-5.8-1.9-9.5-.6v-15Z"
      fill="white"/>
    <path
      d="M23.5 6.5c-3.7-1.3-6.7-1.2-9.5.6v15
         c2.8-1.8 5.8-1.9 9.5-.6v-15Z"
      fill="white" fill-opacity="0.85"/>
    <path d="M14 7.1v15"
          stroke="#08a5e4" stroke-width="1"/>
    <path d="M7 10h4M7 13h4M17 10h4M17 13h4"
          stroke="#08a5e4" stroke-width="0.9"
          stroke-linecap="round"/>
  </svg>
`;



const iconHome = `
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="m4 11.5 8-6 8 6V20h-5.5v-5h-5V20H4v-8.5Z"/>
  </svg>
`;


  const iconDownload = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 4v10"/>
      <path d="m8.5 10.5 3.5 3.5 3.5-3.5"/>
      <path d="M5 19h14"/>
    </svg>
  `;

  const iconApps = `
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z"/>
    </svg>
  `;


/* 추천 게임별 표지 일러스트 */
function p3StoreCover(type) {
  const covers = {
    blue: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="p3FishBg" x2="0" y2="1">
            <stop stop-color="#9beeff"/>
            <stop offset="1" stop-color="#087bc5"/>
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#p3FishBg)"/>
        <path d="M0 33 Q20 25 40 33T80 33T120 33V100H0Z"
              fill="#2eaff1" opacity=".5"/>
        <circle cx="78" cy="16" r="7" fill="#fff" opacity=".35"/>
        <circle cx="70" cy="31" r="4" fill="#fff" opacity=".4"/>
        <path d="M20 55Q43 24 72 46L86 38V66L72 58Q42 81 20 55Z"
              fill="#5bd6ff" stroke="#145f9b" stroke-width="3"/>
        <circle cx="39" cy="50" r="6" fill="#fff"/>
        <circle cx="41" cy="50" r="3" fill="#152e59"/>
        <path d="M30 65Q43 70 54 62" stroke="#fff" stroke-width="3"
              fill="none"/>
        <rect y="80" width="100" height="20" fill="#085eac" opacity=".9"/>
        <text x="50" y="94" font-size="12" font-weight="bold"
              fill="white" text-anchor="middle">OCEAN!</text>
      </svg>
    `,
    dark: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" fill="#23272e"/>
        <path d="M0 0H100V100H0Z" fill="#323c4b"/>
        <rect x="10" y="8" width="28" height="64" fill="#64788a"/>
        <rect x="15" y="13" width="18" height="56" fill="#a6b3c0"/>
        <path d="M48 0V100M78 0V100" stroke="#627180" stroke-width="4"/>
        <path d="M0 77L48 67L100 83V100H0Z" fill="#15191e"/>
        <circle cx="56" cy="44" r="22" fill="#090a0c"/>
        <path d="M38 43L50 47M64 47L74 43"
              stroke="#ff3030" stroke-width="4" stroke-linecap="round"/>
        <path d="M43 64L39 89M69 64L74 89"
              stroke="#0a0a0b" stroke-width="11" stroke-linecap="round"/>
        <text x="50" y="13" font-size="10" fill="#fff"
              font-weight="bold" text-anchor="middle">ESCAPE</text>
      </svg>
    `,
    steel: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="p3JetSky" x2="0" y2="1">
            <stop stop-color="#d6e7f5"/>
            <stop offset="1" stop-color="#7195bc"/>
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#p3JetSky)"/>
        <path d="M-15 75L110 15M-12 88L110 28"
              stroke="#fff" stroke-width="6" opacity=".65"/>
        <path d="M47 18L58 42L91 55L86 64L60 58L54 85
                 L45 85L42 58L16 64L11 55L42 42Z"
              fill="#e4ebf2" stroke="#536f8c" stroke-width="3"/>
        <path d="M47 24L53 45L47 57Z" fill="#396288"/>
        <path d="M27 55H72" stroke="#d64545" stroke-width="4"/>
        <rect y="0" width="100" height="19" fill="#fff" opacity=".85"/>
        <text x="50" y="14" font-size="14" fill="#b52626"
              font-weight="bold" text-anchor="middle">1945 II</text>
      </svg>
    `,
    purple: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"
           shape-rendering="crispEdges">
        <rect width="100" height="100" fill="#3c276b"/>
        <rect y="62" width="100" height="38" fill="#544199"/>
        <rect x="8" y="58" width="16" height="12" fill="#ad71eb"/>
        <rect x="76" y="50" width="16" height="20" fill="#ad71eb"/>
        <path d="M44 20H58V30H66V43H73V60H63V80H35V60H26V43H34V30H44Z"
              fill="#e0ad58"/>
        <rect x="40" y="32" width="20" height="13" fill="#f4d386"/>
        <rect x="38" y="43" width="24" height="16" fill="#2fc5d0"/>
        <rect x="36" y="58" width="10" height="18" fill="#d4ecff"/>
        <rect x="56" y="58" width="10" height="18" fill="#d4ecff"/>
        <rect x="43" y="35" width="4" height="4" fill="#352044"/>
        <rect x="55" y="35" width="4" height="4" fill="#352044"/>
        <text x="50" y="92" font-size="11" font-weight="bold"
              fill="#fff" text-anchor="middle">PIXEL RPG</text>
      </svg>
    `,
    green: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="p3HouseBg" x2="0" y2="1">
            <stop stop-color="#286654"/>
            <stop offset="1" stop-color="#111b1e"/>
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#p3HouseBg)"/>
        <circle cx="75" cy="22" r="16" fill="#dcf5bc" opacity=".8"/>
        <path d="M8 64L50 18L92 64V100H8Z" fill="#242323"/>
        <path d="M16 59L50 30L84 59" fill="none" stroke="#778875"
              stroke-width="5"/>
        <rect x="20" y="62" width="60" height="38" fill="#262a2c"/>
        <rect x="30" y="68" width="12" height="16" fill="#f2c167"/>
        <rect x="59" y="68" width="12" height="16" fill="#f2c167"/>
        <rect x="44" y="74" width="13" height="26" fill="#0a0d0e"/>
        <path d="M0 91Q26 76 50 91T100 91V100H0Z" fill="#86a595"
              opacity=".55"/>
        <text x="50" y="14" font-size="11" font-weight="bold"
              fill="#fff" text-anchor="middle">DOLL HOUSE</text>
      </svg>
    `,
    gold: `
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="p3WarBg" x2="0" y2="1">
            <stop stop-color="#6f4028"/>
            <stop offset="1" stop-color="#191c30"/>
          </linearGradient>
        </defs>
        <rect width="100" height="100" fill="url(#p3WarBg)"/>
        <circle cx="50" cy="49" r="37" fill="#cc863d" opacity=".3"/>
        <path d="M29 86L22 54L35 23L50 15L65 23L78 54L71 86Z"
              fill="#73503b" stroke="#d29d56" stroke-width="4"/>
        <path d="M37 33L50 20L63 33L68 53L60 79H40L32 53Z"
              fill="#b89463" stroke="#3a2c32" stroke-width="3"/>
        <path d="M38 47L49 51L61 47" fill="none"
              stroke="#292532" stroke-width="7" stroke-linecap="round"/>
        <path d="M50 39V73" stroke="#e5ba73" stroke-width="5"/>
        <path d="M39 72L50 82L61 72" fill="none"
              stroke="#312a33" stroke-width="5"/>
        <text x="50" y="94" font-size="12" font-weight="bold"
              fill="#f6dfaa" text-anchor="middle">WARLORD</text>
      </svg>
    `
  };

  return covers[type] || "";
}


/* doodle 스토어 게임 썸네일 이미지 */
const storeGameImages = {
  blue: "store_game1.jpg",
  dark: "store_game2.jpg",
  steel: "store_game3.jpg",
  purple: "store_game4.jpg",
  green: "store_game5.jpg",
  gold: "store_game6.jpg"
};



  const storeSections = [
    {
      title: "재미보장 게임 특집",
      sub: "doodle스토어 TOP10 게임",
      apps: [
        { name: "히땅키우기", stars: "★★★★★", thumbClass: "blue", thumbText: "히땅키우기" },
        { name: "웰컴 투 동막골", stars: "★★★★★", thumbClass: "dark", thumbText: "웰컴 투 동막골" },
        { name: "tokii을 먹자!", stars: "★★★★★", thumbClass: "steel", thumbText: "tokii을 먹자!" }
      ]
    },
    {
      title: "금주의 추천 게임",
      sub: "떠오르는 인디 게임들",
      apps: [
        { name: "또린세스 메이커", stars: "★★★★★", thumbClass: "purple", thumbText: "또린세스 메이커" },
        { name: "파밀리아TV", stars: "★★★★★", thumbClass: "green", thumbText: "파밀리아TV" },
        { name: "되지 피하기", stars: "★★★★★", thumbClass: "gold", thumbText: "되지 피하기" }
      ]
    }
  ];

  const installHistory = [
  {
    name: "비밀친구",
    meta: "마지막 설치일: 2018.01.21",
    action: "설치",
    iconClass: "secretfriend",
    isSecretFriend: true
  }
];

  function renderStoreHome() {
    const screen = document.getElementById("phase3-phone-screen");
    if (!screen) return;

    screen.innerHTML = `
      <div class="p3-store-shell">
        <header class="p3-store-header">
          <button type="button" class="p3-store-icon-btn" id="p3-store-menu-open" aria-label="메뉴 열기">
            ${iconMenu}
          </button>

          <div class="p3-store-header-title">doodle스토어</div>

          <div class="p3-store-header-actions" aria-hidden="true">
            ${iconSearch}
          </div>
        </header>

        <div class="p3-store-scroll">
          <section class="p3-store-cats">
            
<div class="p3-store-cat green"><span>앱</span></div>
<div class="p3-store-cat green"><span>게임</span></div>
<div class="p3-store-cat red"><span>영화</span></div>
<div class="p3-store-cat blue"><span>도서</span></div>

          </section>

          ${storeSections.map(section => `
            <section class="p3-store-section">
              <div class="p3-store-section-head">
                <div>
                  <div class="p3-store-section-title">${p3Esc(section.title)}</div>
                  <div class="p3-store-section-sub">${p3Esc(section.sub)}</div>
                </div>
                <button type="button" class="p3-store-more">더보기</button>
              </div>

              <div class="p3-store-app-row">
                ${section.apps.map(app => `
                  <div class="p3-store-app-card">
                    

<div class="p3-store-thumb ${p3Esc(app.thumbClass)}">
  <img
    src="images/${storeGameImages[app.thumbClass]}"
    alt="${p3Esc(app.name)}"
    style="display:block;width:100%;height:100%;object-fit:cover;"
    draggable="false"
  >
</div>


                    <div class="p3-store-app-title">${p3Esc(app.name)}</div>
                    <div class="p3-store-app-meta">
${p3Esc(app.meta ?? "")}
</div>
                    <div class="p3-store-stars">${p3Esc(app.stars)}</div>
                    <div class="p3-store-price">
${p3Esc(app.price ?? "")}
</div>
                  </div>
                `).join("")}
              </div>
            </section>
          `).join("")}
        </div>

        <div class="p3-store-drawer-backdrop" id="p3-store-drawer-backdrop" hidden></div>

        <aside class="p3-store-drawer" id="p3-store-drawer" aria-hidden="true">
          <div class="p3-store-drawer-top">
            <div class="p3-store-drawer-title">doodle스토어</div>
            <div class="p3-store-drawer-sub">메뉴</div>
          </div>

          
<div class="p3-store-menu">

  <!-- 홈: 클릭 불가능 -->
  <div class="p3-store-menu-btn">
    ${iconHome}
    <span>홈</span>
  </div>

  <!-- 설치 내역: 클릭 가능 -->
  <button
    type="button"
    class="p3-store-menu-btn"
    data-p3-store-nav="history"
  >
    ${iconDownload}
    <span>설치 내역</span>
  </button>

  <!-- 설정: 클릭 불가능 -->
  <div class="p3-store-menu-btn">
    ${iconMore}
    <span>설정</span>
  </div>

</div>

        </aside>
      </div>
    `;

    const drawer = screen.querySelector("#p3-store-drawer");
    const backdrop = screen.querySelector("#p3-store-drawer-backdrop");
    const openBtn = screen.querySelector("#p3-store-menu-open");

    function closeDrawer() {
      drawer?.classList.remove("is-open");
      backdrop?.setAttribute("hidden", "");
      drawer?.setAttribute("aria-hidden", "true");
    }

    function openDrawer() {
      drawer?.classList.add("is-open");
      backdrop?.removeAttribute("hidden");
      drawer?.setAttribute("aria-hidden", "false");
    }

    openBtn?.addEventListener("click", openDrawer);
    backdrop?.addEventListener("click", closeDrawer);

    screen.querySelectorAll("[data-p3-store-nav]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-p3-store-nav");
        closeDrawer();

        if (target === "history") {
          renderStoreHistory();
          return;
        }

        if (target === "home") {
          renderStoreHome();
        }
      });
    });
  }

  function renderStoreHistory() {
    const screen = document.getElementById("phase3-phone-screen");
    if (!screen) return;

    screen.innerHTML = `
      <div class="p3-store-shell">
        <header class="p3-store-history-top">
          <button type="button" class="p3-store-icon-btn" id="p3-store-history-back" aria-label="스토어 홈으로">
            ${iconArrowBack}
          </button>

          <div class="p3-store-history-title">설치 내역</div>

          <div class="p3-store-header-actions" aria-hidden="true">
            ${iconSearch}
            ${iconMore}
          </div>
        </header>

        <div class="p3-store-history-scroll">
          ${installHistory.map(item => `
            <div class="p3-store-history-item">
              

<div class="p3-store-history-icon secretfriend" aria-hidden="true" style="background:transparent;box-shadow:none;padding:0;">
  <img src="images/secret_friend.png" alt="" draggable="false" style="display:block;width:100%;height:100%;object-fit:cover;border-radius:12px;">
</div>



              <div class="p3-store-history-main">
                <div class="p3-store-history-name">${p3Esc(item.name)}</div>
                <div class="p3-store-history-meta">${p3Esc(item.meta)}</div>
              </div>

              <button type="button" class="p3-store-history-action">${p3Esc(item.action)}</button>
            </div>
          `).join("")}
        </div>
      </div>
    `;

    screen.querySelector("#p3-store-history-back")?.addEventListener("click", renderStoreHome);
  }

  document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest("button");
    if (!button) return;

    const label = button.textContent?.replace(/\s+/g, " ").trim() || "";
    const normalized = label.replace(/\s+/g, "");

    if (normalized.includes("doodle스토어")) {
      renderStoreHome();
    }
  });
})();