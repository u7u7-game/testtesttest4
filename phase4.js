
/* ========================================
   PHASE 4 - 숨겨진 이벤트
   Doogle 비밀 검색어 → 독백 → unknown 문자
======================================== */

(() => {
  "use strict";

  const SECRET_CODE = "히땅히땅아게루요";

  
const FIRST_WAIT_MS = 2000;
const SECOND_WAIT_MS = 6000;
const MESSAGE_WAIT_MS = 10000;


  let phase4Started = false;

  function isPhase4() {
    return document.documentElement.dataset.gamePhase === "4";
  }

  /* ========================================
     Phase 1 독백 이벤트 중단
  ======================================== */

  const originalShowStoryBubble = window.showStoryBubble;

  if (typeof originalShowStoryBubble === "function") {
    window.showStoryBubble = function(text, eventId = null) {
      if (
        isPhase4() &&
        !String(eventId || "").startsWith("phase4:")
      ) {
        return;
      }

      return originalShowStoryBubble(text, eventId);
    };
  }

  const originalTriggerStoryEvent = window.triggerStoryEvent;

  if (typeof originalTriggerStoryEvent === "function") {
    window.triggerStoryEvent = function(...args) {
      if (isPhase4()) return;

      return originalTriggerStoryEvent(...args);
    };
  }

  /* 기존 Phase 1의 15개 독백 완료 이벤트 차단 */
  document.addEventListener(
    "game:phase1-monologues-complete",
    event => {
      if (isPhase4()) {
        event.stopImmediatePropagation();
      }
    },
    true
  );

  /* ========================================
     Phase 4 전용 독백
  ======================================== */

  /* ========================================
   Phase 4 - 미연시 스타일 하단 자막바
======================================== */


/* ========================================
   Phase 4 - 미연시 스타일 자막바
   엔딩 개발자 메시지 디자인 적용
======================================== */


/* ========================================
   Phase 4 - 미연시 스타일 자막바
======================================== */

let phase4TypingTimer = null;
let phase4OpenTimer = null;
let phase4DialogueVersion = 0;

/* 자막바 숨기기 */
function hidePhase4Dialogue() {
  phase4DialogueVersion++;

  if (phase4TypingTimer !== null) {
    clearInterval(phase4TypingTimer);
    phase4TypingTimer = null;
  }

  if (phase4OpenTimer !== null) {
    clearTimeout(phase4OpenTimer);
    phase4OpenTimer = null;
  }

  const box = document.getElementById(
    "phase4-dialogue-box"
  );

  if (box) {
    box.hidden = true;
    box.classList.remove("phase4-open");
  }
}


/* Phase 4 독백 표시 */
function showPhase4Monologue(message, eventId) {
  if (!isPhase4()) return;

  window.hideStoryBubble?.();



  /* 연속 대사 중에는 기존 자막창을 그대로 유지 */
  const existingBox = document.getElementById(
    "phase4-dialogue-box"
  );

  const keepRoomDialogue = Boolean(
    existingBox &&
    !existingBox.hidden &&
    existingBox.dataset.phase4ScriptReady === "1" &&
    String(eventId).startsWith("room-script-")
  );

  /* 이전 페이지의 타이핑을 완전히 중지 */
  if (keepRoomDialogue) {
    phase4DialogueVersion++;

    if (phase4OpenTimer !== null) {
      clearTimeout(phase4OpenTimer);
      phase4OpenTimer = null;
    }

    if (phase4TypingTimer !== null) {
      clearInterval(phase4TypingTimer);
      phase4TypingTimer = null;
    }
  } else {
    hidePhase4Dialogue();
  }

  const currentVersion = phase4DialogueVersion;



  /* 자막바 디자인 등록 */
  if (!document.getElementById("phase4-dialogue-style")) {
    const style = document.createElement("style");
    style.id = "phase4-dialogue-style";

    style.textContent = `
      #phase4-dialogue-box {
        position: absolute;
        left: 4%;
        right: 4%;
        bottom: 56px;

        width: auto;
        height: 165px;
        box-sizing: border-box;
        z-index: 2147483605;

        border: 3px solid #f0f0f0;
        border-radius: 8px;
        background: rgba(8, 8, 8, 0.9);

        box-shadow:
          inset 0 0 0 2px #333333,
          0 6px 18px rgba(0, 0, 0, 0.45);

        overflow: hidden;

        /* 중앙에서 위아래로 펼쳐짐 */
        transform: scaleY(0.015);
        transform-origin: center center;
        opacity: 0;

        transition:
          transform 850ms cubic-bezier(0.2, 0.7, 0.2, 1),
          opacity 180ms ease;
      }

      #phase4-dialogue-box.phase4-open {
        transform: scaleY(1);
        opacity: 1;
      }

      #phase4-dialogue-box[hidden] {
        display: none !important;
      }

     
#phase4-dialogue-box .phase4-dialogue-text {
  position: absolute;

  top: 25px;
  left: 30px;
  right: 30px;
  bottom: 42px;

  color: #ffffff;

  font-family: "DungGeunMo", "Gulim", sans-serif;
  font-size: 22px;
  font-weight: 400;
  line-height: 1.6;

  text-align: left;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  word-break: keep-all;
  overflow-y: auto;
scrollbar-width: none !important;

  text-shadow: 1px 1px 0 #000000;
}


      /* 독백 닫기 버튼 */
      #phase4-dialogue-box .phase4-dialogue-next {
        position: absolute;
        right: 17px;
        bottom: 10px;

        display: block;
        padding: 3px 9px;

        appearance: none;
        border: none;
        background: transparent;
        box-shadow: none;

        color: #ffffff;

        font-family:
          "DungGeunMo", "Gulim", sans-serif;

        font-size: 17px;
        line-height: 1.2;

        cursor: default;
      }

      #phase4-dialogue-box .phase4-dialogue-next[hidden] {
        display: none !important;
      }

      #phase4-dialogue-box .phase4-dialogue-next:hover {
        color: #c7ccd5;
      }


/* ▶ 화살표 좌우 움직임 */
#phase4-dialogue-box .phase4-dialogue-next:not([hidden]) {
  animation: phase4ArrowMove 1.1s ease-in-out infinite;
}

@keyframes phase4ArrowMove {
  0%, 100% {
    transform: translateX(-5px);
  }

  50% {
    transform: translateX(5px);
  }
}


            /* 기존 좁은 화면 자막 설정 유지 */
      @media (max-width: 600px) {
        #phase4-dialogue-box {
          left: 3%;
          right: 3%;
          height: 150px;
        }

        #phase4-dialogue-box .phase4-dialogue-text {
          top: 20px;
          left: 20px;
          right: 20px;
          font-size: 20px;
        }
      }

      /* ========================================
         스마트폰 세로: 자막 전용 레이아웃
         인물 배치는 방 화면 전용 스타일에서 처리
      ======================================== */

      @media (max-width: 650px) and (orientation: portrait) {

        html[data-device-type="phone"] #phase4-dialogue-box {
          left: 10px;
          right: 10px;
          bottom: max(12px, env(safe-area-inset-bottom, 0px));
          height: clamp(184px, 24dvh, 240px);
        }

        html[data-device-type="phone"]
        #phase4-dialogue-box .phase4-dialogue-text {
          top: 16px;
          left: 14px;
          right: 14px;
          bottom: 44px;

          font-size: clamp(16px, 4.3vw, 19px);
          line-height: 1.58;
        }

        html[data-device-type="phone"]
        #phase4-dialogue-box .phase4-dialogue-next {
          right: 8px;
          bottom: 5px;
          min-width: 44px;
          min-height: 40px;
          touch-action: manipulation;
        }
      }

      /* ========================================
         스마트폰 가로: 기존 인물 구도 유지
         자막 높이 및 가독성 조절
      ======================================== */

      @media (orientation: landscape) and (max-height: 500px) {

        html[data-device-type="phone"] #phase4-dialogue-box {
          left: 3%;
          right: 3%;
          bottom: 12px;
          height: clamp(106px, 36dvh, 145px);
        }

        html[data-device-type="phone"]
        #phase4-dialogue-box .phase4-dialogue-text {
          top: 11px;
          left: 16px;
          right: 16px;
          bottom: 32px;

          font-size: clamp(14px, 2vw, 18px);
          line-height: 1.45;
        }

        html[data-device-type="phone"]
        #phase4-dialogue-box .phase4-dialogue-next {
          right: 8px;
          bottom: 4px;
          min-width: 42px;
          min-height: 32px;
          touch-action: manipulation;
        }
      }
      
            /* ========================================
         Phase 4 - 태블릿 세로 전용 반응형
         PC 및 스마트폰 기존 배치 유지
      ======================================== */

      @media (orientation: portrait) and (min-width: 651px) {

        /* 태블릿 자막바 위치와 높이 */
        html[data-device-type="tablet"] #phase4-dialogue-box {
          left: 3%;
          right: 3%;
          bottom: max(18px, env(safe-area-inset-bottom, 0px));

          height: clamp(174px, 23dvh, 230px);
        }

        /* 자막 글씨 크기와 내부 여백 */
        html[data-device-type="tablet"]
        #phase4-dialogue-box .phase4-dialogue-text {
          top: 20px;
          left: 22px;
          right: 22px;
          bottom: 43px;

          font-size: clamp(19px, 2.35vw, 23px);
          line-height: 1.55;
        }

        /* 다음 대사 버튼 */
        html[data-device-type="tablet"]
        #phase4-dialogue-box .phase4-dialogue-next {
          right: 13px;
          bottom: 8px;

          min-width: 44px;
          min-height: 40px;

          touch-action: manipulation;
        }

        /* ========================================
           태블릿 세로 등장인물 공통 설정
           기존 PC 좌표는 변경하지 않음
        ======================================== */

        html[data-device-type="tablet"]
        #phase4-room-background > img[src$=".png"] {
          top: calc(
            100% - clamp(260px, 36dvh, 430px)
          ) !important;

          max-width: none !important;
          max-height: none !important;

          width: 46vw !important;
          height: auto !important;
        }

        /* 박원빈 - 왼쪽 */
        html[data-device-type="tablet"]
        #phase4-room-background > img[src$="wonbin.png"] {
          left: 16% !important;

          transform:
            translate(-50%, -50%) scale(1.03) !important;
        }

        /* 이소희 - 중앙 왼쪽 */
        html[data-device-type="tablet"]
        #phase4-room-background > img[src$="sohee_(3).png"] {
          left: 39% !important;

          transform:
            translate(-50%, -50%) scale(0.98) !important;
        }

        /* 이찬영 - 중앙 오른쪽 */
        html[data-device-type="tablet"]
        #phase4-room-background > img[src$="anton.png"] {
          left: 63% !important;

          transform:
            translate(-50%, -50%) scale(1.07) !important;
        }

        /* 송은석 - 맨 오른쪽 */
        html[data-device-type="tablet"]
        #phase4-room-background > img[src$="eunseok.png"] {
          left: 86% !important;

          transform:
            translate(-50%, -50%) scale(1.03) !important;
        }

        /* 등장인물 이름표 */
        html[data-device-type="tablet"]
        #phase4-room-background .phase4-sohee-name {
          left: 16px;
          top: -31px;
          font-size: 17px;
        }
      }


    `;

    document.head.appendChild(style);
  }

  /* 자막바 생성 또는 재사용 */
  let box = document.getElementById(
    "phase4-dialogue-box"
  );

  if (!box) {
    box = document.createElement("div");
    box.id = "phase4-dialogue-box";
    box.hidden = true;

    box.innerHTML = `
      <div class="phase4-dialogue-text"></div>
      <button
        type="button"
        class="phase4-dialogue-next"
        aria-label="독백 닫기"
        hidden
      >▶</button>
    `;

    const desktop = document.getElementById("desktop");
    (desktop || document.body).appendChild(box);
  }

  const text = box.querySelector(
    ".phase4-dialogue-text"
  );

  const hint = box.querySelector(
    ".phase4-dialogue-next"
  );

  /* 이전 독백 표시 초기화 */
  text.textContent = "";
  hint.hidden = true;

  
/* 자막창 전체 클릭으로 타이핑 완료 또는 닫기 */
const fullDialogue = String(message);

box.onclick = event => {
  event.stopPropagation();

  /* 아직 타이핑 중이라면 전체 문장 즉시 표시 */
  if (text.textContent !== fullDialogue) {

    if (phase4OpenTimer !== null) {
      clearTimeout(phase4OpenTimer);
      phase4OpenTimer = null;
    }

    if (phase4TypingTimer !== null) {
      clearInterval(phase4TypingTimer);
      phase4TypingTimer = null;
    }

    text.textContent = fullDialogue;
    hint.hidden = false;

    return;
  }

   
  /* 방 안 대본은 창을 닫지 않고 다음 페이지로 진행 */
  if (
    box.dataset.phase4ScriptReady === "1" &&
    typeof box.phase4ShowNextPage === "function"
  ) {
    box.phase4ShowNextPage();
    return;
  }

  /* 기존 독백은 닫기 */
  hidePhase4Dialogue();

  /* 마지막 독백 확인 후 방 전환 */
  if (eventId === "monologue-006") {
    startPhase4RoomTransition();
  }
};



  
  /* 연속 대사에서는 위치와 크기 고정 */
  if (keepRoomDialogue) {
    box.hidden = false;
    box.classList.add("phase4-open");
  } else {
    /* 처음 등장할 때만 세로 확장 애니메이션 */
    box.classList.remove("phase4-open");
    box.hidden = false;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (currentVersion !== phase4DialogueVersion) return;

        box.classList.add("phase4-open");
      });
    });
  }



  /* 자막바 펼침 완료 후 타이핑 시작 */
  phase4OpenTimer = setTimeout(() => {
    if (currentVersion !== phase4DialogueVersion) return;

    phase4OpenTimer = null;

    const characters = Array.from(String(message));
    let index = 0;

    if (characters.length === 0) {
      hint.hidden = false;
      return;
    }

    phase4TypingTimer = setInterval(() => {
      if (
        !box.isConnected ||
        box.hidden ||
        currentVersion !== phase4DialogueVersion
      ) {
        clearInterval(phase4TypingTimer);
        phase4TypingTimer = null;
        return;
      }

      index++;

      text.textContent =
        characters.slice(0, index).join("");

      /* 타이핑 완료 */
      if (index >= characters.length) {
        clearInterval(phase4TypingTimer);
        phase4TypingTimer = null;

        /* ▶ 버튼 표시 */
        hint.hidden = false;
      }

    }, 35);

  
}, keepRoomDialogue ? 0 : 850);

}



  /* ========================================
     Phase 4 - unknown 문자 팝업
  ======================================== */

  function showPhase4Message() {
    if (!isPhase4()) return;

    window.hideStoryBubble?.();

    hidePhase4Dialogue();

    /* 중복 팝업 방지 */
    if (
      document.getElementById(
        "phase3-message-notification"
      )
    ) {
      return;
    }

    /* 기존 Phase 2 → 3 문자 팝업 디자인 재사용 */
    const notice = document.createElement("button");

    notice.type = "button";
    notice.id = "phase3-message-notification";

    notice.setAttribute(
      "aria-label",
      "unknown에게서 온 문자: 선생님"
    );

    notice.style.cursor = "default";

    notice.innerHTML = `
      <span class="phase3-sms-header">
        <span class="phase3-sms-name"></span>
        <span class="phase3-sms-time"></span>
      </span>

      <span class="phase3-sms-main">
        <span class="phase3-sms-copy">
          <span class="phase3-sms-preview"></span>
        </span>

        <span class="phase3-sms-open" aria-hidden="true">
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <rect
              x="3"
              y="3"
              width="18"
              height="18"
              rx="4"
            />

            <path d="M9 15L15 9M10 9h5v5"/>
          </svg>
        </span>
      </span>

      <span class="phase3-sms-actions" aria-hidden="true">
        <span>통화</span>
        <span>읽음으로 표시</span>
        <span>답장</span>
      </span>
    `;

    /* 발신자 */
    notice.querySelector(
      ".phase3-sms-name"
    ).textContent = "unknown";

    /* 현재 시각 */
    notice.querySelector(
      ".phase3-sms-time"
    ).textContent =
      new Date().toLocaleTimeString("ko-KR", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true
      });

    /* 문자 내용 */
    notice.querySelector(
      ".phase3-sms-preview"
    ).textContent = "선생님";

    document.body.appendChild(notice);

    /* 다음 Phase 4 이벤트 연결용 */
    document.dispatchEvent(
      new Event("game:phase4-unknown-sms-arrived")
    );
  }


