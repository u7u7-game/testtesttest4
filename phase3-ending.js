
/* ========================================
   Phase 3 - 기억 회복 엔딩

   독백 005 확인
   → 10초 대기
   → 5초 동안 14단계 블러
   → Phase 2 원본 눈 감기
   → 기억 회상
======================================== */

(() => {
  "use strict";

  const WAIT_MS = 10000;
  const BLUR_MS = 3000;
  const BLUR_STEPS = 14;
  const MAX_BLUR_PX = 18;

  let endingScheduled = false;
  let endingStarted = false;


/* ========================================
   Phase 3 엔딩 - 텍스트 드래그 및 선택 방지
======================================== */

const p3NoSelectStyle = document.createElement("style");

p3NoSelectStyle.textContent = `
  /* Phase 3 엔딩의 일반 독백 */
  body.p3-ending-no-select .story-scene,
  body.p3-ending-no-select .story-scene *,

  /* 연타 이벤트 : 개발용 단독 테스트에도 적용 */
  #p3-ending-rapid-scene,
  #p3-ending-rapid-scene * {
    -webkit-user-select: none !important;
    user-select: none !important;
    -webkit-touch-callout: none;
  }
`;

document.head.appendChild(p3NoSelectStyle);

/* Phase 3 엔딩 진입 시 선택 방지 활성화 */
document.addEventListener(
  "game:phase3-ending-monologue-confirmed",
  () => {
    document.body.classList.add("p3-ending-no-select");
  }
);



/* ========================================
   Phase 3 엔딩 - 두 번째 기억 회상 구간
======================================== */

/* 기존 독백 화면이 완전히 닫힌 순간 감지 */
function p3WatchMemoryPageClose(scene, next) {
  if (!scene) return;

  const watcher = new MutationObserver(() => {
    if (scene.isConnected) return;

    watcher.disconnect();
    next();
  });

  watcher.observe(document.body, {
    childList: true
  });
}


/* 기존 인트로 독백 디자인으로 다음 회상 출력 */
function p3PlayMemoryPage(lines, color, next = null) {
  window.playStoryScene(lines, false);

  const scene = document.querySelector(".story-scene");
  if (!scene) return;

  /* Phase 3 엔딩 : 타이핑 완료 전 클릭 넘김 방지 */
  scene.classList.add("p3-ending-no-fast-forward");

  const dialogue = scene.querySelector(".story-dialogue");
  const line = scene.querySelector(".story-line");

  scene.style.background = "#000000";


  if (dialogue) {
    dialogue.style.background = "transparent";
    dialogue.style.border = "none";
    dialogue.style.boxShadow = "none";
  }

  if (line) {
    line.style.color = color;
  }



/* ========================================
   회상 009 : 4초 정적 후 반복 문장 도배
======================================== */

if (
  line && dialogue &&
  lines.some(item => String(item).startsWith(
    "나는 소희에게 다가가 소희의 어깨를 붙들고 물었다."
  ))
) {
  const firstLine =
    "나는 소희에게 다가가 소희의 어깨를 붙들고 물었다.";

  const repeatedPhrase =
    "도대체 누가 그런 나쁜 말을 알려준 거지? ";

    
  /* 반복 질문 부분에만 바탕체 적용 */
  function setFloodText(prefix, text) {
    const question = document.createElement("span");

    question.style.fontFamily = '"Batang", "바탕", serif';
    question.textContent = text;

    line.replaceChildren(
      document.createTextNode(prefix),
      question
    );
  }


  let started = false;
  let completed = false;

  const previousOverflow = dialogue.style.overflowY;
  const previousShrink = line.style.flexShrink;

  const guardClick = event => {
    event.preventDefault();
    event.stopImmediatePropagation();
  };

  const watcher = new MutationObserver(() => {
    const current = line.textContent;

    if (completed) {
      if (!current.startsWith(firstLine)) {
        dialogue.style.overflowY = previousOverflow;
        line.style.flexShrink = previousShrink;
        watcher.disconnect();
      }
      return;
    }

    if (started || current !== firstLine) return;

    started = true;
    scene.addEventListener("click", guardClick, true);

    /* 첫 문장 출력 완료 후 4초 정적 */
    setTimeout(() => {
      if (!scene.isConnected || line.textContent !== firstLine) {
        scene.removeEventListener("click", guardClick, true);
        watcher.disconnect();
        return;
      }

      dialogue.style.overflowY = "hidden";
      line.style.flexShrink = "0";

      /* ▶ 표시 바로 윗줄까지만 출력 */
      const arrowTop = scene.querySelector(".story-hint")
        ?.getBoundingClientRect().top;

      const bottomLimit = (
        arrowTop ??
        dialogue.getBoundingClientRect().bottom - 20
      ) - 10;

      /* 기존 약 10줄 여백 유지 */
      let blankLines = 11;
      let prefix = firstLine + "\n".repeat(blankLines);

      /* 작은 화면에서는 여백을 필요한 만큼 축소 */
      while (blankLines > 1) {
        
setFloodText(prefix, repeatedPhrase);


        if (
          line.getBoundingClientRect().bottom <= bottomLimit
        ) break;

        blankLines--;
        prefix = firstLine + "\n".repeat(blankLines);
      }

      /* 화면에 들어갈 수 있는 최대 반복 글자 수 계산 */
      const allRepeats = repeatedPhrase.repeat(100);

      let low = 0;
      let high = allRepeats.length;

      while (low < high) {
        const middle = Math.ceil((low + high) / 2);

        
setFloodText(prefix, allRepeats.slice(0, middle));


        if (
          line.getBoundingClientRect().bottom <= bottomLimit
        ) {
          low = middle;
        } else {
          high = middle - 1;
        }
      }

      const floodText =
        allRepeats.slice(0, low).trimEnd();

      /* 화면 측정 완료 후 첫 문장으로 복구 */
      line.textContent = firstLine;

      let position = 0;

      /* 반복 질문이 빠르게 쏟아지는 연출 */
      const floodTimer = setInterval(() => {
        if (
          !scene.isConnected ||
          !line.textContent.startsWith(firstLine)
        ) {
          clearInterval(floodTimer);
          scene.removeEventListener("click", guardClick, true);
          watcher.disconnect();
          return;
        }

        position = Math.min(
          position + 8,
          floodText.length
        );

        
setFloodText(prefix, floodText.slice(0, position));


        
/* 반복 문장이 약 2/3까지 출력되면 자동으로 다음 독백 */
if (position >= Math.ceil(floodText.length * 2 / 3)) {
  clearInterval(floodTimer);
  completed = true;

  // 클릭 방지 해제
  scene.removeEventListener("click", guardClick, true);

  // 플레이어가 클릭한 것처럼 다음 독백으로 이동
  if (scene.isConnected) {
    scene.click();
  }
}


      }, 25);

    }, 4000);
  });

  watcher.observe(line, {
    childList: true,
    characterData: true,
    subtree: true
  });
}



  /* 엔딩에서는 SKIP 버튼 없음 */
  scene.querySelector(".story-skip")?.remove();

  if (next) {
    p3WatchMemoryPageClose(scene, next);
  }
}





function p3ShowRedPixelMemory(next) {

  /* 흰색 독백 종료 후 1초간 암전 */
  setTimeout(() => {

    const video = document.createElement("video");

    video.src = "./videos/transition_2.mp4";
    video.playsInline = true;
    video.preload = "auto";
    video.controls = false;

    Object.assign(video.style, {
      position: "fixed",
      inset: "0",
      width: "100%",
      height: "100%",
      objectFit: "contain",
      background: "#000000",
      zIndex: "2147483647"
    });

    let finished = false;

    /* 영상 종료 즉시 다음 독백으로 전환 */
    function finishVideo() {
      if (finished) return;
      finished = true;

      video.pause();
      video.remove();

      next();
    }

    video.addEventListener("ended", finishVideo, {
      once: true
    });

    video.addEventListener("error", () => {
      console.warn("전환 영상을 불러오지 못했습니다.");
      finishVideo();
    }, { once: true });

    document.body.appendChild(video);

    video.play().catch(error => {
      console.warn("전환 영상 재생 실패:", error);
      finishVideo();
    });

  }, 1000);

}





/* ========================================
   Phase 3 엔딩 : 기억 속 연타 장면
======================================== */

function p3StartRapidClickScene() {
  if (document.getElementById("p3-ending-rapid-scene")) return;

  const scene = document.createElement("div");
  scene.id = "p3-ending-rapid-scene";
  scene.className = "story-scene";

  scene.innerHTML = `
    <div class="story-dialogue">
      <div class="story-line"></div>
      <div class="story-hint">▶</div>
    </div>
  `;

  const dialogue = scene.querySelector(".story-dialogue");
  const line = scene.querySelector(".story-line");
  const hint = scene.querySelector(".story-hint");

  scene.style.background = "#000000";

  dialogue.style.background = "transparent";
  dialogue.style.border = "none";
  dialogue.style.boxShadow = "none";

  line.style.color = "red";

  document.body.appendChild(scene);

  /* 연타 횟수와 독백 */
  const stages = [
    { text: "나는, 더욱 힘을 실어,", clicks: 10 },
    { text: "더더욱, 힘을 실어,", clicks: 12 }
  ];

  

let stageIndex = 0;
let clickCount = 0;
let locked = false;

/* 연타 이벤트 전체에 흐르는 심장 박동 */
const rapidBeat = new Audio("./sounds/beat.mp4");
rapidBeat.loop = true;
rapidBeat.volume = 0.75;

function startRapidBeat() {
  if (rapidBeat.paused) {
    rapidBeat.play().catch(error => {
      console.warn("심장 박동 재생 실패:", error);
    });
  }
}


/* 연타 장면 전용 심장 박동 소리 */
const beatAudio = new Audio("./sounds/beat.mp4");
beatAudio.loop = true;
beatAudio.volume = 0.75;

function playRapidBeat() {
  if (!beatAudio.paused) return;

  beatAudio.play().catch(error => {
    console.warn("심장 박동 소리 재생 실패:", error);
  });
}

function stopRapidBeat() {
  beatAudio.pause();
  beatAudio.currentTime = 0;
}


  

let rapidTypingTimer = null;

/* 연타 이벤트의 모든 독백을 한 글자씩 출력 */
function typeRapidText(text) {
  locked = true;

  if (rapidTypingTimer !== null) {
    clearInterval(rapidTypingTimer);
    rapidTypingTimer = null;
  }

  line.textContent = "";
  hint.textContent = "";

  let charIndex = 0;

  rapidTypingTimer = setInterval(() => {
    if (!scene.isConnected) {
      clearInterval(rapidTypingTimer);
      rapidTypingTimer = null;
      return;
    }

    charIndex++;

    line.textContent = text.slice(0, charIndex);

    if (charIndex >= text.length) {
      clearInterval(rapidTypingTimer);
      rapidTypingTimer = null;

      hint.textContent = "▶";
      locked = false;
    }
  }, 35);
}


/* 마지막 독백 : 끊기는 프레임 타이핑 + 2초 정적 */
function typeRapidFinalText(text) {
  locked = true;

  if (rapidTypingTimer !== null) {
    clearTimeout(rapidTypingTimer);
    rapidTypingTimer = null;
  }

  line.textContent = "";
  hint.textContent = "";

  let charIndex = 0;

  /* '내 가 소 희 를'과 동일한 프레임 간격 */
  const frameDelays = [250, 170, 340, 210, 300];

  function showNextCharacter() {
    if (!scene.isConnected) return;

    charIndex++;
    line.textContent = text.slice(0, charIndex);

    if (charIndex >= text.length) {
      rapidTypingTimer = null;

      /* 모든 글자 출력 후 2초 동안 클릭 불가 */
      setTimeout(() => {
        if (!scene.isConnected) return;

        hint.textContent = "▶";
        locked = false;
      }, 2000);

      return;
    }

    rapidTypingTimer = setTimeout(
      showNextCharacter,
      frameDelays[(charIndex - 1) % frameDelays.length]
    );
  }

  rapidTypingTimer = setTimeout(showNextCharacter, 200);
}




/* 첫 번째와 두 번째 연타 독백 */

function showStage() {
  clickCount = 0;

  /* 첫 번째 연타에서만 심장 박동 시작 */
  if (stageIndex === 0) {
    startRapidBeat();
  }

  typeRapidText(stages[stageIndex].text);
}






 
function onClick() {
  /* 자동 재생이 차단되었을 경우 클릭으로 재생 */
  if (stageIndex < stages.length) {
    startRapidBeat();
  }

  if (locked) return;


    /* '숨 막혀요' 독백을 넘기면 다음 장면 신호 발송 */
    if (stageIndex >= stages.length) {
      scene.remove();

      document.dispatchEvent(
        new Event("game:phase3-ending-rapid-click-finished")
      );

      return;
    }

    

clickCount += 1;

    


/* 기존 좌우 흔들림 애니메이션 복구 */
line.style.left = "0px";
line.style.top = "0px";
line.style.filter = "";

line.animate(
  [
    {
      transform: "translateX(0)",
      filter: "brightness(1)"
    },
    {
      transform: `translateX(${clickCount % 2 ? -4 : 4}px)`,
      filter: "brightness(1.7)"
    },
    {
      transform: "translateX(0)",
      filter: "brightness(1)"
    }
  ],
  {
    duration: 110,
    easing: "steps(2, end)"
  }
);




    /* 필요한 클릭 횟수에 도달할 때까지 유지 */
    if (clickCount < stages[stageIndex].clicks) return;

    

locked = true;
stageIndex += 1;

/* 두 번째 연타까지 모두 끝났을 때만 심장 박동 종료 */
if (stageIndex >= stages.length) {
  rapidBeat.pause();
  rapidBeat.currentTime = 0;
}

/* 연타 완료 후 잠깐 멈추고 다음 대사 */
setTimeout(() => {


      if (!scene.isConnected) return;

      
if (stageIndex < stages.length) {

  /* 첫 번째 연타 종료 2초 후 점 세 개 표시 */
  line.textContent = ".\n.\n.";
  hint.textContent = "";

  /* 점 세 개를 2초간 보여준 후 두 번째 연타 시작 */
  setTimeout(() => {
    if (!scene.isConnected) return;
    showStage();
  }, 2000);

  return;
}


      
/* 마지막 연타 완료 - 한 글자씩 출력 */

typeRapidFinalText("숨 막혀요…….\n\n.\n.\n.");



    
    }, 2000);

  }

  scene.addEventListener("click", onClick);

  showStage();
}

/* ========================================
   Phase 3 엔딩 : 연타 종료 후 기억 회복
======================================== */

let p3AfterRapidStarted = false;

document.addEventListener(
  "game:phase3-ending-rapid-click-finished",
  () => {
    if (p3AfterRapidStarted) return;
    p3AfterRapidStarted = true;

    /* 완전한 검은 화면 */
    const blackout = document.createElement("div");
    blackout.id = "p3-ending-after-rapid-blackout";

    Object.assign(blackout.style, {
      position: "fixed",
      inset: "0",
      zIndex: "2147483647",
      background: "#000000",
      overflow: "hidden",
      pointerEvents: "auto"
    });

    document.body.appendChild(blackout);


/* ========================================
   Phase 3 엔딩 : 기억 단절 타이핑 연출
   불규칙한 프레임 → 2초 정적 → ▶
======================================== */

function p3PlayStaggeredMemory(text, color, next) {
  const scene = document.createElement("div");
  scene.className = "story-scene";

  scene.innerHTML = `
    <div class="story-dialogue">
      <div class="story-line"></div>
      <div class="story-hint"></div>
    </div>
  `;

  const dialogue = scene.querySelector(".story-dialogue");
  const line = scene.querySelector(".story-line");
  const hint = scene.querySelector(".story-hint");

  scene.style.background = "#000000";
  scene.style.userSelect = "none";
  scene.style.webkitUserSelect = "none";

  dialogue.style.background = "transparent";
  dialogue.style.border = "none";
  dialogue.style.boxShadow = "none";

  line.style.color = color;

  let charIndex = 0;
  let canContinue = false;
  let finished = false;

  /* 일정하지 않은 글자 출력 간격 */
  const frameDelays = [250, 170, 340, 210, 300];

  function finishTyping() {
    /* 마지막 글자 출력 후 2초간 정적 */
    setTimeout(() => {
      if (!scene.isConnected) return;

      canContinue = true;
      hint.textContent = "▶";
    }, 2000);
  }

  function showNextCharacter() {
    if (!scene.isConnected) return;

    charIndex++;

    line.textContent = text.slice(0, charIndex);

    if (charIndex >= text.length) {
      finishTyping();
      return;
    }

    const delay =
      frameDelays[(charIndex - 1) % frameDelays.length];

    setTimeout(showNextCharacter, delay);
  }

  function goNext() {
    if (!canContinue || finished) return;

    finished = true;
    canContinue = false;

    window.removeEventListener("keydown", onKeyDown, true);
    scene.remove();

    if (typeof next === "function") {
      next();
    }
  }

  function onKeyDown(event) {
    if (event.key !== "Enter" && event.key !== " ") return;

    event.preventDefault();
    event.stopPropagation();

    goNext();
  }

  scene.addEventListener("click", goNext);
  window.addEventListener("keydown", onKeyDown, true);

  document.body.appendChild(scene);

  /* 첫 글자부터 프레임 단위로 출력 */
  setTimeout(showNextCharacter, 200);
}


    /* ========================================
       영상 이후 흰색 기억 회상
    ======================================== */

    
function showWhiteMemory() {
  const memoryPages = [
    {
      color: "#ffffff",
      lines: [
        // 기억 회상 018
        `정신을 차렸을 때,
소희는 누워있었다.
꼭, 잠에 든 것과도 같이…….`,

        
        // 기억 회상 019
        `손을 뻗어 소희의 뺨을 만졌다.
서늘한 감촉이 손가락을 타고 전해졌다.`
      ]
    },

    // 기억 회상 020 : 프레임 단위로 출력
    {
      color: "#ffffff",
      staggered: true,
      lines: [
        `그제야 나는 현실을 깨닫게 됐다.`
      ]
    },


    
{
  color: "#ffffff",
  staggered: true,
  lines: [
    // 기억 회상 021
    `내 가 소 희 를 …….`
  ]
},


    

{
  color: "red",
  staggered: true,
  lines: [
    // 기억 회상 022 : 빨간 글씨
    `죽 ■ 다`
  ]
},



    {
      color: "#ffffff",
      lines: [
        // 기억 회상 023
        `모든 기억을 되찾자 목이 메말라왔다.
식은땀이 온몸을 타고 흘러내린다.
온몸의 모든 혈관이 수축되는 듯한 긴박함이 느껴졌다.`,

        // 기억 회상 024
        `.
.
.

.
.
.

.
.
.`,

        // 기억 회상 025
        `그러나, 이 기억은…….
나는, 이 기억을…….`,

        
        // 기억 회상 026
        `충분히…….`
      ]
    },

    // 기억 회상 027 : 특수 타이핑 + 선택지
    {
  finalStaggeredChoice: true,
  color: "red"
}
  ];


/* ========================================
   회상 027 : 끊기는 타이핑 → 느린 점 → 선택지
======================================== */

function p3PlayFinalMemoryChoice() {
  const scene = document.createElement("div");
  scene.className = "story-scene";
  scene.style.background = "#000000";
  scene.style.cursor = "default";

  scene.innerHTML = `
    <div class="story-dialogue">
      <div class="story-line"></div>
      <div class="story-hint"></div>
    </div>
  `;

  const dialogue = scene.querySelector(".story-dialogue");
  const line = scene.querySelector(".story-line");
  const hint = scene.querySelector(".story-hint");

  dialogue.style.background = "transparent";
  dialogue.style.border = "none";
  dialogue.style.boxShadow = "none";

  line.style.color = "red";

  document.body.appendChild(scene);

  const sentence = Array.from("「망각」할 수 있을 것이다…….");
  const dots = Array.from(".\n.\n.\n\n.\n.\n.");

  const frameDelays = [250, 170, 340, 210, 300];

  let sentenceIndex = 0;
  let dotIndex = 0;

  /* 첫 번째 : 문장이 프레임 단위로 끊기며 등장 */
  function typeSentence() {
    if (!scene.isConnected) return;

    line.textContent += sentence[sentenceIndex++];

    if (sentenceIndex < sentence.length) {
      const delay =
        frameDelays[(sentenceIndex - 1) % frameDelays.length];

      setTimeout(typeSentence, delay);
    } else {
      /* 문장 완성 후 2초간 정적 */
      setTimeout(() => {
        if (!scene.isConnected) return;

        line.textContent += "\n\n";
        typeDots();
      }, 2000);
    }
  }

  /* 두 번째 : 점이 하나씩 느리게 등장 */
  function typeDots() {
    if (!scene.isConnected) return;

    const char = dots[dotIndex++];
    line.textContent += char;

    if (dotIndex < dots.length) {
      setTimeout(
        typeDots,
        char === "." ? 450 : 90
      );
    } else {
      /* 기존 선택지 처리 코드에 출력 완료 알림 */
      hint.textContent = "▶";
    }
  }

  
  setTimeout(typeSentence, 200);
}

/* ========================================
   기억 회상 020~021 : 숨소리 연출
======================================== */


  const breathAudio = new Audio("./sounds/breath.mp4");
  breathAudio.volume = 0.85;
  breathAudio.loop = false;

  let breathStarted = false;

  /* '그제야 나는 현실을 깨닫게 됐다.' 출력 감지 */
  const breathWatcher = new MutationObserver(() => {
    if (breathStarted) return;

    const lines = document.querySelectorAll(
      ".story-scene .story-line"
    );

    const targetAppeared = Array.from(lines).some(line =>
      line.textContent.trimStart().startsWith("그제야 나는")
    );

    if (!targetAppeared) return;

    breathStarted = true;
    breathWatcher.disconnect();

    /* 해당 독백부터 숨소리 재생 */
    breathAudio.play().catch(error => {
      console.warn("숨소리 재생 실패:", error);
    });
  });

  breathWatcher.observe(document.body, {
    childList: true,
    characterData: true,
    subtree: true
  });

  /* 각 회상 구간을 차례로 실행 */
  function playNextMemoryPage(index) {

    if (index >= memoryPages.length) {
      // 다음 단계에서 엔딩 선택지를 연결할 예정
      document.dispatchEvent(
        new Event("game:phase3-ending-choice-ready")
      );
      return;
    }

    

const page = memoryPages[index];

/* 회상 027 : 빨간색 특수 타이핑과 선택지 */
if (page.finalStaggeredChoice === true) {
  p3PlayFinalMemoryChoice();
  return;
}

/* 기억 회상 021, 022는 프레임 단위로 출력 */


if (page.staggered === true) {

  /* 회상 020 첫 글자 출력 직전 숨소리 시작 */
  if (page.lines[0].startsWith("그제야 나는") && !breathStarted) {
    breathStarted = true;
    breathWatcher.disconnect();

    breathAudio.play().catch(error => {
      console.warn("숨소리 재생 실패:", error);
    });
  }

  p3PlayStaggeredMemory(
    page.lines[0],
    page.color,

    () => {

      /* '내 가 소 희 를' 페이지를 넘기는 순간 숨소리 종료 */
      if (page.lines[0].includes("내 가 소 희 를")) {
        breathWatcher.disconnect();
        breathAudio.pause();
        breathAudio.currentTime = 0;
      }

      playNextMemoryPage(index + 1);
    }
  );
  return;
}



/* 나머지 독백은 기존 방식 유지 */
p3PlayMemoryPage(
  page.lines,
  page.color,
  () => playNextMemoryPage(index + 1)
);

} // playNextMemoryPage 함수 종료

playNextMemoryPage(0);

} // showWhiteMemory 함수 종료



    /* ========================================
       2초간 암전 후 시그널아웃 영상
    ======================================== */

    setTimeout(() => {
      if (!blackout.isConnected) return;

      const video = document.createElement("video");

      
video.src = "./videos/transition_3.mp4";

      video.playsInline = true;
      video.preload = "auto";
      video.controls = false;

      Object.assign(video.style, {
        position: "absolute",
        inset: "0",
        width: "100%",
        height: "100%",
        objectFit: "contain",
        background: "#000000"
      });

      blackout.appendChild(video);

      let videoFinished = false;

      function finishVideo() {
        if (videoFinished) return;
        videoFinished = true;

        video.pause();
        video.remove();

        /* 영상 종료 후 0.6초간 암전 */
        setTimeout(showWhiteMemory, 600);
      }

      video.addEventListener(
        "ended",
        finishVideo,
        { once: true }
      );

      video.addEventListener(
        "error",
        () => {
          console.warn(
            "시그널아웃 영상을 불러올 수 없습니다:",
            video.src
          );
          finishVideo();
        },
        { once: true }
      );

      video.play().catch(finishVideo);

    }, 2000);
  }
);




/* ========================================
   Phase 3 엔딩 : 마지막 독백 아래 선택지
======================================== */

let p3ChoiceActive = false;
let p3ChoiceBusy = false;

function p3AttachChoice(scene, line, hint) {
  if (p3ChoiceActive) return;
  p3ChoiceActive = true;

  hint.textContent = "";
  hint.style.display = "none";
  scene.style.cursor = "default";

  const choices = document.createElement("div");
  choices.id = "p3-ending-memory-choice";

  Object.assign(choices.style, {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-start",
    gap: "8px",
    marginTop: "36px"
  });

  
choices.innerHTML = `
  <button type="button" data-memory-choice="delete"><span class="p3-choice-arrow">▶ </span><span class="p3-choice-label">기억을 삭제한다</span></button>
  <button type="button" data-memory-choice="preserve"><span class="p3-choice-arrow">▶ </span><span class="p3-choice-label">기억을 보존한다</span></button>
`;


 
choices.querySelectorAll("button").forEach(button => {
  Object.assign(button.style, {
    padding: "0",
    border: "0",
    background: "transparent",
    color: "#e53935",
    font: '24px/1.5 "Gulim", "굴림", sans-serif',
    textAlign: "left",
    textShadow: "3px 3px 0 #000000",
    cursor: "pointer"
  });
});


/* 마지막 선택지 : Phase 2 독백의 기괴한 글자 일그러짐 효과 */
if (!document.getElementById("p3-choice-wave-style")) {
  const style = document.createElement("style");
  style.id = "p3-choice-wave-style";

   style.textContent = `
    /* Phase 3 엔딩 선택지의 기본 버튼 테두리 제거 */
    #p3-ending-memory-choice button,
    #p3-ending-memory-choice button:hover,
    #p3-ending-memory-choice button:active,
    #p3-ending-memory-choice button:focus,
    #p3-ending-memory-choice button:focus-visible {
      appearance: none !important;
      -webkit-appearance: none !important;
      border: none !important;
      outline: none !important;
      outline-offset: 0 !important;
      box-shadow: none !important;
      background: transparent !important;
      -webkit-tap-highlight-color: transparent;
    }

    #p3-ending-memory-choice .p3-choice-wave-char {
      display: inline-block;
      white-space: pre;
      animation-name: p3ChoiceSilenceWave;
      animation-timing-function: steps(1, end);
      animation-iteration-count: infinite;
    }

    @keyframes p3ChoiceSilenceWave {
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
      #p3-ending-memory-choice .p3-choice-wave-char {
        animation: none;
      }
    }
  `;

  document.head.appendChild(style);
}

function p3DistortChoiceText(target, text, offset = 0) {
  const fragment = document.createDocumentFragment();

  Array.from(text).forEach((char, index) => {
    const i = index + offset;
    const span = document.createElement("span");

    span.className = "p3-choice-wave-char";
    span.textContent = char;

    span.style.animationDelay =
      `${-(i * 0.137 + (i % 5) * 0.07)}s`;

    span.style.animationDuration =
      `${3.4 + (i % 7) * 0.3}s`;

    fragment.appendChild(span);
  });

  target.replaceChildren(fragment);
}

choices.querySelectorAll("button").forEach(button => {
  const arrow = button.querySelector(".p3-choice-arrow");
  const label = button.querySelector(".p3-choice-label");

  p3DistortChoiceText(arrow, arrow.textContent);
  p3DistortChoiceText(label, label.textContent, 2);
});


  /* 마지막 점 아래 한 줄을 띄우고 선택지 삽입 */
  line.insertAdjacentElement("afterend", choices);

  function choose(button) {
    if (p3ChoiceBusy) return;

    /* 기억을 삭제한다 선택 */
    if (button.dataset.memoryChoice === "delete") {
      p3ChoiceBusy = true;

      scene.remove();

      document.dispatchEvent(
        new Event("game:phase3-ending-memory-delete-confirmed")
      );

      return;
    }

    /* 기억을 보존한다 선택 */
    p3ChoiceBusy = true;


/* '기억을 보존한다' 글자만 픽셀 모자이크 처리 */
const label = button.querySelector(".p3-choice-label");
const rect = label.getBoundingClientRect();
const width = Math.max(1, Math.ceil(rect.width));
const height = Math.max(1, Math.ceil(rect.height));

const source = document.createElement("canvas");
source.width = width;
source.height = height;

const sourceCtx = source.getContext("2d");

const pixels = document.createElement("canvas");
pixels.width = Math.max(1, Math.ceil(width / 7));
pixels.height = Math.max(1, Math.ceil(height / 7));

const pixelCtx = pixels.getContext("2d");

if (sourceCtx && pixelCtx) {
  sourceCtx.font = '24px "Gulim", "굴림", sans-serif';
  
sourceCtx.fillStyle = "#e53935";

  sourceCtx.textBaseline = "middle";
  sourceCtx.fillText(label.textContent, 0, height / 2);

  pixelCtx.drawImage(
    source,
    0,
    0,
    pixels.width,
    pixels.height
  );

  Object.assign(pixels.style, {
    position: "absolute",
    left: "0",
    top: "0",
    width: `${width}px`,
    height: `${height}px`,
    imageRendering: "pixelated",
    pointerEvents: "none"
  });

  label.style.position = "relative";
  label.style.display = "inline-block";
  label.style.color = "transparent";
  label.style.textShadow = "none";

  label.appendChild(pixels);
} else {
  label.style.filter = "blur(3px)";
}

/* 0.5초 후 보존 문구가 삭제 문구로 변경 */
setTimeout(() => {
  pixels.remove();

  
p3DistortChoiceText(label, "기억을 삭제한다", 2);

  button.dataset.memoryChoice = "delete";

  
label.style.color = "#e53935";

  label.style.textShadow = "3px 3px 0 #000000";
  label.style.filter = "";

  p3ChoiceBusy = false;
}, 200);

  }

  /* 선택지가 표시된 동안 기존 독백 클릭 종료 방지 */
  scene.addEventListener("click", event => {
    const button = event.target.closest?.(
      "button[data-memory-choice]"
    );

    event.preventDefault();
    event.stopImmediatePropagation();

    if (button) choose(button);
  }, true);
}

/* ========================================
   마지막 독백 출력 완료 시 선택지 표시
======================================== */

const p3ChoiceObserver = new MutationObserver(() => {
  if (p3ChoiceActive) return;

  for (const scene of document.querySelectorAll(".story-scene")) {
    const line = scene.querySelector(".story-line");
    const hint = scene.querySelector(".story-hint");

    if (
      line?.textContent.startsWith("「망각」할 수 있을 것이다…….") &&
      hint?.textContent.trim() === "▶"
    ) {
      
      p3ChoiceObserver.disconnect();

      /* 마지막 글자 출력 완료 후 ▶ 숨김 */
      hint.textContent = "";
      hint.style.display = "none";

      /* 2초 정적 동안 클릭으로 화면이 넘어가지 않도록 방지 */
      const blockWaitClick = event => {
        event.preventDefault();
        event.stopImmediatePropagation();
      };

      scene.addEventListener("click", blockWaitClick, true);

      /* 2초 후 같은 독백 화면 아래 선택지 등장 */
      setTimeout(() => {
        scene.removeEventListener("click", blockWaitClick, true);

        if (scene.isConnected) {
          p3AttachChoice(scene, line, hint);
        }
      }, 2000);

      break;

    }
  }
});

/* 연타 종료 후부터 마지막 독백만 감시 */
document.addEventListener(
  "game:phase3-ending-rapid-click-finished",
  () => {
    p3ChoiceObserver.observe(document.body, {
      childList: true,
      characterData: true,
      subtree: true
    });
  },
  { once: true }
);

/* 선택지에서 Enter/Space로 독백이 닫히지 않도록 방지 */
window.addEventListener("keydown", event => {
  const choices = document.getElementById(
    "p3-ending-memory-choice"
  );

  if (
    !choices ||
    (event.key !== "Enter" && event.key !== " ")
  ) return;

  event.preventDefault();
  event.stopImmediatePropagation();

  const focused = document.activeElement;

  if (
    choices.contains(focused) &&
    focused.matches("button")
  ) {
    focused.click();
  }
}, true);


/* ========================================
   Phase 3 엔딩 : 기억 삭제 후 마지막 독백
======================================== */

let p3FinalMemoryStarted = false;

document.addEventListener(
  "game:phase3-ending-memory-delete-confirmed",
  () => {
    if (p3FinalMemoryStarted) return;
    p3FinalMemoryStarted = true;

    /* 기존 암전 화면 유지 */
    let blackout = document.getElementById(
      "p3-ending-after-rapid-blackout"
    );

    if (!blackout) {
      blackout = document.createElement("div");
      blackout.id = "p3-ending-after-rapid-blackout";

      Object.assign(blackout.style, {
        position: "fixed",
        inset: "0",
        zIndex: "2147483647",
        background: "#000000",
        pointerEvents: "auto"
      });

      document.body.appendChild(blackout);
    }

   
/* ========================================
   마지막 독백 : 일반 타이핑 + 프레임 타이핑
======================================== */

const finalScene = document.createElement("div");
finalScene.className = "story-scene";
finalScene.style.background = "#000000";

finalScene.innerHTML = `
  <div class="story-dialogue">
    <div class="story-line"></div>
    <div class="story-hint"></div>
  </div>
`;

const finalDialogue = finalScene.querySelector(".story-dialogue");
const finalLine = finalScene.querySelector(".story-line");
const finalHint = finalScene.querySelector(".story-hint");

finalDialogue.style.background = "transparent";
finalDialogue.style.border = "none";
finalDialogue.style.boxShadow = "none";

finalLine.style.color = "#ffffff";
finalScene.style.userSelect = "none";

/* 페이지별 대사와 출력 방식 */
const finalPages = [
  [
    {
      text: "그래, 나는…….",
      frame: false
    },
    {
      text: "\n\n「망각」할 것이다.\n\n.\n.\n.",
      frame: true
    }
  ],
  [
    {
      text: "소희와의 기억을,\n\n소희에 대한 기억을,\n\n.\n.\n.",
      frame: true
    }
  ]
];

/* 기존 특수 독백과 같은 프레임 간격 */
const frameDelays = [250, 170, 340, 210, 300];

let pageIndex = 0;
let partIndex = 0;
let charIndex = 0;
let canAdvance = false;

/* 한 글자씩 출력 */
function typeFinalCharacter() {
  if (!finalScene.isConnected) return;

  const part = finalPages[pageIndex][partIndex];

  finalLine.textContent += part.text[charIndex];
  charIndex++;

  /* 현재 문장의 출력이 끝난 경우 */
  if (charIndex >= part.text.length) {
    partIndex++;
    charIndex = 0;

    /* 현재 페이지의 모든 대사 출력 완료 */
    if (partIndex >= finalPages[pageIndex].length) {

      /* 2초 정적 후 ▶ 활성화 */
      setTimeout(() => {
        if (!finalScene.isConnected) return;

        canAdvance = true;
        finalHint.textContent = "▶";
      }, 2000);

    } else {
      
/* 일반 타이핑 종료 후 2초 정적 → 프레임 타이핑 */
setTimeout(typeFinalCharacter, 2000);

    }

    return;
  }

  /* 일반 타이핑 35ms / 프레임 타이핑 불규칙 */
  const delay = part.frame
    ? frameDelays[(charIndex - 1) % frameDelays.length]
    : 35;

  setTimeout(typeFinalCharacter, delay);
}

/* 페이지 시작 */
function startFinalPage() {
  canAdvance = false;
  partIndex = 0;
  charIndex = 0;

  finalLine.textContent = "";
  finalHint.textContent = "";

  const firstDelay = finalPages[pageIndex][0].frame
    ? 200
    : 35;

  setTimeout(typeFinalCharacter, firstDelay);
}

/* ▶ 클릭 후 다음 페이지 */
function advanceFinalPage() {
  if (!canAdvance) return;

  /* 첫 번째 페이지에서 두 번째 페이지로 */
  if (pageIndex === 0) {
    pageIndex = 1;
    startFinalPage();
    return;
  }

  /* 두 번째 페이지 종료 */
  window.removeEventListener("keydown", onFinalKeyDown, true);
  finalScene.remove();

  /* 기존과 동일하게 3초 후 다음 엔딩 이벤트 */
  setTimeout(() => {
    document.dispatchEvent(
      new Event("game:phase3-ending-final-sms-ready")
    );
  }, 3000);
}

/* Enter / Space 키 지원 */
function onFinalKeyDown(event) {
  if (event.key !== "Enter" && event.key !== " ") return;

  event.preventDefault();
  event.stopImmediatePropagation();

  advanceFinalPage();
}

finalScene.addEventListener("click", advanceFinalPage);
window.addEventListener("keydown", onFinalKeyDown, true);

document.body.appendChild(finalScene);

startFinalPage();

  }
);


/* ========================================
   Phase 3 엔딩 : 마지막 문자 알림
======================================== */

(() => {
  let finalSmsShown = false;

  document.addEventListener(
    "game:phase3-ending-final-sms-ready",
    () => {
      if (finalSmsShown) return;
      finalSmsShown = true;

      /* 기존 검은 화면 유지 */
      let blackout = document.getElementById(
        "p3-ending-after-rapid-blackout"
      );

      if (!blackout) {
        blackout = document.createElement("div");
        blackout.id = "p3-ending-after-rapid-blackout";

        Object.assign(blackout.style, {
          position: "fixed",
          inset: "0",
          background: "#000000",
          zIndex: "2147483647",
          overflow: "hidden"
        });

        document.body.appendChild(blackout);
      }

      /* 기존 Phase 3 문자 알림 디자인 재사용 */
      const notice = document.createElement("button");
      notice.type = "button";
      notice.id = "phase3-message-notification";
      notice.setAttribute(
        "aria-label",
        "발신자표시제한에서 온 문자 열기"
      );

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
              <rect x="3" y="3" width="18" height="18" rx="4"/>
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
      ).textContent = "발신자표시제한";

      /* 수신 시간 */
      notice.querySelector(
        ".phase3-sms-time"
      ).textContent = new Date().toLocaleTimeString(
        "ko-KR",
        {
          hour: "numeric",
          minute: "2-digit",
          hour12: true
        }
      );

      /* 문자 미리보기 */
      notice.querySelector(
        ".phase3-sms-preview"
      ).textContent = "새 메시지가 도착했습니다.";

      /* 알림 클릭 시 마지막 반전 문구 */
      

notice.addEventListener("click", () => {

  /* 문자 팝업 즉시 제거 */
  notice.remove();

  /* 엔딩 영상 준비 */
  const endingVideo = document.createElement("video");

  endingVideo.id = "p3-ending-final-video";
  endingVideo.src = "./videos/ending.mp4";
  endingVideo.preload = "auto";
  endingVideo.playsInline = true;
  endingVideo.controls = false;

  Object.assign(endingVideo.style, {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    objectFit: "contain",
    background: "#000000",
    display: "none",
    pointerEvents: "none"
  });

  blackout.appendChild(endingVideo);
  endingVideo.load();

  
/* 문자 클릭 후 3초간 암전 */
setTimeout(() => {
  if (!endingVideo.isConnected) return;

  /* 화면 중앙에 빨간 문구 표시 */
  const rememberText = document.createElement("div");

  rememberText.id = "p3-ending-remember-text";
  rememberText.textContent = "그날을 기억해";

  Object.assign(rememberText.style, {
    position: "absolute",
    inset: "0",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#000000",
    color: "#ee0000",
    fontFamily: '"Batang", "바탕", serif',
    fontSize: "clamp(30px, 5.5vw, 90px)",
    letterSpacing: "-0.07em",
    transform: "scaleY(1.1)",
    fontWeight: "700",
    lineHeight: "1",
    textAlign: "center",
    whiteSpace: "nowrap",
    pointerEvents: "none",
    userSelect: "none"
  });

  blackout.appendChild(rememberText);

  /* 문구를 2초간 유지한 뒤 영상 재생 */
  setTimeout(() => {
    if (!endingVideo.isConnected) return;

    rememberText.remove();

    endingVideo.style.display = "block";

    endingVideo.play().then(() => {
      document.dispatchEvent(
        new Event(
          "game:phase3-ending-remember-message-opened"
        )
      );
    }).catch(error => {
      console.warn("엔딩 영상 자동 재생 실패:", error);

      /* 자동 재생 차단 시 직접 클릭하여 재생 */
      endingVideo.style.pointerEvents = "auto";
      endingVideo.controls = true;
    });

  }, 2000);

}, 3000);


}, { once: true });


      blackout.appendChild(notice);
    }
  );
})();



/* ========================================
   첫 번째 회상 종료 후 이어지는 내용
======================================== */

function p3ContinueFirstMemory() {

  /* 소희가 했던 말 - 흰색 독백 */

  p3PlayMemoryPage(
    [
      `「성■행은 나쁜 것」이라며,

.
.
.`
    ],
    "#ffffff",
    () => {

      /* 빨간 픽셀 화면 전환 */

      p3ShowRedPixelMemory(() => {

        /* ========================================
           붉은 독백 시작
        ======================================== */

        p3PlayMemoryPage(
          [
            // 회상 008 : 의심
            `도대체, 그런 이상하고 어려운 단어를 누가 소희에게 알려준 걸까.
박원빈? 사회 선생?
혹은, 내가 모르는 누군가?

.
.
.`,

            
            // 회상 009 : 반복되는 질문
            `나는 소희에게 다가가 소희의 어깨를 붙들고 물었다.`,


            // 회상 010 : 소희의 눈빛
            `나를 바라보는 소희의 눈빛은

.
.
.

겁에 질려 있었다.`,

            // 회상 011 : 부정
            `왜 나를 그런 눈빛으로 보는 거지?
난 너에게 잘해주었는데.
내가 너를 돌봐주었는데.`,

            // 회상 012 : 주인공의 불안
            `내 안을 가득 메우고 있던 무언가가 꿈틀거리는 듯한 감각이 일었다.
속이 메스꺼웠다. 식은땀이 배어 나왔다.
소희는 여전히 두려움에 잠긴 표정으로 나를 쳐다보고 있었다.

.
.
.`,

            // 회상 013
            `나는 그, 벌벌 떠는 자그마한 몸을…….

.
.
.`,

            // 회상 014
            `선생님…….

.
.
.`,

            // 회상 015
            `더 이상 아무런 말도 못 하게, 그 벌벌 떠는 말간 목덜미를…….

.
.
.`,

            // 회상 016
            `선생님…….

.
.
.`,

            // 회상 017 : 연타 이벤트 직전
            `심장이 무겁고도 빠르게 뛰었다.
손바닥으로 거세게 박동하는 핏줄의 감각이 고스란히 전해졌다.

.
.
.`
                    ],
          "red",
          p3StartRapidClickScene
        );

      });
    }
  );
}


  /* ========================================
     5초 동안 단계적으로 끊기는 블러
  ======================================== */

  function startSteppedBlur() {

    const layer = document.createElement("div");
    layer.id = "p3-ending-blur-layer";
    layer.setAttribute("aria-hidden", "true");

    Object.assign(layer.style, {
      position: "fixed",
      inset: "0",
      zIndex: "2147483646",
      pointerEvents: "auto",
      background: "transparent",
      backdropFilter: "blur(0px)",
      webkitBackdropFilter: "blur(0px)"
    });

    document.body.appendChild(layer);

    let step = 0;

    const interval = setInterval(() => {

      step += 1;

      const blur = (
        (step / BLUR_STEPS) * MAX_BLUR_PX
      ).toFixed(2);

      layer.style.backdropFilter =
        `blur(${blur}px)`;

      layer.style.webkitBackdropFilter =
        `blur(${blur}px)`;

      if (step < BLUR_STEPS) return;

      clearInterval(interval);

      /* 블러 완료 후 Phase 2 원본 눈 감기 실행 */

      if (
        typeof window.startPhase2Transition === "function"
      ) {
        window.startPhase2Transition();
      } else {
        console.error(
          "Phase 3 엔딩: startPhase2Transition 함수를 찾지 못했습니다."
        );
      }

    }, BLUR_MS / BLUR_STEPS);
  }

  /* ========================================
     원본 눈 감기 완료 후 기억 회상
  ======================================== */

  window.addEventListener(
    "game:phase2-eyes-closed",
    event => {

      if (!endingStarted) return;

      /* Phase 2 전용 후속 이벤트 차단 */
      event.stopImmediatePropagation();

      document.getElementById(
        "p3-ending-blur-layer"
      )?.remove();

      
      /* ========================================
         눈을 완전히 감은 후 2초간 암전
         → 검은 배경에서 기억 회상 시작
      ======================================== */

      setTimeout(() => {

        if (typeof window.playStoryScene !== "function") {
          console.error(
            "Phase 3 엔딩: playStoryScene 함수를 찾지 못했습니다."
          );
          return;
        }

        
window.playStoryScene(
  [
    // 기억 회상 001 : 모든 기억의 회복
    `모든 것이 기억났다…….`,

    // 기억 회상 002 : 소희가 노트북을 돌려준 날
    `사고 당일,

소희는 내게 먼저 와 말했다.

더 이상 노트북이 필요 없다고.

더 이상 「아픈 것」도 하고 싶지 않다고.

내게 노트북을 돌려주기 위해 집에서 챙겨왔다고 했다.`,

    // 기억 회상 003 : 주인공의 확신
    `……나는 그런 소희를 집으로 데려갔다.

나의 착한 소희가, 분명 누군가에게 물들었을 거라는 확신이 있었다…….`,

    // 기억 회상 004 : 왜곡된 집착
    `나의 착한 소희는,

나의 순종적인 소희는,

나의 소희는,

누군가에 의해 더럽혀진 것이다.`,

    // 기억 회상 005 : 의심
    `박원빈? 그 녀석일까?

아니, 사회 선생? 그 자식일지도 모른다.

소희를 지켜보는 눈빛이 불순했지.`,

    // 기억 회상 006 : 사고 당일의 대화
    `그렇게 소희를 집으로 데려왔을 때,

나는 물었다.

어째서…. 더 이상 선생님과 함께하기 싫은 것이냐고 물었다.

그러자 소희는…….

.
.
.`
  ],
  false
);


        // Phase 3 엔딩에서는 회색 배경과 테두리 제거
        const memoryScene = document.querySelector(
          ".story-scene"
        );

        const dialogue = memoryScene?.querySelector(
          ".story-dialogue"
        );

        
if (memoryScene) {
  memoryScene.style.background = "#000000";
  memoryScene.classList.add("p3-ending-no-fast-forward");
}


        
        if (dialogue) {
          dialogue.style.background = "transparent";
          dialogue.style.border = "none";
          dialogue.style.boxShadow = "none";
        }

        // Phase 3 엔딩 회상에서만 SKIP 버튼 제거
        memoryScene?.querySelector(".story-skip")?.remove();


p3WatchMemoryPageClose(memoryScene, p3ContinueFirstMemory);



      }, 2000);


    },
    true
  );

  /* ========================================
     독백 005 확인 후 10초 대기
  ======================================== */

  document.addEventListener(
    "game:phase3-ending-monologue-confirmed",
    () => {

      if (endingScheduled) return;

      endingScheduled = true;

      setTimeout(() => {

        endingStarted = true;
        startSteppedBlur();

      }, WAIT_MS);

    }
  );

})();


