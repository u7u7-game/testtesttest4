// ========================================
// 2페이즈 엔딩 - TXT 전체 확인 + 독백 전체 발견
// ========================================
(() => {

  const viewedDocuments = new Set();
  let endingStarted = false;

    // ========================================
  // 스마트폰 전용: 삭제 확인창 효과음 미리 준비
  // PC 기존 효과음 처리 유지
  // ========================================

  const mobileDeleteConfirmSound =
    document.documentElement.dataset.deviceType === "phone"
      ? new Audio("./sounds/error.mp4")
      : null;

  if (mobileDeleteConfirmSound) {
    mobileDeleteConfirmSound.preload = "auto";
    mobileDeleteConfirmSound.load();
  }

  function isPhase2() {
    return document.documentElement.dataset.gamePhase === "2";
  }

  // 현재 등록된 TXT 문서 ID 목록
  function requiredDocumentIds() {
    return (window.documentsData || [])
      .map(doc => doc.id)
      .filter(Boolean);
  }

  // 2페이즈에서 열린 메모장을 확인한 문서로 기록
  function collectViewedDocuments() {
    if (!isPhase2()) return;

    const required = new Set(requiredDocumentIds());

    document.querySelectorAll(
      '#windows .app-window[data-app^="txt-"]'
    ).forEach(win => {

      if (win.hidden || win.classList.contains("hidden")) return;

      const docId = win.dataset.app.slice(4);

      if (required.has(docId)) {
        viewedDocuments.add(docId);
      }

    });
  }

  // ========================================
  // 엔딩 조건 검사
  // ========================================
  function checkEnding() {

    if (endingStarted || !isPhase2()) return;

    collectViewedDocuments();

    const required = requiredDocumentIds();

    // 문서가 없거나 ID가 중복되면 진행하지 않음
    if (
      !required.length ||
      new Set(required).size !== required.length
    ) return;

    // 조건 1 : 모든 TXT 문서 확인
    if (!required.every(id => viewedDocuments.has(id))) return;

    // 조건 2 : 모든 2페이즈 독백 발견
    const progress = window.getPhase2MonologueProgress?.();

    if (
      !progress ||
      !Array.isArray(progress.available) ||
      !Array.isArray(progress.seen) ||
      !progress.available.length
    ) return;

    if (
      !progress.available.every(
        id => progress.seen.includes(id)
      )
    ) return;

    // 모든 조건 달성
    endingStarted = true;
    clearInterval(checkTimer);

    // 10초 뒤 마지막 독백
    setTimeout(() => {

      if (!isPhase2()) return;

      window.showStoryBubble?.(
        "이 컴퓨터에서 나의 흔적을 삭제하는 게 좋을 것 같다.",
        "phase2-ending-final-monologue"
      );

      // 5초 뒤 독백 닫고 삭제 확인창
      setTimeout(() => {

        window.hideStoryBubble?.();

        showDeleteConfirm();

      }, 5000);

    }, 10000);

  }

   
function showDeleteConfirm() {

  if (document.getElementById("phase2-delete-overlay")) return;

  // ========================================
  // 1페이즈 오류창과 동일한 디자인
  // ========================================
  if (!document.getElementById("phase2-delete-style")) {

    const style = document.createElement("style");
    style.id = "phase2-delete-style";

    style.textContent = `
      #phase2-delete-overlay {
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

      /* system.png 원본 이미지 */
      #phase2-delete-dialog {
        position: relative;

        width: 280px;
        max-width: 100%;
        aspect-ratio: 500 / 277;
        flex-shrink: 1;

        background-image: url("./images/system.png");
        background-position: center;
        background-repeat: no-repeat;
        background-size: 100% 100%;
      }

      /* 상단 제목 */
      #phase2-delete-title {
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

      /* 가운데 메시지 */
      
#phase2-delete-message {
  position: absolute;

  left: 0;
  top: 36%;
  width: 100%;
  height: 24%;

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 0 12px;
  box-sizing: border-box;

  color: #171717;
  font-family: "Galmuri11", sans-serif !important;
  font-size: 16px;
  font-weight: normal;
  font-synthesis: none;
  line-height: 1.35;

  text-align: center;
  white-space: normal;
  overflow-wrap: anywhere;
  pointer-events: none;
}

      /* 이미지 속 X 버튼 */
      #phase2-delete-close {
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

      /* 이미지 속 YES 버튼 */
      #phase2-delete-yes {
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
        cursor: pointer;
        outline: none;
      }

      /* YES 텍스트 */
      #phase2-delete-yes span {
        display: inline-block;

        font-family: "Galmuri11", sans-serif !important;
        font-size: 13px !important;
        font-weight: normal !important;
        letter-spacing: 0 !important;
        line-height: 1;

        transform: translateY(-1px);
        white-space: nowrap;
      }

      /* 마우스로 누르는 동안 점선 */
      #phase2-delete-yes:active::after {
        content: "";
        position: absolute;
        inset: 3px;
        border: 1px dotted #222222;
        pointer-events: none;
      }

      /* 키보드 선택 시 점선 */
      #phase2-delete-yes:focus-visible {
        outline: 1px dotted #222222;
        outline-offset: -3px;
      }

      /* 파란 제목 표시줄 드래그 */
      #phase2-delete-drag-handle {
        position: absolute;
        left: 0;
        top: 0;
        width: 86%;
        height: 22%;

        background: transparent;
        user-select: none;
        touch-action: none;
      }
    `;

    document.head.appendChild(style);
  }

  // ========================================
  // 확인창 생성
  // ========================================
  const overlay = document.createElement("div");
  overlay.id = "phase2-delete-overlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "시스템 삭제 확인");

  overlay.innerHTML = `
    <div id="phase2-delete-dialog">

      <div id="phase2-delete-title">
        System
      </div>

      <div id="phase2-delete-message">
        데이터를 삭제하시겠습니까?
      </div>

      <div
        id="phase2-delete-drag-handle"
        aria-hidden="true"
      ></div>

      <button
        type="button"
        id="phase2-delete-close"
        aria-label="창 닫기"
      ></button>

      <button
        type="button"
        id="phase2-delete-yes"
      ><span>YES</span></button>

    </div>
  `;

    document.body.appendChild(overlay);

    // 삭제 확인창 등장 효과음
  // PC: 기존 방식 유지
  // 스마트폰: 미리 준비한 효과음 사용
  const deleteConfirmSound =
    mobileDeleteConfirmSound ||
    new Audio("./sounds/error.mp4");

  if (mobileDeleteConfirmSound) {
    deleteConfirmSound.pause();
    deleteConfirmSound.currentTime = 0;
  }

  deleteConfirmSound.play().catch(error => {
    console.warn("[Phase 2] 오류 효과음 재생 실패:", error);
  });

  // ========================================
  // YES 버튼 클릭
  // ========================================
  const yesButton = overlay.querySelector("#phase2-delete-yes");

  yesButton.addEventListener("click", () => {

    window.phase2DeleteChoice = "yes";

    document.dispatchEvent(
      new CustomEvent("game:phase2-delete-choice", {
        detail: { choice: "yes" }
      })
    );

    overlay.remove();
  });

  // X 버튼 클릭
  overlay.querySelector("#phase2-delete-close")
    .addEventListener("click", () => {
      overlay.remove();
    });

  // ========================================
  // 1페이즈와 동일한 드래그 기능
  // ========================================
  const dialog = overlay.querySelector("#phase2-delete-dialog");
  const dragHandle = overlay.querySelector("#phase2-delete-drag-handle");

  let dragging = false;
  let startX = 0;
  let startY = 0;
  let offsetX = 0;
  let offsetY = 0;
  let originalX = 0;
  let originalY = 0;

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

  dragHandle.addEventListener("pointermove", (event) => {
    if (!dragging) return;

    offsetX = originalX + event.clientX - startX;
    offsetY = originalY + event.clientY - startY;

    dialog.style.transform =
      `translate(${offsetX}px, ${offsetY}px)`;
  });

  function stopDragging(event) {
    if (!dragging) return;

    dragging = false;

    if (dragHandle.hasPointerCapture(event.pointerId)) {
      dragHandle.releasePointerCapture(event.pointerId);
    }
  }

  dragHandle.addEventListener("pointerup", stopDragging);
  dragHandle.addEventListener("pointercancel", stopDragging);

  // 기본 선택 버튼
  yesButton.focus();
}


  // ========================================
  // 조건 자동 확인
  // ========================================
  const checkTimer = setInterval(checkEnding, 400);

  document.addEventListener("game:app-opened", checkEnding);

  // 개발 중 확인용
  window.getPhase2EndingProgress = () => ({
    documentsSeen: [...viewedDocuments],
    documentsRequired: requiredDocumentIds(),
    monologues: window.getPhase2MonologueProgress?.() || null,
    endingStarted
  });

})();
