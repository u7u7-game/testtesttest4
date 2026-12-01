
(() => {
  "use strict";

  if (window.p3SecretFriendAppReady) return;
  window.p3SecretFriendAppReady = true;

  const LOAD_DURATION = 1800;
  let openingId = 0;

  /* ========================================
     비밀친구 앱 디자인
  ======================================== */

  const style = document.createElement("style");
  style.id = "p3-secretfriend-app-style";

  style.textContent = `
    /* 앱 실행 중 휴대폰 배경 */
    #phase3-phone-frame.p3-sf-running,
    #phase3-phone-frame.p3-sf-running #phase3-phone-screen,
    #phase3-phone-frame.p3-sf-running #phase3-phone-status,
    #phase3-phone-frame.p3-sf-running #phase3-phone-nav {
      background: #100d19 !important;
      color: #f7f3ff !important;
    }

    #phase3-phone-frame.p3-sf-running .p3-status-icons {
      color: #f7f3ff !important;
    }

    #phase3-phone-frame.p3-sf-running .p3-home-bar {
      background: #f7f3ff !important;
    }

    /* 비밀친구 앱 전체 화면 */
    #phase3-phone-screen .p3-sf-app {
      position: relative;
      width: 100%;
      height: 100%;
      min-height: 0;
      background: radial-gradient(
        circle at 50% 43%,
        #21172e 0%,
        #100d19 70%
      );
      color: #f7f3ff;
      font-family: "Malgun Gothic", sans-serif;
      overflow: hidden;
    }

    /* 중앙 로딩 화면 */
    #phase3-phone-screen .p3-sf-splash {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      transform: translateY(-14px);
    }

    /* 보라색 가면 아이콘 */
    #phase3-phone-screen .p3-sf-logo {
      display: block;
      width: 108px;
      height: 108px;
      object-fit: contain;
      margin-bottom: 12px;
    }


/* 로딩 문구와 퍼센트의 위치 고정 */
#phase3-phone-screen .p3-sf-status {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}


    /* 로딩 중 / 로딩 완료 */
    #phase3-phone-screen .p3-sf-loading {
      font-size: 15px;
      font-weight: 500;
      line-height: 1.5;
      letter-spacing: -0.2px;
      white-space: nowrap;
      text-align: center;
    }

    /* 로딩 퍼센트 */
    #phase3-phone-screen .p3-sf-percent {
      margin-top: 4px;
      font-size: 14px;
      font-weight: 500;
      color: #c5b6da;
      font-variant-numeric: tabular-nums;
    }

   
/* 자동 로그인 팝업 - 로딩 퍼센트 아래에 독립 표시 */
#phase3-phone-screen .p3-sf-login-popup {
  position: absolute !important;
  z-index: 2;
  top: calc(100% + 14px);
  left: 50%;
  width: 260px;
  max-width: calc(100% - 36px);
  margin: 0;
  padding: 14px 12px;
  border: 1px solid #5c4c72;
  border-radius: 11px;
  background: #292235;
  color: #ffffff;
  text-align: center;
  font-size: 15px;
  font-weight: 500;
  box-shadow: 0 12px 30px rgba(0,0,0,0.35);
  animation: p3-sf-popup-in 0.35s ease-out both;
}




    
@keyframes p3-sf-popup-in {
  from {
    opacity: 0;
    transform: translate(-50%, 8px);
  }

  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

  `;

  document.head.appendChild(style);

  /* ========================================
   비밀친구 메인 UI 추가 스타일
======================================== */
style.textContent += `


/* 비밀친구 메인 화면에서 상태바 검은색 적용 */
#phase3-phone-frame.p3-sf-running:has(.p3-sf-main) #phase3-phone-status {
  background: #000000 !important;
}


/* 비밀친구 메인 화면의 하단 배경 검은색 */
#phase3-phone-frame.p3-sf-running:has(.p3-sf-main),
#phase3-phone-frame.p3-sf-running:has(.p3-sf-main) #phase3-phone-screen,
#phase3-phone-frame.p3-sf-running:has(.p3-sf-main) #phase3-phone-nav {
  background: #000000 !important;
}




  /* 비밀친구 메인 화면 */
  #phase3-phone-screen .p3-sf-main {
    width: 100%;
    height: 100%;
    background: #000;
    color: #d8d8d8;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    font-family: "Malgun Gothic", sans-serif;
  }

  /* 상단 1차 메뉴 */
  #phase3-phone-screen .p3-sf-topmenu {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    background: linear-gradient(#303030, #161616);
    border-bottom: 1px solid #3c3c3c;
  }

  #phase3-phone-screen .p3-sf-topmenu-btn {

display: flex;
align-items: center;
justify-content: center;

    appearance: none;
    border: 0;
    background: transparent;
    color: #d4d4d4;
    font-size: 13px;
    font-weight: 600;
    padding: 12px 4px 10px;
    border-right: 1px solid #2a2a2a;
    cursor: default;
  }

  #phase3-phone-screen .p3-sf-topmenu-btn:last-child {
    border-right: 0;
  }



    /* 목록 영역 */
  #phase3-phone-screen .p3-sf-list {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    background: #000000;
  }

  /* 비밀친구 목록 및 채팅방 공통 스크롤 */
  #phase3-phone-screen .p3-sf-list,
  #phase3-phone-screen .p3-sf-chat-messages {
    scrollbar-width: thin;
    scrollbar-color: #797979 transparent;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }

  /* 얇은 스마트폰형 스크롤바 */
  #phase3-phone-screen .p3-sf-list::-webkit-scrollbar,
  #phase3-phone-screen .p3-sf-chat-messages::-webkit-scrollbar {
    width: 4px !important;
    height: 0 !important;
    background: transparent !important;
  }

  /* 스크롤바 배경 투명 */
  #phase3-phone-screen .p3-sf-list::-webkit-scrollbar-track,
  #phase3-phone-screen .p3-sf-chat-messages::-webkit-scrollbar-track {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
  }

  /* 둥근 회색 스크롤 손잡이 */
  #phase3-phone-screen .p3-sf-list::-webkit-scrollbar-thumb,
  #phase3-phone-screen .p3-sf-chat-messages::-webkit-scrollbar-thumb {
    background: #797979 !important;
    border-radius: 999px !important;
    border: none !important;
    box-shadow: none !important;
  }

  /* 기존 PC 스타일 스크롤 화살표 제거 */
  #phase3-phone-screen .p3-sf-list::-webkit-scrollbar-button,
  #phase3-phone-screen .p3-sf-chat-messages::-webkit-scrollbar-button {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
  }

  
#phase3-phone-screen .p3-sf-item {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  padding: 13px 14px;
  border-bottom: 1px solid #111;
  min-height: 67px;
}

#phase3-phone-screen .p3-sf-item-left {
  min-width: 0;
  flex: 1;
  transform: translateY(2px);
}

#phase3-phone-screen .p3-sf-item-name {
  color: #efefef;
  font-size: 16px !important;
  font-weight: 700;
  line-height: 1.3;
  margin-bottom: 0px;
}

#phase3-phone-screen .p3-sf-item-preview {
  color: #8d8d8d;
  font-size: 14px !important;
  line-height: 1.45 !important;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

#phase3-phone-screen .p3-sf-item-time {
  flex: 0 0 auto;
  color: #6d6d6d;
  font-size: 13px !important;
  line-height: 1;
  padding-top: 2px;
  margin-left: auto;
  white-space: nowrap;
}

`;



/* ========================================
   비밀친구 채팅 목록 디자인 보완
======================================== */
style.textContent += `

  /* 상단 메뉴 글씨 크기 */
  #phase3-phone-screen .p3-sf-topmenu-btn {
    font-size: 15px !important;
  }

  /* 현재 활성화된 채팅 메뉴 */
  #phase3-phone-screen .p3-sf-topmenu-btn.is-active {
    background: #dedede !important;
    color: #111111 !important;
    border-bottom: 3px solid #ffffff !important;
  }

  /* 익명회원 기본 사람 아이콘 */
  #phase3-phone-screen .p3-sf-item::before {
    content: "";
    display: block;
    width: 42px;
    height: 42px;
    flex: 0 0 42px;
    border-radius: 50%;
    background-color: #292929;
    background-image:
      radial-gradient(
        circle at 50% 34%,
        #aaaaaa 0 6px,
        transparent 6.5px
      ),
      radial-gradient(
        ellipse 13px 10px at 50% 80%,
        #aaaaaa 0 12px,
        transparent 12.5px
      );
    background-repeat: no-repeat;
  }

`;



/* ========================================
   비밀친구 채팅 내부 화면
======================================== */


/* ========================================
   비밀친구 채팅 내역 데이터
======================================== */
const p3SfChatHistory = [
  {
    id: "chat1",
    nickname: "D",
    date: "2018년 2월 2일",
    messages: [
      { side: "me", text: "안녕", time: "오후 8:41" },
      { side: "me", text: "17살?", time: "오후 8:42" },
      { side: "me", text: "어리네", time: "오후 8:44" },
      { side: "me", text: "용돈 필요해?", time: "오후 8:46" },
      { side: "me", text: "용돈 줄 수 있는데", time: "오후 8:47" }
    ]
  },
  {
    id: "chat2",
    nickname: "탈퇴한 사용자",
    date: "2018년 1월 30일",
    messages: [
      { side: "me", text: "가출했어?", time: "오후 9:12" },
      { side: "me", text: "재워줄까?", time: "오후 9:15" },
      { side: "me", text: "고등학생 맞지?", time: "오후 9:17" }
    ]
  },
  {
    id: "chat3",
    nickname: "탈퇴한 사용자",
    date: "2018년 1월 26일",
    messages: [
      { side: "me", text: "귀엽게 생겼다", time: "오후 10:08" },
      { side: "me", text: "엄청 어리게 생겼네", time: "오후 10:10" },
      { side: "me", text: "사진 좀 보내줘", time: "오후 10:11" },
      { side: "me", text: "오프 가능해?", time: "오후 10:14" }
    ]
  },
  {
    id: "chat4",
    nickname: "zZ",
    date: "2018년 1월 23일",
    messages: [
      { side: "me", text: "왜 가출 했어", time: "오후 8:31" },
      { side: "me", text: "재워 줄게", time: "오후 8:33" },
      { side: "me", text: "배 안 고파?", time: "오후 8:35" },
      { side: "other", text: "ㅋㅋㅋ집에 있기 싫어서 나왔어요", time: "오후 8:36" },
      { side: "other", text: "재워줄 수 있어요?", time: "오후 8:38" },
      { side: "me", text: "맛있는 것도 사줄게", time: "오후 8:40" },
      { side: "me", text: "사진 보내줘", time: "오후 8:42" },
      { side: "me", text: "학생 맞지?", time: "오후 8:43" }
    ]
  },
  {
    id: "chat5",
    nickname: "ㅇㅇ",
    date: "2018년 1월 21일",
    messages: [
      { side: "me", text: "교복 잘 어울린다", time: "오후 9:04" },
      { side: "me", text: "오프 해봤어?", time: "오후 9:05" },
      { side: "other", text: "몇 번 해봤어요", time: "오후 9:07" },
      { side: "other", text: "형 사진 없어요?", time: "오후 9:08" },
      { side: "me", text: "실제로 만나면 되지ㅎ", time: "오후 9:10" },
      { side: "me", text: "만날래?", time: "오후 9:12" }
    ]
  }
];


/* 채팅방별 대화 내용 - 현재 실행 중에만 유지 */
const p3SfConversations = new Map();

/* 채팅방 디자인 */
style.textContent += `
  #phase3-phone-frame.p3-sf-running:has(.p3-sf-chat-screen),
  #phase3-phone-frame.p3-sf-running:has(.p3-sf-chat-screen) #phase3-phone-status,
  #phase3-phone-frame.p3-sf-running:has(.p3-sf-chat-screen) #phase3-phone-nav {
    background: #000000 !important;
  }

  #phase3-phone-screen .p3-sf-chat-screen {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    min-height: 0;
    background: #000000;
    color: #ffffff;
    font-family: "Malgun Gothic", sans-serif;
  }

  
#phase3-phone-screen .p3-sf-chat-header {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 2px;
  height: 44px;
  min-height: 44px;
  flex: 0 0 44px;
  padding: 0 10px;
  box-sizing: border-box;
  background: #141414;
  border-bottom: 1px solid #333333;
}

  
#phase3-phone-screen .p3-sf-chat-back {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  flex: 0 0 26px;
  padding: 0;
  border: none;
  background: transparent;
  color: #ffffff;
  font-size: 30px;
  font-weight: 300;
  line-height: 1;
  transform: translateY(-6px);
  cursor: pointer;
}


  #phase3-phone-screen .p3-sf-chat-name {
    font-size: 17px;
    font-weight: 600;
  }

  #phase3-phone-screen .p3-sf-chat-messages {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 14px;
    
padding: 16px 15px 22px;

    background: #000000;
  }

  #phase3-phone-screen .p3-sf-chat-row {
    display: flex;
    width: 100%;
  }

  #phase3-phone-screen .p3-sf-chat-row.other {
    justify-content: flex-start;
  }

  #phase3-phone-screen .p3-sf-chat-row.me {
    justify-content: flex-end;
  }

  #phase3-phone-screen .p3-sf-chat-bubble {
    max-width: 78%;
    padding: 11px 14px;
    color: #ffffff;
    font-size: 16px !important;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: keep-all;
  }

  /* 상대방이 보낸 메시지 */
  #phase3-phone-screen .p3-sf-chat-row.other .p3-sf-chat-bubble {
    background: #303138;
    border-radius: 5px 17px 17px 17px;
  }

  /* 내가 보낸 메시지 */
  #phase3-phone-screen .p3-sf-chat-row.me .p3-sf-chat-bubble {
    background: #76539c;
    border-radius: 17px 5px 17px 17px;
  }

  /* 하단 메시지 입력 영역 */
  #phase3-phone-screen .p3-sf-chat-compose {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 12px;
    background: #141414;
    border-top: 1px solid #303030;
  }


/* 탈퇴한 사용자 - 메시지 전송 불가 안내 */
#phase3-phone-screen .p3-sf-chat-unavailable {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 42px;
  color: #999999;
  font-size: 14px;
  text-align: center;
}


  #phase3-phone-screen .p3-sf-chat-input {

opacity: 1 !important;
pointer-events: none;

    flex: 1;
    min-width: 0;
    padding: 11px 12px;
    border: 1px solid #393939;
    border-radius: 19px;
    background: #242424;
    color: #ffffff;
    font-size: 14px;
    outline: none;

height: 38px !important;
min-height: 38px !important;
box-sizing: border-box;

  }

  #phase3-phone-screen .p3-sf-chat-send {
    flex-shrink: 0;
    padding: 10px 13px;
    border: none;
    border-radius: 16px;
    background: #76539c;
    color: #ffffff;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
  }

  /* 채팅 목록을 클릭할 수 있도록 */
  #phase3-phone-screen .p3-sf-main .p3-sf-item {
    cursor: pointer;
  }
`;


/* ========================================
   비밀친구 채팅 날짜 및 시간 디자인
======================================== */
style.textContent += `

  /* 날짜 구분선 */
  #phase3-phone-screen .p3-sf-chat-date {
    align-self: center;
    margin: 4px 0 10px;
    color: #aaaaaa;
    font-size: 13px !important;
    text-align: center;
  }

  /* 말풍선과 시간 가로 정렬 */
  #phase3-phone-screen .p3-sf-chat-row {
    align-items: flex-end;
    gap: 6px;
  }

  /* 메시지 전송 시간 */
  #phase3-phone-screen .p3-sf-chat-time {
    flex-shrink: 0;
    margin-bottom: 2px;
    color: #929292;
    font-size: 13px !important;
    white-space: nowrap;
  }

  /* 시간 표시 공간 확보 */
  #phase3-phone-screen .p3-sf-chat-bubble {
    max-width: calc(78% - 45px);
  }

`;



/* ========================================
   비밀친구 채팅방 상단 정렬
   PC 기존 설정 유지 / 스마트폰 전용 보정
======================================== */

style.textContent += `

  /* 기존 채팅 상대방 이름 숨기기 */
  #phase3-phone-screen .p3-sf-chat-name {
    display: none;
  }

  /* 스마트폰 세로 전용 */
  @media (orientation: portrait) {

    html[data-device-type="phone"]
    #phase3-phone-screen .p3-sf-chat-header {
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
    #phase3-phone-screen .p3-sf-chat-back {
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

    /* 채팅 제목 */
    html[data-device-type="phone"]
    #phase3-phone-screen .p3-sf-chat-title {
      position: static !important;

      display: block !important;
      flex: 0 1 auto !important;

      min-width: 0 !important;

      margin: 0 !important;
      padding: 0 !important;

      font-size: 18px !important;
      line-height: 1.3 !important;

      text-align: left !important;
      transform: none !important;
    }
  }

`;


/* ========================================
   비밀친구 상단바 높이 및 날짜 간격 통일
======================================== */
style.textContent += `

  /* 채팅 목록의 검색/채팅/즐겨찾기/계정 메뉴바 */
  #phase3-phone-screen .p3-sf-topmenu {
    height: 44px;
    min-height: 44px;
    box-sizing: border-box;
  }

  #phase3-phone-screen .p3-sf-topmenu-btn {
    height: 100%;
    min-height: 0;
    padding: 0 4px !important;
    box-sizing: border-box;
    align-items: center;
    justify-content: center;
  }


  /* 상단에 표시되는 채팅 제목 */
  #phase3-phone-screen .p3-sf-chat-title {
    color: #ffffff;
    font-size: 16px;
    font-weight: 600;
    line-height: 1.3;
  }

  /* 맨 처음 나오는 날짜의 위쪽 여백 제거 */
  #phase3-phone-screen .p3-sf-chat-messages > .p3-sf-chat-date:first-child {
    margin-top: 0px;
  }

`;



/* 채팅방 열기 */
function renderSecretFriendChat(screen, name) {
  if (!screen) return;

/* 채팅방 ID로 구분: 닉네임이 같아도 다른 채팅방으로 처리 */
const chat = p3SfChatHistory.find(item => item.id === name);
if (!chat) return;

if (!p3SfConversations.has(name)) {
  p3SfConversations.set(name, chat.messages.map(message => ({
    ...message,
    date: message.date || chat.date
  })));
}


  screen.innerHTML = `
   
<div class="p3-sf-chat-screen" data-p3-sf-chat-id="${name}">


      <div class="p3-sf-chat-header">
        <button class="p3-sf-chat-back" type="button" aria-label="뒤로가기">‹</button>
        <div class="p3-sf-chat-name"></div>

<div class="p3-sf-chat-title">채팅</div>

      </div>

      <div class="p3-sf-chat-messages"></div>

      
<div class="p3-sf-chat-compose">
  ${chat.nickname === "탈퇴한 사용자"
    ? '<div class="p3-sf-chat-unavailable">탈퇴한 사용자입니다.</div>'
    : `
      <input
        class="p3-sf-chat-input"
        type="text"
        placeholder="메시지를 입력하세요"
        disabled
        tabindex="-1"
      >
      <button class="p3-sf-chat-send" type="button" disabled>전송</button>
    `
  }
</div>


    </div>
  `;

  
screen.querySelector(".p3-sf-chat-name").textContent = chat.nickname;


  const messageArea = screen.querySelector(".p3-sf-chat-messages");
  const messages = p3SfConversations.get(name);

  
let lastDate = null;

messages.forEach((message) => {

  /* 날짜가 바뀌면 날짜 표시 */
  if (message.date && message.date !== lastDate) {
    const dateDivider = document.createElement("div");
    dateDivider.className = "p3-sf-chat-date";
    dateDivider.textContent = message.date;

    messageArea.appendChild(dateDivider);
    lastDate = message.date;
  }

  const row = document.createElement("div");
  row.className = `p3-sf-chat-row ${message.side}`;

  const bubble = document.createElement("div");
  bubble.className = "p3-sf-chat-bubble";
  bubble.textContent = message.text;

  const time = document.createElement("span");
  time.className = "p3-sf-chat-time";
  time.textContent = message.time || "";

  /* 내가 보낸 메시지: 시간 → 말풍선 */
  if (message.side === "me") {
    row.appendChild(time);
    row.appendChild(bubble);
  } else {
    /* 상대방 메시지: 말풍선 → 시간 */
    row.appendChild(bubble);
    row.appendChild(time);
  }

  messageArea.appendChild(row);
});


  
  messageArea.scrollTop = messageArea.scrollHeight;

  /* 현재 채팅방을 복원용으로 기억 */
  p3SfSavedView = {
    html: screen.innerHTML,
    scrollTop: messageArea.scrollTop,
    draft: ""
  };
}


/* 채팅 목록 클릭 / 돌아가기 / 전송 */
document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const screen = document.getElementById("phase3-phone-screen");
  if (!screen) return;

  if (event.target.closest(".p3-sf-chat-back")) {
    renderSecretFriendMain(screen);
    return;
  }

  const item = event.target.closest(".p3-sf-main .p3-sf-item");
  if (!item || !screen.contains(item)) return;

  
const name = item.dataset.p3SfChatId;

  if (!name) return;

  renderSecretFriendChat(screen, name);
});