/* ========================================
   Phase 4 - unknown 연속 문자 이벤트
======================================== */

function phase4Wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/* ========================================
   스마트폰 세로 전용 인물 초상화 2x2 영역
======================================== */

function isPhase4PhonePortrait() {
  return (
    document.documentElement.dataset.deviceType === "phone" &&
    window.matchMedia(
      "(max-width: 650px) and (orientation: portrait)"
    ).matches
  );
}

function phase4EnsureMobileCastGrid(room) {
  if (!room) return null;

  let grid = room.querySelector("#phase4-mobile-cast-grid");
  if (grid) return grid;

  grid = document.createElement("div");
  grid.id = "phase4-mobile-cast-grid";

  grid.innerHTML = `
    <div
      class="phase4-mobile-cast-slot phase4-slot-wonbin"
      data-character="wonbin"
    ></div>

    <div
      class="phase4-mobile-cast-slot phase4-slot-sohee"
      data-character="sohee"
    ></div>

    <div
      class="phase4-mobile-cast-slot phase4-slot-anton"
      data-character="anton"
    ></div>

    <div
      class="phase4-mobile-cast-slot phase4-slot-eunseok"
      data-character="eunseok"
    ></div>
  `;

  room.appendChild(grid);
  return grid;
}

function phase4PlaceCharacter(room, imageNode, characterKey) {
  if (!room || !imageNode) return;

  imageNode.dataset.phase4Character = characterKey;
  imageNode.classList.add("phase4-mobile-cast-image");

  if (!isPhase4PhonePortrait()) {
    room.appendChild(imageNode);
    return;
  }

  const grid = phase4EnsureMobileCastGrid(room);

  const slot = grid?.querySelector(
    `[data-character="${characterKey}"]`
  );

  if (!slot) {
    room.appendChild(imageNode);
    return;
  }

  slot.appendChild(imageNode);
}