/* ========================================
   Phase 3 최종 엔딩
   영상 종료 → 3초 암전 → BGM + 대화창
======================================== */

(() => {
  "use strict";

  let outroStarted = false;

  function startP3FinalOutro() {
    if (outroStarted) return;
    outroStarted = true;

    /* 영상 종료 직후 검은 화면 */
    const overlay = document.createElement("div");
    overlay.id = "p3-final-outro-overlay";
    document.body.appendChild(overlay);

    /* 엔딩 대화창 디자인 */
    const style = document.createElement("style");

    style.textContent = `
      #p3-final-outro-overlay {
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        background: #000000;
        user-select: none;
        -webkit-user-select: none;
      }

      
position: absolute;
top: 4%;
bottom: 4%;
left: 4%;
right: 4%;

height: auto;
box-sizing: border-box;


        border: 3px solid #f0f0f0;
        border-radius: 8px;
        background: rgba(8, 8, 8, 0.9);

        box-shadow: inset 0 0 0 2px #333333;

        /* 중앙에서 위아래로 펼쳐지는 효과 */
        transform: scaleY(0.015);
        transform-origin: center center;
        opacity: 0;

        transition:
          transform 850ms cubic-bezier(0.2, 0.7, 0.2, 1),
          opacity 180ms ease;
      }

      #p3-final-outro-box.p3-open {
        transform: scaleY(1);
        opacity: 1;
      }

      #p3-final-outro-text {
        position: absolute;
        
top: 10%;
left: 10%;
right: 10%;
bottom: 10%;
text-align: center;

display: flex;
align-items: center;
justify-content: center;



        overflow-y: auto;

        color: #ffffff;
        font-family: "Galmuri11", "Gulim", "굴림", sans-serif;
        font-size: clamp(17px, 2vw, 24px);
        font-weight: normal;
        line-height: 1.45;

        text-shadow: 2px 2px 0 #000000;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
      }

      #p3-final-outro-hint {
        position: absolute;
        right: 22px;
        bottom: 13px;

        color: #ffffff;
        font-family: "Galmuri11", "Gulim", sans-serif;
        font-size: 22px;
      }
    `;

    document.head.appendChild(style);

    /* ========================================
       최종 엔딩 대사
    ======================================== */

    
const pages = [
  // 엔딩 페이지 001
  `짝짝짝 엔딩을 축하드립니다 (^0^)ﾉ`,

  // 엔딩 페이지 002
  `두 가지 중 한 가지 엔딩에 도달하셨군요
다른 한 가지 엔딩에 대해서는

.
.
.`,

  // 엔딩 페이지 003
  `새로고침 하여 게임을 다시 시작한 뒤
doodle사이트 검색창에 " 히땅히땅아게루요 " 을 검색해 보세요 \\(^o^)/`,

  // 엔딩 페이지 004
  `모쪼록 플레이 시간 동안
몰입하셨기를 바라며…….
안녕히 가세요`
];


    
let pageIndex = 0;
let typingTimer = null;
let readyForNext = false;
let outroBgm = null;


    /* 대화창 생성 */
    const box = document.createElement("div");
    box.id = "p3-final-outro-box";


/* 대화창을 화면 가장자리에서 4% 안쪽으로 배치 */
Object.assign(box.style, {
  position: "absolute",
  top: "4%",
  bottom: "4%",
  left: "4%",
  right: "4%",
  width: "auto",
  height: "auto",
  border: "3px solid #f0f0f0",
  borderRadius: "8px",
  background: "rgba(8, 8, 8, 0.9)",
  boxShadow: "inset 0 0 0 2px #333333",
  boxSizing: "border-box"
});


    box.innerHTML = `
      <div id="p3-final-outro-text"></div>
      <div id="p3-final-outro-hint"></div>
    `;


    const text = box.querySelector(
      "#p3-final-outro-text"
    );

    const hint = box.querySelector(
      "#p3-final-outro-hint"
    );

    /* ========================================
       독백 : 한 글자씩 출력
    ======================================== */

    function showPage() {
      readyForNext = false;
      hint.textContent = "";
      text.textContent = "";

      if (typingTimer !== null) {
        clearInterval(typingTimer);
      }

      let position = 0;
      const fullText = pages[pageIndex];

      typingTimer = setInterval(() => {
        if (!box.isConnected) {
          clearInterval(typingTimer);
          typingTimer = null;
          return;
        }

        position++;

        text.textContent =
          fullText.slice(0, position);

        if (position >= fullText.length) {
          clearInterval(typingTimer);
          typingTimer = null;

          
/* 일반 페이지 : 타이핑 완료 후 ▶ 표시 */
if (pageIndex < pages.length - 1) {
  readyForNext = true;
  hint.textContent = "▶";

} else {

  /* 마지막 페이지 : 5초간 정적 */
  setTimeout(() => {
    if (!box.isConnected) return;

    /* 대화창이 위아래에서 중앙으로 접히는 연출 */
    const closingAnimation = box.animate(
      [
        {
          transform: "scaleY(1)",
          opacity: 1
        },
        {
          transform: "scaleY(0.015)",
          opacity: 0
        }
      ],
      {
        duration: 850,
        easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
        fill: "forwards"
      }
    );

    /* 축소가 끝나면 대화창 제거 + BGM 종료 */
    closingAnimation.onfinish = () => {
      box.remove();

      if (outroBgm) {
        outroBgm.pause();
        outroBgm.currentTime = 0;
      }

      /* 검은 화면은 그대로 유지 */
    };

  }, 5000);
}

        }
      }, 35);
    }

    /* 다음 독백 페이지 */
    function nextPage() {
      if (!readyForNext) return;

      pageIndex++;
      showPage();
    }

    box.addEventListener("click", nextPage);

    /* 엔터와 스페이스 지원 */
    
window.addEventListener("keydown", event => {
  if (!box.isConnected) return;

  if (
    event.key !== "Enter" &&
    event.key !== " "
  ) return;


      event.preventDefault();
      event.stopImmediatePropagation();

      nextPage();
    }, true);

    /* ========================================
       3초 암전 후 BGM과 대화창 시작
    ======================================== */

    setTimeout(() => {
      if (!overlay.isConnected) return;

      
const bgm = new Audio(
  "./sounds/ending_BGM.mp4"
);

outroBgm = bgm;

bgm.loop = true;
bgm.volume = 0.65;


      bgm.play().catch(error => {
        console.warn(
          "엔딩 BGM 자동 재생 실패:",
          error
        );

        /* 자동 재생이 차단되면 다음 클릭에서 재시도 */
        overlay.addEventListener("click", () => {
          bgm.play().catch(console.warn);
        }, { once: true });
      });

     

/* 3초 암전이 끝난 후 대화창을 처음으로 화면에 추가 */
overlay.appendChild(box);

/* 가운데에서 위아래로 펼쳐지는 애니메이션 */
box.style.transformOrigin = "center center";

box.animate(
  [
    {
      transform: "scaleY(0.015)",
      opacity: 0
    },
    {
      transform: "scaleY(1)",
      opacity: 1
    }
  ],
  {
    duration: 850,
    easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
    fill: "both"
  }
);

/* 확장 완료 후 독백 시작 */
setTimeout(showPage, 900);



    }, 3000);
  }

  /* ending.mp4 재생이 완전히 끝났을 때 */
  document.addEventListener("ended", event => {
    if (
      event.target?.id !==
      "p3-ending-final-video"
    ) return;

    startP3FinalOutro();
  }, true);

})();