/* ========================================
   비밀친구 메인 화면
======================================== */


function renderSecretFriendMain(screen) {
  if (!screen) return;

  screen.innerHTML = `
    <div class="p3-sf-main">
      <div class="p3-sf-topmenu">
        <button class="p3-sf-topmenu-btn" type="button">검색</button>
        <button class="p3-sf-topmenu-btn is-active" type="button">채팅</button>
        <button class="p3-sf-topmenu-btn" type="button">즐겨찾기</button>
        <button class="p3-sf-topmenu-btn" type="button">계정</button>
      </div>
      <div class="p3-sf-list"></div>
    </div>
  `;

  const list = screen.querySelector(".p3-sf-list");

  p3SfChatHistory.forEach(chat => {
    const messages = p3SfConversations.get(chat.id) || chat.messages;
    const last = messages[messages.length - 1];

    const item = document.createElement("div");
    item.className = "p3-sf-item";
    item.dataset.p3SfChatId = chat.id;

    item.innerHTML = `
      <div class="p3-sf-item-left">
        <div class="p3-sf-item-name"></div>
        <div class="p3-sf-item-preview"></div>
      </div>
      <div class="p3-sf-item-time"></div>
    `;

    item.querySelector(".p3-sf-item-name").textContent = chat.nickname;
    item.querySelector(".p3-sf-item-preview").textContent = last.text;
    item.querySelector(".p3-sf-item-time").textContent = last.time;

    
    list.appendChild(item);
  });

  /* 현재 채팅 목록을 복원용으로 기억 */
  p3SfSavedView = {
    html: screen.innerHTML,
    scrollTop: list.scrollTop,
    draft: ""
  };
}