/* ========================================
   문자 팝업이 위로 사라지는 애니메이션
======================================== */

function phase4HideMessage(onFinished) {
  const notice = document.getElementById(
    "phase3-message-notification"
  );

  if (!notice) {
    onFinished();
    return;
  }

  /* 위로 올라가면서 서서히 사라짐 */
  const disappearing = notice.animate(
    [
      {
        opacity: 1,
        transform: "translate(-50%, 0)"
      },
      {
        opacity: 0,
        transform: "translate(-50%, -30px)"
      }
    ],
    {
      duration: 380,
      easing: "ease-in",
      fill: "forwards"
    }
  );

  /* 애니메이션이 끝난 뒤 실제 팝업 제거 */
  disappearing.onfinish = () => {
    notice.remove();
    onFinished();
  };
}

/* 새로운 문자 팝업 표시 */
function phase4NextMessage(message) {
  if (!isPhase4()) return;

  /* 이전 문자가 사라진 후 새 문자 등장 */
  phase4HideMessage(() => {
    if (!isPhase4()) return;

    showPhase4Message();

    const notice = document.getElementById(
      "phase3-message-notification"
    );

    if (!notice) return;

    notice.setAttribute(
      "aria-label",
      "unknown에게서 온 문자: " + message
    );

    notice.querySelector(
      ".phase3-sms-name"
    ).textContent = "unknown";

    notice.querySelector(
      ".phase3-sms-preview"
    ).textContent = message;
  });
}

/* 새로운 독백 표시 */
function phase4NextMonologue(message, id) {
  if (!isPhase4()) return;

  /* 문자 팝업이 위로 사라진 후 독백 등장 */
  phase4HideMessage(() => {
    if (!isPhase4()) return;

    showPhase4Monologue(message, id);
  });
}



/* ========================================
   Phase 4 - 소희의 방 화면 전환
======================================== */

let phase4RoomStarted = false;
let phase4DoorAudio = null;

