
// 1페이즈 엔딩 이벤트씬
// 필수 독백 15개 발견 -> 마무리 독백 -> 10초 -> 오류창 1
// -> 닫기 -> 침묵 독백 -> 10초 -> 오류창 2
(() => {
  // 새로고침하면 엔딩 이벤트씬 진행 상태 초기화
const OPENING_PAUSE_MS = 10000;
const ERROR_WAIT_MS = 10000;

// Phase 1 오류창 공통 효과음
// 각 오류창의 효과음이 서로 끊기지 않도록 독립 재생
const phase1ErrorSound = new Audio("./sounds/error.mp4");
phase1ErrorSound.preload = "auto";

const activePhase1ErrorSounds = new Set();

function playPhase1ErrorSound() {
  const sound = phase1ErrorSound.cloneNode(true);
  activePhase1ErrorSounds.add(sound);

  const cleanup = () => activePhase1ErrorSounds.delete(sound);

  sound.addEventListener("ended", cleanup, { once: true });
  sound.addEventListener("error", cleanup, { once: true });

  sound.play().catch(error => {
    cleanup();
    console.warn("[Phase 1] 오류 효과음 재생 실패:", error);
  });
}

let started = false;
let finished = false;

document.documentElement.dataset.phase1EndingComplete = "false";

  // =================================
  // Windows XP 스타일 오류창 디자인
  // =================================

  
const style = document.createElement("style");

style.textContent =`

@font-face {
  font-family: "Galmuri11";
  src: url("./fonts/Galmuri11.woff2") format("woff2");
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Galmuri11-Bold";
  src: url("./fonts/Galmuri11-Bold.woff2") format("woff2");
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "DepartureMono";
  src: url("./fonts/DepartureMono-Regular.woff2") format("woff2");
  font-weight: normal;
  font-style: normal;
  font-display: swap;
}




  /* 오류창 화면 중앙 배치 */
  #phase1-error-overlay {
    position: fixed;
    inset: 0;
    z-index: 2147483600;

    display: flex;
    align-items: center;
    justify-content: center;

    padding: 12px;
    box-sizing: border-box;
    background: transparent;
  }

  /* 직접 제작한 XP 오류창 이미지 */
  #phase1-error-overlay .phase1-error-window {
    position: relative;

    width: 280px;
    max-width: 100%;
    aspect-ratio: 500 / 277;
    flex-shrink: 1;

    background-image: url("./images/error.png");
    background-position: center;
    background-repeat: no-repeat;
    background-size: 100% 100%;
  }

  /* 상단 제목 Error */
#phase1-error-overlay .phase1-error-title {
  position: absolute;
  left: 12%;
  top: 2%;
  height: 20%;

  display: flex;
  align-items: center;

  color: #ffffff;
  font-family: "Galmuri11-Bold", sans-serif !important;
  font-size: 13px;
  font-weight: normal;
  font-synthesis: none;
  line-height: 1;
  text-shadow: none;

  pointer-events: none;
}

  /* 가운데 오류 메시지 */
  #phase1-error-overlay .phase1-error-message {
    position: absolute;

    left: 23%;
    top: 33%;
    width: 70%;
    height: 24%;

    display: flex;
    align-items: center;

    color: #171717;
    font-family: Tahoma, Arial, sans-serif;
    font-size: 16px;
    font-weight: normal;
    line-height: 1.35;

    overflow-wrap: anywhere;
    white-space: pre-wrap;
    pointer-events: none;
  }

  /* 이미지 속 X 버튼 클릭 영역 */
  #phase1-error-overlay .phase1-error-close {
    position: absolute;

    left: 88.4%;
    top: 2.5%;
    width: 9.5%;
    height: 18%;

    min-width: 0;
    min-height: 0;
    padding: 0;
    margin: 0;

    appearance: none;
    border: none;
    border-radius: 0;
    background: transparent;
    background-image: none;
    box-shadow: none;

    cursor: pointer;
  }

  /* 이미지 속 확인 버튼 클릭 영역 */
  #phase1-error-overlay .phase1-error-ok {
    position: absolute;

    left: 33.7%;
    top: 70.4%;
    width: 32.6%;
    height: 18.5%;

    display: flex;
    align-items: center;
    justify-content: center;

    min-width: 0;
    min-height: 0;
    padding: 0;
    margin: 0;

    appearance: none;
    border: none;
    border-radius: 0;
    background: transparent;
    background-image: none;
    box-shadow: none;

    color: #111111;
    font-family: Tahoma, "Gulim", sans-serif;
    font-size: clamp(9px, 3vw, 17px);
    font-weight: normal;
    letter-spacing: -0.7px;

    cursor: pointer;
  }

/* 확인 버튼 내부 글씨만 위로 이동 */
#phase1-error-overlay .phase1-error-ok span {
  display: inline-block;

  font-family: "Gulim", sans-serif !important;
  font-size: 13px !important;
  font-weight: normal !important;
  letter-spacing: 0px !important;
  line-height: 1;

  transform: translateY(-1px);
  white-space: nowrap;
}

/* 확인 버튼 기본 상태: 점선 없음 */
#phase1-error-overlay .phase1-error-ok {
  outline: none;
}

/* 마우스로 누르는 동안 점선 표시 */
#phase1-error-overlay .phase1-error-ok:active::after {
  content: "";
  position: absolute;
  inset: 3px;
  border: 1px dotted #222222;
  pointer-events: none;
}

/* 키보드로 선택했을 때도 점선 표시 */
#phase1-error-overlay .phase1-error-ok:focus-visible {
  outline: 1px dotted #222222;
  outline-offset: -3px;
}

/* 오류창 본문: DepartureMono */
#phase1-error-overlay .phase1-error-message {
  font-family: "DepartureMono", monospace !important;
  font-weight: normal;
  font-synthesis: none;
}

/* 확인 버튼: 기존 Galmuri11 유지 */
#phase1-error-overlay .phase1-error-ok span {
  font-family: "Galmuri11", sans-serif !important;
}


/* XP 오류창 파란 제목 표시줄 드래그 영역 */
#phase1-error-overlay .phase1-error-drag-handle {
  position: absolute;
  left: 0;
  top: 0;
  width: 86%;
  height: 22%;

  background: transparent;
  user-select: none;
  touch-action: none;
}

/* 두 번째 오류창 이후: 불규칙하게 떨리는 점 */
#story-bubble.phase1-ending-wave .phase1-wave-char {
  display: inline-block;
  animation: phase1BrokenWave 1.1s steps(1, end) infinite;
}

/* 프레임이 끊기는 듯한 불규칙한 떨림 */
@keyframes phase1BrokenWave {
  0%, 100% {
    transform: translate(0, 0);
  }
  9% {
    transform: translate(-1px, 0);
  }
  19% {
    transform: translate(1px, -1px);
  }
  30% {
    transform: translate(0, -1px);
  }
  43% {
    transform: translate(0, 1px);
  }
  48% {
    transform: translate(1px, 1px);
  }
  61% {
    transform: translate(-1px, 0);
  }
  74% {
    transform: translate(1px, 0);
  }
  87% {
    transform: translate(-1px, 1px);
  }
}

/* 세 번째 오류 연출: 오류창 전체가 불규칙하게 떨림 */
#phase1-error-overlay .phase1-error-window.phase1-flood-shake {
  animation: phase1FloodShake 1.5s steps(1, end) infinite;
}

@keyframes phase1FloodShake {
  0%, 100% {
    transform: translate(0, 0);
  }
  12% {
    transform: translate(1px, -1px);
  }
  25% {
    transform: translate(-2px, 1px);
  }
  39% {
    transform: translate(0, -2px);
  }
  53% {
    transform: translate(2px, 1px);
  }
  68% {
    transform: translate(-1px, 0);
  }
  82% {
    transform: translate(1px, 2px);
  }
  93% {
    transform: translate(-1px, -1px);
  }
}

/* 오류창 폭주 중: 더 불규칙하고 강한 독백 떨림 */
@keyframes phase1BrokenWaveIntense {
  0%, 100% {
    transform: translate(0, 0);
  }
  11% {
    transform: translate(-2px, 1px);
  }
  24% {
    transform: translate(1px, -2px);
  }
  38% {
    transform: translate(-1px, 2px);
  }
  52% {
    transform: translate(2px, -1px);
  }
  67% {
    transform: translate(-2px, -1px);
  }
  81% {
    transform: translate(1px, 1px);
  }
  93% {
    transform: translate(0, -2px);
  }
}

/* 세 번째 오류창: 글자 하나하나가 느리게 떨리는 효과 */
#phase1-error-overlay .phase1-flood-text {
  display: inline-block;
  white-space: nowrap;
}

#phase1-error-overlay .phase1-flood-char {
  display: inline-block;
  animation-name: phase1FloodCharJitter;
  animation-timing-function: steps(1, end);
  animation-iteration-count: infinite;
}

@keyframes phase1FloodCharJitter {
  0%, 100% {
    transform: translate(0, 0);
  }
  13% {
    transform: translate(-1px, 0);
  }
  28% {
    transform: translate(0, -1px);
  }
  41% {
    transform: translate(1px, 0);
  }
  57% {
    transform: translate(0, 1px);
  }
  73% {
    transform: translate(-1px, -1px);
  }
  88% {
    transform: translate(1px, 1px);
  }
}

/* 엔딩 독백: 아래로 내려가며 페이드아웃 */
#story-bubble.phase1-ending-fadeout {
  animation: phase1BubbleFadeOut 0.5s ease-in forwards !important;
  pointer-events: none;
}

@keyframes phase1BubbleFadeOut {
  from {
    opacity: 1;
    transform: translateY(0);
  }

  to {
    opacity: 0;
    transform: translateY(12px);
  }
}

/* 중앙 OK 클릭 시 모든 오류창 글자 정지 */
#phase1-error-overlay.phase1-flood-frozen .phase1-flood-char {
  animation-play-state: paused !important;
}

/* 세 번째 오류창 이후: 더 심하게 일그러지는 독백 */
#story-bubble.phase1-ending-distort .phase1-wave-char {
  display: inline-block;
  animation-name: phase1EndingDistort;
  animation-timing-function: steps(1, end);
  animation-iteration-count: infinite;
  will-change: transform, opacity;
}

/* 마지막 독백: 느리고 불규칙하게 균열이 생기는 움직임 */
@keyframes phase1EndingDistort {
  0%, 100% {
    transform: translate(0, 0) scale(1, 1) skew(0deg, 0deg);
    opacity: 1;
  }
  10% {
    transform: translate(-1px, 0) scale(1.05, 0.95) skew(-3deg, 0deg);
    opacity: 1;
  }
  22% {
    transform: translate(1px, -1px) scale(0.95, 1.08) skew(2deg, -2deg);
    opacity: 0.9;
  }
  35% {
    transform: translate(-2px, 1px) scale(1.08, 0.9) skew(-4deg, 1deg);
    opacity: 1;
  }
  48% {
    transform: translate(2px, -1px) scale(0.9, 1.1) skew(3deg, -3deg);
    opacity: 0.85;
  }
  61% {
    transform: translate(-1px, 2px) scale(1.04, 0.94) skew(-2deg, 2deg);
    opacity: 1;
  }
  74% {
    transform: translate(1px, 1px) scale(0.96, 1.05) skew(1deg, -2deg);
    opacity: 0.9;
  }
  88% {
    transform: translate(0, -2px) scale(1.06, 0.92) skew(-3deg, 0deg);
    opacity: 1;
  }
}

`;

document.head.appendChild(style);

  // =================================
  // 오류창 생성 및 닫기 기능
  // =================================

  function showErrorWindow(message, onClose) {

    // 오류창은 한 번에 하나만 표시
    document.getElementById("phase1-error-overlay")?.remove();

    const overlay = document.createElement("div");

    overlay.id = "phase1-error-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "시스템 오류");

    
overlay.innerHTML = `
  <div class="phase1-error-window">

    <!-- 상단 제목 -->
    <div class="phase1-error-title">
      Error
    </div>

    <!-- 가운데 오류 문구 -->
<div class="phase1-error-message"></div>

<!-- 파란 제목 표시줄 드래그 영역 -->
<div class="phase1-error-drag-handle" aria-hidden="true"></div>

<!-- 이미지에 그려진 X 버튼 클릭 영역 -->
    <button
      type="button"
      class="phase1-error-close"
      aria-label="오류창 닫기"
    ></button>

    <!-- 이미지에 그려진 확인 버튼 -->
    <button
  type="button"
  class="phase1-error-ok"
><span>OK</span></button>

  </div>
`;


    overlay.querySelector(
      ".phase1-error-message"
    ).textContent = message;

    // XP 오류창 드래그 이동 기능
const errorWindow = overlay.querySelector(".phase1-error-window");
const dragHandle = overlay.querySelector(".phase1-error-drag-handle");

let dragging = false;
let startX = 0;
let startY = 0;
let offsetX = 0;
let offsetY = 0;
let originalX = 0;
let originalY = 0;

// 파란 제목 표시줄을 누르면 드래그 시작
dragHandle.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "mouse" && event.button !== 0) return;

  dragging = true;

  startX = event.clientX;
  startY = event.clientY;

  originalX = offsetX;
  originalY = offsetY;

  dragHandle.setPointerCapture(event.pointerId);
  event.preventDefault();
});

