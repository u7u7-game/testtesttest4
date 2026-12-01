
(() => {

  // =================================
  // 주인공 독백 이벤트 데이터
  // =================================

  const storyMessages = {

    // 이벤트 001 : 첫 바탕화면
    "desktop-first":
      "소희가 사용하던 노트북…….",

    // 이벤트 002 : 두들 메인사이트
    "internet-doogle-first":
      "소희는 잘 사용한 것 같군, 나의 노트북을…….",
      // 이벤트 003 : MeTube 최초 접속
    "metube-first":
    "소희는 특히 우주 이야기를 좋아했지. 우주에 대해 이야기할 때마다 반짝거리는 눈빛이 보기 좋았어…….",
     // 이벤트 004 : 소희의 블로그 최초 방문
     "sohee-blog-first":
    "맞아. 소희는 이곳을 본인의 집이라 표현하며 이곳에서 글을 쓰는 걸 좋아했어.",
    // 이벤트 005 : 소희의 블로그 메뉴 최초 진입
     "sohee-blog-tab-first":
    "소희가 남긴 글들…….\n내가 이걸 읽어도 되는 걸까?\n보려고 하면 부끄러워했는데.",
    // 이벤트 007 : NiceChat 최초 접속
  "nicechat-first":
    "가장 대중화된 SNS다. 우리 학교 학생들도 이 SNS를 많이 이용한다고 들은 적이 있다.",
    // 이벤트 008 : 파란고등학교 소문 게시글 발견
  "nicechat-paran-rumor":
    "파란고등학교…. 내가 근무하는 고등학교다. 이 지역의 학생들이 모이는 커뮤니티도 있는 건가.",
      // 이벤트 009 : 동양구 학교 학생들 모여라 커뮤니티 최초 접속
  "nicechat-dongyang-schools-first":
    "확실히, 학생들이 모여있다는 느낌이 강하군. 알고리즘에 의해 표시된 커뮤니티인 것 같다. 조금 살펴봐도 되겠지.",
      // 이벤트 010 : 김성아 게시글의 박원빈 멘션 발견
    // Event 010 : Wonbin Mention Discovery
  "wonbin-mention-discovery":
    "익숙한 이름이 보인다…….",
  "nicechat-seonga-wonbin-profile":
    "박원빈……………….\n행실이 바른 학생은 아니었지. 소희를 괴롭히는 모습도 본 적이 있다.",
      // 이벤트 012 : 박원빈 활동 탭에서 파란고등학교 게시글 발견
  "nicechat-wonbin-paran-post":
    "파란고등학교.\n내가 교사로 근무하고,\n소희가 학생으로 있던…….",
      // 이벤트 013 : 교직원 조직도에서 정보 교사 김태□ 발견
  "paran-staff-information-teacher":
    "나는 파란고등학교의 정보 교사다.\n소희는 컴퓨터를 마음대로 이용할 수 있는 정보 시간을 참 좋아했지.",
        // Event 014 : Chanyoung Profile Discovery
  "chanyoung-profile-discovery":
    "국제예술고등학교. 맞아. 파란고등학교와 협약을 맺은 학교다. 이 학교의 학생들이 우리 학교로 종종 음악 봉사 활동을 하러 오기도 했지. 소희는 이찬영이라는 학생과 친했던 것일까.",
    // Event 015 : Sohee Photo Discovery
"sohee-photo-discovery":
  "소희…….",
    // Event 016 : Sohee Activity Review Complete
  "sohee-activity-review-complete":
    "대다수는 박원빈이고, 이찬영이라는 아이와도 교류가 있었던 것 같다.",
    // Event 017 : Phase 1 Ending Monologue
"phase1-ending-monologue":
  "이제 다 본 건가……. 소희의 흔적을…….",
    // 이벤트 018 : 첫 번째 오류창 이후 침묵
"phase1-ending-silence":
  ".......................",

  };


  // =================================
// 1페이즈 필수 독백 발견 시스템
// =================================

// 완료 조건에 포함할 독백 ID
const REQUIRED_PHASE1_MONOLOGUES = [
  "desktop-first",
  "internet-doogle-first",
  "metube-first",
  "sohee-blog-first",
  "sohee-blog-tab-first",
  "nicechat-first",
  "nicechat-paran-rumor",
  "nicechat-dongyang-schools-first",
  "wonbin-mention-discovery",
  "nicechat-seonga-wonbin-profile",
  "nicechat-wonbin-paran-post",
  "chanyoung-profile-discovery",
  "sohee-photo-discovery",
  "sohee-activity-review-complete"
];

// =================================
// 독백 발견 기록 - 새로고침 시 초기화
// =================================

const foundPhase1Monologues = new Set();

let phase1CompletionNotified = false;

document.documentElement.dataset.phase1MonologuesComplete = "false";

// 독백이 발견될 때 실행
function recordPhase1MonologueFound(eventId) {

  // 필수 독백만 기록
  if (!REQUIRED_PHASE1_MONOLOGUES.includes(eventId)) return;

  // 이미 발견한 독백은 중복 기록하지 않음
  if (foundPhase1Monologues.has(eventId)) return;

  foundPhase1Monologues.add(eventId);

  // 모든 필수 독백을 발견했는지 확인
  if (
    !phase1CompletionNotified &&
    foundPhase1Monologues.size === REQUIRED_PHASE1_MONOLOGUES.length
  ) {

    phase1CompletionNotified = true;

    document.documentElement.dataset.phase1MonologuesComplete = "true";

    // 1페이즈 독백 완료 이벤트 발생
    document.dispatchEvent(
      new CustomEvent("game:phase1-monologues-complete")
    );

    console.log("[게임] 1페이즈 필수 독백을 모두 발견했습니다.");
  }
}

// 개발 중 발견 현황 확인용
window.getPhase1MonologueProgress = () => ({
  found: REQUIRED_PHASE1_MONOLOGUES.filter(
    id => foundPhase1Monologues.has(id)
  ),
  remaining: REQUIRED_PHASE1_MONOLOGUES.filter(
    id => !foundPhase1Monologues.has(id)
  ),
  total: REQUIRED_PHASE1_MONOLOGUES.length,
  completed:
    foundPhase1Monologues.size === REQUIRED_PHASE1_MONOLOGUES.length
});

// 존재하지 않는 필수 이벤트 ID 확인
const missingMonologues = REQUIRED_PHASE1_MONOLOGUES.filter(
  id => !Object.prototype.hasOwnProperty.call(storyMessages, id)
);

if (missingMonologues.length) {
  console.warn(
    "[게임] storyMessages에 없는 필수 독백 ID:",
    missingMonologues
  );
}


  // =================================
  // 독백 이벤트 실행 함수
  // =================================

  function triggerStoryEvent(eventId) {

    

       // Phase 1에서만 독백 이벤트 실행
    if (document.documentElement.dataset.gamePhase !== "1") {
      return;
    }

    

    const message = storyMessages[eventId];

    // 등록되지 않은 이벤트는 실행하지 않음
    if (message === undefined) return;

    // 말풍선이 정상적으로 준비되었는지 확인
if (typeof window.showStoryBubble !== "function") return;

// 해당 독백을 말풍선에 표시
window.showStoryBubble(message, eventId);

// 독백이 표시된 순간 발견 완료 기록
recordPhase1MonologueFound(eventId);

  }

  // 다른 파일에서도 이벤트 호출 가능
  window.triggerStoryEvent = triggerStoryEvent;


  // =================================
  // 이벤트 001 : 첫 바탕화면
  // =================================

  function scheduleDesktopFirstEvent() {
  setTimeout(() => {
    triggerStoryEvent("desktop-first");
  }, 2000);
}

function showDesktopFirstEvent() {

  const openingScene = document.querySelector(".story-scene");

  if (!openingScene) {
    scheduleDesktopFirstEvent();
    return;
  }

  const observer = new MutationObserver(() => {
    if (document.body.contains(openingScene)) return;

    observer.disconnect();
    scheduleDesktopFirstEvent();
  });

  observer.observe(document.body, {
    childList: true
  });
}


  // =================================
  // 이벤트 002 : 인터넷 실행
  // =================================

  document.addEventListener(
    "game:app-opened",
    (event) => {

      const appId = event.detail?.appId;

      if (appId === "internet") {

        triggerStoryEvent(
          "internet-doogle-first"
        );

      }

    }
  );


// =================================
// 이벤트 003 : MeTube 최초 접속
// =================================

document.addEventListener(
  "game:site-opened",
  (event) => {

    const siteId = event.detail?.siteId;

    if (siteId === "metube") {
      triggerStoryEvent("metube-first");
    }

  }
);


  // =================================
  // 이벤트 004 : 소희의 블로그 최초 방문
  // =================================

  const gameWindows = document.getElementById("windows");

  if (gameWindows) {

    const blogObserver = new MutationObserver(() => {

      // 인터넷 창에 소희의 블로그가 나타났는지 확인
      const blogPage = gameWindows.querySelector(
        '.app-window[data-app="internet"] .diary-blog'
      );

      if (!blogPage) return;

      // 블로그 최초 방문 독백 실행
      triggerStoryEvent("sohee-blog-first");

      // 한 번 실행되면 감지 종료
      blogObserver.disconnect();

    });

    // 인터넷 창의 화면 변화를 감지
    blogObserver.observe(gameWindows, {
      childList: true,
      subtree: true
    });

  }


  // =================================
  // 이벤트 005 : 소희의 블로그 메뉴 최초 진입
  // =================================

  document.addEventListener("click", (event) => {

    // 소희 블로그의 상단 '블로그' 메뉴인지 확인
    const blogTab = event.target.closest(
      '.app-window[data-app="internet"] .diary-blog [data-blog-tab="blog"]'
    );

    if (!blogTab) return;

    // 실제로 블로그 메뉴가 활성화됐는지 확인
    if (!blogTab.classList.contains("diary-menu-active")) {
      return;
    }

    // 주인공 독백 실행
    triggerStoryEvent("sohee-blog-tab-first");

  });


  // =================================
  // 이벤트 007 : NiceChat 최초 접속
  // =================================

  if (gameWindows) {

    const nicechatObserver = new MutationObserver(() => {

      // 인터넷 창에 NiceChat 화면이 나타났는지 확인
      const nicechatPage = gameWindows.querySelector(
        '.app-window[data-app="internet"] .nicechat-page'
      );

      if (!nicechatPage) return;

      // NiceChat 최초 접속 독백 실행
      triggerStoryEvent("nicechat-first");

      // 한 번 실행되면 감지 종료
      nicechatObserver.disconnect();

    });

    // 인터넷 창의 화면 변화를 감지
    nicechatObserver.observe(gameWindows, {
      childList: true,
      subtree: true
    });

  }

    // =================================
  // 이벤트 008 : 파란고등학교 게시글 본문 50% 노출
  // =================================

  if (gameWindows) {
    let watchedContent = null;
    let visibilityObserver = null;
    let eventCompleted = false;

    function watchParanRumorPost() {
      if (eventCompleted) return;

      const nextContent = gameWindows.querySelector(
        '.app-window[data-app="internet"] .nicechat-page .nc-feed > .nc-post[data-story-post="paran-rumor-post"] .nc-post-content'
      );

      // 다른 페이지로 이동하거나 뉴스피드가 새로 그려진 경우에만 교체
      if (nextContent === watchedContent) return;

      visibilityObserver?.disconnect();
      visibilityObserver = null;
      watchedContent = nextContent;

      if (!watchedContent) return;

      const scrollArea = watchedContent.closest(".window-content");
      if (!scrollArea) return;

      visibilityObserver = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.5) continue;

          eventCompleted = true;
          triggerStoryEvent("nicechat-paran-rumor");
          visibilityObserver.disconnect();
          pageObserver.disconnect();
          break;
        }
      }, {
        root: scrollArea,
        threshold: 0.5
      });

      visibilityObserver.observe(watchedContent);
    }

    const pageObserver = new MutationObserver(watchParanRumorPost);
    pageObserver.observe(gameWindows, { childList: true, subtree: true });
    watchParanRumorPost();
  }


    // =================================
  // 이벤트 009 : 동양구 학교 학생들 모여라 커뮤니티 접속
  // =================================

  if (gameWindows) {

    const dongyangGroupObserver = new MutationObserver(() => {

      // 인터넷 창 내부에서 커뮤니티 페이지 찾기
      const groupPage = gameWindows.querySelector(
        '.app-window[data-app="internet"] .nicechat-page .nc-feed > .nc-group-page:not(.nc-person-page)'
      );

      if (!groupPage) return;

      // 정확한 커뮤니티 이름 확인
      const groupTitle = groupPage.querySelector(
        ".nc-group-info h2"
      );

      if (groupTitle?.textContent.trim() !== "동양구 학교 학생들 모여라") {
        return;
      }

      // 해당 커뮤니티에 정상 진입했을 때 독백 실행
      triggerStoryEvent("nicechat-dongyang-schools-first");

      // 최초 1회 실행 후 감지 종료
      dongyangGroupObserver.disconnect();

    });

    // 인터넷 창 내부의 페이지 변경 감지
    dongyangGroupObserver.observe(gameWindows, {
      childList: true,
      subtree: true
    });

  }

    // =================================
  // 이벤트 010 : 김성아 게시글과 @박원빈 댓글 발견
  // =================================

  if (gameWindows) {
    let seenPost = false;
    let seenMention = false;
    let watchedContent = null;
    let watchedMention = null;
    let visibilityObserver = null;
    let eventCompleted = false;

    function watchSeongaPostAndMention() {
      if (eventCompleted) return;

      // 동양구 커뮤니티 내부에서만 찾기
      const groupPage = gameWindows.querySelector(
        '.app-window[data-app="internet"] .nicechat-page .nc-feed > .nc-group-page:not(.nc-person-page)'
      );

      const groupTitle = groupPage?.querySelector(".nc-group-info h2")?.textContent.trim();

      if (groupTitle !== "동양구 학교 학생들 모여라") {
        visibilityObserver?.disconnect();
        visibilityObserver = null;
        watchedContent = null;
        watchedMention = null;
        return;
      }

      // 김성아의 밴드부 공연 질문 게시글만 선택
      const targetPost = Array.from(
        groupPage.querySelectorAll(".nc-group-posts > .nc-post")
      ).find(post =>
        post.querySelector(".nc-author")?.textContent.includes("김성아") &&
        post.querySelector(".nc-post-content")?.textContent.includes("올해도 팔당고 축제 때 밴드부 공연 있나요???")
      );

      // 김성아 게시글의 나병훈 댓글에 있는 @박원빈 멘션 선택
      const targetComment = Array.from(
        targetPost?.querySelectorAll(".nc-comment-thread > .nc-comment") || []
      ).find(comment =>
        comment.querySelector(".nc-comment-author")?.textContent.trim() === "나병훈" &&
        comment.querySelector('.nc-comment-text [data-nc-profile="park-wonbin"]')
      );

      const content = targetPost?.querySelector(".nc-post-content") || null;
      const mention = targetComment?.querySelector(
        '.nc-comment-text [data-nc-profile="park-wonbin"]'
      ) || null;

      // 같은 화면을 계속 중복 감지하지 않음
      if (content === watchedContent && mention === watchedMention) return;

      visibilityObserver?.disconnect();
      visibilityObserver = null;
      watchedContent = content;
      watchedMention = mention;

      if (!content || !mention) return;

      const scrollArea = groupPage.closest(".window-content");
      if (!scrollArea) return;

      visibilityObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.5) continue;

          if (entry.target === content) seenPost = true;
          if (entry.target === mention) seenMention = true;
        }

        // 게시글과 멘션을 모두 본 뒤 최초 1회 실행
        if (seenPost && seenMention) {
          eventCompleted = true;
          triggerStoryEvent("wonbin-mention-discovery");
          visibilityObserver.disconnect();
          pageObserver.disconnect();
        }
      }, {
        root: scrollArea,
        threshold: 0.5
      });

      visibilityObserver.observe(content);
      visibilityObserver.observe(mention);
    }

    const pageObserver = new MutationObserver(watchSeongaPostAndMention);
    pageObserver.observe(gameWindows, { childList: true, subtree: true });
    watchSeongaPostAndMention();
  }

    // =================================
  // 이벤트 011 : 김성아 게시글에서 박원빈 프로필 진입
  // =================================

  document.addEventListener("click", (event) => {

    // 박원빈 프로필로 연결되는 멘션 클릭 확인
    const mentionLink = event.target.closest(
      '.app-window[data-app="internet"] .nc-comment-text [data-nc-profile="park-wonbin"]'
    );

    if (!mentionLink) return;

    // 동양구 학교 학생들 모여라 커뮤니티인지 확인
    const groupPage = mentionLink.closest(
      ".nc-group-page:not(.nc-person-page)"
    );

    if (!groupPage) return;

    const groupTitle = groupPage.querySelector(
      ".nc-group-info h2"
    );

    if (groupTitle?.textContent.trim() !== "동양구 학교 학생들 모여라") {
      return;
    }

    // 김성아의 밴드부 공연 질문 게시글인지 확인
    const targetPost = mentionLink.closest(".nc-post");

    if (!targetPost) return;

    const postAuthor = targetPost.querySelector(".nc-author");
    const postContent = targetPost.querySelector(".nc-post-content");

    if (
      !postAuthor?.textContent.includes("김성아") ||
      !postContent?.textContent.includes("올해도 팔당고 축제 때 밴드부 공연 있나요???")
    ) {
      return;
    }

        // 기존 NiceChat 클릭 처리가 끝난 뒤 프로필 화면 확인
    setTimeout(() => {

      const profilePage = gameWindows?.querySelector(
        '.app-window[data-app="internet"] .nicechat-page .nc-feed > .nc-group-page.nc-person-page'
      );

      if (!profilePage) return;

      const profileName = profilePage.querySelector(
        ".nc-person-identity h2"
      );

      if (profileName?.textContent.trim() !== "박원빈") {
        return;
      }

      // 박원빈 프로필에 정상 진입했을 때 독백 실행
      triggerStoryEvent("nicechat-seonga-wonbin-profile");

    }, 0);

  }, true);


    // =================================
  // 이벤트 012 : 박원빈 활동 탭에서 파란고등학교 게시글 발견
  // =================================

  if (gameWindows) {
    let watchedSchoolHeader = null;
    let schoolVisibilityObserver = null;
    let schoolPostSeen = false;

    function watchWonbinSchoolPost() {
      if (schoolPostSeen) return;

      const profilePage = gameWindows.querySelector(
        '.app-window[data-app="internet"] .nicechat-page .nc-feed > .nc-group-page.nc-person-page'
      );

      const profileName = profilePage?.querySelector(
        '.nc-person-identity h2'
      )?.textContent.trim();

      const activityPanel = profileName === '박원빈'
        ? profilePage.querySelector('[data-nc-profile-panel="activity"]')
        : null;

      // 활동 게시글 중 파란고등학교가 작성한 글의 상단 영역
      const nextHeader = activityPanel?.querySelector(
        '.nc-activity-post .nc-author[data-nc-school-page="paran-high"]'
      )?.closest('.nc-post-header') || null;

      if (nextHeader === watchedSchoolHeader) return;

      schoolVisibilityObserver?.disconnect();
      schoolVisibilityObserver = null;
      watchedSchoolHeader = nextHeader;

      if (!nextHeader) return;

      const scrollArea = nextHeader.closest('.window-content');
      if (!scrollArea) return;

      schoolVisibilityObserver = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.5) continue;
          if (activityPanel.hidden) continue;

          schoolPostSeen = true;
          triggerStoryEvent('nicechat-wonbin-paran-post');
          schoolVisibilityObserver.disconnect();
          schoolPageObserver.disconnect();
          break;
        }
            }, {
        root: scrollArea,
        rootMargin: '0px 0px -120px 0px',
        threshold: 0.5
      });

      schoolVisibilityObserver.observe(nextHeader);
    }

    const schoolPageObserver = new MutationObserver(watchWonbinSchoolPost);
    schoolPageObserver.observe(gameWindows, {
      childList: true,
      subtree: true
    });
    watchWonbinSchoolPost();
  }


  // =================================
  // 이벤트 013 : 파란고등학교 정보 교사 발견
  // =================================

  window.addEventListener("message", (event) => {

    // 교직원소개 페이지에서 보낸 신호만 확인
    if (
      event.data?.type !== "PARAN_TEACHER_SEEN" ||
      event.data?.subject !== "정보" ||
      event.data?.teacher !== "김태□"
    ) {
      return;
    }

    // 게임의 인터넷 창에 열린 교직원소개 페이지 확인
    const schoolFrame = gameWindows?.querySelector(
      '.app-window[data-app="internet"] .paran-high-iframe[src$="paran-staff.html"]'
    );

    if (!schoolFrame) return;

    // 실제 학교 홈페이지 iframe에서 보낸 메시지인지 확인
    if (event.source !== schoolFrame.contentWindow) return;

    // 정보 교사 발견 독백 실행
    triggerStoryEvent("paran-staff-information-teacher");

  });

      // =================================
  // Event 014 : Chanyoung Profile Discovery
  // =================================

  document.addEventListener("click", (event) => {

    // Find Chanyoung's comment in Sohee's activity tab
    const chanyoungComment = event.target.closest(
      '.app-window[data-app="internet"] .nicechat-page .nc-sohee-page [data-nc-profile-panel="activity"] .nc-comment-author[data-nc-profile="lee-chanyoung"]'
    );

    if (!chanyoungComment) return;

    // Confirm that Sohee's activity tab is visible
    const activityPanel = chanyoungComment.closest(
      '[data-nc-profile-panel="activity"]'
    );

    if (!activityPanel || activityPanel.hidden) return;

    // Find the Internet Explorer window
    const internetWindow = chanyoungComment.closest(
      '.app-window[data-app="internet"]'
    );

    if (!internetWindow) return;

    // Wait for the existing profile navigation
    setTimeout(() => {

      const chanyoungProfile = internetWindow.querySelector(
        '.nicechat-page .nc-feed > .nc-group-page.nc-person-page.nc-chanyoung-page'
      );

      if (!chanyoungProfile) return;

      const profileName = chanyoungProfile.querySelector(
        ".nc-person-identity h2"
      );

      if (profileName?.textContent.trim() !== "이찬영") {
        return;
      }

      // Trigger Event 014
      triggerStoryEvent("chanyoung-profile-discovery");

    }, 0);

  }, true);


  // =================================