function startPhase4RoomTransition() {
  if (!isPhase4() || phase4RoomStarted) return;

  phase4RoomStarted = true;

  /* 문 여닫는 소리 재생 */
  phase4DoorAudio = new Audio("./sounds/door_2.mp4");
  phase4DoorAudio.volume = 1;

  phase4DoorAudio.play().catch(error => {
    console.warn("Phase 4 문소리 재생 실패:", error);
  });

  /* 새로운 방 배경 화면 */
  const room = document.createElement("div");
  room.id = "phase4-room-background";

  Object.assign(room.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",

    backgroundImage: 'url("./images/background.png")',
    backgroundSize: "cover",
backgroundPosition: "center center",
    backgroundRepeat: "no-repeat",
    backgroundColor: "#000000",

    zIndex: "2147483647",

    opacity: "0",
    transition: "opacity 1800ms ease-in-out",

    pointerEvents: "auto"
  });

  document.body.appendChild(room);

  /* 문소리 시작 후 교차 디졸브 */
  setTimeout(() => {
    if (!isPhase4()) return;

    requestAnimationFrame(() => {
      room.style.opacity = "1";
    });
  }, 350);

  /* 전환 완료 후 기존 컴퓨터 UI 숨기기 */
  room.addEventListener("transitionend", event => {
    if (event.propertyName !== "opacity") return;

    const desktop = document.getElementById("desktop");
    const taskbar = document.getElementById("taskbar");

    if (desktop) {
      desktop.style.setProperty(
        "display", "none", "important"
      );
    }

    if (taskbar) {
      taskbar.style.setProperty(
        "display", "none", "important"
      );
    }

    /* 방 화면만 남김 */
    document.dispatchEvent(
      new Event("game:phase4-room-entered")
    );
  }, { once: true });
}




/* ========================================
   Phase 4 - 소희 등장 / 이름표 대화창
======================================== */

let phase4SoheeSceneStarted = false;
let phase4RoomMusic = null;

/* ========================================
   Phase 4 - 방 안 대본
======================================== */

