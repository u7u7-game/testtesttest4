// ========================================
// 2페이즈 - 주인공 독백 관리
// ========================================

(() => {

  // ========================================
  // 2페이즈 독백 데이터
  // ========================================

const phase2Messages = {

  // 001 : 재부팅 후 바탕화면 등장
  "phase2-desktop-first":
    "........................",
  // 002 : 재부팅 후 인터넷 최초 실행
  "phase2-internet-first":
    "무언가 바뀐 것 같다.\n아니, 확실히…….",
  // 003 : 소희의 집 - 블로그 메뉴 클릭
  "phase2-sohee-blog-tab-first":
    "내가 모르던 내용들이 추가된 것 같다…….",
  // 004 : 소희의 집 - 2018.06.28 일기 열람
"phase2-sohee-diary-20180628":
  "........................",
  // 005 : 2018.07.13 게시글 70% 확인
"phase2-sohee-diary-20180713":
    "...............나는....",
  // 006 : 2018.08.08 게시글 열람
"phase2-sohee-diary-20180808":
    "...내가, 소희를..........",
  // 007 : NiceChat 빨간 사고 뉴스 65% 확인
"phase2-nicechat-accident-news":
  "분명, 분명 사고였을 것이다. 아니, 사고여야만 한다.",
  // 008 : 박원빈과의 특정 메시지 발견
"phase2-nicechat-wonbin-message":
  "박원빈……. 웃기지도 않는군.",
  // 009 : 이찬영과의 특정 메시지 발견
"phase2-nicechat-chanyoung-message":
  "…………소희 너는 내가 전부가 아니었구나.",
  // 010 : MeTube 하단 앤톤 영상 발견
"phase2-metube-anton-video":
  "…………소희, 내가 너에게 얼마나 잘해줬는데. 너는 다른 녀석이나 보고 있고 말이지……….",
  // 011 : 사진 폴더 최초 진입
"phase2-documents-photos-first":
  "분명…….\n나의 기억 속 소희의 모습이다…………….",
  // 012 : 내 문서 - 문서 폴더 최초 진입
"phase2-documents-folder-first":
  "이런, 미처 삭제하지 못 했군……….",
  // 013 : Neighbor 최근 검색어 최초 발견
"phase2-neighbor-search-history-first":
  "소희 넌, 나에게서 도망가려 했던 거구나. 맞지?",
  

    

};


  // ========================================
  // 독백 발견 기록
  // ========================================

  // 페이지를 새로고침하면 초기화됨
  const seenEvents = new Set();

    // ========================================
  // 011 : 사진 폴더 최초 진입 독백
  // ========================================

  function watchPhase2PhotoFolder() {

    const windows = document.getElementById("windows");
    if (!windows) return;

    const eventId = "phase2-documents-photos-first";

    function checkPhotoFolder() {

      // 2페이즈에서만 실행
      if (!isPhase2()) return;

      // 이미 실행한 독백이면 중단
      if (seenEvents.has(eventId)) return;

      // 사진 폴더가 열렸는지 확인
      const photoFolder = windows.querySelector(
        ".window-content .xp-photo-grid"
      );

      if (!photoFolder) return;

      // 독백 실행
      triggerPhase2StoryEvent(eventId);
    }

    const observer = new MutationObserver(() => {
      checkPhotoFolder();

      if (seenEvents.has(eventId)) {
        observer.disconnect();
      }
    });

    observer.observe(windows, {
      childList: true,
      subtree: true
    });

    checkPhotoFolder();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      watchPhase2PhotoFolder,
      { once: true }
    );
  } else {
    watchPhase2PhotoFolder();
  }

  let desktopPending = false;
  let desktopObserver = null;


  // ========================================
  // 현재 2페이즈인지 확인
  // ========================================

  function isPhase2() {
    return (
      document.documentElement.dataset.gamePhase === "2"
    );
  }


  // ========================================
  // 2페이즈 독백 실행 함수
  // ========================================

  function triggerPhase2StoryEvent(eventId) {

  if (!isPhase2()) return false;

  if (!Object.prototype.hasOwnProperty.call(
    phase2Messages,
    eventId
  )) return false;

  if (seenEvents.has(eventId)) return false;

  if (typeof window.showStoryBubble !== "function") {
    return false;
  }

  const message = phase2Messages[eventId];

  if (typeof message !== "string" || !message.trim()) {
    return false;
  }

  // 기존 독백 말풍선 표시
  window.showStoryBubble(
    message,
    `phase2:${eventId}`
  );

  // ========================================
  // 독백 004 전용 애니메이션
  // ========================================

    if (
  eventId === "phase2-sohee-diary-20180628" ||
  eventId === "phase2-sohee-diary-20180713" ||
  eventId === "phase2-sohee-diary-20180808" ||
  eventId === "phase2-nicechat-accident-news" ||
  eventId === "phase2-documents-folder-first" ||
eventId === "phase2-neighbor-search-history-first"
) {

    const bubble = document.getElementById("story-bubble");
    const textElement = bubble?.querySelector(".story-bubble-text");

    if (textElement) {

      // 전용 애니메이션 CSS를 한 번만 생성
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

      // 글자 하나하나 분리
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
  }

  // 발견 기록 저장
  seenEvents.add(eventId);

  return true;
}


  // ========================================
  // 바탕화면 표시 상태 확인
  // ========================================

  function desktopIsVisible() {

    return (
      Boolean(document.getElementById("desktop")) &&
      !document.querySelector(".story-scene") &&
      !document.getElementById("phase2-eye-overlay")
    );

  }


  // ========================================
  // 이벤트 001 : 재부팅 후 첫 독백
  // ========================================

  function startPhase2DesktopMonologue() {

    if (!isPhase2()) return;

    if (seenEvents.has("phase2-desktop-first")) {
      return;
    }

    // 아직 부팅 화면이 있다면 종료될 때까지 기다림
    if (!desktopIsVisible()) {

      if (!desktopObserver && document.body) {

        desktopObserver = new MutationObserver(() => {

          if (desktopIsVisible()) {

            desktopObserver.disconnect();
            desktopObserver = null;

            startPhase2DesktopMonologue();

          }

        });

        desktopObserver.observe(document.body, {
          childList: true,
          subtree: true
        });

      }

      return;
    }

    if (desktopObserver) {
      desktopObserver.disconnect();
      desktopObserver = null;
    }

    if (desktopPending) return;

    desktopPending = true;

        // 바탕화면이 실제 표시된 뒤 2초 후 첫 독백 실행
    requestAnimationFrame(() => {

      window.setTimeout(() => {
        desktopPending = false;

        if (!isPhase2() || seenEvents.has("phase2-desktop-first")) {
          return;
        }

        if (desktopIsVisible()) {
          triggerPhase2StoryEvent("phase2-desktop-first");
        } else {
          startPhase2DesktopMonologue();
        }
      }, 2000);

    });

  }


  // ========================================
  // 재부팅 완료 이벤트 감지
  // ========================================

  document.addEventListener(
    "game:phase2-desktop-ready",
    startPhase2DesktopMonologue
  );


  // ========================================
  // 다른 파일에서도 사용 가능하도록 등록
  // ========================================

  window.triggerPhase2StoryEvent =
    triggerPhase2StoryEvent;

  // 발견 기록 확인용
  window.getPhase2MonologueProgress = () => ({
    seen: [...seenEvents],
    available: Object.keys(phase2Messages)
  });

    // ========================================
  // 012 : 내 문서 - 문서 폴더 최초 진입
  // ========================================

  function watchPhase2DocumentsFolder() {

    const windows = document.getElementById("windows");
    if (!windows) return;

    const eventId = "phase2-documents-folder-first";

    function checkDocumentsFolder() {

      // 2페이즈에서만 실행
      if (!isPhase2()) return;

      // 이미 실행한 경우 중단
      if (seenEvents.has(eventId)) return;

      // 문서 폴더가 화면에 나타났는지 확인
      const folder = windows.querySelector(
        ".window-content .xp-documents-detailview"
      );

      if (!folder) return;

      // 기존 독백 및 기괴한 애니메이션 실행
      if (triggerPhase2StoryEvent(eventId)) {
        observer.disconnect();
      }
    }

    const observer = new MutationObserver(
      checkDocumentsFolder
    );

    observer.observe(windows, {
      childList: true,
      subtree: true
    });

    checkDocumentsFolder();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      watchPhase2DocumentsFolder,
      { once: true }
    );
  } else {
    watchPhase2DocumentsFolder();
  }

})();