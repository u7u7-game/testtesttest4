
 // 3페이즈 진입: YES → 5초 로딩 → PC 잠금 → 10초 뒤 문자 알림
(() => {
  const LOADING_MS = 5000;
const MESSAGE_WAIT_MS = 10000;
const deleteFinishSound = new Audio("./sounds/error_2.mp4");
deleteFinishSound.preload = "auto";

// ========================================
// 스마트폰 전용: 삭제 완료 효과음 준비
// PC 기존 오디오 재생 방식 유지
// ========================================

const isPhase3Phone =
  document.documentElement.dataset.deviceType === "phone";

let mobileDeleteAudioContext = null;
let mobileDeleteAudioBuffer = null;

if (isPhase3Phone && !window.mobileAudioFix?.isPhone()) {
  mobileDeleteAudioContext =
    new (window.AudioContext || window.webkitAudioContext)();

  // 효과음 파일을 미리 읽어서 디코딩
  fetch("./sounds/error_2.mp4")
    .then(response => {
      if (!response.ok) {
        throw new Error("효과음 파일 로딩 실패");
      }
      return response.arrayBuffer();
    })
    .then(buffer =>
      mobileDeleteAudioContext.decodeAudioData(buffer)
    )
    .then(decoded => {
      mobileDeleteAudioBuffer = decoded;
    })
    .catch(error => {
      console.warn(
        "[Phase 3] 모바일 삭제 완료 효과음 준비 실패:",
        error
      );
    });
}

function unlockMobileDeleteAudio() {
  if (!mobileDeleteAudioContext) return;

  // YES 버튼의 사용자 클릭 이벤트 안에서 실행
  mobileDeleteAudioContext.resume().catch(error => {
    console.warn(
      "[Phase 3] 모바일 오디오 활성화 실패:",
      error
    );
  });
}

function playDeleteFinishSound() {
  // PC에서는 기존 HTML 오디오 사용
  if (!isPhase3Phone) {
    deleteFinishSound.play().catch(error => {
      console.warn("[Phase 3] 삭제 완료 효과음 재생 실패:", error);
    });
    return;
  }

  // 스마트폰에서는 미리 준비한 오디오를 즉시 재생
  if (
    mobileDeleteAudioContext?.state === "running" &&
    mobileDeleteAudioBuffer
  ) {
    const source = mobileDeleteAudioContext.createBufferSource();
    source.buffer = mobileDeleteAudioBuffer;
    source.connect(mobileDeleteAudioContext.destination);
    source.start();
    return;
  }

  // 준비되지 않았다면 기존 방식으로 재생 시도
  deleteFinishSound.play().catch(error => {
    console.warn(
      "[Phase 3] 모바일 삭제 완료 효과음 재생 실패:",
      error
    );
  });
}


const SMS_TIME = () => new Date().toLocaleTimeString("ko-KR", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true
});

const SMS_SENDER = "아버지";
const SMS_MESSAGE = "다 마무리됐다";



// 로딩창 문구 설정
const LOADING_TITLE = "Deleting...";
const LOADING_MESSAGE = "데이터를 삭제하고 있습니다...";
  let started = false;

  const style = document.createElement("style");
  style.id = "phase3-start-style";
  style.textContent = `
    html.phase3-pc-locked #desktop-icons .desktop-icon,
    html.phase3-pc-locked #start-button,
    html.phase3-pc-locked #start-menu [data-open],
    html.phase3-pc-locked #task-buttons .task-button {
      pointer-events: none !important;
      cursor: default !important;
    }

    /* 내용물이 들어 있는 휴지통 표시 */
    #desktop-icons .desktop-icon.phase3-recycle-full .emoji {
      position: relative;
      display: inline-block;
    }

    #desktop-icons .desktop-icon.phase3-recycle-full .emoji::after {
      content: "📄";
      position: absolute;
      top: -8px;
      left: 17px;
      font-size: 21px;
      line-height: 1;
      transform: rotate(16deg);
      filter: drop-shadow(0 1px 1px #0008);
    }

    

/* ========================================
   loading.png 기반 XP 로딩창
   반응형 비율 유지
======================================== */

/* 전체 화면 중앙 배치 */
#phase3-loading-overlay {
  position: fixed;
  inset: 0;
  z-index: 2147483605;

  display: flex;
  align-items: center;
  justify-content: center;

  background: rgba(0, 0, 0, 0.25);
  font-family: "Galmuri11", sans-serif;
}

/* PNG 배경 */
#phase3-loading-dialog {
  position: relative;

  width: min(480px, calc(100vw - 24px));
  aspect-ratio: 1767 / 890;
  flex-shrink: 0;

  background: url("./images/loading.png")
    center / 100% 100% no-repeat;

  border: none;
  box-shadow: none;
  overflow: visible;

  container-type: inline-size;
}

/* 상단 제목 */
#phase3-loading-title {
  position: absolute;

  left: 7%;
  top: 12%;
  width: 75%;
  height: 14%;

  display: flex;
  align-items: center;

  color: #ffffff;
  font-family: "Galmuri11-Bold", sans-serif !important;
  font-size: clamp(9px, 2.7cqw, 13px);
  font-weight: normal;
  line-height: 1;

  text-shadow: none;
  pointer-events: none;
}

/* 가운데 본문 */

#phase3-loading-content {
  position: absolute;

  left: 7%;
  top: 39%;
  width: 67%;
  height: 12%;

  display: flex;
  align-items: center;
  justify-content: center;

  color: #171717;
  font-family: "Galmuri11", sans-serif !important;
  font-size: clamp(9px, 2.7cqw, 13px);
  font-weight: normal;
  line-height: 1.3;

  text-align: center;
  white-space: nowrap;
  pointer-events: none;
}


/* PNG 속 흰색 로딩바 내부 위치 */
#phase3-loading-progress {
  position: absolute;

  left: 7.5%;
  top: 73.5%;
  width: 68%;
  height: 3.3%;

  padding: 0;
  margin: 0;

  background: transparent;
  border: none;
  overflow: hidden;
  pointer-events: none;
}

/* 초록색 XP 로딩 칸 */

#phase3-loading-bar {
  width: 0%;
  height: 100%;

  background:
    repeating-linear-gradient(
      90deg,
      transparent 0,
      transparent 1.7cqw,
      rgba(255, 255, 255, 0.95) 1.7cqw,
      rgba(255, 255, 255, 0.95) 2.15cqw
    ),
    linear-gradient(
      to bottom,
      #b5f3b3 0%,
      #69df6c 30%,
      #28c23c 75%,
      #7ce978 100%
    );

  animation: phase3Progress 5s steps(30, end) forwards;
}


/* 5초 동안 로딩 칸 채우기 */
@keyframes phase3Progress {
  from {
    width: 0%;
  }

  to {
    width: 100%;
  }
}



    
/* ========================================
   갤럭시 One UI 스타일 문자 알림
======================================== */

#phase3-message-notification {
  position: fixed;
  z-index: 2147483606;

  top: 15px;
  left: 50%;

  width: min(440px, calc(100vw - 28px));
  padding: 13px 20px 0;

  display: block;
  box-sizing: border-box;

  appearance: none;
  border: 1px solid #e3e4e8;
  border-radius: 22px;

  background: #f8f8fa;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);

  color: #444444;
  font-family: "Malgun Gothic", sans-serif;
  font-size: 14px;
  font-weight: normal;
  line-height: 1.45;
  text-align: left;

  cursor: pointer;
  overflow: hidden;

  animation: phase3SlideDown 0.4s ease-out both;
}



/* 발신자와 시간이 표시되는 상단 영역 */
#phase3-message-notification .phase3-sms-header {
  display: flex;
  align-items: center;
  justify-content: flex-start;

  width: 100%;
  min-height: 20px;
  padding: 0 5px;
  gap: 12px;
}

/* 왼쪽 발신자 이름 또는 전화번호 */
#phase3-message-notification .phase3-sms-name {
  display: inline-block;

  flex: 0 1 auto;
  min-width: 0;
  max-width: 70%;

  color: #555555;
  font-size: 15px;
  font-weight: 700;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* 발신자 바로 옆 수신 시간 */
#phase3-message-notification .phase3-sms-time {
  position: static;
  transform: none;

  flex-shrink: 0;

  color: #777777;
  font-size: 12px;
  font-weight: normal;

  white-space: nowrap;
}


/* 상단 정보와 문자 내용 사이 간격 */
#phase3-message-notification .phase3-sms-header
+ .phase3-sms-main {
  margin-top: 12px;
}


/* 발신자 및 내용 영역 */
#phase3-message-notification .phase3-sms-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;

  padding: 0 5px;
}

/* 발신자 및 메시지 묶음 */
#phase3-message-notification .phase3-sms-copy {
  display: flex;
  flex-direction: column;
  gap: 6px;

  flex: 1;
  min-width: 0;
}

/* 발신자 */
#phase3-message-notification .phase3-sms-sender {
  display: block;

  font-size: 15px;
  font-weight: 500;
  color: #383838;
}

/* 메시지 미리보기 */
#phase3-message-notification .phase3-sms-preview {
  display: block;

  font-size: 14px;
  color: #555555;

  line-height: 1.5;
  overflow-wrap: anywhere;
  word-break: keep-all;
}

/* 오른쪽 작은 아이콘 */
#phase3-message-notification .phase3-sms-open {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 27px;
  height: 27px;
  flex-shrink: 0;

  color: #aeb3b8;
}

/* 하단 액션 메뉴 */
#phase3-message-notification .phase3-sms-actions {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));

  margin: 17px -20px 0;
  padding: 11px 0 13px;

  border-top: 1px solid #ececef;

  color: #0783a0;
  font-family: "Malgun Gothic", sans-serif;
  font-size: 13px;
  font-weight: 700;
  text-align: center;
}

/* 메뉴 간 구분선 */
#phase3-message-notification .phase3-sms-actions span {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 23px;
}

#phase3-message-notification .phase3-sms-actions span + span {
  border-left: 1px solid #dddddf;
}

/* 팝업 등장 애니메이션 */
@keyframes phase3SlideDown {
  from {
    opacity: 0;
    transform: translate(-50%, -25px);
  }

  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

/* 작은 화면 대응 */
@media (max-width: 480px) {
  #phase3-message-notification {
    padding: 12px 15px 0;
    border-radius: 19px;
  }

  #phase3-message-notification .phase3-sms-actions {
    margin-left: -15px;
    margin-right: -15px;
    font-size: 12px;
  }
}

/* ========================================
   Phase 3 모바일 문자 알림 위치·크기 보호
======================================== */

/* PC 바탕화면 위에 뜨는 첫 문자 알림 */
html[data-device-type="phone"] #phase3-message-notification {
  top: calc(8px + env(safe-area-inset-top, 0px));
  width: min(440px, calc(100vw - 20px));
  max-height: calc(
    100dvh - 20px - env(safe-area-inset-top, 0px)
  );

  overflow-x: hidden;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  touch-action: manipulation;
}

/* 발신자와 수신 시간 간격 */
html[data-device-type="phone"]
#phase3-message-notification .phase3-sms-header {
  gap: 8px;
}

/* 발신자 이름이 길어도 수신 시간 유지 */
html[data-device-type="phone"]
#phase3-message-notification .phase3-sms-name {
  max-width: 68%;
}

/* 메시지 미리보기 */
html[data-device-type="phone"]
#phase3-message-notification .phase3-sms-preview {
  font-size: 13px;
}

/* 하단 메뉴의 터치 영역 */
html[data-device-type="phone"]
#phase3-message-notification .phase3-sms-actions span {
  min-height: 34px;
}

/* ========================================
   게임 속 갤럭시 내부 문자 알림
======================================== */

/* 아버지 및 발신자표시제한 알림 */
html[data-device-type="phone"]
#phase3-phone-frame .p3-father-notice,
html[data-device-type="phone"]
#phase3-phone-frame .p3-unknown-new-notice {
  top: 31px !important;
  left: 8px !important;
  right: 8px !important;

  max-height: min(150px, calc(100dvh - 45px));

  padding: 10px !important;
  gap: 8px;
  border-radius: 14px !important;

  overflow-x: hidden;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  touch-action: manipulation;
}

/* ========================================
   스마트폰 가로 모드 및 낮은 화면 대응
======================================== */

@media (max-height: 500px) {

  /* PC 바탕화면 문자 팝업 */
  html[data-device-type="phone"]
  #phase3-message-notification {
    top: 6px;
    max-height: calc(100dvh - 12px);
    padding-top: 8px;
  }

  html[data-device-type="phone"]
  #phase3-message-notification .phase3-sms-actions {
    margin-top: 8px;
    padding-top: 7px;
    padding-bottom: 7px;
  }

  /* 게임 속 갤럭시 문자 팝업 */
  html[data-device-type="phone"]
  #phase3-phone-frame .p3-father-notice,
  html[data-device-type="phone"]
  #phase3-phone-frame .p3-unknown-new-notice {
    top: 27px !important;
    max-height: calc(100dvh - 40px);
    padding: 8px 10px !important;
  }
}
  
  `;
  document.head.appendChild(style);

  // ========================================
  // 5초 로딩창 생성
  // ========================================

  
function showLoading() {

  const overlay = document.createElement("div");

  overlay.id = "phase3-loading-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "파일 삭제 진행 중");

  overlay.innerHTML = `
    <div id="phase3-loading-dialog">

      <!-- 파란 제목 표시줄 문구 -->
      <div id="phase3-loading-title"></div>

      <!-- 가운데 본문 문구 -->
      <div id="phase3-loading-content"></div>

      <!-- 초록색 진행 표시줄 -->
      <div
        id="phase3-loading-progress"
        aria-hidden="true"
      >
        <div id="phase3-loading-bar"></div>
      </div>

    </div>
  `;

  // 설정한 문구 삽입
  overlay.querySelector(
    "#phase3-loading-title"
  ).textContent = LOADING_TITLE;

  overlay.querySelector(
    "#phase3-loading-content"
  ).textContent = LOADING_MESSAGE;

  document.body.appendChild(overlay);

  return overlay;
}


  // ========================================
  // 로딩 종료 → 휴지통 변경 및 PC 잠금
  // ========================================

  function lockComputer() {


    // Phase 3: 휴지통 아이콘을 가득 찬 상태로 변경
    const recycleIcon = document.getElementById("phase3-recycle-icon");

    if (recycleIcon) {
      recycleIcon.src = "images/RecycleBin_full.png";
    }


    // 실제 메모장 데이터는 삭제하지 않음
    window.phase3PcLocked = true;
    document.documentElement.classList.add(
      "phase3-pc-locked"
    );

    // 휴지통 아이콘을 내용물이 있는 상태로 변경
    const recycle = document.querySelector(
      '#desktop-icons [data-app="recycle"]'
    );

    if (recycle) {
      recycle.classList.add("phase3-recycle-full");
      recycle.title = "휴지통 (내용물 있음)";
    }


    // 데이터 삭제 완료 즉시 열려 있는 모든 PC 창 닫기
    if (
      typeof openWindows !== "undefined" &&
      typeof closeApp === "function"
    ) {
      for (const id of [...openWindows.keys()]) {
        closeApp(id);
      }
    }


    // 시작 메뉴와 선택 표시 닫기
    document.getElementById("start-menu")
      ?.classList.remove("show");

    document.querySelectorAll(".xp-icon-selected")
      .forEach(icon => {
        icon.classList.remove("xp-icon-selected");
      });

    // 별도 화면 전환 없이 3페이즈 설정
    window.setGamePhase?.(3);

    document.dispatchEvent(
      new CustomEvent("game:phase3-started")
    );
  }

  // ========================================
  // 문자 메시지 알림
  // ========================================

  

function showMessage() {

  if (document.getElementById(
    "phase3-message-notification"
  )) return;

  // Phase 3 휴대폰에서도 동일한 문자 정보를 사용
  window.phase3SmsData = {
    sender: SMS_SENDER,
    message: SMS_MESSAGE,
    time: typeof SMS_TIME === "function" ? SMS_TIME() : SMS_TIME
  };


  const button = document.createElement("button");

  button.type = "button";
  button.id = "phase3-message-notification";

  button.innerHTML = `
    <!-- 왼쪽 발신자 / 가운데 시간 -->
    <span class="phase3-sms-header">
      <span class="phase3-sms-name"></span>
      <span class="phase3-sms-time"></span>
    </span>

    <!-- 문자 내용 -->
    <span class="phase3-sms-main">

      <span class="phase3-sms-copy">
        <span class="phase3-sms-preview"></span>
      </span>

      <!-- 오른쪽 아이콘 -->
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
          <rect x="3" y="3" width="18" height="18" rx="4"/>
          <path d="M9 15L15 9M10 9h5v5"/>
        </svg>
      </span>

    </span>

    <!-- 하단 메뉴 -->
    <span class="phase3-sms-actions" aria-hidden="true">
      <span>통화</span>
      <span>읽음으로 표시</span>
      <span>답장</span>
    </span>
  `;

  // 발신자 이름 또는 전화번호
  button.querySelector(
    ".phase3-sms-name"
  ).textContent = SMS_SENDER;

  // 문자 수신 시간
  button.querySelector(
  ".phase3-sms-time"
).textContent = SMS_TIME();

  // 문자 내용
  button.querySelector(
    ".phase3-sms-preview"
  ).textContent = SMS_MESSAGE;

  button.setAttribute(
    "aria-label",
    `${SMS_SENDER}: ${SMS_MESSAGE}. 휴대폰 열기`
  );

  // 팝업 클릭 시 실제 휴대폰 진입
button.addEventListener("click", () => {
  if (typeof window.openPhase3Phone !== "function") {
    console.error(
      "[Phase 3] 휴대폰 실행 함수를 찾지 못했습니다. phase3-phone.js를 확인하세요."
    );
    return;
  }

  button.remove();

  document.dispatchEvent(
    new CustomEvent("game:phase3-phone-requested")
  );

  window.openPhase3Phone();
});

  document.body.appendChild(button);

  document.dispatchEvent(
    new CustomEvent("game:phase3-message-arrived")
  );
}



  // ========================================
  // 3페이즈 진입
  // ========================================

  function beginPhase3() {

    if (
      started ||
      document.documentElement.dataset.gamePhase !== "2"
    ) return;

    started = true;

        unlockMobileDeleteAudio();

    // YES 클릭 직후 로딩 시작
    const loadingOverlay = showLoading();

    // 5초 뒤 로딩 완료
    window.setTimeout(() => {

            loadingOverlay.remove();

            // 삭제 완료 순간 효과음 재생
      playDeleteFinishSound();

      // 휴지통 변경 및 PC 잠금
      lockComputer();

      // 추가 10초 후 문자 알림
      window.setTimeout(
        showMessage,
        MESSAGE_WAIT_MS
      );

    }, LOADING_MS);
  }

  // ========================================
  // 기존 2페이즈 YES 버튼과 연결
  // ========================================

  document.addEventListener(
    "game:phase2-delete-choice",
    event => {
      if (event.detail?.choice === "yes") {
        beginPhase3();
      }
    }
  );

/* ========================================
   Phase 3 - 모든 문자 팝업 알림음
   PC 기존 방식 유지 / 스마트폰 지연 개선
======================================== */

const p3MessageSound = new Audio("./sounds/message.mp4");
p3MessageSound.preload = "auto";

const p3MessageNoticeSelector =
  "#phase3-message-notification, .p3-father-notice, .p3-unknown-new-notice";

/* 스마트폰 전용 효과음 준비 */
const p3IsPhone =
  document.documentElement.dataset.deviceType === "phone";

let p3MessageAudioContext = null;
let p3MessageAudioBuffer = null;

if (p3IsPhone && !window.mobileAudioFix?.isPhone()) {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (AudioContextClass) {
    try {
      p3MessageAudioContext = new AudioContextClass();

      fetch("./sounds/message.mp4")
        .then(response => {
          if (!response.ok) {
            throw new Error("문자 효과음 로딩 실패");
          }
          return response.arrayBuffer();
        })
        .then(buffer =>
          p3MessageAudioContext.decodeAudioData(buffer)
        )
        .then(decoded => {
          p3MessageAudioBuffer = decoded;
        })
        .catch(error => {
          console.warn(
            "[Phase 3] 문자 효과음 준비 실패:",
            error
          );
        });
    } catch (error) {
      console.warn(
        "[Phase 3] 오디오 초기화 실패:",
        error
      );
    }
  }

  // 스마트폰에서 플레이어가 화면을 터치하면
  // 오디오 재생 상태를 활성화하도록 시도
  document.addEventListener(
    "pointerdown",
    () => {
      if (
        p3MessageAudioContext &&
        p3MessageAudioContext.state !== "running"
      ) {
        p3MessageAudioContext.resume().catch(() => {});
      }
    },
    { capture: true }
  );
}

/* 문자 알림음 재생 */
function p3PlayMessageNoticeSound() {
  // 스마트폰에서 준비된 오디오가 사용 가능하면
  // 새 파일 로딩 없이 재생
  if (
    p3IsPhone &&
    p3MessageAudioContext?.state === "running" &&
    p3MessageAudioBuffer
  ) {
    try {
      const source =
        p3MessageAudioContext.createBufferSource();

      source.buffer = p3MessageAudioBuffer;
      source.connect(p3MessageAudioContext.destination);
      source.start(0);

      return;
    } catch (error) {
      console.warn(
        "[Phase 3] 문자 효과음 재생 오류:",
        error
      );
    }
  }

  // PC는 기존 Audio 재생 방식 그대로 사용
  // 스마트폰에서도 준비가 안 된 경우 기존 방식 사용
  p3MessageSound.pause();
  p3MessageSound.currentTime = 0;

  p3MessageSound.play().catch(error => {
    console.warn("문자 알림음 재생 실패:", error);
  });
}

/* 기존 문자 팝업 감지 */
const p3MessageSoundObserver = new MutationObserver(records => {
  let noticeAppeared = false;

  for (const record of records) {
    for (const node of record.addedNodes) {
      if (node.nodeType !== 1 || !node.isConnected) continue;

      if (
        node.matches(p3MessageNoticeSelector) ||
        node.querySelector(p3MessageNoticeSelector)
      ) {
        noticeAppeared = true;
        break;
      }
    }

    if (noticeAppeared) break;
  }

  if (!noticeAppeared) return;

  p3PlayMessageNoticeSound();
});

p3MessageSoundObserver.observe(document.documentElement, {
  childList: true,
  subtree: true
});


})();