const phase4RoomScript = [

  { name: null, text: "소희???!!!!!" },

  { name: null, text: "(나는 이 상황이 믿기지 않아 소희의 온몸 곳곳을 만지기 시작했다.)" },

  { name: null, text: "(손끝에 닿는 모든 감각이 선명했다. 내 앞에서 살아 숨 쉬고 있는 이 아이는, 진짜 소희가 맞았다.)" },

  { name: null, text: "(이 모든 건 꿈이었구나...............)" },

  { name: null, text: "(안도의 한숨이 새어 나왔다.)" },

  { name: null, text: "(그럼에도 나는 여전히 이 상황이 믿기지 않아 소희를 마구잡이로 만져댔다.)" },

  { name: null, text: "(나의 손길에 소희는 간지럽다며 듣기 좋은 목소리로 웃었고.....)" },

  { name: null, text: "퍽ㅡ!!!!!!!!!!!!!!" },

  { name: null, text: "(곧이어 가슴팍 위로 느껴지는 통증에 나는 몇 발자국 뒤로 물러서야만 했다.)" },

  { name: null, text: "(크윽............ 마치 돌덩이같이 단단한 손이 거칠게 나의 몸을 밀어낸 탓이었다.)" },

  { event: "wonbin-entrance" },

  { name: "원빈", text: "이 더러운 녀석 감히 어디에 손을 대?" },

  { name: null, text: "..........네 녀석은, 박원빈? 네가 어째서 여기에?" },

  { name: "원빈", text: "말했잖아. 소희가 ‘남자친구’와 같이 왔다고." },

  { name: null, text: "뭣???? 네 녀석이........ 소희의 남자친구???" },

  { name: null, text: "(박원빈은 보란 듯이 소희의 어깨 위로 팔을 둘렀다.)" },

  { name: null, text: "(저, 불량아 녀석이 감히 소희의 남자친구?!?!?!?)" },

  { name: null, text: "(믿기지가 않았다. 나는 분명, 소희가 저 양아치 녀석에 의해 어떠한 협박을 받고 있을 것이라 확신했다.)" },

  { name: null, text: "소희야. 말해보렴. 이 녀석이 정말 네 남자친구란 말이냐??" },

  { name: null, text: "(소희는 얼굴을 붉히며 고개를 끄덕였다.)" },

  { name: null, text: "(박원빈은 입꼬리를 끌어당기며 소희의 어깨를 만지작거리기 시작했다.)" },

  { name: null, text: "(어째서인지, 소희의 얼굴이 더욱 붉어진 것 같기도....)" },

  { name: null, text: "젠자아아아아앙!!!! 어떻게 그게 가능한 것이냐!!!!!" },

  { name: "원빈", text: "네 녀석이 알 필요는 없다. 앞으로는 소희에게 접근하지 마." },

  { name: null, text: "소희야. 장난치는 거지? 이 녀석이 소희 너의 남자친구라는 사실이....... 진짜일 리 없잖아." },

  { name: "???", text: "누가 남자친구예요?" },

  { name: null, text: "(그 순간, 뒤에서는 새로운 목소리가 들려왔다.)" },

  { event: "anton-entrance" },

  { name: "찬영", text: "누가 소희 형의 남자친구예요?" },

  { name: null, text: "(이 녀석은, 이찬영?!??!!?! 분명, 국제예술고등학교에 재학 중인.)" },

  { name: null, text: "(어떻게 이곳을 찾아온 건지, 이찬영은 금세 박원빈과 소희에게 다가와 소희를 제 품 속으로 데려왔다.)" },

  { name: null, text: "(순간, 나를 멸시하던 박원빈의 표정에 미세한 균열이 생겨났다.)" },

  { name: "원빈", text: "아. 딱 알겠네. 네가 이찬영이냐? 무슨 일로 여기까지 왔냐?" },

  { name: null, text: "(이봐. 그 대사는 집주인인 내가 해야 되는 것 아니냐고!!!!!!!!!!)" },

  { name: "찬영", text: "소희 형, 이 사람은 누구예요?" },

  { name: "소희", text: "응 찬영아 원빈이 형이야 나랑 같은 학교에 다니고 있어" },

  { name: "원빈", text: "소희 남자친구다." },

  { name: "찬영", text: "그래요? 소희 형은 나한테 왕자님이라고 했는데." },

  { name: null, text: "(순간적으로 박원빈과 이찬영 사이에 무언가 엄청난 스파크가 튄 것 같은데........)" },

  { name: null, text: "(박원빈과 이찬영 사이에 소희가 껴있는 그림을 보아하니, 내가 외부인이 된 느낌.......)" },

  { name: null, text: "(크흑, 이것은 명백한 패배감이다...........)" },

  { name: "원빈", text: "이소희. 나야 이 새끼야?" },

  { name: "찬영", text: "그렇게 묻는 거 소희 형한테는 부담이 될 수도 있다는 사실 모르죠?" },

  { name: null, text: "(어느새 이찬영은 소희의 허리에 팔을 두르고 있었다.)" },

  { name: null, text: "(듣고 있다 보니, 이찬영이 맞는 말을 하고 있는 것 같기도.........)" },

  { name: null, text: "(어이ㅡ!!!!! 나, 지금, 무슨 생각을 하고 있는 거냐!!! 너도 참전하란 말이다!!!)" },

  { name: null, text: "네 녀석들, 집주인으로서 말하는 건데, 다들 나가줬으면 좋겠는걸. 소희는 나와 놀기 위해 내 집에 온 것이니까." },

  { name: "원빈", text: "이소희. 나 졸업하면 너 데리고 산다고 한 거, 기억나지?" },

  { name: "찬영", text: "형. 우리 미국 같이 놀러 가기로 했잖아요. 맞죠?" },

  { name: "원빈", text: "나야 이 새끼야?" },

  { name: "찬영", text: "소희 형, 저 형 좋아해요." },

  { name: null, text: "(..................철저히 나를 배제한 신경전이 이어진다.)" },

  { name: null, text: "(박원빈과 이찬영의 가운데에 끼어있던 소희는, 제게 시선이 몰리자 전보다도 얼굴을 붉히며 손가락을 꼼지락거리기 시작했다.)" },

  { name: "소희", text: "원빈이 형은 내 남자친구고........" },

  { name: "소희", text: "찬영이는 내 왕자님인데에에........" },

  { name: null, text: "(.......................나는 후보에도 없었나 보군.)" },

  { name: null, text: "(소희의 파격적인 말에, 박원빈과 이찬영의 보이지 않는 신경전은 더욱 거세졌다.)" },

  
  { name: null, text: "(결국 마냥 두고 볼 수 없던 내가 그들을 쫓아내려고 할 때, 뒤에선 또 다른 목소리가 들려왔다.)" },

  { name: "???", text: "보호자도 못 되는 녀석들이 뭐 하러 힘 빼고 있나." },

  { name: null, text: "(..............이 익숙한 목소리는???)" },

  /* ========================================
     은석 등장 이벤트
  ======================================== */

  { event: "eunseok-entrance" },

  { name: "은석", text: "이소희. 요즘 선생님한테 먼저 와서 인사도 안 하고. 이 녀석들 때문이었나?" },

  { name: "소희", text: "선생니이이이이임~." },

  { name: null, text: "(소희는 순식간에 자리에서 벗어나 송 선생에게 뛰어갔다.)" },

  { name: null, text: "(소희를 품에 안고 머리를 쓰다듬는 송 선생의 모습이 꽤나 익숙해 보여, 나는 또다시 패배감을 맛봐야만 했다.)" },

  { name: null, text: "(송 선생........... 송은석 선생.)" },

  { name: null, text: "(파란고등학교의 사회 담당이자, 2학년 3반의 담임을 맡고 있는 자다.)" },

  { name: null, text: "(인정하고 싶진 않지만, 나와는 다르게 큰 키에, 눈에 띄는 얼굴. 그리고....... 유머러스한 성격 때문에 학생들에게 인기가 많았지.)" },

  { name: null, text: "(소희, 너도 송 선생 같은 녀석에게 넘어가 버렸을 줄은............)" },

  { name: "은석", text: "학교 밖에선 내가 뭐라고 부르라 했지?" },

  { name: "소희", text: "은석이 형!" },

  { name: null, text: "(젠자아아앙. 나도 같은 선생인데, 어째서 나를 대하는 것과는 전혀 다른 태도를 보여주는 것이냐!!!!!!!)" },

  { name: "원빈", text: "선생이 학생한테 뭐 하는 거야?" },

  { name: "은석", text: "무슨 문제라도? 난 그저 소희의 보호자 역할을 수행하고 있을 뿐." },

  { name: "원빈", text: "양심에 찔리지도 않아?" },

  { name: "찬영", text: "미국이었으면 선생님은 소아성애자로 낙인찍혀 집 밖으로도 못 나올걸요." },

  { name: "은석", text: "그래서 네 녀석들 중 자력으로 소희를 돌봐줄 수 있는 녀석이 있나?" },

  { name: null, text: "큼, 큼........." },

  { name: null, text: "(나는 은근슬쩍 나의 존재를 피력해 보았으나, 그들은 이미 나를 제외한 신경전을 벌이는 중이었다.)" },

  { name: null, text: "(한참 동안의 침묵이 이어진다.)" },

  { name: null, text: "(그 침묵을 깨고 가장 먼저 소희에게 다가간 박원빈이 소희를 잡아당겨 품 속으로 밀어 넣는다.)" },

  { name: "원빈", text: "가자, 이소희." },

  { name: null, text: "(박원빈의 행동을 제지한 건 이찬영이었다.)" },

  { name: null, text: "(소희의 손을 붙든 이찬영의 손이 눈에 띄게 단단하다.......)" },

  { name: "찬영", text: "저랑 있어요, 소희 형." },

  { name: null, text: "(어째서인지 점점 흥미진진해지는걸..........)" },

  { name: "은석", text: "소희에게는 제대로 된 어른이 필요해." },

  { name: null, text: "(마지막으로 소희의 반대쪽 손을 잡는 건, 송 선생이었다.)" },

  { name: null, text: "(이런 자리에 내가 빠질 순 없겠지, 역시.)" },

  { name: null, text: "(나는 마침내 소희에게 다가가 말했다.)" },

  { name: null, text: "소, 소희야. 선생님이랑 같이 살지 않을래?!" },

  { name: null, text: "(순간적으로 분위기가 가라앉았다.)" },

  { name: null, text: "(목덜미가 서늘하게 아려왔고, 이 서늘한 감각은 필시, 그들이 소희를 두고 신경전을 벌였을 때보다도 더욱 날이 서있는 듯한..............)" },

  { name: "소희", text: "싫어어어..............." },

  { name: null, text: "(소희가 울먹이는 목소리로 말한다.)" },

  { name: null, text: "(그리고, 순식간에 날아온 돌덩이 같은 주먹에 나는 고통과 함께 바닥으로 쓰러졌다.)" },

  { name: null, text: "(그때부터였다. 소희를 제외한 그들에게 둘러싸여 두들겨 맞기 시작한 게........)" },

  { name: null, text: "(점점 흐릿해지는 시야 사이로 소희의 모습이 눈에 들어온다.)" },

  { name: null, text: "(소희는 여전히 울먹거리고 있었다.)" },

  { name: null, text: "(나의 고백이 그렇게 싫었던 걸까??..............)" },

  { name: null, text: "(내가 누군가를 좋아한다는 사실 자체로, 그 사람에겐 상처가 될 수도 있다는 사실을........)" },

  { name: null, text: "(잠시나마 잊고 있었다..........)" },

  { name: null, text: "(온몸 구석구석 고통이 퍼져나간다.)" },

  { name: null, text: "(그렇게 나는, 상실감에 빠져 마침내 의식을 잃고야 말았다.)" },

  { name: null, text: "~ HIDDEN ENDING ~" }


];

/* ========================================
   이름표 관리
======================================== */

function phase4ChangeName(box, name) {
  let tag = box.querySelector(".phase4-sohee-name");

  if (!name) {
    tag?.remove();
    return;
  }

  if (!tag) {
    tag = document.createElement("div");
    tag.className = "phase4-sohee-name";
    box.appendChild(tag);
  }

  tag.textContent = name;
}

/* ========================================
   원빈 등장 연출
   소희는 그대로 유지
   원빈만 왼쪽에서 페이드인
======================================== */

