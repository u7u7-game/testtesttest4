
// 2페이즈 전환: 눈꺼풀이 닫히는 연출
// 영상 재생은 다음 단계에서 연결

(() => {
  const CLOSE_MS = 3000;
  const STEP_FPS = 18;

  let overlay = null;
  let isRunning = false;
  let frameId = null;

  // 눈꺼풀을 표시할 전체 화면 레이어
  function createOverlay() {
    const layer = document.createElement("div");
    layer.id = "phase2-eye-overlay";

    Object.assign(layer.style, {
      position: "fixed",
      inset: "-4px",
      zIndex: "2147483647",
      overflow: "hidden",
      background: "transparent",
      pointerEvents: "auto"
    });

    layer.innerHTML = `
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        style="display:block;width:100%;height:100%"
      >
        <defs>
  <!-- 눈꺼풀 곡선의 가장자리를 부드럽게 처리 -->
  <filter id="phase2-lid-feather"
          x="-5%" y="-5%"
          width="110%" height="110%">
    <feGaussianBlur stdDeviation="0.5" />
  </filter>
</defs>

<path class="phase2-upper-lid"
      fill="#000"
      filter="url(#phase2-lid-feather)"></path>

<path class="phase2-lower-lid"
      fill="#000"
      filter="url(#phase2-lid-feather)"></path>
      </svg>
    `;

    document.body.appendChild(layer);

    return layer;
  }

  // 위아래 검은 곡선의 위치와 모양 변경
  function drawEyelids(layer, progress) {
    const upperSide = -12 + 62 * progress;
    const upperMiddle = -38 + 88 * progress;

    const lowerSide = 112 - 62 * progress;
    const lowerMiddle = 138 - 88 * progress;

    layer.querySelector(".phase2-upper-lid").setAttribute(
  "d",
  `M -20 -100 H 120 V ${upperSide} H 100 C 72 ${upperMiddle}, 28 ${upperMiddle}, 0 ${upperSide} H -20 Z`
);

layer.querySelector(".phase2-lower-lid").setAttribute(
  "d",
  `M -20 200 H 120 V ${lowerSide} H 100 C 72 ${lowerMiddle}, 28 ${lowerMiddle}, 0 ${lowerSide} H -20 Z`
);
  }

  // 눈 감기 또는 눈 뜨기 애니메이션
  function animateEyelids(layer, closing) {
    return new Promise((resolve) => {
      let startTime = null;

      const tick = (timestamp) => {
        if (!layer.isConnected) {
          frameId = null;
          resolve();
          return;
        }

        if (startTime === null) startTime = timestamp;

        const t = Math.min(
          (timestamp - startTime) / CLOSE_MS,
          1
        );

        // 레트로 게임처럼 움직임을 낮은 프레임으로 분할
const frameCount = Math.round(CLOSE_MS / 1000 * STEP_FPS);
const steppedT = Math.floor(t * frameCount) / frameCount;

// 기존의 자연스러운 가속과 감속은 유지
const eased = steppedT < 0.5
  ? 4 * steppedT * steppedT * steppedT
  : 1 - Math.pow(-2 * steppedT + 2, 3) / 2;

        drawEyelids(
          layer,
          closing ? eased : 1 - eased
        );

        if (t < 1) {
          frameId = requestAnimationFrame(tick);
        } else {
          frameId = null;
          resolve();
        }
      };

      frameId = requestAnimationFrame(tick);
    });
  }

  // 눈꺼풀 연출 실행
  async function startEyeTransition() {
    if (isRunning) return;

    isRunning = true;

    overlay = createOverlay();
    drawEyelids(overlay, 0);

    // 눈을 감는 연출
    await animateEyelids(overlay, true);

if (!overlay?.isConnected) return;

// 눈이 완전히 닫힌 뒤에는 완전한 검정 화면 유지
overlay.style.background = "#000";

    // 눈꺼풀이 닫히면 다음 장면 실행
document.dispatchEvent(
  new CustomEvent("game:phase2-eyes-closed")
);

  }

  // 실제 게임에서 사용할 함수
window.startPhase2Transition = () => {
  startEyeTransition();
};

  // 검은 화면을 강제로 해제하는 테스트 함수
  window.resetPhase2Transition = () => {

// 트랜지션 영상 재생 중 초기화하면 소리까지 정지
const transitionVideo = document.getElementById(
  "phase2-transition-video"
);

if (transitionVideo) {
  transitionVideo.pause();
  transitionVideo.removeAttribute("src");
  transitionVideo.load();
}


    // 테스트 초기화 시 기억 영상도 정지
const video = document.getElementById("phase2-memory-video");

if (video) {
  video.pause();
  video.removeAttribute("src");
  video.load();
}

    if (frameId !== null) {
      cancelAnimationFrame(frameId);
    }


    frameId = null;

    overlay?.remove();
    overlay = null;
    isRunning = false;
  };

   // ========================================
// 2페이즈 전환: 소희의 기억 영상 재생
// ========================================

document.addEventListener("game:phase2-eyes-closed", () => {
  const layer = document.getElementById("phase2-eye-overlay");

  if (!layer || layer.querySelector("#phase2-memory-video")) return;

  // 기억 영상 생성
  const video = document.createElement("video");

  video.id = "phase2-memory-video";
  video.src = "./videos/memory.mp4";
  video.preload = "auto";
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.controls = false;

  // 화면 비율 유지, 남는 공간은 검정으로 처리
  video.style.cssText =
    "position:absolute;inset:0;width:100%;height:100%;" +
    "object-fit:contain;background:#000;";

  // 모바일 자동재생이 차단됐을 때만 보여줄 버튼
  const playButton = document.createElement("button");

  playButton.type = "button";
  playButton.textContent = "▶ 기억 영상 재생";
  playButton.hidden = true;

  playButton.style.cssText =
    "position:absolute;left:50%;top:50%;" +
    "transform:translate(-50%,-50%);" +
    "z-index:1;padding:12px 18px;" +
    "background:#111;color:white;" +
    "border:1px solid #777;" +
    "font:15px monospace;cursor:pointer;";

  layer.append(video, playButton);

  // 재생 전 영상의 첫 프레임이 미리 보이지 않도록 숨기기
video.style.opacity = "0";

// 실제 영상 재생이 시작되면 화면에 표시
video.addEventListener("playing", () => {
  video.style.opacity = "1";
});

      // ========================================
  // 기억 영상 재생
  // PC 기존 방식 유지 / 모바일 소리 재생 보장 시도
  // ========================================

  const tryPlay = async () => {
    const isPhone =
      document.documentElement.dataset.deviceType === "phone";

    // 모바일에서는 음소거 상태로 재생하지 않음
    if (isPhone) {
      video.muted = false;
      video.defaultMuted = false;
      video.removeAttribute("muted");
    }

    try {
      await video.play();
      playButton.hidden = true;
    } catch (error) {
      console.warn(
        "[게임] 기억 영상 재생 실패:",
        error
      );

      // PC 기존 동작 유지
      if (!isPhone) {
        playButton.hidden = false;
        return;
      }

      // 스마트폰: 음소거로 넘기지 않고
      // 사용자 터치를 통해 소리와 함께 재생
      playButton.textContent = "▶ 소리 켜고 영상 재생";
      playButton.hidden = false;
    }
  };

  playButton.addEventListener("click", tryPlay);

    // 영상 파일 로딩 오류
  video.addEventListener("error", () => {
    console.error(
      "[게임] ./videos/memory.mp4 경로를 확인하세요."
    );

    const isPhone =
      document.documentElement.dataset.deviceType === "phone";

    // PC: 기존 오류 처리 유지
    if (!isPhone) {
      playButton.textContent = "영상 파일을 불러올 수 없습니다.";
      playButton.disabled = true;
      playButton.hidden = false;
      return;
    }

    // 스마트폰: 오류 버튼 없이 다음 장면 진행
    playButton.hidden = true;
    video.dispatchEvent(new Event("ended"));
  }, { once: true });

  // 영상이 끝나면 다시 검은 화면으로
  video.addEventListener("ended", () => {

    video.remove();
    playButton.remove();

    // 검은 화면 유지
    // 다음 단계에서 재부팅 연출 연결
    document.dispatchEvent(
      new CustomEvent("game:phase2-memory-ended")
    );

  }, { once: true });

    // 눈꺼풀이 완전히 닫힌 뒤 3초간 암전 유지
  setTimeout(() => {
    if (layer.isConnected) {
      tryPlay();
    }
  }, 2000);
});

// ========================================
// 기억 영상 종료 후: 신호 오류 + CRT 빛줄기
// ========================================

function playPhase2SignalEffect(host, onFinished) {
  const effect = document.createElement("div");
  effect.id = "phase2-signal-effect";

  effect.innerHTML = `
    <style>
      #phase2-signal-effect {
        position: absolute;
        inset: 0;
        z-index: 20;
        background: #000;
        overflow: hidden;
        pointer-events: none;
      }

      /* TV 가로줄 노이즈 */
      #phase2-signal-effect .p2-static {
        position: absolute;
        inset: 0;
        background: repeating-linear-gradient(
          to bottom,
          transparent 0 4px,
          rgba(210, 225, 245, .28) 4px 5px,
          transparent 5px 9px
        );
        opacity: 0;
        animation: p2Static 0.8s steps(1, end) forwards;
      }

      /* 화면이 수평으로 찢어지는 효과 */
      #phase2-signal-effect .p2-tear {
        position: absolute;
        left: -8%;
        width: 116%;
        height: 7px;
        background: linear-gradient(
          to right,
          transparent,
          rgba(165, 200, 235, .6),
          rgba(245, 245, 255, .8),
          transparent
        );
        opacity: 0;
        animation: p2Tear 0.8s steps(8, end) forwards;
      }

      #phase2-signal-effect .p2-tear.one {
        top: 29%;
      }

      #phase2-signal-effect .p2-tear.two {
        top: 66%;
        height: 3px;
        animation-delay: -0.16s;
      }

      /* CRT 모니터 중앙 빛줄기 */
      #phase2-signal-effect .p2-crt-line {
        position: absolute;
        left: 50%;
        top: 50%;
        width: 0;
        height: 2px;
        transform: translate(-50%, -50%);
        background: #c8dcff;
        box-shadow: 0 0 12px 2px rgba(184, 208, 245, .6);
        opacity: 0;
        animation: p2CrtLine 1.3s steps(12, end) forwards;
      }

      @keyframes p2Static {
        0%, 10%, 100% {
          opacity: 0;
          transform: translateY(0);
        }
        15% {
          opacity: .45;
          transform: translateY(5px);
        }
        28% {
          opacity: .12;
          transform: translateY(-4px);
        }
        43% {
          opacity: .55;
          transform: translateY(7px);
        }
        57% {
          opacity: .18;
          transform: translateY(-3px);
        }
        74% {
          opacity: .35;
          transform: translateY(2px);
        }
        90% {
          opacity: 0;
        }
      }

      @keyframes p2Tear {
        0%, 10%, 100% {
          opacity: 0;
          transform: translateX(0);
        }
        17% {
          opacity: .75;
          transform: translateX(-5%);
        }
        30% {
          opacity: .1;
          transform: translateX(11%);
        }
        46% {
          opacity: .85;
          transform: translateX(-13%);
        }
        62% {
          opacity: .3;
          transform: translateX(7%);
        }
        78% {
          opacity: 0;
        }
      }

      @keyframes p2CrtLine {
        0%, 60% {
          width: 0;
          opacity: 0;
        }
        67% {
          width: 42%;
          opacity: .85;
        }
        80% {
          width: 94%;
          opacity: 1;
        }
        91% {
          width: 100%;
          opacity: .4;
        }
        100% {
          width: 100%;
          opacity: 0;
        }
      }
    </style>

    <div class="p2-static"></div>
    <div class="p2-tear one"></div>
    <div class="p2-tear two"></div>
    <div class="p2-crt-line"></div>
  `;

  host.appendChild(effect);

  setTimeout(() => {
    effect.remove();

    if (host.isConnected) {
      onFinished?.();
    }
  }, 1300);
}

// 기억 영상 종료 → 2초 암전 → 트랜지션 영상 → XP 부팅
document.addEventListener("game:phase2-memory-ended", () => {
  const layer = document.getElementById("phase2-eye-overlay");

  if (!layer || layer.dataset.signalScheduled === "true") return;
  layer.dataset.signalScheduled = "true";

  // 기억 영상 종료 후 2초 동안 검은 화면 유지
  setTimeout(() => {
    if (!layer.isConnected) return;

    const video = document.createElement("video");
    video.id = "phase2-transition-video";
    video.src = "./videos/transition.mp4";
    video.preload = "auto";
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.controls = false;

    Object.assign(video.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      objectFit: "contain",
      background: "#000",
      opacity: "0",
      zIndex: "30"
    });

    // 브라우저에서 자동재생이 차단될 경우 사용할 버튼
    const playButton = document.createElement("button");
    playButton.type = "button";
    playButton.textContent = "▶ CONTINUE";
    playButton.hidden = true;

    playButton.style.cssText = `
      position:absolute;
      left:50%;
      top:50%;
      transform:translate(-50%,-50%);
      z-index:31;
      padding:12px 20px;
      background:#111;
      color:#fff;
      border:1px solid #777;
      font:15px monospace;
      cursor:pointer;
    `;

    layer.append(video, playButton);

    // 영상이 실제로 재생되기 시작하면 화면 표시
    video.addEventListener("playing", () => {
      video.style.opacity = "1";
      playButton.hidden = true;
    });

            // 자동재생 시도
    const tryPlay = async () => {
      try {
        await video.play();
      } catch (error) {
        console.warn("[게임] 트랜지션 자동재생 차단", error);

        const isPhone =
          document.documentElement.dataset.deviceType === "phone";

        // PC 기존 동작 유지
        if (!isPhone) {
          playButton.hidden = false;
          return;
        }

        // 스마트폰: 버튼 없이 음소거 자동재생 재시도
        playButton.hidden = true;

        try {
          video.muted = true;
          video.defaultMuted = true;
          video.setAttribute("muted", "");

          await video.play();
        } catch (mutedError) {
          console.warn(
            "[게임] 트랜지션 영상 자동재생 실패",
            mutedError
          );

          // 자동재생 자체가 불가능하면 다음 장면 진행
          video.dispatchEvent(new Event("ended"));
        }
      }
    };

    playButton.addEventListener("click", tryPlay);

           // 영상 로딩 실패
    video.addEventListener("error", () => {
      console.error(
        "[게임] ./videos/transition.mp4 파일을 확인하세요."
      );

      const isPhone =
        document.documentElement.dataset.deviceType === "phone";

      // PC 기존 오류 처리 유지
      if (!isPhone) {
        playButton.textContent = "VIDEO ERROR";
        playButton.disabled = true;
        playButton.hidden = false;
        return;
      }

      // 스마트폰: 버튼 없이 다음 장면으로 진행
      playButton.hidden = true;
      video.dispatchEvent(new Event("ended"));
    }, { once: true });

    // 트랜지션 영상이 완전히 끝난 뒤
    video.addEventListener("ended", () => {
      video.remove();
      playButton.remove();

      // 기존 XP 부팅 화면 실행
      if (typeof window.replayXpBoot !== "function") {
        console.error(
          "[게임] 기존 XP 부팅 함수가 연결되지 않았습니다."
        );
        return;
      }

            // 트랜지션 영상 종료 후 1초간 암전 유지
      setTimeout(() => {
        if (!layer.isConnected) return;

        // 검정 레이어가 화면을 가리는 동안 기존 PC 정리
        window.resetDesktopForPhase2?.();
        window.setGamePhase(2);

        // 먼저 전체 검정 XP 부팅 화면 생성
        window.replayXpBoot();

        const bootScene = document.querySelector(".story-scene");

        if (!bootScene) {
          console.error(
            "[게임] Phase 2 부팅 화면을 찾을 수 없습니다."
          );
          return;
        }

        // 새 검정 화면 생성 후 이전 레이어 제거
        window.resetPhase2Transition();

        // XP 부팅 종료 후 Phase 2 PC 등장 완료 이벤트
        const bootObserver = new MutationObserver(() => {
          if (bootScene.isConnected) return;

          bootObserver.disconnect();

          document.dispatchEvent(
            new CustomEvent("game:phase2-desktop-ready")
          );
        });

        bootObserver.observe(document.body, {
          childList: true
        });
      }, 1000);

    }, { once: true });

    tryPlay();

  }, 2000);
});

// ========================================
// REMEMBER 클릭 후: 저프레임 화면 블러
// ========================================

const rememberBlurStyle = document.createElement("style");

rememberBlurStyle.textContent = `
  #phase2-remember-blur {
    position: fixed;
    inset: 0;
    z-index: 2147483640;
    pointer-events: none;
    background: rgba(0, 0, 0, 0.001);

    -webkit-backdrop-filter: blur(0px);
    backdrop-filter: blur(0px);

    animation: phase2RememberBlur 3.5s steps(14, end) forwards;
  }

  @keyframes phase2RememberBlur {
    from {
      -webkit-backdrop-filter: blur(0px);
      backdrop-filter: blur(0px);
    }

    to {
      -webkit-backdrop-filter: blur(6px);
      backdrop-filter: blur(6px);
    }
  }
`;

document.head.appendChild(rememberBlurStyle);

// REMEMBER 클릭 시 화면 블러 시작
window.startPhase2RememberBlur = () => {
  if (document.getElementById("phase2-remember-blur")) return;

  const blurLayer = document.createElement("div");
  blurLayer.id = "phase2-remember-blur";

  document.body.appendChild(blurLayer);
};

// 눈꺼풀이 완전히 닫힌 뒤 블러 제거
document.addEventListener("game:phase2-eyes-closed", () => {
  document.getElementById("phase2-remember-blur")?.remove();
});

})();