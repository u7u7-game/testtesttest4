
/* ========================================
   Phase 3 - 주인공 독백 관리
======================================== */

(() => {
  "use strict";

  if (window.p3MonologuesReady) return;
  window.p3MonologuesReady = true;

  /* ========================================
     독백 데이터
  ======================================== */

  const monologues = {

    // 독백 001 : 아버지 첫 문자 확인
    "father-sms-entry": ".................",
    // 독백 002 : 통화녹음 스크립트 2개 확인
    "recording-both-read": "머리가 아프다...............",
    // 독백 003 : 비밀친구 채팅방 3개 이상 확인
    "secretfriend-three-chats": ".......................",
    // 독백 004 : 발신자표시제한 맨 위 문자 확인
    "unknown-threat-top-read": ".......아니다, 아니야.............",
    // 독백 005 : 발신자표시제한의 새 문자 2개 모두 수신
    "unknown-threat-two-sms-received": ".........................."


  };

  /* ========================================
     Phase 3 독백 말풍선 표시 위치
  ======================================== */

  const style = document.createElement("style");

  style.textContent = `
    
body:has(#phase3-phone-overlay) #story-bubble {
  z-index: 2147483646 !important;
}

/* Phase 3 빨간색 독백 */
#story-bubble.p3-monologue-red .story-bubble-text {
  color: red !important;
}

  `;

  document.head.appendChild(style);

  /* ========================================
     독백 실행 함수
  ======================================== */

  function triggerPhase3Monologue(eventId) {
    const message = monologues[eventId];

    if (message === undefined) return;

    /* Phase 3 휴대폰이 실행 중일 때만 표시 */
    if (!document.getElementById("phase3-phone-overlay")) {
      return;
    }

    /* 기존 독백 말풍선 재사용 */
    
const bubble = document.getElementById("story-bubble");

/* 독백 001만 빨간색 */

bubble?.classList.toggle(
  "p3-monologue-red",
  


["father-sms-entry", "recording-both-read", "secretfriend-three-chats", "unknown-threat-top-read", "unknown-threat-two-sms-received"].includes(eventId)



);



window.showStoryBubble?.(message, `phase3-${eventId}`);

// 최종 이벤트를 위한 독백 확인 기록
p3CheckFinalSMSClues(eventId);


  }

  /* 다른 파일에서도 호출할 수 있도록 등록 */
  window.triggerPhase3Monologue = triggerPhase3Monologue;


/* ========================================
   독백 002 : 통화녹음 스크립트 2개 확인
======================================== */

const p3CheckedRecordings = new Set();

let p3RecordingMonologueShown = false;
let p3LowerScriptHalfReached = false;



function p3CheckRecordingMonologue(event) {

  if (p3RecordingMonologueShown) return;
  if (!(event.target instanceof Element)) return;

  const button = event.target.closest(
    "#p3-rec-father-button, #p3-rec-father0802-button"
  );

  const screen = document.getElementById("phase3-phone-screen");

  if (!button || !screen?.contains(button)) return;

  /* 스크립트를 펼친 경우에만 확인 기록 */
  if (button.getAttribute("aria-expanded") !== "true") return;

  p3CheckedRecordings.add(button.id);

  
/* 두 통화녹음 스크립트를 모두 확인해야 함 */
if (p3CheckedRecordings.size < 2) return;

/* 아래쪽 스크립트의 절반을 확인해야 함 */
if (!p3LowerScriptHalfReached) return;

p3RecordingMonologueShown = true;


  
triggerPhase3Monologue("recording-both-read");
p3ApplyDistortedText();
}

/* ========================================
   Phase 3 공통 : 기괴한 글자 뒤틀림 애니메이션
======================================== */

function p3ApplyDistortedText() {
  const bubble = document.getElementById("story-bubble");
  const textElement = bubble?.querySelector(".story-bubble-text");

  if (!textElement || bubble.hidden) return;


  /* ========================================
     Phase 2의 기괴한 글자 뒤틀림 재사용
  ======================================== */

  if (!document.getElementById("phase2-silence-wave-style")) {
    const style = document.createElement("style");
    style.id = "phase2-silence-wave-style";

    style.textContent = `
      #story-bubble .phase2-silence-char {
        display: inline-block;
        animation-name: phase2SilenceWave;
        animation-timing-function: steps(1, end);
        animation-iteration-count: infinite;
      }

      @keyframes phase2SilenceWave {
        0%, 100% { transform: translate(0, 0); }
        9% { transform: translate(-1px, 0); }
        19% { transform: translate(1px, -1px); }
        30% { transform: translate(0, -1px); }
        43% { transform: translate(0, 1px); }
        48% { transform: translate(1px, 1px); }
        61% { transform: translate(-1px, 0); }
        74% { transform: translate(1px, 0); }
        87% { transform: translate(-1px, 1px); }
      }

      @media (prefers-reduced-motion: reduce) {
        #story-bubble .phase2-silence-char {
          animation: none;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /* 글자를 하나씩 분리해서 불규칙하게 움직이기 */
  const message = textElement.textContent;
  const fragment = document.createDocumentFragment();

  Array.from(message).forEach((char, index) => {
    const span = document.createElement("span");

    span.className = "phase2-silence-char";
    span.textContent = char;

    span.style.animationDelay =
      `${-(index * 0.137 + (index % 5) * 0.07)}s`;

    span.style.animationDuration =
      `${3.4 + (index % 7) * 0.3}s`;

    fragment.appendChild(span);
  });

 
  textElement.replaceChildren(fragment);
}

/* 통화녹음 스크립트 열람 확인 */
document.addEventListener(
  "click",
  p3CheckRecordingMonologue
);

/* ========================================
   독백 002 : 아래쪽 스크립트 50% 확인
======================================== */

document.addEventListener("scroll", event => {
  if (p3RecordingMonologueShown) return;

  const scrollArea = event.target;

  if (
    !(scrollArea instanceof Element) ||
    !scrollArea.matches(
      "#phase3-phone-screen .p3-rec-scroll"
    )
  ) return;

  /* 8월 2일 통화녹음 스크립트 */
  const panel = document.getElementById(
    "p3-rec-father0802-transcript"
  );

  if (!panel || panel.hidden) return;

  const script = panel.querySelector(".p3-rec-script");
  if (!script) return;

  const scrollRect = scrollArea.getBoundingClientRect();
  const scriptRect = script.getBoundingClientRect();

  /* 스크립트의 중간 지점까지 화면에 나타났는지 */
  const halfwayPoint =
    scriptRect.top + scriptRect.height * 0.5;

  if (scrollRect.bottom < halfwayPoint) return;

  p3LowerScriptHalfReached = true;

  /* 두 스크립트 확인 조건도 만족했는지 검사 */
  const lowerButton = document.getElementById(
    "p3-rec-father0802-button"
  );

  if (lowerButton) {
    p3CheckRecordingMonologue({
      target: lowerButton
    });
  }

}, true);




/* ========================================
   독백 001 : Phase 3 첫 문자 확인
======================================== */


/* 아버지의 세 번째 문자 확인 시 독백 001 실행 */
const p3FatherMessageObserver = new MutationObserver(() => {
  const fatherChat = document.querySelector(
    "#phase3-phone-screen #p3-father-chat"
  );

  if (!fatherChat) return;

  const targetFound = [...fatherChat.querySelectorAll(
    ".p3-bubble-received"
  )].some(bubble => {
    const text = bubble.textContent.replace(/\s+/g, "");
    return text.includes("학교후원기금으로입막음시켰다");
  });

  if (!targetFound) return;

  p3FatherMessageObserver.disconnect();

  triggerPhase3Monologue("father-sms-entry");
});

p3FatherMessageObserver.observe(document.body, {
  childList: true,
  subtree: true
});


/* 독백을 닫으면 빨간색 설정 해제 */
document.querySelector("#story-bubble .story-bubble-close")
  ?.addEventListener("click", () => {
    document.getElementById("story-bubble")
      ?.classList.remove("p3-monologue-red");
  });


/* ========================================
   독백 003 : 비밀친구 채팅방 3개 이상 확인
======================================== */

/* 확인한 채팅방 ID 기록 */
const p3CheckedSecretFriendChats = new Set();
let p3SecretFriendMonologueShown = false;

document.addEventListener("click", event => {
  if (p3SecretFriendMonologueShown) return;
  if (!(event.target instanceof Element)) return;

  /* 비밀친구 채팅 목록의 항목만 감지 */
  const item = event.target.closest(
    ".p3-sf-main .p3-sf-item"
  );

  const screen = document.getElementById(
    "phase3-phone-screen"
  );

  if (!item || !screen?.contains(item)) return;

  /* 채팅방별 고유 ID 사용 */
  const chatId = item.dataset.p3SfChatId;
  if (!chatId) return;

  /* 실제로 해당 채팅방이 열린 뒤 확인 처리 */
  requestAnimationFrame(() => {
    const openedChat = screen.querySelector(
      ".p3-sf-chat-screen"
    );

    if (
      openedChat?.dataset.p3SfChatId !== chatId
    ) return;

    p3CheckedSecretFriendChats.add(chatId);

    /* 서로 다른 채팅방 3개 이상 확인 */
    if (p3CheckedSecretFriendChats.size < 3) return;
    if (p3SecretFriendMonologueShown) return;

    p3SecretFriendMonologueShown = true;

    /* 독백 003 실행 */
    triggerPhase3Monologue("secretfriend-three-chats");

    /* 기존 뒤틀림 애니메이션 적용 */
    p3ApplyDistortedText();
  });

}, true);


/* ========================================
   독백 004 : 발신자표시제한 대화방 진입
======================================== */

let p3UnknownThreatTopRead = false;

document.addEventListener(
  "game:phase3-unknown-threat-chat-opened",
  () => {
    /* 독백은 최초 한 번만 실행 */
    if (p3UnknownThreatTopRead) return;

    const screen = document.getElementById(
      "phase3-phone-screen"
    );

    if (!screen) return;

    /* 발신자표시제한 대화방인지 확인 */
    const chat = screen.querySelector("#p3-other-chat");

    const senderName = screen.querySelector(
      ".p3-head-name"
    )?.textContent.trim();

    if (!chat || senderName !== "발신자표시제한") {
      return;
    }

    p3UnknownThreatTopRead = true;

    /* 기존 독백 004 실행 */
    triggerPhase3Monologue("unknown-threat-top-read");

    /* 기존 기괴한 뒤틀림 애니메이션 유지 */
    p3ApplyDistortedText();
  }
);


/* ========================================
   Phase 3 최종 이벤트
   독백 001~004 모두 확인 시 10초 후 문자 도착
======================================== */

/* 최종 이벤트 필수 독백 */
const p3FinalRequiredMonologues = new Set([
  "father-sms-entry",
  "unknown-threat-top-read",
  "recording-both-read",
  "secretfriend-three-chats"
]);

/* 현재 플레이에서 확인한 독백 */
const p3FinalSeenMonologues = new Set();

let p3FinalSMSTimerStarted = false;

function p3CheckFinalSMSClues(eventId) {
  if (!p3FinalRequiredMonologues.has(eventId)) return;

  /* 같은 독백을 여러 번 확인해도 한 번만 기록 */
  p3FinalSeenMonologues.add(eventId);

  /* 네 가지가 모두 확인되지 않았다면 종료 */
  if (
    p3FinalSeenMonologues.size !==
    p3FinalRequiredMonologues.size
  ) return;

  /* 문자 수신 이벤트 중복 실행 방지 */
  if (p3FinalSMSTimerStarted) return;
  p3FinalSMSTimerStarted = true;

  /* 마지막 조건 충족 10초 후 새로운 문자 수신 */
  setTimeout(() => {
    document.dispatchEvent(
      new Event("game:phase3-unknown-threat-final-sms")
    );
  }, 10000);
}




/* ========================================
   독백 005 : 발신자표시제한 마지막 문자 실제 확인
======================================== */

let p3UnknownFinalMonologueShown = false;
let p3UnknownFinalObserver = null;
let p3UnknownFinalScreen = null;

function p3CheckUnknownFinalMessageRead() {

  if (p3UnknownFinalMonologueShown) return;

  const screen = document.getElementById(
    "phase3-phone-screen"
  );

  if (!screen) return;

  const chat = screen.querySelector("#p3-other-chat");

  const sender = screen.querySelector(
    ".p3-head-name"
  )?.textContent.trim();

  // 발신자표시제한 대화방에 들어와 있어야 함
  if (!chat || sender !== "발신자표시제한") return;

  if (chat.clientHeight === 0) return;

  // 마지막으로 수신한 말풍선 확인
  const receivedBubbles = [
    ...chat.querySelectorAll(".p3-bubble-received")
  ];

  const lastBubble = receivedBubbles.at(-1);

  if (!lastBubble) return;

  // 마지막 문자 내용이 정확히 일치해야 함
  if (
    lastBubble.textContent.trim() !==
    "그렇지 않으면 내가 널 죽일 거니까"
  ) return;

  // 실제 화면에 마지막 문자가 보이는지 확인
  const chatRect = chat.getBoundingClientRect();
  const bubbleRect = lastBubble.getBoundingClientRect();

  const isVisible =
    bubbleRect.top >= chatRect.top - 2 &&
    bubbleRect.bottom <= chatRect.bottom + 2;

  // 대화방 최하단에 도달했는지 확인
  const isAtBottom =
    chat.scrollHeight -
    chat.scrollTop -
    chat.clientHeight <= 12;

  if (!isVisible || !isAtBottom) return;

  // 모든 조건 충족 - 최초 한 번만 진행
  p3UnknownFinalMonologueShown = true;

  p3UnknownFinalObserver?.disconnect();

  p3UnknownFinalScreen?.removeEventListener(
    "scroll",
    p3CheckUnknownFinalMessageRead,
    true
  );

  // 마지막 문자를 확인한 후 독백 005 표시
  triggerPhase3Monologue(
    "unknown-threat-two-sms-received"
  );

  // 기존 빨간색 뒤틀림 애니메이션 유지
  p3ApplyDistortedText();

  // 실제 마지막 문자 확인을 완료했으므로
  // Phase 3 엔딩의 10초 대기 시작
  document.dispatchEvent(
    new Event("game:phase3-ending-monologue-confirmed")
  );
}

// 두 번째 새 문자 수신 후 확인 감지 시작
document.addEventListener(
  "game:phase3-unknown-threat-second-sms-received",
  () => {

    if (p3UnknownFinalMonologueShown) return;

    const screen = document.getElementById(
      "phase3-phone-screen"
    );

    if (!screen) return;

    p3UnknownFinalScreen = screen;

    // 대화방 진입 및 문자 표시 변화 감지
    p3UnknownFinalObserver = new MutationObserver(() => {
      requestAnimationFrame(
        p3CheckUnknownFinalMessageRead
      );
    });

    p3UnknownFinalObserver.observe(screen, {
      childList: true,
      subtree: true
    });

    // 직접 스크롤하여 마지막 문자 확인하는 경우
    screen.addEventListener(
      "scroll",
      p3CheckUnknownFinalMessageRead,
      true
    );

    // 이미 마지막 문자를 보고 있는 경우
    requestAnimationFrame(
      p3CheckUnknownFinalMessageRead
    );
  }
);





})();
