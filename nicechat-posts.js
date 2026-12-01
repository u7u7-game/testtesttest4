
const nicechatPosts = [
  {
    author: "오늘의 밤하늘",
    isCommunityAccount: true,
    avatar: "✦",
    reason: "관심사 기반 추천",
    image: "images/stars_3.jpg",
    date: "2시간 전",
    content: `우리가 밤하늘에서 보고 있는 별빛은 몇 년 전,<br>
몇백 년 전에 출발한 빛일 수도 있다는 게 신기하지 않나요?<br>

어쩌면 밤하늘은 세상에서 가장 거대한 타임머신 아닐까 싶기도 하고요.<br>
회원님들은 이 광활한 우주에 대해 어떻게 생각하세요?<br>`,
    likes: 1248,
    comments: 86
  },

  {
    author: "오늘 뭐 하지?",
    isCommunityAccount: true,
    avatar: "ㅋ",
    reason: "지금 인기 있는 게시글",
    images: ["images/puppy.jpg", "images/cat.jpg"],
    date: "4시간 전",
    content: `댕댕이파 vs 고영이파<br>
<br>
인간의 끊임없는 논쟁 ㄷㄷ<br>
님들은 뭐임?<br>
난 무조건 댕댕이파 ㅋㅋ<br>
고양이는 불러도 안 오잖아 그러나 댕댕이는 달려오는게 ㅈㄴ커여움<br>`,
    likes: 5231,
    comments: 642
  },

  
  {
    author: "유머 모음집",
    isCommunityAccount: true,
    avatar: "밥",
    reason: "지금 인기 있는 게시글",
    date: "5시간 전",
    content: `세상에서 제일 고민되는 단골 질문<br>

그것은 바로 바로 오늘 뭐 먹지?<br>

어제도 고민했고 오늘도 고민했고<br>
아마 내일도 고민할 예정<br>

님들 오늘 저녁 뭐 먹을 거?<br>`,
    likes: 2194,
    comments: 573
  },

  {
    author: "일반인 살아가는 이야기",
    isCommunityAccount: true,
    avatar: "익",
    reason: "오늘의 HOT",
    date: "6시간 전",
    content: `아... 버스에서 이어폰 끼고 노래 듣고 있었는데<br>
잘 안 들려서 음량 존나 높여서 들었는데 제대로 연결 안 되어 있던 거더라 ㅁㅊㅋㅋ<br>

다행히 승객은 나 혼자밖에 없긴 했는데 기사 형님이 아무런 말 안 한 거 보면<br>

같이 들으면서 가신 듯 하.....ㅋㅋㅋ<br>`,
    likes: 3412,
    comments: 287
  },

  {
    author: "우주를 속삭이는 사람들",
    isCommunityAccount: true,
    avatar: "☾",
    reason: "관심사 기반 추천",
    image: "images/universe_2.jpg",
    date: "1일 전",
    content: `만약 우주에 가게 된다면 저는 아무 소리도 들리지 않는다는 사실이 가장 무서울 것 같아요<br>
크기가 가늠 되지도 않는 새까만 배경에 아무런 소리도 들리지 않는다는 사실이 정말 무섭지 않나요?<br>

근데 한편으로는 그 고요함을 경험하고 우주의 경이로움에 대해 몸소 느껴보고 싶기도 합니다..<br>`,
    likes: 987,
    comments: 130
  },

  
  
 {
  author: "초간단 야매 요리",
  isCommunityAccount: true,
  avatar: "요",
  reason: "생활 정보 커뮤니티",
  image: "images/meals.jpg",
  date: "1일 전",
    content:
    `나름 단백질 챙기면서 재료비도 얼마 안 드는 1황 간장계란밥<br>
    <br>
1. 계란후라이 두 개 까서 젓가락이든 포크든 구멍 뚫으셈<br>
2. 간장 두 스푼 + 물 한 스푼 + 참기름 한 스푼<br>
3. 전자레인지 넣고 2분 ㄱㄱ<br>
4. 밥 위에 얹은 다음 김가루까지 ㄱㄱ<br>
<br>
이렇게만 해도 끝남<br>
귀찮을 때 강추 식비 아끼면서 체중 조절하고 싶을 때도 강추 ㄱ<br>
사진은 물론 내가 한 거 아님 ㅇㅇ<br>`,
    likes: 1876,
    comments: 204
  },

  {
    author: "아무거나 올리는 곳",
    isCommunityAccount: true,
    avatar: "!",
    reason: "지금 인기 있는 게시글",
    date: "3일 전",
    content: `님들 푸룬주스라는 거 함부로 먹지 마세요<br>

쾌변 도와준다길래 마셨는데<br>

이건 쾌변 수준이 아니라 영혼까지 쏟아져나가는 기분입니다<br>`,
    likes: 3821,
    comments: 291
  },

  
{
  author: "이효진",
  avatar: "이",
  community: "동양구 학교 학생들 모여라",
  isMember: true,
  reason: "이런 게시글은 어때요? · 당신의 친구가 속한 커뮤니티 게시글",
  date: "6일 전",
  content: `혹시 관효고 앞 집중 독서실 부근에서 지갑 보신 분 계신가요 ㅠㅠ<br>
  선물 받은 지갑이라 꼭 찾고 싶습니다 연락 주세요 제발<br>`,
  likes: 5,
  comments: 3,

  commentList: [
    {
      author: "백희주",
      text: "이 분 이번에 벌써 두 번째 분실이랍니다"
    },
    {
      author: "김재형",
      text: "독서실에 연락은 해 봄?"
    },
    {
      author: "남주아",
      text: "혹시 파란색 지갑인가요??"
    }
  ]
    },
    
{
  author: "남준영",
  avatar: "익",
  community: "관효동 커뮤니티",
  isMember: true,
  reason: "이런 게시글은 어때요? · 당신의 지역 기반 추천 게시글",
  date: "1주 전",
  content: `무인 카페 고충...<br><br>
관효동에서 무인 카페 운영하고 있는데 진짜 별별 사람 다 있네요 하...<br><br>
음료 하나 시키고 5시간씩 앉아 있는 건 그렇다 쳐도<br>
먹은 거라도 좀 치우고 가셨으면 좋겠네요...ㅋ<br><br>
어제는 누가 과자 봉지랑 컵을 테이블에 그대로 두고 가셨더라고요...<br><br>
제발 기본적인 매너만 지켜주세요 ㅋㅋ 하...`,
  likes: 83,
  comments: 4,

  commentList: [
    {
      author: "배유식",
      text: "요즘 무인 카페에 빌런들이 그렇게 많다고 하더라고요 화이팅입니다"
    },
    {
      author: "김학규",
      text: "저도.자영업자.입니다만.요즘.손님들이...예의를.조금만.차려주었으면.합니다..."
    },
    {
      author: "장세영",
      text: "혹시 관효사거리 쪽인가요? 거기 자주 지나가는데 볼 때마다 학생들이 엄청 많더라고요"
    },
    {
      author: "조민수",
      text: "저번엔 무전취식.하고도망가는 학생들잡앗내요ㅋ 확실한교육이.필요한때입니다"
    }
  ]
},
{
  author: "김유미",
  avatar: "김",
  community: "동양구 학교 학생들 모여라",
  isMember: true,
  reason: "이런 게시글은 어때요? · 당신의 친구가 속한 커뮤니티 게시글",
  date: "2주 전",
  content: `파란고등학교 여기 왜 이렇게 소문이 안 좋음?<br><br>
이유 좀 알려줘<br>`,
  likes: 32,
  comments: 4,
  storyPostId: "paran-rumor-post",

  commentList: [
    {
      author: "박효정",
      text: "여기 애들 개무서움 저번에 관효사거리에서 걍 대놓고 교복 입고 담배 피우는 거 보고 눈 깔고 지나감"
    },
    {
  author: "김철현",
  text: "@남성규 여기 대안학교라 그런 거 아님? 씹똥통학교 ㅋㅋ",

  replies: [
    {
      author: "남성규",
      text: "@김철현 ㅋㅋㅋㅋㄹㅇ 꼴통들의 꼴통만 모여있는 그저 똥통학교"
    }
  ]
},
]
},

{
  author: "조규민",
  avatar: "조",
  community: "동양구 학교 학생들 모여라",
  groupOnly: true,
  isMember: true,
  reason: "이런 게시글은 어때요? · 당신의 친구가 속한 커뮤니티 게시글",
  date: "3주 전",

  content: `본인 관현고 일개 학생으로서 소신 발언한다<br><br>
관현고 급식 개맛없음<br>
ㅇㅈ?ㅋㅋ ㅇㅈ하면 개추 눌러라<br>`,

  likes: 42,
  comments: 2,

  commentList: [
    {
      author: "김범섭",
      text: "ㅄㅋㅋㅋㅋㅋㅋ 여기서 나대고 있었냐"
    },
    {
      author: "김지혁",
      text: "ㅇㅈㅋㅋ"
    }
  ]
},
{
  author: "한나영",
  avatar: "한",
  community: "동양구 학교 학생들 모여라",
  groupOnly: true,
  isMember: true,
  reason: "이런 게시글은 어때요? · 당신의 친구가 속한 커뮤니티 게시글",
  date: "1개월 전",

  content: `혹시 재연고 2학년 김기범 여기 커뮤니티에 있나요?ㅠㅠ<br><br>
저번 주에 교통카드 잔액 없어서 내리려고 했는데 대신 내주심...<br>
근데 감사 인사를 못 해서요ㅠㅠ 이름 검색해봤는데 안 뜨네요<br>`,

  likes: 23,
  comments: 6,

  commentList: [
    {
      author: "김유경",
      text: "ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ고백 각?",
       replies: [
    {
      author: "한나영",
      text: "@김유경 아 아니라고 ㅁㅊ나"
    },
    {
      author: "김유경",
      text: "@한나영 왜 잘생겼다매ㅋㅋㅋㅋㅋㅋㅋ"
    }
  ]
},
    
    {
      author: "고재경",
      text: "@김기범 이거 너 아님?",
       replies: [
    {
      author: "김기범",
      text: "@고재경 ?? 저번 주에 그런 적 있긴 한데"
    },
    {
      author: "고재경",
      text: "@김기범 @김기범 @김기범 얘 프로필 여기요 둘이 좋은 시간 되세요"
    }
  ]
}
]
},

{
  author: "백주영",
  avatar: "백",
  community: "동양구 학교 학생들 모여라",
  groupOnly: true,
  isMember: true,
  reason: "이런 게시글은 어때요? · 당신의 친구가 속한 커뮤니티 게시글",
  date: "1개월 전",

  content: `혹시 롤 다이아 있음?<br><br>
본인 다3인데 15연패 박아서 듀오 구함<br>
매번 정글러가 똥 ㅈㄴ쳐싸놔서 지는 것 같음<br>
다2~3구간 본인이 정글 좀 친다 하는 사람 있으면 채팅 ㄱㄱ<br>
피방 같이 가도 됨`,

  likes: 21,
  comments: 4,

  commentList: [
    {
      author: "김진",
      text: "다4 리신 렉사이 엘리스 모스트인데 ㄱㄴ?",

      replies: [
        {
          author: "백주영",
          text: "@김진 다4는 좀 ㅈㅅ"
        }
      ]
    },
    {
      author: "남혁진",
      text: "채팅 확인좀"
    },
    {
      author: "김광태",
      text: "ㅅㅂ아 나 버스태워준다며"
    }
  ]
},

{
  author: "강주현",
  avatar: "강",
  community: "동양구 학교 학생들 모여라",
  groupOnly: true,
  isMember: true,
  reason: "이런 게시글은 어때요? · 당신의 친구가 속한 커뮤니티 게시글",
  date: "2개월 전",

  content: `너네 선생이랑 학생이랑 그렇고 그런 관계인 거 실제로 본 적 있음?<br><br>
저번에 우연히 발견했는데 ㄹㅇ 토나오더라;;<br>
역시 드라마나 영화는 허상인듯`,

  likes: 38,
  comments: 4,

  commentList: [
    {
      author: "강형준",
      text: "나도 본 적 있음 ㅇㅇ 그래서 선생 짤림ㅋㅋ 지금 다니는 학교 얘기는 아님"
    },
    {
      author: "봉민규",
      text: "@노승주 이거 우리학교 얘기 아니냐 ㅋㅋ",

      replies: [
        {
          author: "노승주",
          text: "@봉민규 갑자기 뭔솔ㅅㅂ"
        },
        {
          author: "봉민규",
          text: "@노승주 채팅 ㄱ"
        }
      ]
    }
  ]
},

{
  author: "김주아",
  avatar: "김",
  community: "동양구 학교 학생들 모여라",
  groupOnly: true,
  isMember: true,
  reason: "이런 게시글은 어때요? · 당신의 친구가 속한 커뮤니티 게시글",
  date: "2개월 전",

  content: `파란고에 봉사오는 애들 제국예고 애들이라매ㄷㄷ<br>
어쩐지 저번에 버스에서 내리는데 하나같이 존나 잘생겼더라<br>
연습생도 분명 있는 것 같음ㅋㅋㅋ`,

  likes: 76,
  comments: 6,

  commentList: [
    {
      author: "서영혜",
      text: "파란고 ㅈㄴ 부럽다;; 우리 교장은 왜 그런 거 안 해줌?",

      replies: [
        {
          author: "박찬희",
          text: "@서영혜 그럼 니도 시원하게 사고 치고 거기로 보내달라하셈ㅋㅋㅋ"
        },
        {
          author: "서영혜",
          text: "@박찬희 응 니 존나 패고 가야겠다 ㅋㅋ 근데 채팅 왜 안 봄"
        }
      ]
    },

    {
      author: "오혜경",
      text: "@신세미 야 퇴근길 보러가실?ㅋㅋ",

      replies: [
        {
          author: "신세미",
          text: "@오혜경 퇴근길은 ㅁㅊ 뭔 아이돌이냐?"
        }
      ]
    },

    {
      author: "설영민",
      text: "나도 우연히 봤는데 다 개잘생김. 근데 봉사하러 자주오는 것 같던데 존나 귀찮을 듯"
    }
  ]
},
{
  author: "고미정",
  avatar: "고",
  community: "동양구 학교 학생들 모여라",
  groupOnly: true,
  isMember: true,
  reason: "이런 게시글은 어때요? · 당신의 친구가 속한 커뮤니티 게시글",
  date: "3개월 전",

  content: `재연고 앞 편의점에 귀여운 고양이 있음ㅋㅋㅋ<br>
개냥이인가봄 만져도 안 도망감`,

  image: "images/cat2.jpg",

  likes: 57,
  comments: 1,

  commentList: [
    {
      author: "손연정",
      text: "헐 얘 한동안 안 보여서 걱정했는데 다시 왔나보네 다행"
    }
  ]
},
{
  author: "김성아",
  avatar: "김",
  community: "동양구 학교 학생들 모여라",
  groupOnly: true,
  isMember: true,
  reason: "이런 게시글은 어때요? · 당신의 친구가 속한 커뮤니티 게시글",
  date: "4개월 전",

  content: `올해도 팔당고 축제 때 밴드부 공연 있나요???<br>
ㅠㅠㅠㅠㅠㅠ 제발`,

  likes: 0,
  comments: 12,

  commentList: [
    {
      author: "석지현",
      text: "ㅋㅋㅋㅋㅋㅋㅋ 박원빈 오빠한테만 관심있는거겠지",

      replies: [
        {
          author: "김성아",
          text: "@석지현 문제가 될까요?"
        }
      ]
    },
    {
      author: "조현강",
      text: "? 팔당고 학생인데 원빈이 형 여기 안 다녀요",

      replies: [
        {
          author: "석지현",
          text: "@조현강 엥???? 팔당고 학생 맞는데??????"
        },
        {
          author: "조현강",
          text: "@석지현 제가 알기로는 올해초쯤에 파란고 갔음"
        },
        {
          author: "석지현",
          text: "@조현강 ???????????????"
        }
      ]
    },
    {
      author: "나병훈",
      text: "@박원빈 ㅋㅋㅋㅋㅋㅋㅋㅋ 팔당고 박원빈 ㅇㄷ감?",

      replies: [
        {
          author: "조수연",
          text: "@나병훈 뭐야 원빈이 전학 감?"
        },
        {
          author: "나병훈",
          text: "@조수연 네 누나ㅋㅋㅋㅋㅋ 이 새끼 구제불능이라 교장이 대안학교로 강전보냄"
        },
        {
          author: "정태수",
          text: "@나병훈 @박원빈 ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ"
        },
        {
          author: "윤진찬",
          text: "@나병훈 @박원빈 우리 박원빈이 이제 자랑스러운 파란고등학교 학생입니다^^"
        },
        {
          author: "조수연",
          text: "@나병훈 앜ㅋㅋㅋㅋㅋㅋㅋ 병훈아 채팅 봐바"
        }
      ]
    }
  ]
},
{
  author: "남은미",
  avatar: "남",
  community: "동양구 학교 학생들 모여라",
  groupOnly: true,
  isMember: true,
  reason: "이런 게시글은 어때요? · 당신의 친구가 속한 커뮤니티 게시글",
  date: "4개월 전",

  content: `헐ㅠㅠㅠㅠㅠㅠㅠㅠㅠ 관현사거리 모퉁이떡볶이 이번 주까지만 장사한대ㅠㅠㅠ<br>
길거리 떡볶이 중에 여기가 제일 맛있었는데<br>
이제 어디가야됨....<br>`,

  likes: 13,
  comments: 2,

  commentList: [
    {
      author: "김미진",
      text: "아 ㅠㅠㅠㅠㅠㅠㅠㅠㅠㅠ 에바야"
    },
    {
      author: "나주희",
      text: "헐 그럼 돈 없는 학생들은 이제 어디가서 먹으라고"
    }
  ]
}


];