// 마우스를 움직이는 동안 오류창 전체 이동
dragHandle.addEventListener("pointermove", (event) => {
  if (!dragging) return;

  offsetX = originalX + event.clientX - startX;
  offsetY = originalY + event.clientY - startY;

  errorWindow.style.transform =
    `translate(${offsetX}px, ${offsetY}px)`;
});

// 마우스를 놓으면 드래그 종료
function stopDragging(event) {
  if (!dragging) return;

  dragging = false;

  if (dragHandle.hasPointerCapture(event.pointerId)) {
    dragHandle.releasePointerCapture(event.pointerId);
  }
}

dragHandle.addEventListener("pointerup", stopDragging);
dragHandle.addEventListener("pointercancel", stopDragging);

    let closed = false;

    const closeWindow = () => {
      if (closed) return;

      closed = true;
      overlay.remove();
      onClose();
    };

    overlay.querySelector(
      ".phase1-error-close"
    ).addEventListener("click", closeWindow);

    overlay.querySelector(
      ".phase1-error-ok"
    ).addEventListener("click", closeWindow);

        document.body.appendChild(overlay);
    playPhase1ErrorSound();

  }


  // 엔딩 독백을 아래로 내려가며 사라지게 하기
function fadeOutEndingBubble() {
  const bubble = document.getElementById("story-bubble");

  if (!bubble || bubble.hidden) return;

  bubble.classList.add("phase1-ending-fadeout");

  // 사라지는 애니메이션이 끝나면 독백창 숨기기
  setTimeout(() => {
    if (!bubble.classList.contains("phase1-ending-fadeout")) return;

    window.hideStoryBubble?.();
    bubble.classList.remove("phase1-ending-fadeout");
  }, 500);
}

  // 세 번째 오류창 문구를 글자 단위로 나누기
