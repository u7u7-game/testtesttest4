
(() => {
  // ================================
  // 게임 시작 독백
  // ================================
  
const introLines = [

  `약 일주일 전,
나는 눈을 떴다.

새까만 어둠을 뚫고 가장 먼저 눈에 들어온 광경은
새까만 어둠과 대비되는 새하얀 천장.

내가 누워있는 곳은 병원이었다.

나와 눈이 마주친 어머니는
특별한 반응 없이 무미건조한 말투로 내가 겪은 사건에 대해 말해주었고

그 결과, 나는 교통사고로 인하여 일주일 동안을 병실에 누워있게 됐다는 사실을 알게 되었다.

그리고 곧이어 병실 문을 열고 찾아온 주치의는
나의 상태를 살펴본 뒤 눈에 띄는 이상이 없자
기계적인 이미지를 완성시키는 안경을 치켜올리며 물었다.`,

  `“마지막 기억은 무엇입니까?”

실소가 터져 나왔다.
그런 허접한 질문 따위 하는 게 나의 주치의라니.
나는 곧바로 그의 말에 반박하려 입을 열었으나,

.
.
.

어째서인지, 선명한 기억이 떠오르지 않았다.
그때부터 나는 식은땀을 흘렸고,
무엇이든 떠올려보려 생각을 하고 또 했지만,

.
.
.

아무것도 떠오르지 않았다.`,

`결국 주치의는 나를 뒤로하고 어머니와 이야기를 나누기 시작했다.
여전히 패닉 상태에 빠져있던 나의 귓가에 간신히 닿는 목소리는,

「기억상실증」, 「후유증」 과 같은,

나의 상태를 여실히 드러내는 단어를 말하고 있었다.`,


`한참 뒤, 주치의가 병실을 빠져나가고,
어머니는 나에게 「내가 겪은 사고」에 대해 조금 더 자세한 설명을 첨언했다.

어머니의 말에 따르면,

나는 제자 한 명을 조수석에 태우고 가고 있었고,
갑작스럽게 끼어든 트럭에 의해 차량이 뒤집히는 전복 사고가 발생했다고.
그 사고에서, 나는 다행히 가벼운 뇌진탕 증상과 함께 타박상을 입은 것이 전부였으나
조수석에 타고 있던 제자는 그 자리에서 즉사했다고 한다.`,


`어머니의 말을 듣자 잊어버린 기억이 조금은 되돌아오는 것만 같았다.

맞아, 나는…….

고등학교의 교사였지.`,


`다행히 몸에는 별 이상이 없었던 나는
안정을 취하면 서서히 기억이 돌아올 것이라는 주치의의 소견을 끝으로
퇴원 수속을 마칠 수가 있었다.

그렇게 집으로 돌아온 나는 안정적으로 휴식을 취한 덕분에
조금씩 나를 둘러싼 기억들들 되찾을 수 있었지만
「사고」에 대해선 여전히 그 어떠한 기억의 조각도 찾아낼 수 없었다.

조수석에 타고 있던 그 아이는 누구일까?
라는 의문이 머릿속을 침식하듯 맴돌았지만
이제 어느 정도 의식과 기억을 되찾은 나는 곧 근무 중이던 고등학교로 복귀해야만 했기에
마음을 정돈하고자 집안을 정리하기 시작했다.`,


`그리고, 그 과정에서
나는 발견하고야 만 것이다.

.
.
.

어쩌면, 소실된 나의 기억을 되찾을 수 있는 매개체.

.
.
.

내가, 그 아이에게 주었던

.
.
.

노트북.`,


`그 노트북을 손에 쥔 순간

.
.
.

실루엣에 가까웠던 그 아이의 모습이 선명해졌다.

.
.
.

그 아이의 이름은

.
.
.

소희. 이소희.`,


`내가 가장 아끼던,

.
.
.

나의 제자.

.
.
.`,


`사고를 겪게 된 그날,
나는 소희를 데려다주기 위해 운전대를 잡았고,
나의 부주의로 인하여,
소희는.............................
..................................
..................................

.
.
.`,


`이제는 소희가 이 세상에 존재하지 않는다는 사실과,
소희에 대한 기억이 어렴풋이 떠오를 때마다,
목울대가 시큰거렸다.

나를 바라보며 환하게 웃어주던 소희.
맑은 목소리로 내게 인사하던 소희.

그런 소희는 이제
.
.
.

이 세상에 존재하지 않았다.`,

`소희가 보고 싶었다.

.
.
.

손을 뻗어 소희에게 닿고 싶었다.

.
.
.

그래서 나는, 소희가 사용하던 나의 노트북의 전원을 켰다.
소희의 흔적을,
소희가 이 노트북에 남겨놓은 기억을,
그리워하기 위해.`




];

// ================================
// 모바일 인트로 독백 자동 페이지 분할
// PC에서는 기존 페이지 구성 유지
// ================================

function getResponsiveIntroLines() {
  const isTouchDevice =
    window.matchMedia("(pointer: coarse)").matches ||
    navigator.maxTouchPoints > 0;

  // PC에서는 원본 인트로 12페이지 그대로 사용
  if (!isTouchDevice && window.innerWidth > 700) {
    return introLines;
  }

  // 현재 화면의 실제 가로·세로 크기
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;

  // 한 줄에 들어가는 한글 글자 수 추정
  const charsPerRow = Math.max(
    10,
    Math.floor((screenWidth - 100) / 20)
  );

  // 한 페이지에 보여줄 최대 줄 수
  // 아래 SKIP과 ▶ 버튼의 공간은 별도로 확보
  const maxRows = Math.max(
    6,
    Math.min(15, Math.floor((screenHeight - 160) / 36))
  );

  // 기존 줄바꿈과 화면에서 자동으로 접히는 줄 계산
  function countRows(text) {
    return String(text).split("\n").reduce((total, line) => {
      const characters = Array.from(line).length;

      return total + Math.max(
        1,
        Math.ceil(characters / charsPerRow)
      );
    }, 0);
  }

  const result = [];

  for (const originalText of introLines) {
    // 원래 독백의 문단 구분을 최대한 보존
    const paragraphs = String(originalText)
      .trim()
      .split(/\n[ \t]*\n/);

    let currentPage = "";
    let currentRows = 0;

    function finishPage() {
      if (currentPage.trim()) {
        result.push(currentPage.trim());
      }

      currentPage = "";
      currentRows = 0;
    }

    function addText(text, separator) {
      const hasContent = currentPage.length > 0;

      const extraRows =
        countRows(text) +
        (hasContent && separator === "\n\n" ? 1 : 0);

      if (
        hasContent &&
        currentRows + extraRows > maxRows
      ) {
        finishPage();
      }

      const needsSeparator = currentPage.length > 0;

      currentPage +=
        (needsSeparator ? separator : "") + text;

      currentRows +=
        countRows(text) +
        (needsSeparator && separator === "\n\n" ? 1 : 0);
    }

    for (const paragraph of paragraphs) {
      // 한 문단이 들어갈 경우 문단 단위로 배치
      if (countRows(paragraph) <= maxRows) {
        addText(paragraph, "\n\n");
        continue;
      }

      // 아주 긴 문단만 기존 줄바꿈 단위로 분할
      finishPage();

      for (const line of paragraph.split("\n")) {
        addText(line, "\n");
      }

      finishPage();
    }

    finishPage();
  }

  return result;
}


  // ================================
  // 독백 화면 디자인
  // ================================
  const style = document.createElement("style");

  style.textContent = `
    
  
  
  
.story-scene {
  position: fixed;
  inset: 0;
  z-index: 2147483647;

  background: #000000;

  display: flex;
  align-items: stretch;
  justify-content: center;

  padding: 24px 30px;
  box-sizing: border-box;

  color: #ffffff;
  font-family: "Gulim", "굴림", sans-serif;
  cursor: default;
}


    


.story-dialogue {
position: relative;
  width: 100%;
  max-width: none;
  height: 100%;
  min-height: 0;

  padding: 24px 30px;

  background: #14161b;
  border: 1px solid rgba(255, 255, 255, 0.2);

  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  text-align: left;
}

    
.story-line {
  min-height: 65px;

  font-family: "Gulim", "굴림", sans-serif;
  font-size: 20px;
  font-weight: normal;
  line-height: 1.45;

  color: #ffffff;



text-shadow:
  3px 3px 0px #000000,
  2px 2px 0px #000000;




  white-space: pre-wrap;
  word-break: keep-all;

  text-align: left;
}


    
.story-hint {
  position: absolute;
  right: 22px;
  bottom: 20px;

  font-size: 16px;
font-family: "Gulim", "굴림", sans-serif;
font-weight: normal;
  color: #c3c9d2;
  text-align: right;
  margin: 0;
}


    

.story-skip {
  position: absolute;
  bottom: 20px;
  left: 22px;
  top: auto;
  right: auto;

  appearance: none;
  -webkit-appearance: none;

  background: transparent;
  border: none;
  outline: none;
  box-shadow: none;

  color: #aeb8c4;
  font-size: 24px;
  font-family: "Gulim", "굴림", sans-serif;
  font-weight: normal;
  letter-spacing: 1px;

  padding: 4px 6px;
  cursor: pointer;
  z-index: 2;

  -webkit-tap-highlight-color: transparent;
}

.story-skip:hover {
  color: #ffffff;
}

.story-skip:focus,
.story-skip:focus-visible,
.story-skip:active {
  outline: none !important;
  outline-offset: 0 !important;
  border: none !important;
  box-shadow: none !important;
  background: transparent !important;
}



/* ================================
   Windows XP 스타일 부팅 화면
================================ */

.story-scene.story-booting {
  padding: 0;
  cursor: default;
}

.story-boot-screen {
  width: 100%;
  height: 100%;
  background: #000000;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  font-family: Tahoma, "Gulim", sans-serif;
  color: #ffffff;
}

.story-boot-logo {
  font-size: 52px;
  letter-spacing: -2px;
  font-weight: normal;
}

.story-boot-logo strong {
  font-size: 56px;
  font-weight: bold;
  color: #ffffff;
}


/* Windows XP 스타일 로딩바 */
.story-boot-loading {
  position: relative;

  width: 220px;
  height: 18px;
  margin-top: 65px;

  background: linear-gradient(
    180deg,
    #080808,
    #000000
  );

  border: 1px solid #777777;
  border-radius: 9px;

  box-shadow:
    inset 0 1px 3px rgba(0, 0, 0, 0.9),
    0 0 2px rgba(255, 255, 255, 0.15);

  overflow: hidden;
  box-sizing: border-box;
}

/* 푸른색 로딩 막대 3개 */
.story-boot-loading::after {
  content: "";

  position: absolute;
  top: 3px;
  left: 0;

  width: 63px;
  height: 10px;

  background:
    linear-gradient(
      180deg,
      #184c9c 0%,
      #378bfa 30%,
      #8dc7ff 50%,
      #347fdd 75%,
      #12376f 100%
    ) 0 0 / 17px 100% no-repeat,

    linear-gradient(
      180deg,
      #184c9c 0%,
      #378bfa 30%,
      #8dc7ff 50%,
      #347fdd 75%,
      #12376f 100%
    ) 23px 0 / 17px 100% no-repeat,

    linear-gradient(
      180deg,
      #184c9c 0%,
      #378bfa 30%,
      #8dc7ff 50%,
      #347fdd 75%,
      #12376f 100%
    ) 46px 0 / 17px 100% no-repeat;

  filter: drop-shadow(
    0 0 2px rgba(52, 134, 255, 0.6)
  );

  animation: storyBootMove 2.5s linear infinite;
}

/* 부드럽게 흐르는 로딩 애니메이션 */
@keyframes storyBootMove {
  from {
    transform: translateX(-75px);
  }

  to {
    transform: translateX(235px);
  }
}


/* 환영합니다 화면 */

/* =================================
   Windows XP 환영 화면
================================= */

.story-boot-welcome {
  position: relative;

  width: 100%;
  height: 100%;

  display: flex;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;
  overflow: hidden;

  /* XP 특유의 밝은 파란 배경 */
  background:
    radial-gradient(
      ellipse at 5% 5%,
      rgba(220, 235, 255, 0.35) 0%,
      rgba(220, 235, 255, 0) 40%
    ),
    linear-gradient(
      180deg,
      #5481d8 0%,
      #5280d6 100%
    );

  /* 고전 XP 스타일 글씨 */
  color: #ffffff;
  font-family: "Gulim", "굴림", sans-serif;
  font-size: 42px;
  font-style: italic;
  font-weight: normal;
  letter-spacing: 1px;

  text-shadow:
    1px 1px 2px rgba(30, 55, 110, 0.65);

  transform: none;
}

/* 화면 위쪽 진한 파란색 띠 */
.story-boot-welcome::before {
  content: "";

  position: absolute;
  top: 0;
  left: 0;
  right: 0;

  height: 9%;

  background: linear-gradient(
    180deg,
    #0036a0 0%,
    #0644b8 100%
  );

  border-bottom: 2px solid #1c4bb7;
  box-sizing: border-box;
}

/* 화면 아래쪽 진한 파란색 띠 */
.story-boot-welcome::after {
  content: "";

  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;

  height: 11%;

  background: linear-gradient(
    180deg,
    #2836a3 0%,
    #20258e 100%
  );

  border-top: 2px solid #3448b3;
  box-sizing: border-box;
}




/* 고전 게임 스타일 텍스트 그림자 */
.story-line,
.story-skip,
.story-hint {
  

text-shadow:
  3px 3px 0px #000000,
  2px 2px 0px #000000;


}


/* =================================
   Windows XP Home Edition 부팅 화면
================================= */

.story-xp-home-screen {
  width: 100%;
  height: 100%;
  background: #000000;

  display: flex;
  align-items: center;
  justify-content: center;

  color: #ffffff;
  font-family: Tahoma, Arial, sans-serif;
}

.story-xp-home-center {
  width: 100%;
  max-width: 640px;

  display: flex;
  flex-direction: column;
  align-items: center;

  transform: translateY(-10px);
}

/* 로고와 Windows XP 글씨 */

.story-xp-home-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;

  margin-bottom: 35px;
}

.story-xp-home-icon {
  width: 65px;
  height: 65px;
  object-fit: contain;
}

.story-xp-home-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1;
}

.story-xp-home-microsoft {
  font-size: 13px;
  color: #d7d7d7;
  margin-bottom: 4px;
}

.story-xp-home-title {
  font-size: 42px;
  font-weight: normal;
  letter-spacing: -1px;
  white-space: nowrap;
}

.story-xp-home-title span {
  color: #f28c28;
  font-weight: bold;
}

.story-xp-home-edition {
  margin-top: 6px;
  font-size: 16px;
  color: #f28c28;
  align-self: flex-end;
}

/* 초록색 로딩바 */

.story-xp-home-loading {
  position: relative;

  width: 230px;
  height: 18px;

  background: #080808;
  border: 1px solid #808080;
  border-radius: 8px;

  box-shadow: inset 0 1px 3px #000000;

  overflow: hidden;
  box-sizing: border-box;
}

/* 움직이는 초록 막대 3개 */

.story-xp-home-loading-bars {
  position: absolute;
  top: 3px;
  left: 0;

  width: 64px;
  height: 10px;

  background:
    linear-gradient(
      180deg,
      #267c20,
      #80ff65 45%,
      #43c437 70%,
      #185f18
    ) 0 0 / 18px 100% no-repeat,

    linear-gradient(
      180deg,
      #267c20,
      #80ff65 45%,
      #43c437 70%,
      #185f18
    ) 23px 0 / 18px 100% no-repeat,

    linear-gradient(
      180deg,
      #267c20,
      #80ff65 45%,
      #43c437 70%,
      #185f18
    ) 46px 0 / 18px 100% no-repeat;

  filter: drop-shadow(0 0 2px rgba(66, 190, 55, 0.4));

  animation: storyXpHomeMove 1.5s linear infinite;
}

@keyframes storyXpHomeMove {
  from {
    transform: translateX(-75px);
  }

  to {
    transform: translateX(235px);
  }
}



/* =================================
   XP 부팅 화면 - PNG 이미지 배치
================================= */

/* 부팅 전체 화면 */
.story-xp-image-screen {
  position: relative;
  width: 100%;
  height: 100%;

  background: #000000;
  overflow: hidden;
}

/* 중앙 로고 + 진행바 영역 */


.story-xp-image-center {
  position: absolute;

  top: 46%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 90%;
  max-width: 650px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  gap: 55px;
}


/* 로고와 로딩바 가로 중앙 정렬 */
.story-xp-image-main,
.story-xp-home-loading {
  margin-left: auto;
  margin-right: auto;
  flex-shrink: 0;
}



/* XP 부팅 로딩바 가로 위치 미세 조정 */
.story-xp-image-center .story-xp-home-loading {
  position: relative;
  left: 0px;
}




/* 중앙 Windows XP 로고 이미지 */
.story-xp-image-main {
  display: block;

  width: 320px;
  max-width: 90%;
  max-height: 38vh;

  height: auto;
  object-fit: contain;
}

/* 왼쪽 아래 XP 연도 문구 */

.story-xp-image-left {
  position: absolute;

  left: 30px;
  bottom: 25px;

  width: 120px;
  max-width: 30vw;
  height: auto;

  object-fit: contain;
}


/* 오른쪽 아래 Microsoft 로고 */

.story-xp-image-right {
  position: absolute;

  right: 30px;
  bottom: 25px;

  width: 100px;
  max-width: 30vw;
  height: auto;

  object-fit: contain;
}




  `;

  document.head.appendChild(style);

  // ================================
  // 독백 재생 시스템
  // ================================
  let activeClose = null;


const bootSound = new Audio("./sounds/xp-boot.mp3");
bootSound.preload = "auto";
bootSound.volume = 0.6;


  function playStoryScene(lines, bootAfter = false, bootOnly = false) {
    if (!Array.isArray(lines) || lines.length === 0) return;

    if (activeClose) activeClose();

    const overlay = document.createElement("div");
    overlay.className = "story-scene";

    
overlay.innerHTML = `
  <div class="story-dialogue">

    <div class="story-line"></div>

    <button class="story-skip" type="button">
      SKIP &gt;&gt;
    </button>

    <div class="story-hint"></div>

  </div>
`;


    document.body.appendChild(overlay);

    const lineElement = overlay.querySelector(".story-line");
    const hintElement = overlay.querySelector(".story-hint");

    let index = 0;
    let typingTimer = null;

    let isBooting = false;
let bootTimers = [];

    
function updateHint() {
  hintElement.textContent = "▶";
}


    function showLine() {
      if (typingTimer !== null) {
        clearInterval(typingTimer);
      }

      const fullText = String(lines[index]);
      let charIndex = 0;

      lineElement.textContent = "";
      hintElement.textContent = "";

      typingTimer = setInterval(() => {
        charIndex++;
        lineElement.textContent =
          fullText.slice(0, charIndex);

        if (charIndex >= fullText.length) {
          clearInterval(typingTimer);
          typingTimer = null;
          updateHint();
        }
      }, 35);
    }



function startBootSequence() {
  if (isBooting) return;

  isBooting = true;

  // 기존 독백 화면을 부팅 화면으로 전환
  overlay.classList.add("story-booting");

  

overlay.innerHTML = `
  <div class="story-xp-image-screen">

    <!-- 중앙 Windows XP 로고 -->
    <div class="story-xp-image-center">

      <img
        src="./images/XP_(1).png"
        class="story-xp-image-main"
        alt="Windows XP"
      >

      <!-- 기존 초록색 로딩바 유지 -->
      <div class="story-xp-home-loading">
        <div class="story-xp-home-loading-bars"></div>
      </div>

    </div>

    <!-- 왼쪽 아래 연도 문구 -->
    <img
      src="./images/XP_(2).png"
      class="story-xp-image-left"
      alt="Windows XP 연도 문구"
    >

    <!-- 오른쪽 아래 Microsoft 로고 -->
    <img
      src="./images/XP_(3).png"
      class="story-xp-image-right"
      alt="Microsoft"
    >

  </div>
`;



  
/* 파란색 XP 환영 화면 + 시작음 */
bootTimers.push(setTimeout(() => {

  // 파란색 환영 화면 표시
  overlay.innerHTML = `
    <div class="story-boot-welcome">
      환영합니다
    </div>
  `;

  // Windows XP 시작음 재생
  bootSound.pause();
  bootSound.currentTime = 0;

  bootSound.play().catch(error => {
    console.warn("시작음 재생 실패:", error);
  });

}, 2400));


  // 부팅 완료 후 XP 바탕화면 표시
  bootTimers.push(setTimeout(() => {
    closeScene();
  }, 4100));
}


    function closeScene() {


      if (typingTimer !== null) {
        clearInterval(typingTimer);
        typingTimer = null;
      }

      bootTimers.forEach(clearTimeout);
bootTimers = [];

      window.removeEventListener("keydown", onKeyDown, true);
      overlay.remove();

      if (activeClose === closeScene) {
        activeClose = null;
      }
    }

    

function nextLine() {
  // 부팅 중에는 클릭으로 넘기지 않음
  if (isBooting) return;

  /* Phase 3 엔딩에서는 타이핑 중 넘김 금지 */
  if (
    overlay.classList.contains("p3-ending-no-fast-forward") &&
    typingTimer !== null
  ) {
    return;
  }

  if (typingTimer !== null) {

    clearInterval(typingTimer);
    typingTimer = null;

    lineElement.textContent = String(lines[index]);
    updateHint();
    return;
  }

  if (index < lines.length - 1) {
    index++;
    showLine();
  } else if (bootAfter) {
    // 인트로 마지막 페이지 후 부팅
    startBootSequence();
  } else {
    // 일반 독백은 바로 종료
    closeScene();
  }
}


    function onKeyDown(event) {
      if (event.key === "Enter" || event.key === " ") {
        if (event.target.closest?.(".story-skip")) return;

        event.preventDefault();
        event.stopPropagation();
        nextLine();
      }
    }

    
overlay.addEventListener("click", event => {
  if (event.target.closest(".story-skip")) {

    // 인트로에서는 남은 대사를 건너뛰고 부팅 시작
    if (bootAfter) {
      startBootSequence();
    } else {
      // 일반 중간 독백에서는 바로 종료
      closeScene();
    }

    return;
  }

  nextLine();
});


    window.addEventListener("keydown", onKeyDown, true);

    activeClose = closeScene;

if (bootOnly) {
  // 도입부 독백 없이 기존 XP 부팅만 재생
  startBootSequence();
} else {
  showLine();
}
  }

  // 나중에 다른 이벤트에서도 사용할 수 있도록 등록
window.playStoryScene = playStoryScene;

// 2페이즈 전환에서 기존 XP 부팅 연출 재사용
window.replayXpBoot = () => playStoryScene([""], true, true);

    // Phase 1에서 정상 시작할 때 인트로 실행
  if (document.documentElement.dataset.gamePhase === "1") {
    playStoryScene(getResponsiveIntroLines(), true);
  }
})();
