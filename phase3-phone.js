
/* ========================================
   Phase 3 - 갤럭시 휴대폰 메시지 화면
======================================== */

(() => {
  "use strict";

  const style = document.createElement("style");
  style.id = "phase3-phone-style";

  style.textContent = `
    /* 휴대폰 전체 배경 */
    #phase3-phone-overlay {
      position: fixed;
      inset: 0;
      z-index: 2147483640;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 12px;
      box-sizing: border-box;
      background: rgba(4, 7, 13, .92);
      font-family: "Malgun Gothic", "Apple SD Gothic Neo", sans-serif;
    }

    #phase3-phone-overlay * {
      box-sizing: border-box;
    }

    #phase3-phone-overlay button {
      all: unset;
      box-sizing: border-box;
      cursor: pointer;
    }

       /* 갤럭시 휴대폰 외형 */
    #phase3-phone-frame {
      position: relative;
      display: flex;
      flex-direction: column;
      width: min(380px, calc(100vw - 24px));
      height: min(760px, calc(100vh - 24px));
      height: min(760px, calc(100dvh - 24px));
      overflow: hidden;
      border: 6px solid #23252b;
      border-radius: 38px;
      background: #f9f9fc;
      color: #22252a;
      box-shadow: 0 22px 65px rgba(0,0,0,.5);
    }

    /* ========================================
       Phase 3 휴대폰: 스마트폰 화면 대응
       PC 원본 디자인은 그대로 유지
    ======================================== */

    html[data-device-type="phone"] #phase3-phone-overlay {
      padding: 6px;
    }

    html[data-device-type="phone"] #phase3-phone-frame {
      width: calc(100vw - 12px);
      height: calc(100vh - 12px);
      height: calc(100dvh - 12px);
      max-width: none;
      max-height: none;
      border-width: 3px;
      border-radius: 24px;
    }

    /* 태블릿에서는 갤럭시 휴대폰 외형을 중앙에 크게 표시 */
    html[data-device-type="tablet"] #phase3-phone-frame {
      width: min(430px, calc(100vw - 32px));
      height: min(800px, calc(100vh - 32px));
      height: min(800px, calc(100dvh - 32px));
    }

        /* ========================================
       스마트폰 전용: Phase 3 상단바 공통 정렬
       PC 기존 디자인 및 위치 유지
    ======================================== */

    html[data-device-type="phone"]
    #phase3-phone-screen .p3-head,
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-list-top {
      display: flex !important;
      flex-direction: row !important;
      align-items: center !important;
      justify-content: flex-start !important;

      width: 100% !important;
      height: 52px !important;
      min-height: 52px !important;
      flex: 0 0 52px !important;

      gap: 5px !important;
      padding: 0 8px !important;
      box-sizing: border-box;
    }

    /* 뒤로가기 버튼 위치 및 터치 영역 통일 */
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-head .p3-back,
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-list-top .p3-back {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;

      flex: 0 0 28px !important;
      width: 28px !important;
      min-width: 28px !important;
      height: 38px !important;
      min-height: 38px !important;

      margin: 0 !important;
      padding: 0 !important;

      font-size: 30px !important;
      line-height: 1 !important;

      transform: translateY(2px) !important;
      touch-action: manipulation;
    }

    /* 문자 대화방 이름 왼쪽 정렬 */
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-head-text {
      display: flex !important;
      flex-direction: column !important;
      align-items: flex-start !important;
      justify-content: center !important;

      flex: 0 1 auto !important;
      width: auto !important;
      min-width: 0;

      margin: 0 !important;
      padding: 0 !important;

      position: static !important;
      transform: none !important;
      text-align: left !important;
    }

    html[data-device-type="phone"]
    #phase3-phone-screen .p3-head-name,
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-list-top-title {
      margin: 0 !important;
      padding: 0 !important;
      text-align: left !important;
      line-height: 1.3 !important;
    }

    /* 전화, 검색, 더보기 등 오른쪽 메뉴 */
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-head-actions,
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-rec-header-actions,
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-call-toolbar-icons {
      margin-left: auto !important;
      flex-shrink: 0;
    }

    /* ========================================
       스마트폰 가로 모드
       낮은 화면에서 문자 목록과 대화방 최적화
    ======================================== */

    @media (orientation: landscape) and (max-height: 600px) {

      html[data-device-type="phone"] #phase3-phone-frame {
        width: min(780px, calc(100vw - 12px));
        height: calc(100vh - 12px);
        height: calc(100dvh - 12px);
        border-radius: 18px;
      }

      /* 상단 상태바 높이 */
      html[data-device-type="phone"] #phase3-phone-status {
        flex: 0 0 26px;
      }

      /* 문자 목록 도구 영역 */
      html[data-device-type="phone"] #phase3-phone-screen .p3-list-toolbar {
        flex: 0 0 42px;
        min-height: 42px;
      }

      /* 대화방 내부 여백 */
      html[data-device-type="phone"] #phase3-phone-screen .p3-chat {
        padding: 8px 12px 10px;
      }

      /* 하단 메시지 입력 영역 */
      html[data-device-type="phone"] #phase3-phone-screen .p3-compose {
        padding: 5px 12px;
      }

      /* 갤럭시 하단 탐색바 */
      html[data-device-type="phone"] #phase3-phone-nav {
        flex: 0 0 18px;
      }
    }

    /* 전면 카메라 */
    #phase3-phone-camera {
      position: absolute;
      top: 10px;
      left: calc(50% - 5px);
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #181a21;
      z-index: 3;
    }

   
/* 갤럭시 스타일 상단 상태바 */
#phase3-phone-status {
  flex: 0 0 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 18px 0 20px;

  background: #f9f9fc;
  color: #252830;

  font-family: Arial, "Malgun Gothic", sans-serif;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: -0.2px;
}

/* 왼쪽 현재 시간 */
#p3-status-now {
  display: inline-flex;
  align-items: center;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

/* 오른쪽 통신 상태 및 배터리 */
#phase3-phone-status .p3-status-icons {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 3px;
  color: #252830;
}

/* SVG 아이콘 공통 설정 */
#phase3-phone-status .p3-status-icons svg {
  display: block;
  flex-shrink: 0;
  overflow: visible;
}

/* 이동통신 신호 */
#phase3-phone-status .p3-status-signal {
  width: 15px;
  height: 15px;
}

/* Wi-Fi */
#phase3-phone-status .p3-status-wifi {
  width: 17px;
  height: 17px;
}

/* 배터리 */
#phase3-phone-status .p3-status-battery {
  width: 23px;
  height: 15px;
}


    /* 휴대폰 내부 화면 */
    #phase3-phone-screen {
      display: flex;
      flex-direction: column;
      flex: 1;
      min-height: 0;
    }

        /* ========================================
       갤럭시 스타일 문자 대화방
    ======================================== */

    /* 메시지 대화방 상단 */
    .p3-head {
      flex-shrink: 0;
      min-height: 60px;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px 8px;
      border-bottom: 1px solid #f0f1f4;
      background: #ffffff;
    }

    .p3-back {
      width: 26px;
      height: 26px;
      display: grid !important;
      place-items: center;
      font-size: 22px;
      color: #30343a;
    }

    .p3-head-text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .p3-head-name {
      font-size: 15px;
      font-weight: 700;
      color: #20242a;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }


/* 문자 대화방 상단 발신자 이름 */
#phase3-phone-screen .p3-head-name {
  font-size: 18px !important;
  font-weight: 600 !important;
  line-height: 1.3;
}


/* 문자 대화방 헤더 전체를 왼쪽 기준으로 정렬 */
#phase3-phone-screen .p3-head {
  display: flex !important;
  align-items: center !important;
  justify-content: flex-start !important;
  gap: 12px !important;
}

/* 뒤로가기 버튼 */


#phase3-phone-screen .p3-back {
  flex-shrink: 0;
  font-size: 30px !important;
  font-weight: 300 !important;
  line-height: 1 !important;
  color: #252830 !important;

  display: flex;
  align-items: center;
  justify-content: center;

  transform: translateY(-7.5px);
}



/* 아버지 이름: 뒤로가기 버튼 바로 오른쪽 */
#phase3-phone-screen .p3-head-text {
  display: flex !important;
  align-items: center !important;
  justify-content: flex-start !important;
  flex: 0 1 auto !important;
  width: auto !important;
  margin: 0 !important;
  position: static !important;
  transform: none !important;
  text-align: left !important;
}

#phase3-phone-screen .p3-head-name {
  text-align: left !important;
}

/* 전화, 검색, 더보기 버튼은 오른쪽 끝 */
#phase3-phone-screen .p3-head-actions {
  margin-left: auto !important;
}


    .p3-head-sub {
      font-size: 11px;
      font-weight: 400;
      color: #8b8e96;
    }

    .p3-head-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #30343a;
  flex-shrink: 0;
}

.p3-head-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  line-height: 1;
  font-style: normal;
  color: #2f3338;
}

.p3-head-icon.phone {
  font-size: 15px;
}

.p3-head-icon.search {
  font-size: 17px;
  transform: translateY(-0.5px);
}

.p3-head-icon.more {
  font-size: 18px;
  transform: translateY(-1px);
}


/* 갤럭시 스타일 SVG 상단 아이콘 */
#phase3-phone-screen .p3-head-actions {
  gap: 16px;
}

#phase3-phone-screen .p3-head-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  flex-shrink: 0;
  color: #252830;
  font-size: 0;
  transform: none;
}

#phase3-phone-screen .p3-head-icon svg {
  display: block;
  width: 19px;
  height: 19px;
}


/* ========================================
   추가 문자 대화방 갤럭시 스크롤바
======================================== */

#phase3-phone-screen #p3-other-chat {
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: #B5B9C0 transparent;
}

#phase3-phone-screen #p3-other-chat::-webkit-scrollbar {
  width: 4px !important;
  background: transparent !important;
}

#phase3-phone-screen #p3-other-chat::-webkit-scrollbar-track {
  background: transparent !important;
  border: none !important;
}

#phase3-phone-screen #p3-other-chat::-webkit-scrollbar-thumb {
  background: #B5B9C0 !important;
  border-radius: 999px !important;
  border: none !important;
}

#phase3-phone-screen #p3-other-chat::-webkit-scrollbar-button {
  display: none !important;
  width: 0 !important;
  height: 0 !important;
}

/* 첫 날짜 위에는 불필요한 여백 제거 */
#phase3-phone-screen #p3-other-chat > .p3-chat-date:first-child {
  margin-top: 0 !important;
}



    /* 문자 내용 영역 */
    .p3-chat {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      padding: 18px 14px 14px;
      background: #ffffff;
    }

    .p3-chat-date {
      text-align: center;
      color: #8b8e96;
      font-size: 11px;
      margin: 0 0 18px;
    }

    .p3-msg-group {
      display: flex;
      margin-bottom: 10px;
      align-items: flex-end;
      gap: 6px;
    }

    .p3-msg-group.received {
      justify-content: flex-start;
    }

    .p3-msg-group.sent {
      justify-content: flex-end;
    }

    .p3-avatar {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      background: #2aa89b;
      color: #ffffff;
      font-size: 11px;
      font-weight: 700;
      flex-shrink: 0;
      margin-bottom: 2px;
    }

    .p3-msg-stack {
      display: flex;
      flex-direction: column;
      gap: 4px;
      max-width: 82%;
    }

    .p3-msg-row {
      display: flex;
      align-items: flex-end;
      gap: 5px;
    }

    .p3-msg-group.sent .p3-msg-row {
      justify-content: flex-end;
    }

    .p3-msg-group.received .p3-msg-row {
      justify-content: flex-start;
    }

    /* 받은 메시지 */
    .p3-bubble-received {
      padding: 9px 13px;
      border-radius: 18px;
      background: #eceff3;
      color: #22252b;
      font-size: 14px;
      line-height: 1.45;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      word-break: keep-all;
    }

    /* 보낸 메시지 */
    .p3-bubble-sent {
      padding: 9px 13px;
      border-radius: 18px;
      background: linear-gradient(180deg, #22b7a8 0%, #179b8e 100%);
      color: #ffffff;
      font-size: 14px;
      line-height: 1.45;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      word-break: keep-all;
    }

    .p3-bubble-time {
      font-size: 10px;
      color: #90939a;
      white-space: nowrap;
      margin-bottom: 2px;
    }

    /* 하단 입력창 */
    .p3-compose {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px 14px;
      background: #ffffff;
      border-top: 1px solid #f0f1f4;
    }

    .p3-plus {
      width: 28px;
      height: 28px;
      display: grid;
      place-items: center;
      border-radius: 50%;
      background: #f0f2f5;
      color: #7a7d85;
      font-size: 20px;
      line-height: 1;
      flex-shrink: 0;
    }

    .p3-compose-placeholder {
      flex: 1;
      padding: 12px 15px;
      border-radius: 23px;
      background: #f1f3f6;
      color: #a0a4ab;
      font-size: 13px;
    }

        .p3-compose-smile {
      width: 34px;
      height: 28px;
      display: grid;
      place-items: center;
      color: #707780;
      font-family: "Malgun Gothic", "Apple SD Gothic Neo", sans-serif;
      font-size: 12px;
      font-weight: 600;
      line-height: 1;
      white-space: nowrap;
      flex-shrink: 0;
    }

    /* 갤럭시 하단 홈 바 */
    #phase3-phone-nav {
      flex: 0 0 24px;
      display: flex;
      justify-content: center;
      align-items: center;
      background: #ffffff;
    }

    #phase3-phone-nav button {
      width: 92px;
      height: 18px;
      display: grid;
      place-items: center;
    }

    .p3-home-bar {
      width: 84px;
      height: 4px;
      border-radius: 999px;
      background: #1e2228;
    }

    /* 메시지 목록 화면 */
    .p3-list-title {
      font-size: 23px;
      font-weight: 700;
      margin: 23px 22px 17px;
    }

    .p3-list-row {
      display: flex !important;
      align-items: center;
      gap: 13px;
      padding: 16px 21px;
      border-bottom: 1px solid #eee !important;
      text-align: left;
    }

    .p3-avatar {
      display: grid;
      place-items: center;
      flex: 0 0 43px;
      height: 43px;
      border-radius: 50%;
      background: #e4e6ed;
      font-size: 20px;
    }

    .p3-list-text {
      display: flex;
      flex: 1;
      min-width: 0;
      flex-direction: column;
      gap: 5px;
    }

    .p3-list-name {
      font-size: 15px;
      font-weight: 700;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .p3-list-preview {
      font-size: 12px;
      color: #8b8d94;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .p3-list-time {
      font-size: 11px;
      color: #93959d;
      white-space: nowrap;
    }


/* ========================================
   Phase 3 - 갤럭시 메시지 목록 UI
======================================== */

/* 목록 화면 상단 */
#phase3-phone-screen .p3-list-top {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 54px;
  padding: 0 18px 0 12px;
  background: #ffffff;
}

#phase3-phone-screen .p3-list-top-title {
  font-size: 18px;
  font-weight: 600;
  color: #22252b;
}


/* 전체 / 검색 / 더보기 영역 */
#phase3-phone-screen .p3-list-toolbar {
  position: relative;
  z-index: 3;
  isolation: isolate;

  display: flex;
  align-items: center;
  justify-content: space-between;

  flex: 0 0 52px;
  min-height: 52px;

  padding: 0 22px 0 20px;
  background: #ffffff !important;
}


/* 선택된 전체 탭 */
#phase3-phone-screen .p3-list-all {
  color: #2375bc;
  font-size: 14px;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 5px;
}

/* 오른쪽 검색 / 더보기 아이콘 */
#phase3-phone-screen .p3-list-tools {
  display: flex;
  align-items: center;
  gap: 19px;
  color: #252830;
}

#phase3-phone-screen .p3-list-tools svg {
  display: block;
  width: 19px;
  height: 19px;
}

/* 문자 목록 전체 스크롤 영역 */
#phase3-phone-screen .p3-list-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  background: #ffffff;
  scrollbar-width: thin;
  scrollbar-color: #b5b9c0 transparent;
}

#phase3-phone-screen .p3-list-scroll::-webkit-scrollbar {
  width: 4px !important;
}

#phase3-phone-screen .p3-list-scroll::-webkit-scrollbar-thumb {
  background: #b5b9c0 !important;
  border-radius: 999px !important;
}

#phase3-phone-screen .p3-list-scroll::-webkit-scrollbar-button {
  display: none !important;
}

/* 문자 목록 한 줄 */
#phase3-phone-screen .p3-list-row {
  display: flex !important;
  align-items: center;
  width: 100% !important;
  min-height: 78px;
  gap: 12px;
  padding: 13px 19px !important;
  border-bottom: 1px solid #f2f3f5 !important;
  background: #ffffff;
  text-align: left;
}

/* 목록 연락처 프로필 */
#phase3-phone-screen .p3-list-contact-icon {
  width: 43px;
  height: 43px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: #eef0f3;
}

#phase3-phone-screen .p3-list-contact-icon svg {
  width: 27px;
  height: 27px;
}

/* 연락처 이름과 문자 미리보기 */
#phase3-phone-screen .p3-list-text {
  display: flex;
  flex: 1;
  min-width: 0;
  flex-direction: column;
  gap: 2px;
}

#phase3-phone-screen .p3-list-name {
  color: #24262b;
  font-size: 14px;
  font-weight: 600;
}

#phase3-phone-screen .p3-list-preview {
  display: -webkit-box;
  overflow: hidden;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  white-space: normal;
  color: #898d95;
  font-size: 12px;
  line-height: 1.45;
  overflow-wrap: anywhere;
  word-break: keep-all;
}

/* 오른쪽 마지막 문자 시간 */
#phase3-phone-screen .p3-list-time {
  flex-shrink: 0;
  align-self: flex-start;
  margin-top: 4px;
  color: #9a9da5;
  font-size: 10px;
  font-weight: 400;
  white-space: nowrap;
}


/* ========================================
   Phase 3 - 문자 목록 / 대화방 헤더 위치 통일
======================================== */

/* PC 기존 헤더 설정 유지 */
#phase3-phone-screen .p3-head,
#phase3-phone-screen .p3-list-top {
  display: flex !important;
  align-items: center !important;
  justify-content: flex-start !important;
  gap: 6px !important;

  height: 60px !important;
  min-height: 60px !important;
  flex: 0 0 60px !important;

  padding: 0 14px !important;
  background: #ffffff;
  border-bottom: 1px solid #f0f1f4;
}

#phase3-phone-screen .p3-list-top-title {
  font-size: 18px !important;
  font-weight: 600 !important;
  line-height: 1.3 !important;
  color: #20242a !important;
}

#phase3-phone-screen .p3-head .p3-back,
#phase3-phone-screen .p3-list-top .p3-back {
  width: 26px !important;
  height: 26px !important;
  flex: 0 0 26px !important;
}

/* ========================================
   스마트폰 세로 전용 헤더 정렬
   설치 내역 화면과 위치 통일
======================================== */

@media (orientation: portrait) {

  html[data-device-type="phone"]
  #phase3-phone-screen .p3-head,
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-list-top {
    display: flex !important;
    flex-direction: row !important;
    align-items: center !important;
    justify-content: flex-start !important;

    width: 100% !important;
    height: 52px !important;
    min-height: 52px !important;
    flex: 0 0 52px !important;

    gap: 8px !important;
    padding: 0 12px !important;
    box-sizing: border-box !important;
  }

  /* 뒤로가기 버튼 */
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-head > .p3-back,
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-list-top > .p3-back {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;

    position: static !important;

    width: 32px !important;
    min-width: 32px !important;
    max-width: 32px !important;
    height: 40px !important;
    min-height: 40px !important;
    flex: 0 0 32px !important;

    margin: 0 !important;
    padding: 0 !important;

    font-size: 30px !important;
    line-height: 1 !important;

    transform: none !important;
  }

  /* 아버지 및 다른 발신자 이름 */
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-head-text {
    display: flex !important;
    flex-direction: column !important;
    align-items: flex-start !important;
    justify-content: center !important;

    position: static !important;

    flex: 0 1 auto !important;
    width: auto !important;
    min-width: 0 !important;

    margin: 0 !important;
    padding: 0 !important;

    text-align: left !important;
    transform: none !important;
  }

  /* 메시지 목록 제목 */
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-list-top-title {
    display: block !important;
    position: static !important;

    flex: 0 1 auto !important;
    min-width: 0 !important;

    margin: 0 !important;
    padding: 0 !important;

    font-size: 18px !important;
    line-height: 1.3 !important;

    text-align: left !important;
    transform: none !important;
  }

  /* 대화방 발신자 이름 */
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-head-name {
    margin: 0 !important;
    padding: 0 !important;

    text-align: left !important;
  }

  /* 전화·검색·더보기 오른쪽 끝 */
  html[data-device-type="phone"]
  #phase3-phone-screen .p3-head-actions {
    margin-left: auto !important;
    flex-shrink: 0 !important;
  }
}



    /* 갤럭시 스타일 홈 화면 */
.p3-home-screen {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 0;
  padding: 14px 14px 18px;
  background:
    radial-gradient(circle at 18% 14%, rgba(255,255,255,0.08), transparent 24%),
    radial-gradient(circle at 82% 18%, rgba(255,255,255,0.06), transparent 20%),
    radial-gradient(circle at 50% 78%, rgba(255,255,255,0.05), transparent 28%),
    linear-gradient(160deg, #22262f 0%, #2b2f3a 42%, #35303e 70%, #262a34 100%);
  box-sizing: border-box;
}

.p3-home-app-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 22px 8px;
  align-content: start;
  padding: 12px 2px 0;
}

.p3-home-app,
.p3-home-dock-app {
  appearance: none;
  border: none;
  background: transparent;
  margin: 0;
  padding: 0;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 7px;
  font: inherit;
}

.p3-home-app {
  min-width: 0;
}

.p3-home-app-icon,
.p3-home-dock-icon {
  display: grid;
  place-items: center;
  overflow: hidden;
  flex-shrink: 0;
}

.p3-home-app-icon {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.22),
    0 8px 16px rgba(0,0,0,0.18);
}

.p3-home-dock {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  padding: 10px 8px 8px;
  border-radius: 24px;
  background: rgba(255,255,255,0.16);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.22),
    0 10px 20px rgba(0,0,0,0.18);
}

.p3-home-dock-app {
  gap: 6px;
}

.p3-home-dock-icon {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,0.18),
    0 6px 14px rgba(0,0,0,0.14);
}

.p3-home-app-label,
.p3-home-dock-label {
  max-width: 64px;
  text-align: center;
  font-size: 11px;
  line-height: 1.25;
  color: #ffffff;
  letter-spacing: -0.2px;
  word-break: keep-all;
}

.p3-home-dock-label {
  font-size: 10px;
}

/* 앱별 색상 */
/* 실제 아이콘 이미지 사용 */
.p3-home-app-icon,
.p3-home-dock-icon {
  background: transparent !important;
  box-shadow: none !important;
}

.p3-home-app-icon img,
.p3-home-dock-icon img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.p3-home-app-icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
}

.p3-home-dock-icon {
  width: 54px;
  height: 54px;
  border-radius: 16px;
}

/* SVG 아이콘 크기 */
.p3-home-app-icon svg {
  width: 28px;
  height: 28px;
}

.p3-home-dock-icon svg {
  width: 27px;
  height: 27px;
}

    #phase3-phone-overlay button:focus-visible {
      outline: 2px solid #4e91f1;
      outline-offset: 3px;
    }
  `;

  document.head.appendChild(style);

  let overlay = null;
  let sms = null;

  /* 플레이어 컴퓨터 현재 시간 */
  function now() {
    return new Date().toLocaleTimeString("ko-KR", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true
    });
  }

  /* 발신자, 시간, 메시지 삽입 */
  function fillSmsText() {
    overlay.querySelectorAll("[data-p3-sender]").forEach(el => {
      el.textContent = sms.sender;
    });

    overlay.querySelectorAll("[data-p3-message]").forEach(el => {
      el.textContent = sms.message;
    });

    overlay.querySelectorAll("[data-p3-time]").forEach(el => {
      el.textContent = sms.time;
    });
  }

  
  /* ========================================
     Phase 3 - 아버지의 과거 문자 기록
  ======================================== */

  const P3_FATHER_HISTORY = [
    {
      date: "2018년 1월 17일 수요일",
      messages: [
        {
          side: "received",
          time: "오후 3:37",
          text: "상대 학부모랑 합의 봤다."
        },
        {
          side: "received",
          time: "오후 3:37",
          text: "너는 도대체 어떻게 된 새끼가 학생한테 껄떡거리는 거냐?"
        },
        {
          side: "received",
          time: "오후 3:38",
          text: "게다가 남자? 이런 씹어 죽여도 모자를 새끼"
        },
        {
          side: "received",
          time: "오후 3:40",
          text: "능력도 안 되는 새끼 꽂아준 지 얼마나 됐다고 아버지 이름에 먹칠을...."
        },
        {
          side: "received",
          time: "오후 3:40",
          text: "한심한 새끼. 당분간은 조용히 살아라."
        },
        {
          side: "sent",
          time: "오후 3:40",
          text: "네 아버지"
        },
        {
          side: "received",
          time: "오후 3:41",
          text: "너 같은 아들을 두었다는 사실이 이렇게 부끄러울 줄이야."
        }
      ]
    },

    {
      date: "2018년 2월 12일 월요일",
      messages: [
        {
          side: "received",
          time: "오전 11:31",
          text: "학교에 자리 하나 생길 거다."
        },
        {
          side: "received",
          time: "오전 11:31",
          text: "그때까지 얌전히 있어."
        },
        {
          side: "received",
          time: "오전 11:33",
          text: "겨우 교사 자리 올려놨더니..... 쯧."
        },
        {
          side: "received",
          time: "오전 11:33",
          text: "이번이 마지막 기회다."
        },
        {
          side: "received",
          time: "오전 11:34",
          text: "이번에도 문제 발생하면 넌 끝날 줄 알아라."
        },
        {
          side: "sent",
          time: "오전 11:36",
          text: "네 아버지"
        }
      ]
    },

    {
      date: "2018년 3월 16일 금요일",
      messages: [
        {
          side: "received",
          time: "오후 7:32",
          text: "4월부터 나오는 걸로 이야기됐다."
        },
        {
          side: "received",
          time: "오후 7:32",
          text: "네 엄마도 나도 더 이상은 덮어줄 생각 없다."
        },
        {
          side: "received",
          time: "오후 7:34",
          text: "이번엔 네 녀석에게 실망하는 일 없어야 된다."
        }
      ]
    },

    {
      date: "2018년 5월 28일 월요일",
      messages: [
        {
          side: "received",
          time: "오후 10:12",
          text: "네가 학생과 단둘이 있었다는 이야기를 들었다."
        },
        {
          side: "received",
          time: "오후 10:12",
          text: "네게 기회를 주었으니 아닐 거라 믿어보겠다."
        },
        {
          side: "received",
          time: "오후 10:13",
          text: "처신 잘 하고 다녀라."
        }
      ]
    },

    {
      date: "2018년 7월 27일 금요일",
      messages: [
        {
          side: "received",
          time: "오후 8:12",
          text: "네 녀석 요즘 행실을 어떻게 하고 다니길래 자꾸만 이상한 소문이 도는 거야?"
        },
        {
          side: "received",
          time: "오후 8:12",
          text: "분명 이번이 마지막 기회라고 했다."
        },
        {
          side: "received",
          time: "오후 8:14",
          text: "더 이상 허튼 소문 돌지 않게 처신 잘해."
        }
      ]
    }
  ];

  /* ========================================
     2018년 8월 18일 - 실시간 수신 문자
  ======================================== */

  
const P3_FATHER_LIVE_MESSAGES = [
  "다 마무리됐다.",
  "그 학생 보호자가 먼저 돈을 달라고 요구하더군",
  "학교 후원 기금으로 입막음 시켰다.",
  "네놈 자식 때문에 머리가 아플 지경이다.",
  "호적 파려던 거 네 엄마가 무릎까지 꿇어 막아냈다.",
  "사고로 마무리 지으려 들어간 돈과 시간을 생각하면 네 녀석은 더 이상 내 아들이 아니다.",
  "그렇지만 네 엄마를 생각해서 주는 마지막 기회다.",
  "복귀한 이후로는 죽은 듯 살아.",
  "더 이상 할 말 없다. 시간 아깝다."
];


  // 실시간 문자 사이 간격: 3.2초
  const P3_FATHER_MESSAGE_DELAY = 4500;

  // 이미 도착한 실시간 문자들의 시간
  let p3FatherLiveTimes = [];

  // 문자 수신 타이머
  let p3FatherMessageTimer = null;

  /* ========================================
     메시지 텍스트 안전하게 출력
  ======================================== */

  function p3EscapeText(value) {
    return String(value).replace(/[&<>"']/g, char => {
      const replacements = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };

      return replacements[char];
    });
  }

  /* ========================================
     날짜 구분선 생성
  ======================================== */


  /* ========================================
     Phase 3 - 갤럭시 문자 날짜 간격 / 스크롤바
  ======================================== */

  if (!document.getElementById("p3-galaxy-chat-style")) {
    const style = document.createElement("style");
    style.id = "p3-galaxy-chat-style";

    style.textContent = `
      /* 날짜 구분선과 메시지 사이 간격 */
      
#phase3-phone-screen .p3-chat-date {
  display: block;
  text-align: center;
  margin: 18px 0 18px !important;
  padding: 0 !important;
  color: #666A73 !important;
}


/* 첫 번째 날짜는 화면 시작 부분이므로 위쪽 여백 제거 */
#phase3-phone-screen #p3-father-chat > .p3-chat-date:first-child {
  margin-top: 0 !important;
}



      /* 휴대폰 대화방 전용 스크롤바 */
      #phase3-phone-screen #p3-father-chat {
        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: #B5B9C0 transparent;
      }

      /* Chrome / Edge: 얇은 회색 스크롤바 */
      #phase3-phone-screen #p3-father-chat::-webkit-scrollbar {
        width: 4px !important;
        height: 0 !important;
        background: transparent !important;
      }

      #phase3-phone-screen #p3-father-chat::-webkit-scrollbar-track {
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
      }

      #phase3-phone-screen #p3-father-chat::-webkit-scrollbar-thumb {
        background: #B5B9C0 !important;
        border-radius: 999px !important;
        border: none !important;
        box-shadow: none !important;
      }

      /* XP 스타일의 스크롤 화살표 제거 */
      #phase3-phone-screen #p3-father-chat::-webkit-scrollbar-button {
        display: none !important;
        width: 0 !important;
        height: 0 !important;
      }

      #phase3-phone-screen #p3-father-chat::-webkit-scrollbar-corner {
        background: transparent !important;
      }
    `;

    document.head.appendChild(style);
  }


  function p3DateHTML(date) {
    return `
      <div class="p3-chat-date">
        ${p3EscapeText(date)}
      </div>
    `;
  }

  /* ========================================
     받은 문자 / 보낸 문자 생성
  ======================================== */

  function p3MessageHTML(message) {
    const isSent = message.side === "sent";

    const bubbleClass = isSent
      ? "p3-bubble-sent"
      : "p3-bubble-received";

    const bubble = `
      <div class="${bubbleClass}">${p3EscapeText(message.text)}</div>
    `;

    const time = `
      <span class="p3-bubble-time">${p3EscapeText(message.time)}</span>
    `;

    return `
      <div class="p3-msg-group ${isSent ? "sent" : "received"}">
        <div class="p3-msg-stack">
          <div class="p3-msg-row">
            ${isSent ? time + bubble : bubble + time}
          </div>
        </div>
      </div>
    `;
  }

  /* ========================================
     과거 문자 전체 생성
  ======================================== */

  function p3HistoryHTML() {
    return P3_FATHER_HISTORY.map(group => {
      const messagesHTML = group.messages
        .map(message => p3MessageHTML(message))
        .join("");

      return p3DateHTML(group.date) + messagesHTML;
    }).join("");
  }

  /* ========================================
     실시간 문자 수신 이벤트
  ======================================== */

  
  /* ========================================
     Phase 3 - 문자 입력 중 애니메이션
  ======================================== */

  if (!document.getElementById("p3-father-typing-style")) {
    const typingStyle = document.createElement("style");
    typingStyle.id = "p3-father-typing-style";

    typingStyle.textContent = `
      /* 아버지가 입력 중인 말풍선 */
      #phase3-phone-screen .p3-father-typing {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 4px;

        width: fit-content;
        min-width: 56px;
        height: 34px;
        padding: 0 14px;
        margin: 8px 0 12px;

        background: #ECEFF3;
        border-radius: 18px;
        box-sizing: border-box;
      }

      /* 점 세 개 */
      #phase3-phone-screen .p3-father-typing .p3-typing-dot {
        display: inline-block;
        font-family: Arial, sans-serif;
        font-size: 18px;
        line-height: 1;
        color: #BEC3CC;

        animation: p3-father-dot-color 1.35s ease-in-out infinite;
      }

      /* 차례대로 색상이 바뀌도록 */
      #phase3-phone-screen .p3-father-typing .p3-typing-dot:nth-child(2) {
        animation-delay: 0.22s;
      }

      #phase3-phone-screen .p3-father-typing .p3-typing-dot:nth-child(3) {
        animation-delay: 0.44s;
      }

      @keyframes p3-father-dot-color {
        0%, 65%, 100% {
          color: #BEC3CC;
        }

        32% {
          color: #59636F;
        }
      }
    `;

    document.head.appendChild(typingStyle);
  }

  /* 현재 대화방이 맨 아래에 있는지 확인 */
  function p3IsNearBottom(chat) {
    return (
      chat.scrollHeight -
      chat.scrollTop -
      chat.clientHeight
    ) < 80;
  }

  /* 입력 중 말풍선 표시 */
  function p3ShowFatherTyping() {
    const chat = overlay?.querySelector("#p3-father-chat");

    if (!chat) return;
    if (chat.querySelector("#p3-father-typing")) return;

    const shouldFollow = p3IsNearBottom(chat);

    chat.insertAdjacentHTML("beforeend", `
      <div
        id="p3-father-typing"
        class="p3-father-typing"
        role="status"
        aria-label="아버지가 메시지 입력 중"
      >
        <span class="p3-typing-dot" aria-hidden="true">●</span>
        <span class="p3-typing-dot" aria-hidden="true">●</span>
        <span class="p3-typing-dot" aria-hidden="true">●</span>
      </div>
    `);

    if (shouldFollow) {
      chat.scrollTop = chat.scrollHeight;
    }
  }

  /* ========================================
     실시간 문자 수신
  ======================================== */