// ========================================
// PHASE 2: 동양구 교통사고 뉴스
// ========================================

// 여섯 번째 위치에 새 게시글 삽입
nicechatPosts.splice(8, 0, {
  author: "동양구 저널",
  isCommunityAccount: true,
  avatar: "📰",
  reason: "지역 뉴스 · 사건·사고",
  date: "1주 전",

  // 2페이즈에서만 공개
  phaseOnly: 2,

  // 붉은 게시글 디자인 적용
  isAccidentNews: true,

  content: `
    <div class="nc-accident-headline">
      동양구 월현산 인근 산간도로서 승용차 충돌·전복 사고
    </div>

     <div class="nc-accident-photo">
    <img
      src="./images/accident-news.jpg"
      alt="월현산 인근 교통사고 현장"
      loading="lazy"
    >
  </div>

    <div class="nc-accident-article">
      <p>동양구 월현산 인근 산간도로에서 승용차 두 대가 충돌해 차량이 전복되는 사고가 발생했다.</p>

<p>경찰에 따르면 사고는 산간 도로 커브 구간에서 앞서가던 차량을 추월하려던 승용차가 중앙선을 침범하면서 발생했다. 해당 차량은 반대편 차로에서 주행 중이던 승용차와 충돌했으며, 이 충격으로 피해 차량이 전복된 것으로 파악됐다.</p>

<p>이번 사고로 전복된 차량을 운전하던 A씨는 큰 부상을 입지 않았으나, 같은 차량의 조수석에 탑승해 있던 관내 고등학교 재학생 1명이 현장에서 숨진 채 발견됐다.</p>

<p>경찰은 현장 조사와 관계자 진술 등을 종합해 상대 차량 운전자의 중앙선 침범을 사고의 직접적인 원인으로 판단했으며, 사고 경위에 대한 조사를 마무리한 것으로 전해졌다.</p>

<p><동양구저널 / 조영호 기자><p>
    </div>
  `,

});