function setFloodLetterText(target, text) {
  const wrapper = document.createElement("span");
  wrapper.className = "phase1-flood-text";

  Array.from(text).forEach((char, index) => {
    const span = document.createElement("span");

    span.className = "phase1-flood-char";
    span.textContent = char === " " ? "\u00A0" : char;

    // 글자마다 서로 다른 속도와 타이밍으로 떨림
    span.style.animationDuration =
      `${2.8 + (index % 7) * 0.26}s`;

    span.style.animationDelay =
      `${-(index * 0.17 + (index % 5) * 0.09)}s`;

    wrapper.appendChild(span);
  });

  target.replaceChildren(wrapper);
}

function showDistortedEndingBubble() {
  const text = "............................";

  window.showStoryBubble?.(text);

  const bubble = document.getElementById("story-bubble");
  const bubbleText = bubble?.querySelector(".story-bubble-text");

  if (!bubble || !bubbleText) return;

  bubble.classList.remove("phase1-ending-wave", "phase1-ending-fadeout");
  bubble.classList.add("phase1-ending-distort");

  const characters = Array.from(text).map((char, index) => {
    const span = document.createElement("span");
    span.className = "phase1-wave-char";
    span.textContent = char;

    span.style.animationDuration =
  `${0.7 + (index % 6) * 0.11}s`;

    span.style.animationDelay =
      `${-(index * 0.12 + (index % 4) * 0.07)}s`;

    return span;
  });

  bubbleText.replaceChildren(...characters);
}

  // 세 번째 오류 연출: XP 오류창이 연속으로 쏟아짐