/* ========================================
   아버지 문자 도착 알림
======================================== */

function p3ShowFatherNotification() {

  const screen = overlay?.querySelector("#phase3-phone-screen");
  const frame = overlay?.querySelector("#phase3-phone-frame");

  if (!screen || !frame) return;

  // 알림 CSS는 한 번만 생성
  if (!document.getElementById("p3-father-notice-style")) {
    const noticeStyle = document.createElement("style");
    noticeStyle.id = "p3-father-notice-style";

    noticeStyle.textContent = `
      #phase3-phone-frame .p3-father-notice {
        position: absolute;
        top: 37px;
        left: 12px;
        right: 12px;
        z-index: 100;

        display: flex;
        align-items: center;
        gap: 7px;

        padding: 12px 13px;
        border-radius: 18px;

        background: #ffffff;
        box-shadow: 0 5px 22px rgba(0, 0, 0, 0.17);
        color: #252830;
        text-align: left;
        cursor: pointer;

        animation: p3NoticeAppear 0.25s ease-out;
      }

      #phase3-phone-frame .p3-father-notice-icon {
        display: block;
        width: 44px;
        height: 44px;
        flex: 0 0 44px;
        object-fit: contain;

transform: translateY(-2px);

      }

      #phase3-phone-frame .p3-father-notice-content {
        display: flex;
        flex: 1;
        min-width: 0;
        flex-direction: column;
        gap: 2px;
      }

      #phase3-phone-frame .p3-father-notice-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }

      #phase3-phone-frame .p3-father-notice-name {
        font-size: 14px;
        font-weight: 700;
        color: #252830;
      }

      #phase3-phone-frame .p3-father-notice-time {
        font-size: 11px;
        font-weight: 400;
        color: #969ba4;

padding-right: 5px;

      }

      #phase3-phone-frame .p3-father-notice-text {
        font-size: 12px;
        font-weight: 400;
        color: #565c65;
      }

      @keyframes p3NoticeAppear {
        from {
          opacity: 0;
          transform: translateY(-12px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;

    document.head.appendChild(noticeStyle);
  }

  // 이전 알림이 남아 있다면 제거
  frame.querySelector(".p3-father-notice")?.remove();

  const notice = document.createElement("button");
  notice.type = "button";
  notice.className = "p3-father-notice";

  notice.innerHTML = `
    <img
      class="p3-father-notice-icon"
      src="images/phone_messages.png"
      alt=""
    >

    <span class="p3-father-notice-content">
      <span class="p3-father-notice-top">
        <span class="p3-father-notice-name">아버지</span>
        <span class="p3-father-notice-time">지금</span>
      </span>

      <span class="p3-father-notice-text">
        메시지가 도착했습니다.
      </span>
    </span>
  `;

  frame.appendChild(notice);

  // 알림 클릭 시 아버지 대화방 열기
  notice.addEventListener("click", () => {
    notice.remove();
    renderChat();
  });

  // 4초 후 자동으로 사라짐
  setTimeout(() => {
    notice.remove();
  }, 4000);
}



  function p3StartFatherMessages() {

    // 모든 문자가 도착하면 종료
    if (
      p3FatherLiveTimes.length >=
      P3_FATHER_LIVE_MESSAGES.length
    ) {
      overlay
        ?.querySelector("#p3-father-typing")
        ?.remove();

      return;
    }

    // 다음 문자가 오기 전 입력 중 표시
    p3ShowFatherTyping();

    // 중복 타이머 방지
    if (p3FatherMessageTimer !== null) return;

    p3FatherMessageTimer = setTimeout(() => {

      p3FatherMessageTimer = null;

      const messageIndex = p3FatherLiveTimes.length;

      if (messageIndex >= P3_FATHER_LIVE_MESSAGES.length) {
        return;
      }

      // 실제 문자 수신 시간 기록
      const messageTime = now();
      p3FatherLiveTimes.push(messageTime);

      const chat = overlay?.querySelector("#p3-father-chat");

      if (chat) {

        // 과거 기록을 읽는 중인지 확인
        const shouldFollow = p3IsNearBottom(chat);

        // 입력 중 표시 제거
        chat.querySelector("#p3-father-typing")?.remove();

        // 새 문자 추가
        chat.insertAdjacentHTML(
          "beforeend",
          p3MessageHTML({
            side: "received",
            time: messageTime,
            text: P3_FATHER_LIVE_MESSAGES[messageIndex]
          })
        );

        // 최신 문자를 보고 있을 때만 자동 스크롤
        if (shouldFollow) {
          chat.scrollTop = chat.scrollHeight;
        }
      }


// 메시지 목록에 있다면 아버지의 마지막 문자 갱신
const fatherRow = overlay?.querySelector(
  '.p3-list-row[data-p3-action="chat"]'
);

if (fatherRow) {
  const preview = fatherRow.querySelector(".p3-list-preview");
  const time = fatherRow.querySelector(".p3-list-time");

  if (preview) {
    preview.textContent = P3_FATHER_LIVE_MESSAGES[messageIndex];
  }

  if (time) {
    time.textContent = messageTime;
  }

  // 새 문자 수신 후 목록 최신순 정렬
  p3SortListByLatest();
}


      // 아버지 대화방을 직접 보고 있는지 확인
      const isFatherChatOpen = Boolean(
        overlay?.querySelector(
          "#phase3-phone-screen #p3-father-chat"
        )
      );

      if (isFatherChatOpen) {
        // 대화방 확인 중에는 기존 알림도 제거
        overlay?.querySelector(
          ".p3-father-notice"
        )?.remove();
      } else {
        // 다른 화면에서는 기존 문자 팝업 표시
        p3ShowFatherNotification();
      }


      // 다음 문자 대기 또는 종료
      p3StartFatherMessages();

      // 다음 입력 중 말풍선까지 보여주기
      if (chat?.isConnected && p3IsNearBottom(chat)) {
        chat.scrollTop = chat.scrollHeight;
      }

    }, P3_FATHER_MESSAGE_DELAY);
  }

  /* ========================================
     첫 진입 화면: 아버지 문자 대화방
  ======================================== */

  function renderChat() {

    // 첫 문자: XP 화면에 표시된 알림 메시지
    if (p3FatherLiveTimes.length === 0) {
      p3FatherLiveTimes.push(sms?.time || now());
    }

    // 현재까지 도착한 실시간 문자
    const liveMessagesHTML = p3FatherLiveTimes
      .map((time, index) => {
        return p3MessageHTML({
          side: "received",
          time: time,
          text: P3_FATHER_LIVE_MESSAGES[index]
        });
      })
      .join("");

    overlay.querySelector("#phase3-phone-screen").innerHTML = `
      <header class="p3-head">

        <button
          class="p3-back"
          type="button"
          data-p3-action="list"
          aria-label="메시지 목록으로"
        >‹</button>

        <div class="p3-head-text">
  <div class="p3-head-name">아버지</div>
</div>

        
<div class="p3-head-actions" aria-hidden="true">

  <!-- 전화 아이콘 -->
  
<span class="p3-head-icon phone">
  <svg viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="1.8"
       stroke-linecap="round" stroke-linejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.89.68 2.78a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.32 1.82.55 2.78.68A2 2 0 0 1 22 16.92z"/>
  </svg>
</span>


  <!-- 검색 아이콘 -->
  <span class="p3-head-icon search">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="7.5"/>
      <path d="m16.5 16.5 4.5 4.5"/>
    </svg>
  </span>

  <!-- 더보기 아이콘 -->
  <span class="p3-head-icon more">
    <svg viewBox="0 0 24 24" fill="currentColor">
      <circle cx="12" cy="5" r="1.7"/>
      <circle cx="12" cy="12" r="1.7"/>
      <circle cx="12" cy="19" r="1.7"/>
    </svg>
  </span>

</div>


      </header>

      <main class="p3-chat" id="p3-father-chat">

        ${p3HistoryHTML()}

        ${p3DateHTML("2018년 8월 18일 토요일")}

        ${liveMessagesHTML}

      </main>

      <div class="p3-compose">
        <span class="p3-plus" aria-hidden="true">＋</span>
        <div class="p3-compose-placeholder">메시지 입력</div>
        <span class="p3-compose-smile" aria-hidden="true">전송</span>
      </div>
    `;

    // 첫 진입 시 가장 최근 문자로 이동
    const chat = overlay.querySelector("#p3-father-chat");

    
requestAnimationFrame(() => {
  if (!chat.isConnected) return;

  chat.scrollTop = chat.scrollHeight;

  requestAnimationFrame(() => {
    if (chat.isConnected) {
      chat.scrollTop = chat.scrollHeight;
    }
  });
});


    // 나머지 실시간 문자 수신 시작
    p3StartFatherMessages();
  }


  /* ========================================
     Phase 3 - 추가 문자 대화방 데이터
  ======================================== */

  /* 히땅 키우기 게임 결제 문자 */
  function p3PaymentText(dateTime) {
    return [
      "[Web발신]",
      "",
      "[플레이캐시]",
      "",
      "캐시 충전이 완료되었습니다.",
      "",
      "게임명 : 히땅키우기",
      "아이템명 : 히땅 특전 코스튬 가챠 10회",
      "충전금액 : 50,000원",
      "결제수단 : 휴대폰 소액결제",
      "결제일시 : " + dateTime
    ].join("\n");
  }

  /* 아이디 찾기 인증번호 문자 */
  function p3AuthText(code) {
    return [
      "[Web발신]",
      "",
      "아이디 찾기 본인확인 인증번호 (" + code + ")",
      "",
      "타인 노출 절대 금지"
    ].join("\n");
  }

  const P3_EXTRA_THREADS = [


/* 발신자표시제한 - 익명의 협박 문자 */
{
  id: "unknown-threat",
  name: "발신자표시제한",
  listTime: "8월 17일",
  preview: "네가 이소희 죽였다는 사실을 알고 있어",
  messages: [
    {
      date: "2018년 8월 9일 목요일",
      time: "오후 8:05",
      text: "네가 소희를 죽인 범인이다"
    },
    {
      date: "2018년 8월 9일 목요일",
      time: "오후 9:18",
      text: "네가 소희를 죽인 범인이다"
    },
    {
      date: "2018년 8월 9일 목요일",
      time: "오후 11:49",
      text: "네가 소희를 죽인 범인이다"
    },
    {
      date: "2018년 8월 10일 금요일",
      time: "오후 10:41",
      text: "소희는 너 때문에 죽었다"
    },
    {
      date: "2018년 8월 13일 월요일",
      time: "오후 8:16",
      text: "네가 이소희한테 한 짓 알고 있어"
    },
    {
      date: "2018년 8월 17일 금요일",
      time: "오후 5:30",
      text: "네가 이소희 죽였다는 사실을 알고 있어"
    }
  ]
},


    /* 1. 한결은행 */
    {
      id: "bank",
      name: "한결은행",
      listTime: "8월 17일",
      preview: "(광고) 한결 더드림 적금! 우대금리 혜택 안내",
      messages: [
        {
          date: "2018년 8월 17일 금요일",
          time: "오후 6:31",
          text: [
            "(광고) 한결은행",
            "",
            "고객님, 아직도 목돈 마련을 미루고 계신가요?",
            "",
            "매월 부담 없는 금액으로 시작하는 한결 더드림 적금!",
            "",
            "지금 가입하시면 우대조건 충족 시 최고 연 2.7%(세전)의 금리 혜택을 받으실 수 있습니다.",
            "",
            "월 1만원부터 자유롭게 납입 가능!",
            "",
            "한결은행 인터넷뱅킹 및 가까운 영업점에서 만나보세요.",
            "",
            "※ 우대금리 및 가입 조건은 상품 안내를 참고해 주세요.",
            "",
            "무료수신거부 : 고객센터"
          ].join("\n")
        }
      ]
    },

    /* 2. 한빛택배 */
    {
      id: "delivery",
      name: "한빛택배",
      listTime: "8월 2일",
      preview: "[Web발신] [한빛택배 배송완료 안내]",
      messages: [
        

{
  date: "2018년 6월 11일 월요일",
  time: "오후 4:18",
  text: [
    "[Web발신]",
    "",
    "[한빛택배 배송완료 안내]",
    "",
    "안녕하세요. 한빛택배입니다.",
            "",
            "고객님의 소중한 상품이 배송 완료되었습니다.",
            "",
    "배송일자 : 2018.06.11",
    "배송장소 : 현관 앞",
    "",
    "항상 한빛택배를 이용해 주셔서 감사합니다."
  ].join("\n")
},
{
  date: "2018년 7월 6일 금요일",
  time: "오후 12:44",
  text: [
    "[Web발신]",
    "",
    "[한빛택배 배송완료 안내]",
    "",
    "안녕하세요. 한빛택배입니다.",
            "",
            "고객님의 소중한 상품이 배송 완료되었습니다.",
            "",
    "배송일자 : 2018.07.06",
    "배송장소 : 현관 앞",
    "",
    "항상 한빛택배를 이용해 주셔서 감사합니다."
  ].join("\n")
},
{
  date: "2018년 8월 1일 수요일",
  time: "오후 6:09",
  text: [
    "[Web발신]",
    "",
    "[한빛택배 배송완료 안내]",
    "",
    "안녕하세요. 한빛택배입니다.",
    "",
    "고객님의 소중한 상품이 배송 완료되었습니다.",
    "",
    "배송일자 : 2018.08.01",
    "배송장소 : 현관 앞",
    "",
    "항상 한빛택배를 이용해 주셔서 감사합니다."
  ].join("\n")
},


        {
          date: "2018년 8월 2일 목요일",
          time: "오후 5:42",
          text: [
            "[Web발신]",
            "",
            "[한빛택배 배송완료 안내]",
            "",
            "안녕하세요. 한빛택배입니다.",
            "",
            "고객님의 소중한 상품이 배송 완료되었습니다.",
            "",
            "배송일자 : 2018.08.02",
            "배송장소 : 현관 앞",
            "",
            "항상 한빛택배를 이용해 주셔서 감사합니다."
          ].join("\n")
        }
      ]
    },

    /* 3. 안심손해보험 */
    {
      id: "insurance",
      name: "안심손해보험",
      listTime: "8월 14일",
      preview: "자동차 사고 보상처리 현황 안내",
      messages: [
        {
          date: "2018년 7월 20일 금요일",
          time: "오전 10:18",
          text: [
            "[안심손해보험] 자동차보험 약관 일부 개정 안내",
            "",
            "안녕하세요. 안심손해보험입니다.",
            "",
            "2018년 8월 1일부터 자동차보험 약관 중 사고 접수 및 보상 관련 안내 절차가 일부 변경됩니다.",
            "",
            "주요 변경사항",
            "",
            "- 사고 접수 시 추가 확인서류 안내 절차 변경",
            "- 보상처리 진행상황 안내 방식 개선",
            "",
            "기존 계약의 보험료 및 보장내용에는 변동이 없습니다.",
            "",
            "자세한 사항은 당사 홈페이지 또는 고객센터를 통해 확인하실 수 있습니다.",
            "",
            "감사합니다."
          ].join("\n")
        },
        {
          date: "2018년 8월 14일 화요일",
          time: "오후 1:26",
          text: [
            "[안심손해보험] 자동차 사고접수 및 보상처리 안내",
            "",
            "고객님께서 접수하신 자동차 사고에 대한 보상처리 현황을 안내드립니다.",
            "",
           "사고접수번호 : AS-180808-0267",
"사고발생일 : 2018.08.09",
"사고접수일 : 2018.08.09",
"접수유형 : 자동차 대인·대물 사고",
            "담당부서 : 자동차보상팀",
            "처리상태 : 사고 조사 및 보상 심사 진행 중",
            "",
            "사고 경위 및 피해사항 확인에 따라 추가 서류 제출을 요청드릴 수 있습니다.",
            "",
            "보험금 지급 및 보상 범위는 사고 조사 완료 후 확정됩니다.",
            "",
            "문의사항은 안심손해보험 자동차보상팀으로 연락 바랍니다."
          ].join("\n")
        }
      ]
    },

    /* 4. LGT */
    {
      id: "lgt",
      name: "LGT",
      listTime: "8월 13일",
      preview: "(광고) 인터넷+휴대폰 결합 특별 할인 혜택",
      messages: [
        {
          date: "2018년 8월 13일 월요일",
          time: "오전 10:24",
          text: [
            "(광고) LGT 고객님께 드리는 특별한 혜택!",
            "",
            "인터넷 신규 가입을 고민하고 계신가요?",
            "",
            "지금 LGT 인터넷과 휴대폰을 함께 이용하시면 매월 통신요금 할인은 물론, 신규 가입 고객 대상 현금 사은 혜택까지!",
            "",
            "★ 인터넷 + 휴대폰 결합 시 월 최대 11,000원 할인",
            "",
            "★ 신규 인터넷 가입 시 최대 30만원 상당의 사은 혜택",
            "",
            "★ 사용 중인 휴대폰 번호 그대로 결합 가능!",
            "",
            "고객님의 이용 요금제와 가입 조건에 따라 혜택이 달라질 수 있습니다.",
            "",
            "자세한 가입 상담은 LGT 고객센터에서 확인하세요.",
            "",
            "무료수신거부 : 고객센터"
          ].join("\n")
        }
      ]
    },

    /* 5. 플레이캐시 - 히땅키우기 */
    {
      id: "playcash",
      name: "플레이캐시",
      listTime: "8월 4일",
      preview: "캐시 충전이 완료되었습니다.",
      messages: [
        {
          date: "2018년 6월 25일 월요일",
          time: "오후 11:08",
          text: p3PaymentText("2018.06.25 23:08")
        },
        {
          date: "2018년 7월 2일 월요일",
          time: "오전 1:42",
          text: p3PaymentText("2018.07.02 01:42")
        },
        {
          date: "2018년 7월 21일 토요일",
          time: "오후 10:36",
          text: p3PaymentText("2018.07.21 22:36")
        },
        {
          date: "2018년 8월 2일 목요일",
          time: "오후 11:54",
          text: p3PaymentText("2018.08.02 23:54")
        },
        
        {
          date: "2018년 8월 4일 토요일",
          time: "오후 11:47",
          text: p3PaymentText("2018.08.04 23:47")
        }

      ]
    },

    /* 6. 본인확인 - 아이디 찾기 */
    {
      id: "verification",
      name: "본인확인",
      listTime: "8월 2일",
      preview: "아이디 찾기 본인확인 인증번호 (482193)",
      messages: [

{
  date: "2018년 5월 7일 월요일",
  time: "오전 12:26",
  text: p3AuthText("056731")
},
{
  date: "2018년 5월 24일 목요일",
  time: "오후 9:14",
  text: p3AuthText("841209")
},
{
  date: "2018년 6월 9일 토요일",
  time: "오전 2:07",
  text: p3AuthText("395174")
},

        {
          date: "2018년 6월 23일 토요일",
          time: "오전 1:17",
          text: p3AuthText("719406")
        },
        {
          date: "2018년 7월 12일 목요일",
          time: "오후 11:03",
          text: p3AuthText("083251")
        },
        {
          date: "2018년 7월 30일 월요일",
          time: "오전 2:46",
          text: p3AuthText("563820")
        },
        
        {
          date: "2018년 8월 2일 목요일",
          time: "오전 2:13",
          text: p3AuthText("482193")
        }

      ]
    },

    /* 7. 미드나잇샵 - 광고 문자 */
    {
      id: "midnight",
      name: "미드나잇샵",
      listTime: "8월 6일",
      preview: "(광고) 회원님만을 위한 비밀 할인!",
      messages: [
        {
          date: "2018년 8월 6일 월요일",
          time: "오후 6:35",
          text: [
            "(광고) 미드나잇샵",
            "",
            "회원님만을 위한 비밀 할인!",
            "",
            "성인용품 전 품목 최대 40% 할인 이벤트 진행 중♥",
            "",
            "전 상품 비밀 포장 및 배송!",
            "",
            "지금 방문하셔서 특별한 혜택을 확인하세요.",
            "",
            "무료수신거부 : 고객센터"
          ].join("\n")
        }
      ]
    },

    /* 8. 국제발신 - 해외 스팸 */
    {
      id: "international",
      name: "국제발신",
      listTime: "7월 31일",
      preview: "Hello, 안녕하세요. 저는 영국에 살고 있습니다.",
      messages: [
        {
          date: "2018년 7월 31일 화요일",
          time: "오후 4:22",
          text: [
            "[국제발신]",
            "",
            "Hello, 안녕하세요.",
            "",
            "저는 영국 런던에서 살고 있는 한국인 여성입니다.",
            "",
            "우연히 당신의 연락처를 알게 되었습니다.",
            "",
            "저는 지금 해외에서 혼자 생활하고 있어서 한국인 친구를 찾고 있습니다.",
            "",
            "좋은 인연이 될 수 있다고 생각합니다.",
            "",
            "괜찮으시면 답장 부탁드립니다. 기다리고 있겠습니다."
          ].join("\n")
        }
      ]
    }

  ];


  /* ========================================
     본인확인 문자에만 [Web발신] 표시
  ======================================== */

  P3_EXTRA_THREADS.forEach(thread => {
    // 본인확인 문자는 [Web발신] 유지
    if (thread.id === "verification") return;

    // 그 외 문자에서는 [Web발신] 제거
    thread.messages.forEach(message => {
      message.text = message.text.replace(/^\[Web발신\]\s*/, "");
    });
  });


  /* ========================================
     추가 문자 목록 한 줄 생성
  ======================================== */

  function p3ExtraListHTML() {
    
return [...P3_EXTRA_THREADS]
  .sort((a, b) => (a.id === "bank" ? -1 : b.id === "bank" ? 1 : 0))
  .map(thread => `

      <button
        class="p3-list-row"
        type="button"
        data-p3-action="other-chat"
        data-p3-thread="${thread.id}"
      >
        <span class="p3-list-contact-icon" aria-hidden="true">
          <svg viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="11" r="5" fill="#AEB5BF"/>
            <path
              d="M5 26c0-6 4.7-9.5 11-9.5S27 20 27 26"
              fill="#AEB5BF"
            />
          </svg>
        </span>

        <span class="p3-list-text">
          <span class="p3-list-name">
            ${p3EscapeText(thread.name)}
          </span>
          <span class="p3-list-preview">
            

${p3EscapeText((thread.messages[thread.messages.length - 1]?.text || "").replace(/\s+/g, " ").trim())}


          </span>
        </span>

        <span class="p3-list-time">
          ${p3EscapeText(thread.listTime)}
        </span>
      </button>
    `).join("");
  }

  /* ========================================
     추가 문자 대화방 열기
  ======================================== */

  function renderOtherChat(threadId) {
    const thread = P3_EXTRA_THREADS.find(
      item => item.id === threadId
    );

    if (!thread) return;

    let previousDate = "";

    const messagesHTML = thread.messages.map(message => {
      let dateHTML = "";

      if (message.date !== previousDate) {
        dateHTML = p3DateHTML(message.date);
        previousDate = message.date;
      }

      return dateHTML + p3MessageHTML({
        side: "received",
        time: message.time,
        text: message.text
      });
    }).join("");

    overlay.querySelector("#phase3-phone-screen").innerHTML = `
      <header class="p3-head">

        <button
          class="p3-back"
          type="button"
          data-p3-action="list"
          aria-label="메시지 목록으로"
        >‹</button>

        <div class="p3-head-text">
          <div class="p3-head-name">
            ${p3EscapeText(thread.name)}
          </div>
        </div>

        <div class="p3-head-actions" aria-hidden="true">

          <!-- 전화 -->
          <span class="p3-head-icon phone">
            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="1.8"
                 stroke-linecap="round"
                 stroke-linejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.89.68 2.78a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.32 1.82.55 2.78.68A2 2 0 0 1 22 16.92z"/>
            </svg>
          </span>

          <!-- 검색 -->
          <span class="p3-head-icon search">
            <svg viewBox="0 0 24 24"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="2"
                 stroke-linecap="round"
                 stroke-linejoin="round">
              <circle cx="11" cy="11" r="7.5"/>
              <path d="m16.5 16.5 4.5 4.5"/>
            </svg>
          </span>

          <!-- 더보기 -->
          <span class="p3-head-icon more">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="5" r="1.7"/>
              <circle cx="12" cy="12" r="1.7"/>
              <circle cx="12" cy="19" r="1.7"/>
            </svg>
          </span>

        </div>
      </header>

      <main class="p3-chat" id="p3-other-chat">
        ${messagesHTML}
      </main>

      <div class="p3-compose">
        <span class="p3-plus" aria-hidden="true">＋</span>
        <div class="p3-compose-placeholder">메시지 입력</div>
        <span class="p3-compose-smile" aria-hidden="true">전송</span>
      </div>
    `;

        // 대화방 진입 시 가장 최근 문자부터 표시
    const chat = overlay.querySelector("#p3-other-chat");

    requestAnimationFrame(() => {
      if (chat.isConnected) {
        chat.scrollTop = chat.scrollHeight;
      }
    });

    /* 발신자표시제한 대화방 진입 이벤트 */
    if (threadId === "unknown-threat") {
      document.dispatchEvent(
        new Event("game:phase3-unknown-threat-chat-opened")
      );
    }
  }



/* ========================================
   Phase 3 최종 이벤트 : 발신자표시제한 새 문자
======================================== */

const P3_UNKNOWN_FINAL_TEXT = "평생 괴로워해";
const P3_UNKNOWN_FINAL_DATE = "2018년 8월 18일 토요일";

document.addEventListener(
  "game:phase3-unknown-threat-final-sms",
  () => {
    const thread = P3_EXTRA_THREADS.find(
      item => item.id === "unknown-threat"
    );

    if (!thread || thread.messages.some(
      item => item.p3FinalEvent
    )) return;

    /* 실제 문자 수신 기록에 새 메시지 추가 */
    const arrivalTime = now();

    thread.messages.push({
      date: P3_UNKNOWN_FINAL_DATE,
      time: arrivalTime,
      text: P3_UNKNOWN_FINAL_TEXT,
      p3FinalEvent: true
    });

    thread.listTime = "지금";

    const screen = overlay?.querySelector(
      "#phase3-phone-screen"
    );

    const frame = overlay?.querySelector(
      "#phase3-phone-frame"
    );

    if (!screen || !frame) return;

    /* 현재 화면 및 복원된 화면의 새 문자 동기화 */
    function syncFinalUnknownSMS() {
      const chat = screen.querySelector("#p3-other-chat");

      const sender = screen.querySelector(
        ".p3-head-name"
      )?.textContent.trim();

      if (chat && sender === "발신자표시제한") {
        const alreadyVisible = [
          ...chat.querySelectorAll(".p3-bubble-received")
        ].some(bubble =>
          bubble.textContent.trim() === P3_UNKNOWN_FINAL_TEXT
        );

        if (!alreadyVisible) {
          const dates = chat.querySelectorAll(
            ":scope > .p3-chat-date"
          );

          const lastDate = dates[
            dates.length - 1
          ]?.textContent.trim();

          chat.insertAdjacentHTML(
            "beforeend",
            (
              lastDate === P3_UNKNOWN_FINAL_DATE
                ? ""
                : p3DateHTML(P3_UNKNOWN_FINAL_DATE)
            ) +
            p3MessageHTML({
              side: "received",
              time: arrivalTime,
              text: P3_UNKNOWN_FINAL_TEXT
            })
          );

          /* 새 문자 도착 시 최신 메시지 표시 */
          chat.scrollTop = chat.scrollHeight;
        }
      }

      /* 문자 목록의 미리보기와 시간 갱신 */
      const row = screen.querySelector(
        '[data-p3-thread="unknown-threat"]'
      );

      if (row) {
        const preview = row.querySelector(
          ".p3-list-preview"
        );

        const time = row.querySelector(
          ".p3-list-time"
        );

        
const latestText =
  thread.messages[thread.messages.length - 1]?.text
  || P3_UNKNOWN_FINAL_TEXT;

if (preview && preview.textContent !== latestText) {
  preview.textContent = latestText;
}


        if (time && time.textContent !== "지금") {
          time.textContent = "지금";
        }

        /* 새 문자를 받은 대화방을 목록 맨 위로 */
        const list = screen.querySelector(
          ".p3-list-scroll"
        );

        if (list && list.firstElementChild !== row) {
          list.prepend(row);
        }
      }
    }

    /* 다른 앱에 있다가 복원해도 새 문자 유지 */
    const observer = new MutationObserver(
      syncFinalUnknownSMS
    );

    observer.observe(screen, {
      childList: true
    });

    syncFinalUnknownSMS();

    /* 이미 해당 대화방을 보고 있다면 별도 알림 생략 */
    const isThreatChat =
      screen.querySelector("#p3-other-chat") &&
      screen.querySelector(
        ".p3-head-name"
      )?.textContent.trim() === "발신자표시제한";

    if (isThreatChat) return;

    /* 신규 문자 알림 팝업 */
    frame.querySelector(".p3-father-notice")?.remove();

    const notice = document.createElement("button");
    notice.type = "button";
    notice.className = "p3-unknown-new-notice";

    notice.style.cssText = `
      position: absolute;
      top: 37px;
      left: 12px;
      right: 12px;
      z-index: 120;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px;
      border-radius: 18px;
      background: #ffffff;
      color: #252830;
      text-align: left;
      box-shadow: 0 5px 22px rgba(0,0,0,.17);
    `;

    notice.innerHTML = `
      <img
        src="images/phone_messages.png"
        alt=""
        style="width:44px;height:44px;object-fit:contain"
      >
      <span style="
        display:flex;
        flex-direction:column;
        gap:4px;
        min-width:0;
      ">
        <strong style="font-size:14px">
          발신자표시제한
        </strong>
        
<span style="font-size:12px;color:#565c65">메시지가 도착했습니다.</span>

      </span>
    `;

    frame.appendChild(notice);


    /* 아버지 문자 팝업과 동일한 부드러운 등장 애니메이션 */
    notice.animate(
      [
        {
          opacity: 0,
          transform: "translateY(-12px)"
        },
        {
          opacity: 1,
          transform: "translateY(0)"
        }
      ],
      {
        duration: 250,
        easing: "ease-out",
        fill: "both"
      }
    );


    /* 알림을 클릭하면 기존 대화방으로 진입 */
    notice.addEventListener("click", () => {
      notice.remove();

      /* 사용하던 앱의 마지막 화면 저장 처리 */
      overlay?.querySelector(
        '#phase3-phone-nav [data-p3-action="home"]'
      )?.click();

      renderOtherChat("unknown-threat");
    });

    
/* 4초 후 알림 자동 닫기 - 부드러운 퇴장 */
setTimeout(() => {
  if (!notice.isConnected) return;

  const exitAnimation = notice.animate(
    [
      {
        opacity: 1,
        transform: "translateY(0)"
      },
      {
        opacity: 0,
        transform: "translateY(-12px)"
      }
    ],
    {
      duration: 300,
      easing: "ease-in",
      fill: "forwards"
    }
  );

  exitAnimation.finished.then(() => {
    notice.remove();
  }).catch(() => {});

}, 3700);

  }
);


/* ========================================
   Phase 3 최종 이벤트 : 발신자표시제한 두 번째 문자
   첫 번째 문자 확인 5초 후 수신
======================================== */

const P3_UNKNOWN_SECOND_TEXT =
  "그렇지 않으면 내가 널 죽일 거니까";

let p3UnknownSecondSequenceStarted = false;

document.addEventListener(
  "game:phase3-unknown-threat-final-sms",
  () => {
    if (p3UnknownSecondSequenceStarted) return;

    const screen = overlay?.querySelector(
      "#phase3-phone-screen"
    );

    if (!screen) return;

    p3UnknownSecondSequenceStarted = true;

    
    /* 첫 번째 문자 도착 5초 후 두 번째 문자 자동 수신 */
    setTimeout(deliverSecondMessage, 5000);


    /* ========================================
       두 번째 문자 실제 수신
    ======================================== */

    function deliverSecondMessage() {
      const thread = P3_EXTRA_THREADS.find(
        item => item.id === "unknown-threat"
      );

      if (!thread || thread.messages.some(
        item => item.p3FinalSecond
      )) return;

      const arrivalTime = now();

      thread.messages.push({
        date: P3_UNKNOWN_FINAL_DATE,
        time: arrivalTime,
        text: P3_UNKNOWN_SECOND_TEXT,
        p3FinalSecond: true
      });

      thread.preview = P3_UNKNOWN_SECOND_TEXT;
      thread.listTime = "지금";

      const frame = overlay?.querySelector(
        "#phase3-phone-frame"
      );

      if (!frame) return;

      /* 현재 화면과 복원된 화면에 새 문자 반영 */
      function syncSecondMessage() {
        const chat = screen.querySelector("#p3-other-chat");

        const sender = screen.querySelector(
          ".p3-head-name"
        )?.textContent.trim();

        if (chat && sender === "발신자표시제한") {
          const alreadyVisible = [
            ...chat.querySelectorAll(".p3-bubble-received")
          ].some(bubble =>
            bubble.textContent.trim() === P3_UNKNOWN_SECOND_TEXT
          );

          if (!alreadyVisible) {
            const dates = chat.querySelectorAll(
              ":scope > .p3-chat-date"
            );

            const lastDate =
              dates[dates.length - 1]?.textContent.trim();

            chat.insertAdjacentHTML(
              "beforeend",
              (
                lastDate === P3_UNKNOWN_FINAL_DATE
                  ? ""
                  : p3DateHTML(P3_UNKNOWN_FINAL_DATE)
              ) +
              p3MessageHTML({
                side: "received",
                time: arrivalTime,
                text: P3_UNKNOWN_SECOND_TEXT
              })
            );

            requestAnimationFrame(() => {
              if (chat.isConnected) {
                chat.scrollTop = chat.scrollHeight;
              }
            });
          }
        }

        /* 메시지 목록 최신 내용 갱신 */
        const row = screen.querySelector(
          '[data-p3-thread="unknown-threat"]'
        );

        if (row) {
          const preview = row.querySelector(
            ".p3-list-preview"
          );

          const time = row.querySelector(
            ".p3-list-time"
          );

          if (preview) {
            preview.textContent = P3_UNKNOWN_SECOND_TEXT;
          }

          if (time) {
            time.textContent = "지금";
          }

          const list = screen.querySelector(
            ".p3-list-scroll"
          );

          if (list && list.firstElementChild !== row) {
            list.prepend(row);
          }
        }
      }

      new MutationObserver(syncSecondMessage).observe(
        screen,
        { childList: true }
      );

      
      syncSecondMessage();

      /* 독백 005 : 두 번째 문자 수신 완료 알림 */
      document.dispatchEvent(
        new Event(
          "game:phase3-unknown-threat-second-sms-received"
        )
      );

      /* 이미 발신자표시제한 대화방을 보고 있다면 팝업 생략 */

      const isThreatChat =
        screen.querySelector("#p3-other-chat") &&
        screen.querySelector(
          ".p3-head-name"
        )?.textContent.trim() === "발신자표시제한";

      if (isThreatChat) return;

      /* ========================================
         두 번째 문자 도착 알림 팝업
      ======================================== */

      frame.querySelector(
        ".p3-unknown-new-notice"
      )?.remove();

      frame.querySelector(
        ".p3-father-notice"
      )?.remove();

      const notice = document.createElement("button");
      notice.type = "button";
      notice.className = "p3-unknown-new-notice";

      notice.style.cssText = `
        position: absolute;
        top: 37px;
        left: 12px;
        right: 12px;
        z-index: 120;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px;
        border: none;
        border-radius: 18px;
        background: #ffffff;
        color: #252830;
        text-align: left;
        cursor: pointer;
        box-shadow: 0 5px 22px rgba(0,0,0,.17);
      `;

      notice.innerHTML = `
        <img
          src="images/phone_messages.png"
          alt=""
          style="width:44px;height:44px;object-fit:contain"
        >

        <span style="
          display:flex;
          flex-direction:column;
          gap:4px;
          min-width:0;
        ">
          <strong style="font-size:14px">
            발신자표시제한
          </strong>

          <span style="font-size:12px;color:#565c65">
            메시지가 도착했습니다.
          </span>
        </span>
      `;

      frame.appendChild(notice);

      /* 아버지 팝업과 동일한 부드러운 등장 애니메이션 */
      notice.animate(
        [
          { opacity: 0, transform: "translateY(-12px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        {
          duration: 250,
          easing: "ease-out",
          fill: "both"
        }
      );

      /* 알림 클릭 시 기존 발신자표시제한 대화방으로 */
      notice.addEventListener("click", () => {
        notice.remove();

        overlay?.querySelector(
          '#phase3-phone-nav [data-p3-action="home"]'
        )?.click();

        renderOtherChat("unknown-threat");
      });

      /* 4초 후 알림 자동 닫기 */
      setTimeout(() => {
        notice.remove();
      }, 4000);
    }
  }
);





 
  /* ========================================
     뒤로가기: 메시지 목록
  ======================================== */

  let p3SavedListScrollTop = 0;

  // 마지막 문자 날짜와 시간을 정렬용 숫자로 변환
  function p3ListMessageTime(message) {
    if (!message) return 0;

    const date = String(message.date || "").match(
      /(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일/
    );

    const time = String(message.time || "").match(
      /(오전|오후)\s*(\d{1,2}):(\d{2})/
    );

    if (!date) return 0;

    const hour = time
      ? (Number(time[2]) % 12) + (time[1] === "오후" ? 12 : 0)
      : 0;

    return new Date(
      Number(date[1]),
      Number(date[2]) - 1,
      Number(date[3]),
      hour,
      time ? Number(time[3]) : 0
    ).getTime();
  }

  // 각 대화방의 마지막 수신 문자를 기준으로 최신순 정렬
  function p3SortListByLatest() {
    const list = overlay?.querySelector(".p3-list-scroll");
    if (!list) return;

    const fatherTime =
      p3FatherLiveTimes.at(-1) || sms?.time || now();

    const rows = [
      ...list.querySelectorAll(":scope > .p3-list-row")
    ];

    const sorted = rows.map((row, index) => {
      const id = row.dataset.p3Thread;
      let timestamp;

      if (!id) {
        // 아버지: 2018년 8월 18일 문자
        timestamp = p3ListMessageTime({
          date: "2018년 8월 18일 토요일",
          time: fatherTime
        });
      } else {
        const thread = P3_EXTRA_THREADS.find(
          item => item.id === id
        );

        const latestMessage = thread?.messages.at(-1);

        timestamp = thread?.listTime === "지금"
          ? Date.now()
          : p3ListMessageTime(latestMessage);
      }

      return { row, index, timestamp };
    });

    sorted.sort(
      (a, b) =>
        b.timestamp - a.timestamp ||
        a.index - b.index
    );

    sorted.forEach(({ row }, index) => {
      if (list.children[index] !== row) {
        list.insertBefore(
          row,
          list.children[index] || null
        );
      }
    });
  }

  function renderList() {


    // 가장 최근에 도착한 아버지 문자
    const latestIndex = p3FatherLiveTimes.length - 1;

    const latestMessage = latestIndex >= 0
      ? P3_FATHER_LIVE_MESSAGES[latestIndex]
      : (sms?.message || "다 마무리됐다");

    const latestTime = latestIndex >= 0
      ? p3FatherLiveTimes[latestIndex]
      : (sms?.time || now());

    overlay.querySelector("#phase3-phone-screen").innerHTML = `
      <!-- 메시지 목록 상단 -->
      <header class="p3-list-top">

        <button
          class="p3-back"
          type="button"
          data-p3-action="home"
          aria-label="홈 화면으로"
        >‹</button>

        <div class="p3-list-top-title">메시지</div>

      </header>

      <!-- 전체 / 검색 / 더보기 -->
      <div class="p3-list-toolbar">

        <span class="p3-list-all">전체</span>

        <span class="p3-list-tools" aria-hidden="true">

          <!-- 검색 -->
          <svg viewBox="0 0 24 24"
               fill="none"
               stroke="currentColor"
               stroke-width="1.9"
               stroke-linecap="round"
               stroke-linejoin="round">
            <circle cx="11" cy="11" r="7.5"/>
            <path d="m16.5 16.5 4.5 4.5"/>
          </svg>

          <!-- 더보기 -->
          <svg viewBox="0 0 24 24"
               fill="currentColor">
            <circle cx="12" cy="5" r="1.65"/>
            <circle cx="12" cy="12" r="1.65"/>
            <circle cx="12" cy="19" r="1.65"/>
          </svg>

        </span>
      </div>

      <!-- 문자 대화 목록 -->
      <main class="p3-list-scroll">

        <!-- 아버지 -->
        <button
          class="p3-list-row"
          type="button"
          data-p3-action="chat"
        >

        
<!-- 기본 연락처 프로필 -->
<span class="p3-list-contact-icon" aria-hidden="true">
  <svg viewBox="0 0 32 32" fill="none">
    <circle cx="16" cy="11" r="5"
            fill="#AEB5BF"/>
    <path d="M5 26c0-6 4.7-9.5 11-9.5S27 20 27 26"
          fill="#AEB5BF"/>
  </svg>
</span>


          <!-- 이름 / 마지막 문자 -->
          <span class="p3-list-text">
            <span class="p3-list-name">아버지</span>
            <span class="p3-list-preview">${p3EscapeText(latestMessage)}</span>
          </span>

          <!-- 마지막 수신 시각 -->
          <span class="p3-list-time">${p3EscapeText(latestTime)}</span>

       
        </button>

        
        ${p3ExtraListHTML()}

      </main>

    `;

    // 마지막 수신 시각 기준으로 문자 목록 정렬
    const list = overlay.querySelector(".p3-list-scroll");
    p3SortListByLatest();

    // 이전에 보고 있던 스크롤 위치 복원
    list.scrollTop = p3SavedListScrollTop;

    // 목록 스크롤 위치 기억
    list.addEventListener("scroll", () => {
      p3SavedListScrollTop = list.scrollTop;
    }, { passive: true });
  }





  /* ========================================
     임시 홈 화면
  ======================================== */
  function renderHome() {
  overlay.querySelector("#phase3-phone-screen").innerHTML = `
    <div class="p3-home-screen">

      <div class="p3-home-app-grid">

        <!-- doodle스토어 -->
        <button class="p3-home-app" type="button">
          <span class="p3-home-app-icon store" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M12 4.2 19.2 8 12 11.8 4.8 8 12 4.2Z" fill="#ffffff"/>
              <path d="M19.2 8V15.2L12 19 4.8 15.2V8L12 11.8 19.2 8Z" fill="#ffffff" fill-opacity="0.24"/>
              <path d="M12 11.8V19" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="p3-home-app-label">doodle스토어</span>
        </button>

        <!-- 메모장 -->
        <button class="p3-home-app" type="button">
          <span class="p3-home-app-icon notes" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="6" y="4.5" width="12" height="15" rx="2.2" fill="#ffffff"/>
              <path d="M9 9h6M9 12h6M9 15h4.8" stroke="#ff7c57" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="p3-home-app-label">메모장</span>
        </button>

        <!-- 연락처 -->
        <button class="p3-home-app" type="button">
          <span class="p3-home-app-icon contacts" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="9" r="3.2" fill="#ffffff"/>
              <path d="M6.8 18c.9-2.7 3-4.1 5.2-4.1 2.2 0 4.3 1.4 5.2 4.1" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="p3-home-app-label">연락처</span>
        </button>

        <!-- 갤러리 -->
        <button class="p3-home-app" type="button">
          <span class="p3-home-app-icon gallery" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="2.4" fill="#ffffff"/>
              <path d="M12 4.3c1.1 0 1.9 1.1 2.4 2.4.7-.2 1.3-.3 1.9-.3 1.6 0 2.8.9 2.8 2.3 0 .6-.2 1.2-.6 1.9 1.2.5 2.2 1.3 2.2 2.4s-1 1.9-2.2 2.4c.4.7.6 1.3.6 1.9 0 1.4-1.2 2.3-2.8 2.3-.6 0-1.2-.1-1.9-.3-.5 1.3-1.3 2.4-2.4 2.4s-1.9-1.1-2.4-2.4c-.7.2-1.3.3-1.9.3-1.6 0-2.8-.9-2.8-2.3 0-.6.2-1.2.6-1.9C4 14.9 3 14.1 3 13s1-1.9 2.2-2.4c-.4-.7-.6-1.3-.6-1.9 0-1.4 1.2-2.3 2.8-2.3.6 0 1.2.1 1.9.3.5-1.3 1.3-2.4 2.4-2.4Z" stroke="#ffffff" stroke-width="1.2" stroke-linejoin="round"/>
            </svg>
          </span>
          <span class="p3-home-app-label">갤러리</span>
        </button>

        <!-- 음성녹음 -->
        <button class="p3-home-app" type="button">
          <span class="p3-home-app-icon recorder" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="9" y="4.2" width="6" height="10" rx="3" fill="#ffffff"/>
              <path d="M7.2 10.8a4.8 4.8 0 0 0 9.6 0M12 15.7v3.3M9.2 19h5.6" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </span>
          <span class="p3-home-app-label">음성 녹음</span>
        </button>

      </div>

      <div class="p3-home-dock">

        <!-- 통화 -->
        <button class="p3-home-dock-app" type="button">
          <span class="p3-home-dock-icon phone" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 16.5v2.2a1.9 1.9 0 0 1-2.1 1.9 16.8 16.8 0 0 1-7.3-2.6 16.6 16.6 0 0 1-5.2-5.2A16.8 16.8 0 0 1 3.8 5.5 1.9 1.9 0 0 1 5.7 3.4h2.2a1.9 1.9 0 0 1 1.8 1.6c.1.8.3 1.6.6 2.3a1.9 1.9 0 0 1-.4 2l-1 1a13.5 13.5 0 0 0 4.8 4.8l1-1a1.9 1.9 0 0 1 2-.4c.7.3 1.5.5 2.3.6a1.9 1.9 0 0 1 1.6 1.8Z"/>
            </svg>
          </span>
          <span class="p3-home-dock-label">통화</span>
        </button>

        <!-- 메시지 -->
        <button class="p3-home-dock-app" type="button" data-p3-action="list">
          <span class="p3-home-dock-icon messages" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path d="M5.2 6.3h13.6a2.2 2.2 0 0 1 2.2 2.2v6.4a2.2 2.2 0 0 1-2.2 2.2h-7l-4.2 3v-3H5.2A2.2 2.2 0 0 1 3 14.9V8.5a2.2 2.2 0 0 1 2.2-2.2Z" fill="#ffffff"/>
            </svg>
          </span>
          <span class="p3-home-dock-label">메시지</span>
        </button>

        <!-- 인터넷 -->
        <button class="p3-home-dock-app" type="button">
          <span class="p3-home-dock-icon internet" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="7.2"/>
              <path d="M4.8 12h14.4M12 4.8a11.5 11.5 0 0 1 0 14.4M12 4.8a11.5 11.5 0 0 0 0 14.4"/>
            </svg>
          </span>
          <span class="p3-home-dock-label">인터넷</span>
        </button>

        <!-- 설정 -->
        <button class="p3-home-dock-app" type="button">
          <span class="p3-home-dock-icon settings" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3.2"/>
              <path d="M12 3.8v2.1M12 18.1v2.1M20.2 12h-2.1M5.9 12H3.8M17.8 6.2l-1.5 1.5M7.7 16.3l-1.5 1.5M17.8 17.8l-1.5-1.5M7.7 7.7 6.2 6.2"/>
            </svg>
          </span>
          <span class="p3-home-dock-label">설정</span>
        </button>

      </div>

    </div>
  `;
}

  /* ========================================
     휴대폰 실행
  ======================================== */
  function openPhone() {
    if (document.getElementById("phase3-phone-overlay")) return;

    const data = window.phase3SmsData || {};

    sms = {
      
      sender: String(data.sender || "아버지"),
      message: String(data.message || "다 마무리됐다"),

      time: String(data.time || now())
    };

    overlay = document.createElement("div");
    overlay.id = "phase3-phone-overlay";

    overlay.innerHTML = `
      <div
        id="phase3-phone-frame"
        role="dialog"
        aria-modal="true"
        aria-label="휴대폰 메시지"
      >
        <span id="phase3-phone-camera" aria-hidden="true"></span>

       
<div id="phase3-phone-status">

  <!-- 현재 시간 -->
  <span id="p3-status-now"></span>

  <!-- 갤럭시 시스템 상태 아이콘 -->
  <span class="p3-status-icons" aria-hidden="true">

    <!-- 이동통신 수신 신호 -->
    <svg class="p3-status-signal"
         viewBox="0 0 20 20"
         fill="currentColor">
      <rect x="1" y="13" width="3" height="3" rx="0.5"/>
      <rect x="6" y="10" width="3" height="6" rx="0.5"/>
      <rect x="11" y="7" width="3" height="9" rx="0.5"/>
      <rect x="16" y="4" width="3" height="12" rx="0.5"/>
    </svg>

    
<!-- 갤럭시 스타일 Wi-Fi 아이콘 -->
<svg class="p3-status-wifi"
     viewBox="0 0 24 24"
     fill="none"
     stroke="currentColor"
     stroke-width="2"
     stroke-linecap="round"
     stroke-linejoin="round">
  <path d="M2 8.82a15 15 0 0 1 20 0"/>
  <path d="M5 12.86a10 10 0 0 1 14 0"/>
  <path d="M8.5 16.43a5 5 0 0 1 7 0"/>
  <circle cx="12" cy="20" r="1.2"
          fill="currentColor" stroke="none"/>
</svg>


    <!-- 배터리 잔량 -->
    <svg class="p3-status-battery"
         viewBox="0 0 25 16">
      <rect x="1" y="2.5"
            width="20" height="11"
            rx="3"
            fill="none"
            stroke="currentColor"
            stroke-width="1.4"/>
      <rect x="3.4" y="4.8"
            width="14.5" height="6.4"
            rx="1.3"
            fill="currentColor"/>
      <path d="M23 6 V10"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"/>
    </svg>

  </span>
</div>


        <div id="phase3-phone-screen"></div>

        <div id="phase3-phone-nav">
          <button
            type="button"
            data-p3-action="home"
            aria-label="휴대폰 홈 화면"
          >
            <span class="p3-home-bar"></span>
          </button>
        </div>
      </div>
    `;

    /* 휴대폰 내부 화면 이동 */
    overlay.addEventListener("click", event => {
      const control = event.target.closest("[data-p3-action]");
      if (!control) return;

      
if (control.dataset.p3Action === "chat") renderChat();

if (control.dataset.p3Action === "other-chat") {
  renderOtherChat(control.dataset.p3Thread);
}

if (control.dataset.p3Action === "list") renderList();
if (control.dataset.p3Action === "home") renderHome();

    });

    document.body.appendChild(overlay);

    
    /* 갤럭시 상태바: 현재 시간 자동 갱신 */
    const statusClock = overlay.querySelector("#p3-status-now");

    function updateStatusClock() {
      const current = new Date();
      const hours = String(current.getHours()).padStart(2, "0");
      const minutes = String(current.getMinutes()).padStart(2, "0");

      statusClock.textContent = `${hours}:${minutes}`;
    }

    updateStatusClock();

    const statusClockTimer = setInterval(() => {
      if (!statusClock.isConnected) {
        clearInterval(statusClockTimer);
        return;
      }

      updateStatusClock();
    }, 15000);


    
    /* 반드시 문자 대화방부터 시작 */
    renderChat();

    /* ========================================
       홈 화면 복귀 후 누적 문자 동기화
    ======================================== */

    const messageScreen = overlay.querySelector(
      "#phase3-phone-screen"
    );

    function syncRestoredFatherMessages() {
      const lastIndex = p3FatherLiveTimes.length - 1;

      /* 메시지 목록의 최신 문자 미리보기 갱신 */
      const fatherRow = messageScreen.querySelector(
        '.p3-list-row[data-p3-action="chat"]'
      );

      if (fatherRow && lastIndex >= 0) {
        const preview = fatherRow.querySelector(
          ".p3-list-preview"
        );
        const time = fatherRow.querySelector(
          ".p3-list-time"
        );

        if (preview) {
          preview.textContent =
            P3_FATHER_LIVE_MESSAGES[lastIndex];
        }

        if (time) {
          time.textContent = p3FatherLiveTimes[lastIndex];
        }
      }

      /* 아버지 대화방이 아니라면 종료 */
      const chat = messageScreen.querySelector(
        "#p3-father-chat"
      );

      if (!chat || lastIndex < 0) return;

      /* 8월 18일 실시간 문자 영역 찾기 */
      const dates = chat.querySelectorAll(
        ":scope > .p3-chat-date"
      );

      const todayDate = dates[dates.length - 1];

      if (
        !todayDate ||
        !todayDate.textContent.includes("2018년 8월 18일")
      ) return;

      /* 현재 화면에 표시된 문자 개수 */
      let displayedCount = 0;

      for (
        let node = todayDate.nextElementSibling;
        node;
        node = node.nextElementSibling
      ) {
        if (node.matches(".p3-msg-group.received")) {
          displayedCount++;
        }
      }

      /* 새로 도착한 문자가 없다면 기존 화면 유지 */
      
if (displayedCount >= p3FatherLiveTimes.length) {
  p3StartFatherMessages();
  return;
}


      /* 오래된 입력 중 표시 제거 */
      chat.querySelector("#p3-father-typing")?.remove();

      /* 홈 화면에 있던 동안 도착한 문자만 추가 */
      for (
        let i = displayedCount;
        i < p3FatherLiveTimes.length;
        i++
      ) {
        chat.insertAdjacentHTML(
          "beforeend",
          p3MessageHTML({
            side: "received",
            time: p3FatherLiveTimes[i],
            text: P3_FATHER_LIVE_MESSAGES[i]
          })
        );
      }


/* 누적 문자 표시 후 다음 문자 입력 중 상태 복원 */
p3StartFatherMessages();


      /* 새 문자가 있을 때만 최신 위치로 이동 */
      requestAnimationFrame(() => {
        if (!chat.isConnected) return;

        chat.scrollTop = chat.scrollHeight;

        requestAnimationFrame(() => {
          if (chat.isConnected) {
            chat.scrollTop = chat.scrollHeight;
          }
        });
      });
    }

    /* 저장된 메시지 화면이 복원되는 순간 감지 */
    const messageRestoreObserver = new MutationObserver(
      syncRestoredFatherMessages
    );

    messageRestoreObserver.observe(messageScreen, {
      childList: true
    });
  }


  /* 기존 문자 팝업에서 호출하는 연결 함수 */
  window.openPhase3Phone = openPhone;

})();
