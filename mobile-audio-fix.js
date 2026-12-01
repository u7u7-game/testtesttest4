/* ========================================
   스마트폰 전용 통합 오디오 처리
   PC에서는 실행하지 않음
======================================== */
(() => {
  const html = document.documentElement;

  const isPhone =
    html.dataset.deviceType === "phone" ||
    (
      !html.dataset.deviceType &&
      matchMedia(
        "(pointer:coarse) and (max-width:650px)"
      ).matches
    );

  if (!isPhone) return;

  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!AudioContextClass) {
    console.warn("[Mobile Audio] Web Audio 지원 안 됨");
    return;
  }

  const ctx = new AudioContextClass();

  const NativeAudio = window.Audio;
  const nativePlay = HTMLMediaElement.prototype.play;
  const nativeClone = HTMLMediaElement.prototype.cloneNode;

  const cache = new Map();
  const loading = new Map();
  const states = new WeakMap();
  const videoButtons = new WeakMap();

  const sounds = [
    "xp-boot.mp3",
    "error.mp4",
    "error_2.mp4",
    "message.mp4",
    "beat.mp4",
    "breath.mp4",
    "door.mp4",
    "door_2.mp4",
    "background_music.mp4",
    "ending_BGM.mp4"
  ];

  /* 효과음 미리 읽기 */
  function load(name) {
    if (cache.has(name)) {
      return Promise.resolve(cache.get(name));
    }

    if (loading.has(name)) {
      return loading.get(name);
    }

    const work = fetch("./sounds/" + name)
      .then(response => {
        if (!response.ok) {
          throw new Error("HTTP " + response.status);
        }

        return response.arrayBuffer();
      })
      .then(bytes => ctx.decodeAudioData(bytes))
      .then(buffer => {
        cache.set(name, buffer);
        return buffer;
      })
      .catch(error => {
        loading.delete(name);

        console.warn(
          "[Mobile Audio] 파일 준비 실패:",
          name,
          error
        );

        throw error;
      });

    loading.set(name, work);

    return work;
  }

  /* 터치 시 오디오 활성화 */
  function unlock() {
    if (ctx.state !== "running") {
      ctx.resume().catch(error => {
        console.warn(
          "[Mobile Audio] 활성화 실패:",
          error
        );
      });
    }
  }

  /* 소리 활성화 화면 */
  function promptForSound() {
    if (
      document.getElementById(
        "mobile-sound-permission"
      )
    ) return;

    const cover = document.createElement("div");

    cover.id = "mobile-sound-permission";

    cover.style.cssText =
      "position:fixed;inset:0;z-index:2147483647;" +
      "display:flex;align-items:center;" +
      "justify-content:center;" +
      "background:rgba(0,0,0,.85);padding:20px;";

    const button = document.createElement("button");

    button.type = "button";
    button.textContent = "🔊 소리 켜고 게임 시작";

    button.style.cssText =
      "padding:16px 22px;" +
      "background:#202020;color:white;" +
      "border:2px solid white;" +
      "border-radius:8px;" +
      "font:18px sans-serif;";

    button.addEventListener("click", async () => {
      try {
        await ctx.resume();

        if (ctx.state === "running") {
          cover.remove();
        } else {
          button.textContent =
            "🔊 다시 눌러 소리 켜기";
        }
      } catch (error) {
        console.warn(
          "[Mobile Audio] 재시도 필요:",
          error
        );

        button.textContent =
          "🔊 다시 눌러 소리 켜기";
      }
    });

    cover.appendChild(button);
    document.body.appendChild(cover);
  }

  document.addEventListener(
    "pointerdown",
    unlock,
    { capture: true }
  );

  document.addEventListener(
    "touchstart",
    unlock,
    { capture: true, passive: true }
  );

  document.addEventListener(
    "visibilitychange",
    () => {
      if (!document.hidden) unlock();
    }
  );

  /* 기존 Audio 객체를 모바일 전용으로 연결 */
  function wrapAudio(el) {
    const name = decodeURIComponent(
      new URL(el.src, location.href).pathname
    ).split("/").pop();

    if (!sounds.includes(name)) return el;
    if (states.has(el)) return el;

    const state = {
      playing: false,
      ended: false,
      source: null,
      ticket: 0
    };

    states.set(el, state);

    try {
      Object.defineProperty(el, "paused", {
        configurable: true,
        get: () => !state.playing
      });

      Object.defineProperty(el, "ended", {
        configurable: true,
        get: () => state.ended
      });
    } catch (error) {
      console.warn(
        "[Mobile Audio] 상태 연결 실패:",
        error
      );
    }

    /* 기존 pause() 동작 유지 */
    el.pause = function () {
      state.ticket++;
      state.playing = false;

      if (state.source) {
        try {
          state.source.stop();
        } catch (_) {}

        state.source = null;
      }

      el.dispatchEvent(new Event("pause"));
    };

    /* 효과음 재생 */
    el.play = function () {
      if (state.playing) {
        return Promise.resolve();
      }

      const ticket = ++state.ticket;
      const requestedAt = performance.now();

      state.ended = false;

      return load(name)
        .then(buffer => {
          if (ticket !== state.ticket) return;

          /* 지나치게 늦은 일회성 효과음 방지 */
          if (
            !el.loop &&
            performance.now() - requestedAt > 550
          ) {
            console.warn(
              "[Mobile Audio] 늦은 효과음 생략:",
              name
            );

            return;
          }

          if (ctx.state !== "running") {
            promptForSound();

            console.warn(
              "[Mobile Audio] 터치 활성화 필요:",
              name
            );

            return;
          }

          const source =
            ctx.createBufferSource();

          const gain =
            ctx.createGain();

          gain.gain.value = Math.max(
            0,
            Math.min(1, el.volume)
          );

          source.buffer = buffer;
          source.loop = el.loop;

          source.connect(gain);
          gain.connect(ctx.destination);

          state.playing = true;
          state.source = source;

          source.onended = () => {
            if (state.source !== source) return;

            state.playing = false;
            state.ended = true;
            state.source = null;

            el.dispatchEvent(
              new Event("ended")
            );
          };

          source.start(0);
        })
        .catch(error => {
          console.warn(
            "[Mobile Audio] 일반 재생으로 재시도:",
            name,
            error
          );

          return nativePlay.call(el);
        });
    };

    /* 복제 효과음도 동일하게 처리 */
    el.cloneNode = function (deep) {
      return wrapAudio(
        nativeClone.call(el, deep)
      );
    };

    return el;
  }

  window.Audio = function (...args) {
    return wrapAudio(
      new NativeAudio(...args)
    );
  };

  window.Audio.prototype = NativeAudio.prototype;

  /* 영상 자동재생 차단 처리 */
  HTMLMediaElement.prototype.play =
    function (...args) {

      if (this.tagName !== "VIDEO") {
        return nativePlay.apply(this, args);
      }

      const video = this;

      /* 음소거 상태로 넘어가지 않기 */
      video.muted = false;
      video.defaultMuted = false;
      video.removeAttribute("muted");

      return nativePlay
        .apply(video, args)
        .catch(error => {

          if (error.name !== "NotAllowedError") {
            throw error;
          }

          if (videoButtons.has(video)) {
            return videoButtons.get(video).promise;
          }

          let resolvePlayback;
          let rejectPlayback;

          const promise = new Promise(
            (resolve, reject) => {
              resolvePlayback = resolve;
              rejectPlayback = reject;
            }
          );

          const button =
            document.createElement("button");

          button.type = "button";
          button.textContent =
  video.src.includes("memory.mp4")
    ? "기억을 떠올린다"
    : video.src.includes("transition.mp4")
      ? "새로운 기억을 마주한다"
      : "▶ 소리 켜고 영상 재생";

          button.style.cssText =
            "position:fixed;" +
            "left:50%;top:50%;" +
            "transform:translate(-50%,-50%);" +
            "z-index:2147483647;" +
            "padding:16px 20px;" +
            "border:2px solid white;" +
            "border-radius:8px;" +
            "background:#111;color:#fff;" +
            "font:16px sans-serif;";

          const cleanup = () => {
            button.remove();
            videoButtons.delete(video);
          };

          button.addEventListener(
            "click",
            () => {
              unlock();

              nativePlay.call(video)
                .then(() => {
                  cleanup();
                  resolvePlayback();
                })
                .catch(nextError => {
                  console.warn(
                    "[Mobile Audio] 영상 재생 제한:",
                    nextError
                  );

                  if (
                    nextError.name !== "NotAllowedError"
                  ) {
                    cleanup();
                    rejectPlayback(nextError);
                  }
                });
            }
          );

          video.addEventListener(
            "error",
            () => {
              cleanup();

              rejectPlayback(
                new Error("Video file error")
              );
            },
            { once: true }
          );

          video.addEventListener(
            "ended",
            cleanup,
            { once: true }
          );

          videoButtons.set(video, {
            button,
            promise
          });

          document.body.appendChild(button);

          return promise;
        });
    };

  /* 짧은 효과음을 먼저 준비 */
  sounds.slice(0, 8).forEach(name => {
    load(name).catch(() => {});
  });

  /* BGM은 조금 뒤에 준비 */
  setTimeout(() => {
    sounds.slice(8).forEach(name => {
      load(name).catch(() => {});
    });
  }, 2500);

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      promptForSound,
      { once: true }
    );
  } else {
    promptForSound();
  }

  window.mobileAudioFix = {
    isPhone: () => true,
    unlock
  };
})();