async function phase4ShowWonbin(room, sohee) {
  if (!isPhase4()) return;

  const wonbin = document.createElement("img");

  wonbin.alt = "원빈";
  wonbin.draggable = false;

  Object.assign(wonbin.style, {
    position: "absolute",

    /* 원빈 위치 - 화면 왼쪽 */
    
left: "10%",
top: "55%",
transform: "translate(-50%, -50%) scale(1.2)",

    maxWidth: "42vw",
    maxHeight: "82vh",

    width: "auto",
    height: "auto",
    objectFit: "contain",

    opacity: "0",
    transition: "opacity 1000ms ease-in-out",

    zIndex: "3",
    pointerEvents: "none"
  });

  const imageReady = new Promise(resolve => {
    wonbin.addEventListener(
      "load",
      () => resolve(true),
      { once: true }
    );

    wonbin.addEventListener(
      "error",
      () => resolve(false),
      { once: true }
    );
  });

  wonbin.src = isPhase4PhonePortrait()
  ? "./images/wonbin-mobile-portrait.png"
  : "./images/wonbin.png";

  if (!(await imageReady)) {
    console.warn("원빈 이미지 로드 실패");
    return;
  }

  if (!isPhase4()) return;

  phase4PlaceCharacter(room, wonbin, "wonbin");

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      wonbin.style.opacity = "1";
    });
  });

  await phase4Wait(1000);
  await phase4Wait(2000);
}

/* ========================================
   찬영 등장 연출
   소희보다 약간 오른쪽에 배치
   원빈 등장과 같은 초 구성
======================================== */

async function phase4ShowAnton(room, sohee) {
  if (!isPhase4()) return;

  const anton = document.createElement("img");

  anton.alt = "찬영";
  anton.draggable = false;

  Object.assign(anton.style, {
    position: "absolute",

    /* 찬영 위치 - 소희보다 약간 오른쪽 */
    
left: "62%",
top: "51%",
transform: "translate(-50%, -50%) scale(1.12)",


    maxWidth: "42vw",
    maxHeight: "82vh",

    width: "auto",
    height: "auto",
    objectFit: "contain",

    opacity: "0",
    transition: "opacity 1000ms ease-in-out",

    zIndex: "4",
    pointerEvents: "none"
  });

  const imageReady = new Promise(resolve => {
    anton.addEventListener(
      "load",
      () => resolve(true),
      { once: true }
    );

    anton.addEventListener(
      "error",
      () => resolve(false),
      { once: true }
    );
  });

  anton.src = isPhase4PhonePortrait()
  ? "./images/anton-mobile-portrait.png"
  : "./images/anton.png";

  if (!(await imageReady)) {
    console.warn("찬영 이미지 로드 실패");
    return;
  }

  if (!isPhase4()) return;

  phase4PlaceCharacter(room, anton, "anton");

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      anton.style.opacity = "1";
    });
  });

  /* 원빈 등장과 동일하게 1초 페이드인 + 2초 정지 */
  await phase4Wait(1000);
  await phase4Wait(2000);
}


/* ========================================
   은석 등장 연출
   기존 인물 위치 유지
   오른쪽에 1초 페이드인 + 2초 정지
======================================== */

async function phase4ShowEunseok(room) {
  if (!isPhase4()) return;

  const eunseok = document.createElement("img");

  eunseok.alt = "은석";
  eunseok.draggable = false;

  Object.assign(eunseok.style, {
    position: "absolute",

    /* 은석 위치 - 화면 맨 오른쪽 */
    left: "87%",
top: "54%",
transform: "translate(-50%, -50%) scale(1.08)",

    maxWidth: "42vw",
    maxHeight: "82vh",

    width: "auto",
    height: "auto",
    objectFit: "contain",

    /* 처음에는 완전히 투명 */
    opacity: "0",

    /* 원빈, 찬영과 동일한 1초 페이드인 */
    transition: "opacity 1000ms ease-in-out",

    zIndex: "5",
    pointerEvents: "none",
    userSelect: "none"
  });

  /* 이미지 로드 */
  const imageReady = new Promise(resolve => {
    eunseok.addEventListener(
      "load",
      () => resolve(true),
      { once: true }
    );

    eunseok.addEventListener(
      "error",
      () => resolve(false),
      { once: true }
    );
  });

  eunseok.src = isPhase4PhonePortrait()
  ? "./images/eunseok-mobile-portrait.png"
  : "./images/eunseok.png";

  if (!(await imageReady)) {
    console.warn(
      "은석 이미지 로드 실패: ./images/eunseok.png"
    );
    return;
  }

  if (!isPhase4()) return;

  /* 기존 세 사람은 그대로 두고 은석만 추가 */
  phase4PlaceCharacter(room, eunseok, "eunseok");

  /* 0% → 100% 페이드인 */
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      eunseok.style.opacity = "1";
    });
  });

  /* 페이드인 1초 */
  await phase4Wait(1000);

  /* 등장 완료 후 2초 정지 */
  await phase4Wait(2000);
}

/* ========================================
   대화창 클릭으로 대본 진행
======================================== */

function phase4StartRoomScript(box, room, sohee) {
  if (!box || box.dataset.phase4ScriptReady === "1") return;

  box.dataset.phase4ScriptReady = "1";

  let nextIndex = 0;
  let scenePlaying = false;
  let endingStarted = false;

  /* ========================================
     HIDDEN ENDING 최종 암전
  ======================================== */

  function startPhase4Finale() {
    if (!isPhase4() || endingStarted) return;

    endingStarted = true;
    scenePlaying = true;
    box.dataset.phase4EndingFadeStarted = "1";
    box.style.pointerEvents = "none";

    const arrow = box.querySelector(".phase4-dialogue-next");
    if (arrow) arrow.hidden = true;

    /* 검은 화면 생성 */
    const overlay = document.createElement("div");
    overlay.id = "phase4-hidden-ending-overlay";

    Object.assign(overlay.style, {
      position: "fixed",
inset: "-20px",
      backgroundColor: "#000000",
      opacity: "0",
      transition: "opacity 3500ms ease-in-out",
      zIndex: "2147483604",
      pointerEvents: "none"
    });

    room.appendChild(overlay);

        /* 배경과 캐릭터 3.5초 암전 */
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        overlay.style.opacity = "1";
      });
    });

    /* 암전 완료 후 기존 배경과 인물 완전히 제거 */
    setTimeout(() => {
      /* 방 배경 이미지를 완전한 검은색으로 교체 */
      room.style.background = "#000000";

      /* 캐릭터 사진 모두 숨기기 */
      room.querySelectorAll("img").forEach(img => {
        img.style.visibility = "hidden";
      });

      /* 화면 가장자리까지 검은색으로 통일 */
      document.documentElement.style.background = "#000000";
      document.body.style.background = "#000000";

    }, 3550);

    /* 암전 3.5초 + 정적 0.7초 */
    setTimeout(() => {
      if (!box.isConnected) return;

      /* 대사창이 위아래로 접히며 사라짐 */
      box.style.transition =
        "transform 850ms cubic-bezier(0.2, 0.7, 0.2, 1), opacity 850ms ease";

      box.classList.remove("phase4-open");

      /* 대사창이 완전히 사라진 후 종료 */
      setTimeout(() => {
        box.hidden = true;

        /* 배경음악 종료 */
        if (phase4RoomMusic) {
          phase4RoomMusic.pause();
          phase4RoomMusic.currentTime = 0;
        }
      }, 900);

    }, 7200);
  }

  /* ========================================
     기존 대본 진행
  ======================================== */

  async function showNextPage() {
    if (!isPhase4() || scenePlaying || endingStarted) return;

    const page = phase4RoomScript[nextIndex];

    if (!page) return;

    nextIndex++;

    /* 원빈 등장 */
    if (page.event === "wonbin-entrance") {
      scenePlaying = true;

      phase4ChangeName(box, null);
      hidePhase4Dialogue();

      await phase4ShowWonbin(room, sohee);

      scenePlaying = false;
      showNextPage();
      return;
    }

    /* 찬영 등장 */
    if (page.event === "anton-entrance") {
      scenePlaying = true;

      phase4ChangeName(box, null);
      hidePhase4Dialogue();

      await phase4ShowAnton(room, sohee);

      scenePlaying = false;
      showNextPage();
      return;
    }

    /* 은석 등장 */
    if (page.event === "eunseok-entrance") {
      scenePlaying = true;

      phase4ChangeName(box, null);
      hidePhase4Dialogue();

      await phase4ShowEunseok(room);

      scenePlaying = false;
      showNextPage();
      return;
    }

    /* 기존 대사 표시 */
    phase4ChangeName(box, page.name);

    showPhase4Monologue(
      page.text,
      "room-script-" + nextIndex
    );

    /* ========================================
       마지막 히든엔딩 문구 클릭 처리
    ======================================== */

    if (page.text === "~ HIDDEN ENDING ~") {

      const originalClick = box.onclick;

      box.onclick = event => {
        event.stopPropagation();

        const text = box.querySelector(
          ".phase4-dialogue-text"
        );

        /* 타이핑 중이면 기존처럼 전체 문장 표시 */
        if (text && text.textContent !== page.text) {
          originalClick.call(box, event);
          return;
        }

        /* 문장이 완성된 뒤 클릭하면 암전 시작 */
        startPhase4Finale();
      };
    }
  }

  box.phase4ShowNextPage = showNextPage;
}