// Event 015 : Sohee Photo Discovery
// =================================

if (gameWindows) {
  let observedSoheePhoto = null;
  let soheePhotoVisibilityObserver = null;
  let soheePhotoDiscoveryCompleted = false;

  function watchSoheePhotoDiscovery() {
    if (soheePhotoDiscoveryCompleted) return;

    // Find Sohee's activity page
    const soheeProfilePage = gameWindows.querySelector(
      '.app-window[data-app="internet"] .nicechat-page .nc-feed > .nc-sohee-page'
    );

    const soheeActivityPanel = soheeProfilePage?.querySelector(
      '[data-nc-profile-panel="activity"]'
    );

    // Find Na Hyesun's post containing Sohee's photo
    const soheePhotoPost = Array.from(
      soheeActivityPanel?.querySelectorAll(".nc-activity-post") || []
    ).find(post =>
      post.querySelector(".nc-author")?.textContent.trim() === "나혜선" &&
      post.querySelector(".nc-post-photo img")?.getAttribute("src") ===
        "./images/sohee_(2).jpg"
    );

    const soheePhoto = soheePhotoPost?.querySelector(
      ".nc-post-photo img"
    ) || null;

    // Update the observed photo when the page changes
    if (soheePhoto === observedSoheePhoto) return;

    soheePhotoVisibilityObserver?.disconnect();
    soheePhotoVisibilityObserver = null;
    observedSoheePhoto = soheePhoto;

    if (!soheePhoto) return;

    // Find the Internet Explorer scroll container
    const scrollContainer = soheePhoto.closest(".window-content");
    if (!scrollContainer) return;

    soheePhotoVisibilityObserver = new IntersectionObserver(entries => {

      for (const entry of entries) {

        if (!entry.isIntersecting || entry.intersectionRatio < 0.5) {
          continue;
        }

        // Trigger only when the activity tab is visible
        if (soheeActivityPanel.hidden) continue;

        if (!soheePhoto.isConnected) continue;

        soheePhotoDiscoveryCompleted = true;

        // Trigger Sohee Photo Discovery
        triggerStoryEvent("sohee-photo-discovery");

        // Stop observing after the first discovery
        soheePhotoVisibilityObserver.disconnect();
        soheePhotoPageObserver.disconnect();

        break;
      }

    }, {
      root: scrollContainer,
      rootMargin: "0px 0px -40px 0px",
      threshold: 0.5
    });

    soheePhotoVisibilityObserver.observe(soheePhoto);
  }

  // Detect profile navigation and page changes
  const soheePhotoPageObserver = new MutationObserver(
    watchSoheePhotoDiscovery
  );

  soheePhotoPageObserver.observe(gameWindows, {
    childList: true,
    subtree: true
  });

  watchSoheePhotoDiscovery();
}

  // =================================
  // Event 016 : Sohee Activity Review Complete
  // =================================

  if (gameWindows) {
    let observedFinalComment = null;
    let finalCommentObserver = null;
    let soheeActivityReviewCompleted = false;

    function watchSoheeActivityReview() {
      if (soheeActivityReviewCompleted) return;

      // Find Sohee's profile page
      const soheeProfile = gameWindows.querySelector(
        '.app-window[data-app="internet"] .nicechat-page .nc-feed > .nc-sohee-page'
      );

      // Find the activity panel
      const activityPanel = soheeProfile?.querySelector(
        '[data-nc-profile-panel="activity"]'
      );

      // Find the last activity post
      const activityPosts = activityPanel?.querySelectorAll(
        ".nc-activity-post"
      );

      const lastPost = activityPosts?.length
        ? activityPosts[activityPosts.length - 1]
        : null;

      // Find the final comment in the last post
      const finalComment = lastPost?.querySelector(
        ".nc-comments .nc-comment-thread:last-child"
      ) || null;

      // Update observation when the page changes
      if (finalComment === observedFinalComment) return;

      finalCommentObserver?.disconnect();
      finalCommentObserver = null;
      observedFinalComment = finalComment;

      if (!finalComment) return;

      // Find the Internet Explorer scroll container
      const scrollContainer = finalComment.closest(
        ".window-content"
      );

      if (!scrollContainer) return;

      // Observe the final comment becoming visible
      finalCommentObserver = new IntersectionObserver(entries => {

        for (const entry of entries) {

          if (!entry.isIntersecting || entry.intersectionRatio < 0.5) {
            continue;
          }

          // Only trigger in the visible activity tab
          if (!activityPanel.isConnected || activityPanel.hidden) {
            continue;
          }

          if (soheeActivityReviewCompleted) return;

          soheeActivityReviewCompleted = true;

          finalCommentObserver.disconnect();
          soheeActivityPageObserver.disconnect();

          // Trigger Event 016
          triggerStoryEvent("sohee-activity-review-complete");

          break;
        }

      }, {
        root: scrollContainer,
        rootMargin: "0px 0px -40px 0px",
        threshold: 0.5
      });

      finalCommentObserver.observe(finalComment);
    }

    // Detect profile navigation and page changes
    const soheeActivityPageObserver = new MutationObserver(
      watchSoheeActivityReview
    );

    soheeActivityPageObserver.observe(gameWindows, {
      childList: true,
      subtree: true
    });

    watchSoheeActivityReview();
  }


  // =================================
  // 첫 바탕화면 이벤트 시작
  // =================================



  
  showDesktopFirstEvent();

})();
