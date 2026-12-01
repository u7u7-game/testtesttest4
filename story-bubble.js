
(() => {

  // =================================
  // 주인공 독백 말풍선 디자인
  // =================================

  const style = document.createElement("style");

  style.textContent = `


  /* 둥근모 웹폰트 등록 */
  @font-face {
    font-family: "DungGeunMo";
    src: url("./fonts/DungGeunMo.woff2") format("woff2");
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }


    #story-bubble {
      position: fixed;

      right: 28px;
      bottom: 95px;

      width: 370px;
      max-width: calc(100vw - 40px);
      max-height: calc(100vh - 110px);

      box-sizing: border-box;
      padding: 22px 42px 22px 24px;

      background: rgba(22, 26, 34, 0.96);
      border: 2px solid #c2cbd6;
      border-radius: 7px;

      box-shadow: 4px 5px 0 rgba(0, 0, 0, 0.4);

      color: #ffffff;

      
      font-family: "DungGeunMo", "Gulim", sans-serif;
font-size: 16px;
font-weight: 400;
font-style: normal;
font-synthesis: none;
line-height: 1.6;

      z-index: 2147483000;

      overflow-y: auto;
      animation: storyBubbleAppear 0.2s ease-out;
    }

    #story-bubble[hidden] {
      display: none !important;
    }

    

#story-bubble .story-bubble-text {
  white-space: pre-wrap;
  word-break: break-all;
  text-align: justify;

  text-shadow: 1px 1px 0 #000000;
  letter-spacing: 0;
}



    
#story-bubble .story-bubble-close {
  position: absolute;

  top: 7px;
  right: 10px;

  /* XP 버튼의 기본 크기 설정 무시 */
  appearance: none;
  min-width: 0;
  min-height: 0;

  width: 22px;
  height: 22px;

  padding: 0;
  margin: 0;

  /* 버튼 내부의 X도 중앙 정렬 */
  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  border-radius: 0;
  background: transparent;
  box-shadow: none;

  font-size: 19px;
  line-height: 1;
  font-family: Arial, sans-serif;
  color: #bec8d5;

  cursor: pointer;
}


    #story-bubble .story-bubble-close:hover {
      color: #ffffff;
    }

        @keyframes storyBubbleAppear {
      from {
        opacity: 0;
        transform: translateY(12px);
      }

      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    /* ========================================
       스마트폰 독백창 반응형
       기존 PC 독백창 디자인 유지
    ======================================== */

    html[data-device-type="phone"] #story-bubble {
      left: 12px;
      right: 12px;

      bottom: calc(
        52px + env(safe-area-inset-bottom, 0px)
      );

      width: auto;
      max-width: none;

      max-height: calc(
        100dvh - 72px - env(safe-area-inset-bottom, 0px)
      );

      padding: 14px 52px 14px 16px;

      -webkit-overflow-scrolling: touch;
      overscroll-behavior-y: contain;
    }

    /* ========================================
       스마트폰 및 태블릿 X 버튼 터치 영역
    ======================================== */

    html:is(
      [data-device-type="phone"],
      [data-device-type="tablet"]
    ) #story-bubble .story-bubble-close {
      top: 3px;
      right: 3px;

      width: 40px;
      height: 40px;

      font-size: 20px;
      touch-action: manipulation;
    }

    /* ========================================
       스마트폰 가로 모드
       낮은 화면에서도 독백창 잘림 방지
    ======================================== */

    html[data-device-type="phone"][data-device-orientation="landscape"]
    #story-bubble {
      bottom: 46px;
      max-height: calc(100dvh - 58px);

      padding-top: 10px;
      padding-bottom: 10px;
    }
  `;

  document.head.appendChild(style);


  // =================================
  // 말풍선 HTML 생성
  // =================================

  const bubble = document.createElement("div");

  bubble.id = "story-bubble";
  bubble.hidden = true;

  bubble.innerHTML = `
    <div class="story-bubble-text"></div>

    <button
      type="button"
      class="story-bubble-close"
      aria-label="독백 닫기"
    >×</button>
  `;

  document.body.appendChild(bubble);

  const bubbleText = bubble.querySelector(
    ".story-bubble-text"
  );


  // =================================
  // 이벤트 중복 실행 방지
  // =================================

  const seenEvents = new Set();


  // =================================
  // 말풍선 표시 함수
  // =================================

  function showStoryBubble(text, eventId = null) {

    // 같은 이벤트를 한 번만 표시
    if (eventId && seenEvents.has(eventId)) {
      return;
    }

    if (eventId) {
      seenEvents.add(eventId);
    }

    bubbleText.textContent = String(text);

    bubble.hidden = false;

    // 등장 애니메이션 다시 실행
    bubble.style.animation = "none";
    void bubble.offsetWidth;
    bubble.style.animation = "";
  }


  // =================================
  // 말풍선 닫기 함수
  // =================================

  function hideStoryBubble() {
    bubble.hidden = true;
  }

  bubble.querySelector(".story-bubble-close")
    .addEventListener("click", event => {
      event.stopPropagation();
      hideStoryBubble();
    });


  // =================================
  // 다른 파일에서도 사용 가능하게 등록
  // =================================

  window.showStoryBubble = showStoryBubble;
  window.hideStoryBubble = hideStoryBubble;





})();