/* ========================================
   방 전환 완료 후 소희 등장
======================================== */

document.addEventListener(
  "game:phase4-room-entered",
  async () => {

    if (!isPhase4() || phase4SoheeSceneStarted) {
      return;
    }

    phase4SoheeSceneStarted = true;

    const room = document.getElementById(
      "phase4-room-background"
    );

    if (!room) return;


    /* ========================================
       기존 대화창을 방 화면으로 이동
    ======================================== */

    const dialogue = document.getElementById(
      "phase4-dialogue-box"
    );

    if (dialogue) {
      room.appendChild(dialogue);
    }

    


        /* ========================================
       소희 / 원빈 이름표 디자인
       + 스마트폰 세로 전용 2x2 초상화 영역
    ======================================== */

    if (
      !document.getElementById(
        "phase4-sohee-scene-style"
      )
    ) {

      const style = document.createElement("style");
      style.id = "phase4-sohee-scene-style";

      style.textContent = `

/* Phase 4 방 화면 텍스트 및 이미지 선택 방지 */
#phase4-room-background,
#phase4-room-background * {
  user-select: none !important;
  -webkit-user-select: none !important;
  -webkit-user-drag: none !important;
}

#phase4-room-background #phase4-dialogue-box {
  overflow: visible !important;
}

#phase4-room-background .phase4-sohee-name {
  position: absolute;
  left: 17px;
  top: -32px;

  padding: 4px 17px;
  box-sizing: border-box;

  border: 3px solid #f0f0f0;
  border-radius: 6px;

  background: rgba(8, 8, 8, 0.96);
  color: #ffffff;

  font-family: "DungGeunMo", "Gulim", sans-serif;
  font-size: 18px;
  font-weight: 400;
  line-height: 1.2;

  white-space: nowrap;
  pointer-events: none;
}

/* 기본은 숨김 - 스마트폰 세로에서만 사용 */
#phase4-room-background #phase4-mobile-cast-grid {
  display: none;
}

@media (max-width: 650px) and (orientation: portrait) {

  html[data-device-type="phone"]
  #phase4-room-background {
    background-position: center center !important;
  }

  html[data-device-type="phone"]
  #phase4-room-background #phase4-mobile-cast-grid {
    position: absolute;
    left: 10px;
    right: 10px;
    top: calc(env(safe-area-inset-top, 0px) + 18px);
    bottom: calc(
      clamp(184px, 24dvh, 240px) +
      max(28px, env(safe-area-inset-bottom, 0px))
    );

    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 12px;

    z-index: 9;
    pointer-events: none;
  }

  html[data-device-type="phone"]
  #phase4-room-background .phase4-mobile-cast-slot {
    position: relative;
    min-height: 0;
    overflow: hidden;

    border: 2px solid rgba(255, 255, 255, 0.78);
    border-radius: 10px;

    background: rgba(23, 51, 225, 0.92);

    box-shadow:
      inset 0 0 0 1px rgba(255, 255, 255, 0.18),
      0 10px 22px rgba(0, 0, 0, 0.32);
  }

  html[data-device-type="phone"]
  #phase4-room-background .phase4-mobile-cast-slot::before {
    content: "";
    position: absolute;
    inset: 0;

    background:
      linear-gradient(
        to bottom,
        rgba(255, 255, 255, 0.08),
        rgba(0, 0, 0, 0.16)
      );

    pointer-events: none;
  }

  html[data-device-type="phone"]
  #phase4-room-background .phase4-mobile-cast-image {
    position: absolute !important;
    left: 50% !important;
    top: auto !important;
    bottom: 0 !important;

    width: auto !important;
    height: 124% !important;

    max-width: none !important;
    max-height: none !important;

    object-fit: contain !important;
    transform:
      translateX(-50%)
      scale(var(--phase4-mobile-scale, 1)) !important;
    transform-origin: center bottom !important;

    pointer-events: none !important;
  }

  html[data-device-type="phone"]
  #phase4-room-background
  .phase4-slot-wonbin .phase4-mobile-cast-image {
    left: 45% !important;
    --phase4-mobile-scale: 1.08;
  }

  html[data-device-type="phone"]
  #phase4-room-background
  .phase4-slot-sohee .phase4-mobile-cast-image {
    left: 50% !important;
    --phase4-mobile-scale: 0.98;
  }

  html[data-device-type="phone"]
  #phase4-room-background
  .phase4-slot-anton .phase4-mobile-cast-image {
    left: 52% !important;
    --phase4-mobile-scale: 1.06;
  }

  html[data-device-type="phone"]
  #phase4-room-background
  .phase4-slot-eunseok .phase4-mobile-cast-image {
    left: 54% !important;
    --phase4-mobile-scale: 1.12;
  }

  html[data-device-type="phone"]
  #phase4-room-background .phase4-sohee-name {
    left: 12px;
    top: -28px;
    padding: 4px 12px;
    font-size: 15px;
  }
}
      `;

      document.head.appendChild(style);
    }


    /* ========================================
       소희 이미지 준비
    ======================================== */

    const portrait = document.createElement("img");

    portrait.alt = "소희";
    portrait.draggable = false;

    const portraitReady = new Promise(resolve => {
      portrait.addEventListener(
        "load",
        () => resolve(true),
        { once: true }
      );

      portrait.addEventListener(
        "error",
        () => resolve(false),
        { once: true }
      );
    });

    portrait.src = isPhase4PhonePortrait()
  ? "./images/sohee-mobile-portrait.png"
  : "./images/sohee_(3).png";


    /* ========================================
       문 여닫는 소리 끝까지 기다림
    ======================================== */

    const doorAudio = phase4DoorAudio;

    if (
      doorAudio &&
      !doorAudio.ended &&
      !doorAudio.paused
    ) {

      await new Promise(resolve => {

        const finish = () => {
          doorAudio.removeEventListener(
            "ended", finish
          );

          doorAudio.removeEventListener(
            "error", finish
          );

          doorAudio.removeEventListener(
            "pause", finish
          );

          resolve();
        };

        doorAudio.addEventListener(
          "ended", finish, { once: true }
        );

        doorAudio.addEventListener(
          "error", finish, { once: true }
        );

        doorAudio.addEventListener(
          "pause", finish, { once: true }
        );

        if (doorAudio.ended || doorAudio.paused) {
          finish();
        }

      });
    }


    /* 문소리 종료 후 2초 대기 */
    await phase4Wait(2000);
    if (!isPhase4()) return;

    if (!(await portraitReady)) {
      console.warn(
        "소희 이미지 확인 필요: ./images/sohee_(3).png"
      );
      return;
    }


        /* ========================================
       소희 이미지 중앙 등장
       스마트폰 세로에서는 초상화 칸에 배치
    ======================================== */

    Object.assign(portrait.style, {
      position: "absolute",

      left: "41%",
      top: "48%",
      transform: "translate(-50%, -43%) scale(0.74)",

      maxWidth: "80vw",
      maxHeight: "88vh",

      width: "auto",
      height: "auto",

      objectFit: "contain",

      opacity: "0",

      transition: "opacity 1400ms ease-in-out",

      zIndex: "2",
      pointerEvents: "none"
    });

    phase4PlaceCharacter(room, portrait, "sohee");


    /* 소희 1.4초 디졸브 */
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        portrait.style.opacity = "1";
      });
    });


    /* ========================================
       소희 등장 완료 1초 뒤
       배경음악과 첫 대사 동시 시작
    ======================================== */

    await phase4Wait(2400);
    if (!isPhase4()) return;


    /* 배경음악 시작 */
    phase4RoomMusic = new Audio(
      "./sounds/background_music.mp4"
    );

    phase4RoomMusic.loop = true;
    phase4RoomMusic.volume = 0.7;

    phase4RoomMusic.play().catch(() => {

      room.addEventListener(
        "pointerdown",
        () => {

          phase4RoomMusic.play().catch(error => {
            console.warn(
              "Phase 4 배경음악 재생 실패:",
              error
            );
          });

        },
        { capture: true, once: true }
      );

    });


    /* ========================================
       소희 첫 대사
    ======================================== */

    showPhase4Monologue(
      "안녕하세요 쌤",
      "monologue-007"
    );

    const box = document.getElementById(
      "phase4-dialogue-box"
    );

    if (!box) return;

    phase4ChangeName(box, "소희");


    /* ========================================
       이후 대본 클릭 진행 활성화
    ======================================== */

    phase4StartRoomScript(
      box,
      room,
      portrait
    );

  }
);