function showErrorFlood() {
  document.getElementById("phase1-error-overlay")?.remove();

  const overlay = document.createElement("div");
overlay.id = "phase1-error-overlay";
overlay.style.pointerEvents = "auto";
document.body.appendChild(overlay);

  const TOTAL = 17;
  let count = 0;
  let topZ = 1;

  const timer = setInterval(() => {
    if (!overlay.isConnected || count >= TOTAL) {
      clearInterval(timer);
      return;
    }

    const i = count++;

    // 마지막 18번째 오류창을 중앙 오류창으로 지정
const isCenter = i === TOTAL - 1;

    const win = document.createElement("div");

    win.className = "phase1-error-window";
    win.style.animationDelay = `${-i * 0.17}s`;
win.style.animationDuration = `${1.3 + (i % 6) * 0.2}s`;
    win.style.position = "absolute";
    win.style.pointerEvents = "auto";
    win.style.zIndex = String(topZ++);

    const width = Math.min(280, window.innerWidth - 24);
    const height = width * 277 / 500;

 // 주변 17개 오류창을 중앙 부근에 불규칙하게 배치
const clusterPositions = [
  [-180, -105],
  [-60, -145],
  [75, -120],
  [190, -95],
  [-210, -30],
  [-110, -55],
  [20, -65],
  [135, -35],
  [210, 5],
  [-190, 55],
  [-80, 20],
  [65, 45],
  [175, 95],
  [-155, 130],
    [-25, 125],
  [105, 140]
];

// 마지막 오류창만 화면 정중앙
const [dx, dy] = isCenter
  ? [0, 0]
  : clusterPositions[i];

const x = (window.innerWidth - width) / 2 + dx * 0.85;
const y = (window.innerHeight - height) / 2 + dy * 0.85;

    win.style.width = `${width}px`;
    win.style.left = `${Math.max(8, Math.min(window.innerWidth - width - 8, x))}px`;
    win.style.top = `${Math.max(8, Math.min(window.innerHeight - height - 8, y))}px`;

    win.innerHTML = `
      <div class="phase1-error-title">Error</div>
      <div class="phase1-error-message"></div>
      <div class="phase1-error-drag-handle" aria-hidden="true"></div>
      <button type="button" class="phase1-error-close" aria-label="오류창 닫기"></button>
      <button type="button" class="phase1-error-ok"><span>OK</span></button>
    `;

    // 세 번째 오류 연출: 기억하라는 메시지
// 세 번째 오류창 문구와 글자별 떨림 효과
const floodMessage = win.querySelector(".phase1-error-message");

setFloodLetterText(floodMessage, "REMEMBER ■■■■■.");

// 세 번째 오류창의 기존 글씨 크기 유지
floodMessage.style.fontSize = "20px";

    // 각각의 오류창을 독립적으로 닫기
    const close = () => {
      win.remove();

      if (count >= TOTAL &&
          !overlay.querySelector(".phase1-error-window")) {
        overlay.remove();
      }
    };

    const closeButton = win.querySelector(".phase1-error-close");
const okButton = win.querySelector(".phase1-error-ok");

if (isCenter) {
  // 마지막 중앙 오류창 전용 이벤트
  let memoryRevealed = false;

  // 일그러지는 독백이 나타날 때까지 OK 버튼 잠금
  okButton.disabled = true;
  okButton.style.opacity = "1";

  // 중앙 오류창은 X로 닫히지 않도록 설정
  closeButton.addEventListener("click", (event) => {
    event.preventDefault();
  });

  okButton.addEventListener("click", () => {

    // 두 번째 클릭: 기억 속으로 진입
if (memoryRevealed) {

  // 눈 감기 연출이 중복 실행되지 않도록 방지
  if (okButton.dataset.transitionScheduled === "true") return;

  if (typeof window.startPhase2Transition !== "function") {
    console.error("[게임] phase2-transition.js 연결을 확인하세요.");
    return;
  }

  okButton.dataset.transitionScheduled = "true";

// REMEMBER 클릭 후 2초간 기존 화면 유지
setTimeout(() => {
  window.startPhase2RememberBlur?.();
}, 2000);

// 블러가 3.5초간 진행된 후 눈꺼풀 닫기 시작
setTimeout(() => {
  window.startPhase2Transition();
}, 5500);

  return;
}

// 첫 번째 클릭: 소희의 이름 공개
memoryRevealed = true;

    // 모든 오류창의 글자 떨림 정지
    overlay.classList.add("phase1-flood-frozen");

    // 가려진 이름 SOHEE 공개
    const message = win.querySelector(".phase1-error-message");
    setFloodLetterText(message, "REMEMBER SOHEE.");

    // 버튼 문구 변경
   const buttonText = okButton.querySelector("span");
buttonText.textContent = "REMEMBER";

// 본문과 동일한 DepartureMono 폰트 사용
buttonText.style.setProperty("font-family", "DepartureMono", "important");
buttonText.style.setProperty("font-size", "15px", "important");
buttonText.style.setProperty("letter-spacing", "0px", "important");

  });

} else {
  // 주변 오류창은 장식용: X와 OK 버튼 클릭 불가
  closeButton.style.pointerEvents = "none";
  okButton.style.pointerEvents = "none";

  // 키보드 Tab으로도 선택되지 않도록 설정
  closeButton.tabIndex = -1;
  okButton.tabIndex = -1;
}

    // 각각의 오류창도 파란 제목 표시줄로 이동 가능
    const handle = win.querySelector(".phase1-error-drag-handle");
    let pointerId = null;
    let downX = 0;
    let downY = 0;
    let initialLeft = 0;
    let initialTop = 0;

    handle.addEventListener("pointerdown", (event) => {

         // 중앙 오류창만 드래그 및 맨 앞으로 가져오기 허용
  if (!isCenter) return;

      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (pointerId !== null) return;

      pointerId = event.pointerId;
      downX = event.clientX;
      downY = event.clientY;
      initialLeft = parseFloat(win.style.left);
      initialTop = parseFloat(win.style.top);

      win.style.zIndex = String(topZ++);
      handle.setPointerCapture(event.pointerId);
      event.preventDefault();
    });

    handle.addEventListener("pointermove", (event) => {
      if (pointerId !== event.pointerId) return;

      const nextLeft = initialLeft + event.clientX - downX;
      const nextTop = initialTop + event.clientY - downY;

      win.style.left =
        `${Math.max(8, Math.min(window.innerWidth - win.offsetWidth - 8, nextLeft))}px`;

      win.style.top =
        `${Math.max(8, Math.min(window.innerHeight - win.offsetHeight - 8, nextTop))}px`;
    });

    const stopDragging = (event) => {
      if (pointerId !== event.pointerId) return;
      pointerId = null;

      if (handle.hasPointerCapture(event.pointerId)) {
        handle.releasePointerCapture(event.pointerId);
      }
    };

    handle.addEventListener("pointerup", stopDragging);
    handle.addEventListener("pointercancel", stopDragging);

    // 주변 오류창이 먼저 쏟아지고 중앙 오류창은 0.5초 늦게 등장
if (isCenter) {
  setTimeout(() => {
    if (overlay.isConnected) {
      overlay.appendChild(win);
      playPhase1ErrorSound();

      // 중앙 오류창 등장 2초 후 일그러지는 독백 표시
setTimeout(() => {
  if (win.isConnected) {
    showDistortedEndingBubble();

    // 독백이 나타났으므로 중앙 OK 버튼 잠금 해제
    okButton.disabled = false;
  }
}, 2000);
    }
  }, 1200);
} else {
  overlay.appendChild(win);
  playPhase1ErrorSound();
}

  }, 50);
}

  // =================================
  // 1페이즈 엔딩 이벤트씬
  // =================================

  function runEndingScene() {


if (document.documentElement.dataset.gamePhase !== "1") return;


    if (started || finished) return;
    started = true;

    // 마지막 필수 독백을 읽을 시간을 확보
    // X를 눌러야 진행되는 방식은 아님
    setTimeout(() => {

      // 이벤트 017
      window.triggerStoryEvent?.(
        "phase1-ending-monologue"
      );

      // 10초 뒤 첫 번째 오류창
      setTimeout(() => {

        window.hideStoryBubble?.();

        showErrorWindow("FORGET ■■■■■ NOT.", () => {

          // 첫 번째 오류창을 닫으면 이벤트 018
window.triggerStoryEvent?.(
  "phase1-ending-silence"
);

// 두 번째 오류창 등장 3.5초 전 페이드아웃 시작
// 0.5초 동안 사라지고, 이후 3초간 정적 유지
setTimeout(() => {
  fadeOutEndingBubble();
}, 6500);

// 10초 뒤 두 번째 오류창
setTimeout(() => {

            window.hideStoryBubble?.();

            showErrorWindow(
              "YOU ARE A MU■DE■ER.",
              () => {

                // 두 번째 오류창 종료 후 침묵 독백에 물결 효과 적용
const bubble = document.getElementById("story-bubble");
const bubbleText = bubble?.querySelector(".story-bubble-text");

if (bubble && bubbleText) {
  
  const silenceText = "....................";

  // 동일한 독백을 다시 표시
  window.showStoryBubble?.(silenceText);

  // 특별한 물결 애니메이션 활성화
  bubble.classList.add("phase1-ending-wave");

  // 점 하나하나를 분리해 서로 다른 타이밍으로 움직이기
  const characters = Array.from(silenceText).map((char, index) => {
    const span = document.createElement("span");
    span.className = "phase1-wave-char";
    span.textContent = char;
    span.style.animationDelay = `${-(index * 0.137 + (index % 5) * 0.07)}s`;
span.style.animationDuration = `${3.4 + (index % 7) * 0.3}s`;
    return span;
  });

  bubbleText.replaceChildren(...characters);

  // 세 번째 오류창 등장 3.5초 전 페이드아웃 시작
// 0.5초 후 독백이 사라지고, 3초간 정적 유지
setTimeout(() => {
  fadeOutEndingBubble();
}, 6500);

// 떨리는 독백 등장 5초 후 오류창 폭주
setTimeout(() => {

  // 독백의 떨림 효과 해제
  bubble.classList.remove("phase1-ending-wave");

  // 기존 독백창 숨기기
  window.hideStoryBubble?.();

  // 세 번째 오류창 폭주 시작
  showErrorFlood();

}, 10000);

}


                // 엔딩 이벤트씬 완료
// 기존 엔딩 시퀀스 중복 실행 방지
finished = true;

// 1페이즈 완료 상태 변경 및 완료 신호는
// 기억 영상과 재부팅 연출이 끝난 뒤 연결할 예정
              }
            );

          }, ERROR_WAIT_MS);
        });

      }, ERROR_WAIT_MS);

    }, OPENING_PAUSE_MS);
  }

  // =================================
  // 필수 독백 15개 발견 여부 확인
  // =================================

  function startIfReady() {


if (document.documentElement.dataset.gamePhase !== "1") return;


    // 2페이즈에서는 1페이즈 엔딩 실행 방지
if (document.documentElement.dataset.gamePhase === "2") return;

    if (started || finished) return;

    if (
      !window.getPhase1MonologueProgress?.().completed
    ) return;

    // 인트로 / 부팅 장면이 끝난 다음 시작
    if (document.querySelector(".story-scene")) {

      const introObserver = new MutationObserver(() => {

        if (!document.querySelector(".story-scene")) {

          introObserver.disconnect();
          runEndingScene();
        }
      });

      introObserver.observe(document.body, {
        childList: true,
        subtree: true
      });

      return;
    }

    runEndingScene();
  }

  // 필수 독백을 마지막으로 발견했을 때 시작
  document.addEventListener(
    "game:phase1-monologues-complete",
    startIfReady
  );

  // 이미 15개를 발견한 저장 데이터도 처리
  startIfReady();

})();
