
/* =================================
   이찬영 게시글 데이터
================================= */

const nicechatChanyoungPosts = [

    // 이름 변경 시스템 기록
  {
    type: "system",
    date: "2018.06.04",
    oldName: "Anton Chanyoung Lee",
    newName: "이찬영"
  },

  // 게시글 1
  {
    date: "2018.03.13 · 오전 8:42",

    content: "yeahhhhhhhh",

    image: "./images/AT1.jpg",
    likes: 87,
    comments: 13,

    commentList: []
  },

  // 게시글 2
  {
    date: "2017.11.27 · 오후 6:18",

    content: "오늘도 😶‍🌫️😶‍🌫️😶‍🌫️",

    image: "./images/AT2.jpg",
    likes: 273,
    comments: 21,

    commentList: []
  },

  // 게시글 3
  {
    date: "2017.11.17 · 오후 2:36",

    content: "Me at the 연습실 (Me at the zoooooo)",

    image: "./images/AT3.jpg",
    likes: 303,
    comments: 27,

    commentList: []
  },

  // 게시글 4
  {
    date: "2017.07.01 · 오후 5:36",

    content: "",

    image: "./images/AT4.jpg",
    likes: 88,
    comments: 12,

    commentList: []
  }

];


/* =================================
   이찬영 게시글 화면 출력
================================= */

function renderNicechatChanyoungPosts() {

  return nicechatChanyoungPosts.map(post => {

    // =================================
    // 이름 변경 시스템 기록
    // =================================

    if (post.type === "system") {
      return `
        <article class="nc-person-card nc-post nc-chanyoung-system-post">

          <div class="nc-time">
            ${post.date}
          </div>

          <div class="nc-post-content">
            <strong>${post.oldName}</strong>님이 사용자 이름을 <strong>${post.newName}</strong>으로 변경했습니다.
          </div>

        </article>
      `;
    }

    // =================================
    // 일반 게시글
    // =================================

    return `

      <article class="nc-person-card nc-post nc-chanyoung-post">

        <!-- 작성자 / 날짜 -->
        <div class="nc-post-header">

          <div class="nc-avatar">${nicechatProfilePhoto("이찬영")}</div>

          <div>
            <div class="nc-author">이찬영</div>
            <div class="nc-time">${post.date}</div>
          </div>

        </div>

        <!-- 게시글 본문 -->
        <div class="nc-post-content">
          ${String(post.content || "")
            .replace(
              /@([가-힣a-zA-Z0-9_]+)/g,
              match => `<span class="nc-mention">${match}</span>`
            )
            .replace(/\n/g, "<br>")}
        </div>

        <!-- 첨부 사진 -->
        ${post.image ? `
          <div class="nc-post-photo">
            <img
              src="${post.image}"
              alt="이찬영 게시글 사진"
              loading="lazy">
          </div>
        ` : ""}

        <!-- 좋아요 / 댓글 수 -->
        <div class="nc-post-stats">
          좋아요 ${post.likes} · 댓글 ${post.comments}
        </div>

        <!-- 좋아요 / 댓글 -->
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

    `;

  }).join("");

}