/* ========================================
   비밀친구 마지막 화면 기억
======================================== */

let p3SfSavedView = null;

/* 홈 버튼을 누르기 직전 화면 저장 */
document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  const homeButton = event.target.closest(
    '#phase3-phone-nav [data-p3-action="home"]'
  );

  if (!homeButton) return;

  const screen = document.getElementById("phase3-phone-screen");
  if (!screen) return;

  /* 비밀친구 메인 또는 채팅방에서만 저장 */
  const currentView = screen.querySelector(
    ".p3-sf-main, .p3-sf-chat-screen"
  );

  if (!currentView) return;

  const scrollArea = screen.querySelector(
    ".p3-sf-list, .p3-sf-chat-messages"
  );

  const input = screen.querySelector(".p3-sf-chat-input");

  p3SfSavedView = {
    html: screen.innerHTML,
    scrollTop: scrollArea ? scrollArea.scrollTop : 0,
    draft: input ? input.value : ""
  };

}, true);


  /* ========================================
     비밀친구 앱 실행
  ======================================== */

  
function openSecretFriend(sourceIcon) {
  if (!window.p3SecretFriendInstalled) return;

  const screen = document.getElementById("phase3-phone-screen");
  const frame = document.getElementById("phase3-phone-frame");

  if (!screen || !frame || !sourceIcon) return;

  const currentId = ++openingId;

  /* 클릭한 앱 아이콘의 위치 저장 */
  const icon = sourceIcon.querySelector(".p3-home-app-icon");
  const iconRect = (icon || sourceIcon).getBoundingClientRect();
  const screenRect = screen.getBoundingClientRect();

  const startX = iconRect.left - screenRect.left;
  const startY = iconRect.top - screenRect.top;
  const scaleX = iconRect.width / screenRect.width;
  const scaleY = iconRect.height / screenRect.height;

  frame.classList.add("p3-sf-running");


/* ========================================
   이전 실행 화면이 있다면 그대로 복원
======================================== */
if (p3SfSavedView) {

  screen.innerHTML = p3SfSavedView.html;

  const restoredView = screen.querySelector(
    ".p3-sf-main, .p3-sf-chat-screen"
  );

  /* 다시 앱을 열 때도 확대 애니메이션 유지 */
  if (restoredView) {
    restoredView.style.transformOrigin = "top left";

    restoredView.animate(
      [
        {
          transform: `translate(${startX}px, ${startY}px) scale(${scaleX}, ${scaleY})`,
          borderRadius: "22px",
          opacity: 0.9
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
  }

  /* 이전 스크롤 위치 복원 */
  const scrollArea = screen.querySelector(
    ".p3-sf-list, .p3-sf-chat-messages"
  );

  if (scrollArea) {
    scrollArea.scrollTop = p3SfSavedView.scrollTop;
  }

  /* 작성 중이던 메시지 복원 */
  const input = screen.querySelector(".p3-sf-chat-input");

  if (input) {
    input.value = p3SfSavedView.draft;
  }

  /* 로딩 화면은 다시 실행하지 않음 */
  return;
}


  /* 비밀친구 실행 화면 */
  screen.innerHTML = `
    <div class="p3-sf-app">
      <div class="p3-sf-splash">

        <img
          class="p3-sf-logo"
          src="images/secret_friend.png"
          alt="비밀친구"
          draggable="false"
        >

        <div class="p3-sf-status">
          <div class="p3-sf-loading">
            로딩 중....
          </div>

          <div class="p3-sf-percent">0%</div>
        </div>

      </div>
    </div>
  `;

  const app = screen.querySelector(".p3-sf-app");
  const loadingText = app.querySelector(".p3-sf-loading");
  const percentText = app.querySelector(".p3-sf-percent");
  const status = app.querySelector(".p3-sf-status");

  /* 현재 앱 화면이 아직 실행 중인지 확인 */
  function isCurrent() {
    return currentId === openingId && app.isConnected;
  }

  /* ========================================
     실제 휴대폰처럼 앱 화면 확대
  ======================================== */

  app.style.transformOrigin = "top left";

  app.animate(
    [
      {
        transform: `translate(${startX}px, ${startY}px) scale(${scaleX}, ${scaleY})`,
        borderRadius: "22px",
        opacity: 0.9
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

  /* ========================================
     로딩 진행
  ======================================== */

  function updateProgress(now) {
    if (!isCurrent()) return;

    const elapsed = now - loadingStartTime;

    const percent = Math.min(
      100,
      Math.floor((elapsed / LOAD_DURATION) * 100)
    );

    percentText.textContent = `${percent}%`;

    if (percent < 100) {
      requestAnimationFrame(updateProgress);
      return;
    }

    /* 100% 도달 */
    
setTimeout(() => {
  if (!isCurrent()) return;
  loadingText.textContent = "로딩 완료";
}, 1000);

    percentText.textContent = "100%";

    /* ========================================
       1초 후 자동 로그인 팝업 표시
    ======================================== */

    setTimeout(() => {
      if (!isCurrent()) return;

      const popup = document.createElement("div");
      popup.className = "p3-sf-login-popup";
      popup.textContent = "자동 로그인 되었습니다.";

      /* 팝업만 독립 배치하여 로딩 화면이 밀리지 않게 */
      status.style.position = "relative";

      popup.style.setProperty("position", "absolute", "important");
      popup.style.setProperty("top", "calc(100% + 14px)", "important");
      popup.style.setProperty("left", "50%", "important");
      popup.style.setProperty("transform", "translateX(-50%)", "important");
      popup.style.setProperty("animation", "none", "important");
      popup.style.setProperty("margin", "0", "important");

      status.appendChild(popup);

      popup.animate(
        [
          { opacity: 0, marginTop: "8px" },
          { opacity: 1, marginTop: "0px" }
        ],
        {
          duration: 250,
          easing: "ease-out",
          fill: "both"
        }
      );

      /* ========================================
         팝업 등장 1초 후 실제 앱 메인으로
      ======================================== */

      setTimeout(() => {
        if (!isCurrent()) return;

        renderSecretFriendMain(screen);

        const main = screen.querySelector(".p3-sf-main");

        if (main) {
          main.animate(
            [
              { opacity: 0 },
              { opacity: 1 }
            ],
            {
              duration: 220,
              easing: "ease-out",
              fill: "both"
            }
          );
        }

      }, 1000);

    }, 2000);
  }

  /* 앱 확대 연출 후 로딩 시작 */
  let loadingStartTime = 0;

  setTimeout(() => {
    if (!isCurrent()) return;

    loadingStartTime = performance.now();
    requestAnimationFrame(updateProgress);

  }, 420);
}


  /* ========================================
     홈 화면 아이콘 클릭 연결
  ======================================== */

  document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;

    /* 하단 홈 버튼 클릭 시 앱 종료 */
    if (
      event.target.closest(
        '#phase3-phone-nav [data-p3-action="home"]'
      )
    ) {
      openingId++;

      document.getElementById(
        "phase3-phone-frame"
      )?.classList.remove("p3-sf-running");

      return;
    }

    /* 설치된 비밀친구 아이콘 클릭 */
    const icon = event.target.closest(
      '#phase3-phone-screen .p3-home-app[data-p3-secret-friend]'
    );

    if (!icon) return;

    
openSecretFriend(icon);

  });
})();