/* 연속 문자 및 독백 진행 */
async function startPhase4MessageSequence() {

  // 첫 번째 문자 : 기존 이벤트
  phase4NextMessage("선생님");

  await phase4Wait(5000);
  if (!isPhase4()) return;

  // 두 번째 문자
  phase4NextMessage("쌤");

  await phase4Wait(4000);
  if (!isPhase4()) return;

  // 세 번째 문자
  phase4NextMessage("저 소희예요");

  await phase4Wait(5000);
  if (!isPhase4()) return;

  // 독백 003
  phase4NextMonologue(
    "..............소희?",
    "monologue-003"
  );

  await phase4Wait(6000);
  if (!isPhase4()) return;

  // 네 번째 문자
  phase4NextMessage("저 쌤네 집 놀러갈래요");

  await phase4Wait(5000);
  if (!isPhase4()) return;

  // 독백 004
  phase4NextMonologue(
    "그럴 리가 없다. 소희는, 소희는 분명.........",
    "monologue-004"
  );

  await phase4Wait(6000);
  if (!isPhase4()) return;

  // 다섯 번째 문자
  phase4NextMessage("거의 다 왔지롱");

  await phase4Wait(4500);
  if (!isPhase4()) return;

  // 여섯 번째 문자
  phase4NextMessage("남자친구랑 같이 왔어요");

  await phase4Wait(5000);
  if (!isPhase4()) return;

  // 독백 005
  phase4NextMonologue(
    "................?!?!?!?!?!?!",
    "monologue-005"
  );

  await phase4Wait(5000);
  if (!isPhase4()) return;

  /* ========================================
     실제 초인종 소리
     여전히 Windows XP 바탕화면
  ======================================== */

  window.hideStoryBubble?.();

  const doorSound = new Audio("./sounds/door.mp4");
  doorSound.volume = 1;

  doorSound.play().catch(error => {
    console.warn("Phase 4 초인종 재생 실패:", error);
  });

  // 초인종 울린 후 4초 대기
  await phase4Wait(4000);
  if (!isPhase4()) return;

  // 독백 006
  phase4NextMonologue(
    "...................소희다.",
    "monologue-006"
  );

}


  
/* ========================================
   Phase 4 시작
======================================== */

function startPhase4() {
  if (phase4Started) return;

  if (
    document.documentElement.dataset.gamePhase !== "1"
  ) return;

  phase4Started = true;

  window.setGamePhase?.(4);

  if (!isPhase4()) {
    document.documentElement.dataset.gamePhase = "4";
  }

  window.hideStoryBubble?.();

  document.dispatchEvent(
    new Event("game:phase4-started")
  );

  /* 검색 후 2초 → 통합 독백 등장 */
  setTimeout(() => {
    if (!isPhase4()) return;

    showPhase4Monologue(
      `내가 지금 무슨 단어를 입력한 거지? 어째서인지, 어디선가 본 것 같은 코드이다.......
꿈에서 본 건가? ...........아무튼.`,
      "monologue-001"
    );

    /* 통합 독백 등장 10초 후 문자 이벤트 시작 */
    setTimeout(
      startPhase4MessageSequence,
      MESSAGE_WAIT_MS
    );

  }, FIRST_WAIT_MS);
}


  /* ========================================
     Doogle 비밀 검색어 감지
  ======================================== */

  function checkSecretSearch(input, event) {
    if (!input) return;

    if (input.value.trim() !== SECRET_CODE) {
      return;
    }

    if (
      document.documentElement.dataset.gamePhase !== "1"
    ) {
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();

    startPhase4();
  }

  /* 검색 버튼 클릭 */
  document.addEventListener(
    "click",
    event => {
      const button = event.target.closest?.(
        ".doogle-search-button"
      );

      if (!button) return;

      const input = button
        .closest(".doogle-search")
        ?.querySelector(".doogle-search-input");

      checkSecretSearch(input, event);
    },
    true
  );

})();
