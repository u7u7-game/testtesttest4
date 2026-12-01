/* ========================================
   Phase 3 - 음성녹음 / 통화녹음 목록
======================================== */

(() => {
  "use strict";

  const style = document.createElement("style");
  style.id = "p3-recordings-style";

  style.textContent = `
    /* -----------------------------
       음성녹음 앱 전체
    ----------------------------- */
    #phase3-phone-screen .p3-rec-shell {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: #f7f7f9;
      color: #20242a;
    }

    /* -----------------------------
       상단 헤더
    ----------------------------- */
    #phase3-phone-screen .p3-rec-header {
      flex: 0 0 60px;
      min-height: 60px;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 0 14px;
      background: #ffffff;
      border-bottom: 1px solid #eef0f3;
    }

    #phase3-phone-screen .p3-rec-title {
      font-size: 17px;
      font-weight: 700;
      color: #20242a;
    }

    #phase3-phone-screen .p3-rec-header-actions {
      margin-left: auto;
      display: flex;
      align-items: center;
      gap: 19px;
      color: #252830;
    }

    #phase3-phone-screen .p3-rec-header-actions svg {
      width: 19px;
      height: 19px;
      display: block;
    }

    /* -----------------------------
       경로 / 정렬
    ----------------------------- */
    #phase3-phone-screen .p3-rec-path {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 12px 18px 8px;
      background: #ffffff;
      font-size: 11px;
      color: #8b9098;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    #phase3-phone-screen .p3-rec-path strong {
      color: #4a4f57;
      font-weight: 700;
    }

    #phase3-phone-screen .p3-rec-sortbar {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 6px;
      padding: 6px 18px 10px;
      background: #ffffff;
      color: #6c727c;
      font-size: 12px;
      border-bottom: 1px solid #f1f2f5;
    }

    #phase3-phone-screen .p3-rec-sortbar svg {
      width: 15px;
      height: 15px;
      display: block;
    }

    /* -----------------------------
       목록 스크롤
    ----------------------------- */
    #phase3-phone-screen .p3-rec-scroll {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      background: #f7f7f9;
      padding: 10px 12px 14px;

      scrollbar-width: thin;
      scrollbar-color: #b5b9c0 transparent;
    }

    #phase3-phone-screen .p3-rec-scroll::-webkit-scrollbar {
      width: 4px !important;
      background: transparent !important;
    }

    #phase3-phone-screen .p3-rec-scroll::-webkit-scrollbar-thumb {
      background: #b5b9c0 !important;
      border-radius: 999px !important;
      border: none !important;
    }

    #phase3-phone-screen .p3-rec-scroll::-webkit-scrollbar-button {
      display: none !important;
      width: 0 !important;
      height: 0 !important;
    }

    /* -----------------------------
       녹음 파일 카드
    ----------------------------- */
    #phase3-phone-screen .p3-rec-item {
      display: flex;
      align-items: center;
      gap: 12px;

      padding: 13px 12px;
      border-radius: 18px;
      background: #ffffff;
      margin-bottom: 8px;
      color: #232830;
    }

    #phase3-phone-screen .p3-rec-item.is-important {
      border: 1px solid rgba(210, 61, 61, 0.18);
      box-shadow: 0 0 0 1px rgba(210, 61, 61, 0.03);
    }

    #phase3-phone-screen .p3-rec-icon {
      flex: 0 0 42px;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: linear-gradient(180deg, #f45c57 0%, #da3c3c 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #ffffff;
    }

    #phase3-phone-screen .p3-rec-icon svg {
      width: 20px;
      height: 20px;
      display: block;
    }

    #phase3-phone-screen .p3-rec-main {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    #phase3-phone-screen .p3-rec-file {
      font-size: 14px;
      font-weight: 600;
      color: #22262d;
      line-height: 1.35;

      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    #phase3-phone-screen .p3-rec-meta {
      font-size: 11px;
      color: #8b9098;
      line-height: 1.35;
    }

    #phase3-phone-screen .p3-rec-size {
      flex-shrink: 0;
      font-size: 12px;
      color: #6f7580;
      margin-left: 6px;
      white-space: nowrap;
      align-self: center;
    }

    /* -----------------------------
       힌트 표시
    ----------------------------- */
    #phase3-phone-screen .p3-rec-hint {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      margin-top: 2px;
      font-size: 10px;
      font-weight: 700;
      color: #c74a4a;
    }

    /* -----------------------------
       뒤로가기 / 기본 버튼 커서
    ----------------------------- */
   
/* 뒤로가기 버튼은 클릭 커서 */
#phase3-phone-screen .p3-rec-shell .p3-back {
  cursor: pointer !important;
}

/* 녹음파일 목록은 아직 기본 커서 */
#phase3-phone-screen .p3-rec-shell .p3-rec-item {
  cursor: default;
}

  `;

  document.head.appendChild(style);


/* ========================================
   통화 녹음 텍스트 변환 화면
======================================== */

style.textContent += `
  /* 아버지 녹음파일만 클릭 가능 */
  #phase3-phone-screen .p3-rec-shell .p3-rec-father {
    width: 100%;
    border: none;
    text-align: left;
    cursor: pointer !important;
  }

  #phase3-phone-screen .p3-rec-shell .p3-rec-father:hover {
    background: #fafbfe;
  }

  /* 펼쳐지는 텍스트 변환 영역 */
  #phase3-phone-screen .p3-rec-transcript {
    margin: -1px 0 12px;
    padding: 17px 16px 18px;
    border: 1px solid #eceef2;
    border-radius: 17px;
    background: #ffffff;
  }

  #phase3-phone-screen .p3-rec-transcript[hidden] {
    display: none !important;
  }

  #phase3-phone-screen .p3-rec-transcript-title {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 14px;
    font-weight: 700;
    color: #252830;
  }

  #phase3-phone-screen .p3-rec-transcript-date {
    margin-top: 4px;
    font-size: 11px;
    color: #9297a0;
  }

  #phase3-phone-screen .p3-rec-transcript-lines {
    margin-top: 15px;
    padding-top: 15px;
    border-top: 1px solid #eceef2;
  }

  #phase3-phone-screen .p3-rec-dialogue {
    margin-bottom: 17px;
  }

  #phase3-phone-screen .p3-rec-dialogue:last-child {
    margin-bottom: 0;
  }

  #phase3-phone-screen .p3-rec-speaker {
    margin-bottom: 6px;
    font-size: 12px;
    font-weight: 700;
    color: #777e88;
  }

  #phase3-phone-screen .p3-rec-dialogue-text {
    font-size: 13px;
    line-height: 1.75;
    color: #343941;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    word-break: keep-all;
  }
`;


  /* ========================================
     통화녹음 목록 데이터
  ======================================== */

 


/* ========================================
   Phase 3 음성녹음 폰트 크기 조절
======================================== */

style.textContent += `
  /* 음성녹음 상단 제목 */
  #phase3-phone-screen .p3-rec-title {
    font-size: 19px;
  }

  /* 녹음 파일 이름 */
  #phase3-phone-screen .p3-rec-file {
    font-size: 15px;
    line-height: 1.45;
  }

  /* 녹음 날짜 및 시간 */
  #phase3-phone-screen .p3-rec-meta {
    font-size: 13px;
    line-height: 1.4;
  }

  /* 파일 용량 */
  #phase3-phone-screen .p3-rec-size {
    font-size: 13px;
  }

  /* 통화 녹음 텍스트 변환 제목 */
  #phase3-phone-screen .p3-rec-transcript-title {
    font-size: 16px;
    line-height: 1.4;
  }

  /* 텍스트 변환 내부 날짜 */
  #phase3-phone-screen .p3-rec-transcript-date {
    font-size: 13px;
  }

  /* 실제 통화 녹음 대사 전체 */
  #phase3-phone-screen .p3-rec-script {
    font-size: 15px !important;
    line-height: 1.8 !important;
  }

  /* ========================================
     스마트폰: 녹음 파일 목록 최적화
  ======================================== */

  html[data-device-type="phone"] #phase3-phone-screen .p3-rec-scroll {
    min-height: 0;
    overflow-x: hidden;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
    overscroll-behavior-y: contain;
    padding: 9px 10px 14px;
  }

  /* 녹음 파일 카드 터치 영역 */
  html[data-device-type="phone"] #phase3-phone-screen .p3-rec-item {
    min-height: 62px;
    padding: 12px 9px;
    gap: 9px;
  }

  /* 긴 녹음 파일 이름을 여러 줄로 표시 */
  html[data-device-type="phone"] #phase3-phone-screen .p3-rec-file {
    white-space: normal;
    overflow: visible;
    text-overflow: clip;
    overflow-wrap: anywhere;
  }

  /* 파일 용량이 이름을 지나치게 압축하지 않도록 */
  html[data-device-type="phone"] #phase3-phone-screen .p3-rec-size {
    font-size: 11px;
    margin-left: 0;
  }

  /* 아버지 통화 녹음 텍스트 영역 */
  html[data-device-type="phone"] #phase3-phone-screen .p3-rec-transcript {
    padding: 14px 12px 16px;
    max-width: 100%;
    overflow-wrap: anywhere;
  }

  /* ========================================
     스마트폰 가로 모드
     낮은 화면에서 목록 공간 확보
  ======================================== */

  @media (orientation: landscape) and (max-height: 500px) {

    html[data-device-type="phone"] #phase3-phone-screen .p3-rec-header {
      flex: 0 0 46px;
      min-height: 46px;
      padding: 0 10px;
    }

    html[data-device-type="phone"] #phase3-phone-screen .p3-rec-scroll {
      padding: 7px 9px 10px;
    }
  }
`;


const p3Recordings = [
  {
    file: "(자동)통화녹음_아버지_180816.m4a",
    date: "2018.08.16 19:07",
    size: "2.84 MB"
  },
  {
    file: "(자동)통화녹음_안심손해보험_180814.m4a",
    date: "2018.08.14 11:03",
    size: "1.12 MB"
  },
  {
    file: "(자동)통화녹음_아버지_180802.m4a",
    date: "2018.08.02 21:15",
    size: "1.93 MB"
  }
];



  function p3Esc(value) {
    return String(value).replace(/[&<>"']/g, ch => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[ch]);
  }

  const p3SearchIcon = `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.9"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">
      <circle cx="11" cy="11" r="7.5"/>
      <path d="m16.5 16.5 4.5 4.5"/>
    </svg>
  `;

  const p3MoreIcon = `
    <svg viewBox="0 0 24 24"
         fill="currentColor"
         aria-hidden="true">
      <circle cx="12" cy="5" r="1.65"/>
      <circle cx="12" cy="12" r="1.65"/>
      <circle cx="12" cy="19" r="1.65"/>
    </svg>
  `;

  const p3SortIcon = `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.9"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">
      <path d="M8 7h10M8 12h7M8 17h4"/>
      <path d="M4 7v10"/>
    </svg>
  `;

  const p3MicIcon = `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.8"
         stroke-linecap="round"
         stroke-linejoin="round"
         aria-hidden="true">
      <rect x="9" y="3.2" width="6" height="11" rx="3" fill="currentColor" stroke="none"/>
      <path d="M6.5 10.8a5.5 5.5 0 0 0 11 0"/>
      <path d="M12 16.5v3.2"/>
      <path d="M9.2 19.7h5.6"/>
    </svg>
  `;


/* 주인공 목소리 - 청록색으로 구분 */
style.textContent += `
  #phase3-phone-screen .p3-rec-dialogue.is-player .p3-rec-speaker {
    color: #168A8D;
  }

  #phase3-phone-screen .p3-rec-dialogue.is-player .p3-rec-dialogue-text {
    color: #168A8D;
  }
`;


  

function renderRecordings() {
  const screen = document.getElementById("phase3-phone-screen");
  if (!screen) return;

  /* ========================================
     아버지 통화 녹음 텍스트
     나중에 실제 대사로 교체할 부분
  ======================================== */

 


const p3FatherTranscript = "너는 도대체 정신이 있는 거냐 없는 거냐 학생 건드려서 쫓겨난 뒤로도 정신 못 차리고 또 그런 짓거리를 저지르고 다니는 거냐 야 이 새끼야 (숨소리) 부검 결과 나왔다 외부 압박에 의한 질식사 이런 미친 새끼를 봤나 사실대로 말해 네가 죽였지 교통사고 나기 전부터 죽어있던 거지 야 이 새끼야 말을 해 아무 기억도 안 나요 야 이 새끼야 네가 그러고도 사람 새끼야 기록이 떡하니 남아있는데 내가 도대체 언제까지 네 뒤치다꺼리를 해줘야 되는 거냐 미성년자 교제로 학부모한테 신고당한 새끼 덮어주는 것까지 해줬는데 이제는 살인 사건까지 은폐하라고 이 한심한 새끼 이 쓸모도 없는 새끼 이딴 새끼도 아들이라고…….";




  /* 통화 대사 HTML */
  

const transcriptHTML = `
  <div class="p3-rec-script" style="
    font-size: 13px;
    line-height: 1.85;
    color: #343941;
    
text-align: justify;
text-align-last: left;
white-space: normal;
word-break: normal;
overflow-wrap: anywhere;

  ">${p3Esc(p3FatherTranscript)}</div>
`;



/* 2018년 8월 2일 아버지 통화녹음 */
const p3FatherTranscript0802 = "이제는 그 모자란 애까지 건드리는 거냐 저번 사건도 어떻게 덮어줬더니 이제는 모자란 애새끼까지 건드려 그런 거 아니에요 아버지 아니긴 뭐가 아니냐 이미 네가 걔 따로 불러내는 모습 본 애들이 한둘이 아니다 아닙니다 아버지 그런 일 없습니다 이번에도 무슨 일 터지면 더 이상 못 덮어준다 알겠냐 이 호로 새끼야 네 아버지";

const transcriptHTML0802 = `
  <div class="p3-rec-script" style="
    font-size: 13px;
    line-height: 1.85;
    color: #343941;
    text-align: justify;
    text-align-last: left;
    white-space: normal;
    word-break: normal;
    overflow-wrap: anywhere;
  ">${p3Esc(p3FatherTranscript0802)}</div>
`;



  /* 녹음파일 목록 생성 */
  const listHTML = p3Recordings.map((item, index) => {

    const itemContent = `
      <span class="p3-rec-icon" aria-hidden="true">
        ${p3MicIcon}
      </span>

      <span class="p3-rec-main">
        <span class="p3-rec-file">
          ${p3Esc(item.file)}
        </span>

        <span class="p3-rec-meta">
          ${p3Esc(item.date)}
        </span>
      </span>

      <span class="p3-rec-size">
        ${p3Esc(item.size)}
      </span>
    `;

    /* 첫 번째 파일: 아버지 통화 녹음 */
    if (index === 0) {
      return `
        <button
          type="button"
          class="p3-rec-item p3-rec-father"
          id="p3-rec-father-button"
          aria-expanded="false"
          aria-controls="p3-rec-father-transcript"
        >
          ${itemContent}
        </button>

        <section
          class="p3-rec-transcript"
          id="p3-rec-father-transcript"
          hidden
        >
          <div class="p3-rec-transcript-title">
            통화 녹음 텍스트 변환
          </div>

          <div class="p3-rec-transcript-date">
            2018년 8월 16일 · 오후 7:07
          </div>

          <div class="p3-rec-transcript-lines">
            ${transcriptHTML}
          </div>
        </section>
      `;
    }


/* 세 번째 파일: 8월 2일 아버지 통화녹음 */
if (index === 2) {
  return `
    <button
      type="button"
      class="p3-rec-item p3-rec-father"
      id="p3-rec-father0802-button"
      aria-expanded="false"
      aria-controls="p3-rec-father0802-transcript"
    >
      ${itemContent}
    </button>

    <section
      class="p3-rec-transcript"
      id="p3-rec-father0802-transcript"
      hidden
    >
      <div class="p3-rec-transcript-title">
        통화 녹음 텍스트 변환
      </div>

      <div class="p3-rec-transcript-date">
        2018년 8월 2일 · 오후 9:15
      </div>

      <div class="p3-rec-transcript-lines">
        ${transcriptHTML0802}
      </div>
    </section>
  `;
}


    /* 다른 녹음파일: 클릭 기능 없음 */
    return `
      <div class="p3-rec-item">
        ${itemContent}
      </div>
    `;

  }).join("");

  /* ========================================
     음성녹음 앱 화면
  ======================================== */

  screen.innerHTML = `
    <div class="p3-rec-shell">

      <header class="p3-list-top p3-rec-header">
        <button
          class="p3-back"
          type="button"
          data-p3-action="home"
          aria-label="휴대폰 홈 화면으로"
        >‹</button>

        <div class="p3-list-top-title p3-rec-title">
          모든 녹음 파일
        </div>

        <div class="p3-rec-header-actions" aria-hidden="true">
          ${p3SearchIcon}
          ${p3MoreIcon}
        </div>
      </header>

      <main
        class="p3-rec-scroll"
        aria-label="통화 녹음 파일 목록"
      >
        ${listHTML}
      </main>

    </div>
  `;

 
/* 아버지 녹음파일들 클릭 시 펼치기 / 접기 */
screen.querySelectorAll(".p3-rec-father").forEach(button => {
  const transcriptId = button.getAttribute("aria-controls");
  const transcriptPanel = document.getElementById(transcriptId);

  if (!transcriptPanel) return;

  button.addEventListener("click", () => {
    const isOpening = transcriptPanel.hidden;

    transcriptPanel.hidden = !isOpening;

    button.setAttribute(
      "aria-expanded",
      String(isOpening)
    );
  });
});
}




  /* ========================================
     홈 화면의 음성녹음 아이콘 클릭 연결
  ======================================== */

  document.addEventListener("click", event => {
    if (!(event.target instanceof Element)) return;

    const appButton = event.target.closest("button");
    if (!appButton) return;

    const label = appButton.textContent?.replace(/\s+/g, " ").trim() || "";

    
if (label.replace(/\s+/g, "").includes("음성녹음")) {

      renderRecordings();
    }
  });
})();