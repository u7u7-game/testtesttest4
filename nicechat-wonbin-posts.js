
/* =================================
   박원빈 NiceChat 개인 게시글
================================= */

const nicechatWonbinPosts = [

    // 시작 게시글
  {
    date: "2018년 7월 13일",

    content: `@이소희<br>`,

    video: "./videos/wonbin.mp4",

    likes: 1032,
    comments:125,
    commentList: []
  },


  // 첫 번째 게시글
  {
    date: "2018년 3월 29일",

    content: `피곤ㄴㄴㄴㄴㄴ<br>`,

    image: "./images/wonbin_(8).jpg",

    likes: 398,
    comments: 32,
    commentList: []
  },

  // 두 번째 게시글
  {
    date: "2018년 2월 14일",

    content: `이게 뭐꼬<br>`,

    image: "./images/wonbin_(1).jpg",

    likes: 166,
    comments: 22,
    commentList: []
  },

  // 세 번째 게시글
  {
    date: "2017년 12월 5일",

    content: `@지윤석 ㅋㅋㅋㅋㅋ웬일<br>`,

    image: "./images/wonbin_(6).jpg",

    likes: 107,
    comments: 26,
    commentList: []
  },

  // 네 번째 게시글
  {
    date: "2017년 8월 14일",

    content: ``,

    image: "./images/wonbin_(7).jpg",

    likes: 155,
    comments: 32,
    commentList: []
  },

  // 다섯 번째 게시글
  {
    date: "2017년 4월 22일",

    content: `합주실 왜이렇게 좋아졌냐<br>`,

    image: "./images/wonbin_(4).jpg",

    likes: 372,
    comments: 33,
    commentList: []
  }


];


/* =================================
   박원빈 게시글 화면 출력
================================= */

function renderNicechatWonbinPosts() {

  return nicechatWonbinPosts.map(post => `

    <article class="nc-person-card nc-post nc-wonbin-post">

      <!-- 작성자 / 날짜 -->
      <div class="nc-post-header">

        <div class="nc-avatar">${nicechatProfilePhoto("박원빈")}</div>

        <div>
          <div class="nc-author">박원빈</div>
          <div class="nc-time">${post.date}</div>
        </div>

      </div>

      
<!-- 게시글 본문 -->
<div class="nc-post-content">
  ${String(post.content || "").replace(
    /@([가-힣a-zA-Z0-9_]+)/g,
    (match, name) =>
      post.video && name === "이소희"
        ? `<a href="#" class="nc-mention nc-profile-link" data-nc-profile="lee-sohee">${match}</a>`
        : `<span class="nc-mention">${match}</span>`
  )}
</div>


      <!-- 사진 -->
      ${post.image ? `
        <div class="nc-post-photo">
          <img
            src="${post.image}"
            alt="박원빈 게시글 사진"
            loading="lazy">
        </div>
      ` : ""}

            <!-- 동영상 -->
      ${post.video ? `
        <div class="nc-post-video">
          <video
            controls
            playsinline
            preload="metadata"
            ${post.poster ? `poster="${post.poster}"` : ""}>
            <source src="${post.video}" type="video/mp4">
            동영상을 재생할 수 없는 브라우저입니다.
          </video>
        </div>
      ` : ""}

      <!-- 좋아요 / 댓글 수 -->
      <div class="nc-post-stats">
        좋아요 ${post.likes} · 댓글 ${post.comments}
      </div>

      <!-- 좋아요 / 댓글 메뉴 -->
      <div class="nc-post-actions">

        <span class="nc-action-item">
          <span class="nc-action-icon">♡</span>
          좋아요
        </span>

        <span class="nc-action-item">
          <span class="nc-action-icon">✎</span>
          댓글
        </span>

      </div>

      <!-- 댓글 출력 -->
      ${(post.commentList || []).length
        ? renderNicechatComments(post.commentList)
        : ""}

    </article>

  `).join("");

}
