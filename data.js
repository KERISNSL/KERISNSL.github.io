/* ============================================================
   KERI SNSL 홈페이지 내용 파일
   ------------------------------------------------------------
   홈페이지에 보이는 글·사진·실적은 이 파일에서 고칩니다.
   (논문 목록만 publications.js 에 따로 있습니다.)
   - [대괄호]로 된 부분은 아직 비어 있는 자리입니다. 실제 내용으로 바꿔 주세요.
   - 사진은 images 폴더에 넣고  image: "images/파일이름.jpg"  로 적습니다.
     "" 로 비워 두면 "사진 자리" 상자가 대신 보입니다.
   - 항목을 늘리려면 { ... }, 한 덩어리를 복사해서 붙여 넣으면 됩니다.
   ============================================================ */

const SITE = {

  /* ---------- 기본 정보 ---------- */
  lab: {
    nameKo: "한국전기연구원 SNSL 연구실",
    nameEn: "Sulfur and Solid Lab",
    intro:
      "KERI SNSL(Sulfur and Solid Lab)은 한국전기연구원 이차전지연구단 차세대전지연구센터에서 박준우 박사가 이끄는 연구실입니다. " +
      "황화물계 고체전해질과 전고체전지, 고에너지밀도 리튬황전지를 소재 합성부터 셀 제작·평가까지 연구합니다. " +
      "UST KERI 스쿨 학생과 연구원, 박사후·석사후연구원, 인턴이 함께하고 있습니다.",
  },

  /* ---------- 첫 화면 배너 (자동으로 넘어가는 슬라이드) ---------- */
  hero: [
    {
      tag: "KERI 한국전기연구원",
      title: "Sulfur and\nSolid Laboratory",          // \n 은 줄바꿈
      text: "한국전기연구원 전고체 · 리튬황전지 연구실",
      image: "images/hero-battery.jpg",   // 예: "images/banner-lab.jpg"
      cells: true,                     // 배터리 5칸에 마우스를 대면 칸이 켜지는 효과 (hero-battery.jpg 전용, 다른 그림이면 지우세요)
      link: "research.html", linkText: "연구 분야 보기",
    },
    // 슬라이드를 더 넣으려면 위 { ... } 묶음을 복사해 붙이세요. 1장뿐이면 화살표·점은 자동으로 숨겨집니다.
  ],

  /* ---------- 논문 저자 밑줄 (연구실 학생 · 졸업생) ----------
     Publications 목록에서 아래 영어 이름과 같은 저자에 밑줄이 그어집니다.
     하이픈 · 띄어쓰기 · 대소문자는 달라도 같은 이름으로 봅니다. (예: "Dong-Hee Kim" = "Donghee Kim")
     새 학생이 들어오면 논문에 쓰는 영어 이름을 한 줄 추가하세요. */
  labAuthors: [
    "Junyoung Heo",                 // 허준영
    "Dong-Hee Kim",                 // 김동희
    "Suhyeon Lim",                  // 임수현
    "Hawon Gu",                     // 구하원
    "Juhyeon Kim",                  // 김주현
    "Joohyun Kim",                  // 김주현 (논문 표기)
    "Jinhyeok Heo",                 // 허진혁
    "Geunmi Kim",                   // 김근미
    "Junghwan Sung",                // 성정환 (졸업)
    "Yung-Soo Jo",                  // 조영수 (졸업)
    "Jeong-Won Hong",               // 홍정원 (졸업)
    "Seong-Chan Jo",                // 조성찬 (졸업)
    "Minju Kim",                    // 김민주 (졸업)
    "Ik-Hyeon Choi",                // 최익현 (졸업)
    "Jaeyeong Park",                // 박재영 (졸업)
  ],

  /* ---------- 숫자로 보는 연구실 ---------- */
  stats: [
    { number: "89", label: "SCI(E) 논문" },
    { number: "40", label: "등록 특허" },
    { number: "4,316", label: "논문 인용" },
    { number: "31", label: "H-index" },
  ],
  statsNote: "박준우 박사 학술지표 (Google Scholar) · 2026년 12월 기준",

  /* ---------- 연구 분야 ----------
     icon 은 "solid"(적층), "sulfur"(황 고리), "hybrid"(황+적층), "flask"(소재), "chart"(분석) 중에서 고릅니다. */
  research: [
    {
      icon: "solid",
      title: "전고체전지",
      en: "All-Solid-State Batteries",
      text: "전해질을 불에 타지 않는 고체로 바꿔 화재·폭발 위험을 낮춘 황화물계 전고체전지를 연구합니다. 저압에서 구동하는 셀 설계부터 복합 양극, 전극과 전해질 사이의 계면 제어, 건식 전극 공정까지 다룹니다.",
      topics: ["저압 구동 전고체전지 설계", "복합 양극 설계 및 계면 코팅", "실리콘계·리튬 금속 음극", "건식 전극 공정"],
      image: "images/research/solid-state.jpg",
    },
    {
      icon: "sulfur",
      title: "리튬황전지",
      en: "Lithium–Sulfur Batteries",
      text: "값싸고 풍부한 황을 양극으로 쓰는 리튬황전지는 이론 에너지 밀도가 리튬이온전지의 8배 이상입니다. 수명을 떨어뜨리는 리튬폴리설파이드 용출을 억제하고, 가볍고 유연한 고에너지밀도 파우치 셀을 만듭니다. 400 Wh/kg급 유연 전지(2022)와 1,000 mAh급 파우치형 시제품(2025)을 발표했습니다.",
      topics: ["고용량 황 양극 및 탄소 호스트", "리튬폴리설파이드 용출 억제", "전해질 설계", "유연 · 대면적 파우치 셀"],
      image: "images/research/lithium-sulfur.jpg",
    },
    {
      icon: "flask",
      title: "고체전해질 합성",
      en: "Sulfide Solid Electrolytes",
      text: "황화물계 고체전해질을 싸게, 많이 만드는 습식 합성 공정을 개발합니다. 핵 생성 속도를 제어해 분쇄 공정 없이 미세한 입자를 얻었고, 이온 전도도를 기존 건식 공정의 약 2배인 4.98 mS/cm까지 높였습니다. 저가 대량 합성 기술은 기업에 이전되었습니다.",
      topics: ["습식(용액) 합성 및 입도 제어", "저가 원료 기반 대량 합성", "아지로다이트계 전해질", "산화물계 고체전해질 저온 소결"],
      image: "images/research/solid-electrolyte.jpg",
    },
    {
      icon: "hybrid",
      title: "리튬황 전고체전지",
      en: "All-Solid-State Li–S Batteries",
      text: "리튬황전지의 높은 에너지 밀도와 전고체전지의 안전성을 하나로 합친 차세대 전지입니다. 액체 전해질 대신 황화물계 고체전해질을 써서 리튬폴리설파이드 용출 문제를 근본적으로 줄이고, 황 양극과 고체전해질이 잘 맞닿는 복합 양극과 건식 전극 공정을 개발합니다.",
      topics: ["리튬황 전고체전지용 복합 양극 제작", "건식 양극 제조 기술", "황 · SPAN · Li₂S 양극 설계", "황 양극과 고체전해질 계면 제어"],
      image: "images/research/solid-state-li-s-3.jpg",
    },
  ],

  /* ---------- 교수 (Professor 페이지) ---------- */
  pi: {
    name: "박준우",
    nameEn: "Jun-Woo Park, Ph.D.",
    role: "한국전기연구원 이차전지연구단 차세대전지연구센터 책임연구원",
    role2: "UST KERI 스쿨 교수 (전기기능소재공학)",
    photo: "images/people/pi.jpg",
    email: "parkjw@keri.re.kr",
    phone: "055-280-1684",
    interests: ["리튬황전지 양극 및 고에너지밀도화 기술", "고체전해질 소재 및 저압 구동 전고체전지 설계", "리튬전지 모듈 시험 · 평가"],
    bio: [
      "요코하마국립대학교 화학공학 석사 (2008~2010)",
      "요코하마국립대학교 화학공학 박사 (2010~2013)",
      "한국전기연구원 책임연구원 (2013~현재)",
      "한국전기연구원 차세대전지개발팀 팀장 (2020~현재)",
      "과학기술연합대학원대학교(UST) 교수 (2020~현재)",
    ],
    activities: [
      "산업통상자원부 평가위원 (2016~현재)",
      "중소벤처기업부 평가위원 (2019~현재)",
      "한국전지학회 편집위원 (2019~현재)",
      "한국화학공학회 배터리산업위원회 총무간사 (2024~현재)",
      "한국전기화학회 부산·울산·경남 지부 부회장 (2024~현재)",
      "한국전지학회 전무이사 (2026~현재)",
    ],

    /* 프로필 링크. url 을 "" 로 두면 그 버튼은 보이지 않습니다. */
    links: [
      { label: "Google Scholar", url: "https://scholar.google.co.kr/citations?user=IpjyvmQAAAAJ&hl=ko&oi=ao" },
      { label: "UST 교수 프로필", url: "https://www.ust.ac.kr/prog/campus/campus/sub49_04/49/majorView.do?majorNo=108&kind=professor&empNo=lK+wX4SmIjsCO5m9FupRHw==" },
      { label: "KERI", url: "https://www.keri.re.kr" },
    ],

    achievements: [
      { title: "고체전해질 대량 저가 합성기술 개발", note: "기술료 7.7억원 · 2021.01" },
      { title: "리튬황전지 기술 개발", note: "기술료 2.5억원 · 2021.02" },
      { title: "잠수함용 리튬이차전지 안전성 평가 기술 개발", note: "기술료 3억원 · 2022.09" },
    ],

    projects: [
      { title: "수출형 장보고3 잠수함용 리튬전지체계 개조개발 리튬전지모듈 시험 용역", org: "대기업 수탁 / 한화에어로스페이스(주), 한국전기연구원(위탁)", role: "연구책임자" },
      { title: "전극 침투형 3mS/cm급 나노 고체전해질 소재 기반 고안전성 이차전지 기술개발", org: "산업통상자원부 / 롯데에너지머티리얼즈(주관), 한국전기연구원(공동), 코스모신소재(공동), 삼성SDI(수요) 등", role: "연구책임자" },
      { title: "황화물 고체전해질 습식합성 양산기술개발", org: "정부출연금사업 / 한국전기연구원(주관), 일진머티리얼즈(수요)", role: "연구책임자" },
      { title: "고에너지밀도 리튬황전지 소재 및 셀 기술 개발", org: "정부출연금사업 / 한국전기연구원(주관)", role: "핵심연구자" },
      { title: "MLCB용 저온소결형 산화물계 고체전해질 대량(5kg/batch) 합성 기술 개발", org: "산업통상자원부 / 주식회사 포스코제이케이솔리드솔루션(주관), 한국전기연구원(공동), 부산대학교(공동), 포항산업과학연구원(공동)", role: "연구책임자" },
      { title: "50kg/batch급 무기계 고체전해질용 리튬계 핵심원료 제조공정기술개발", org: "산업통상자원부 / 이수스페셜티케미컬(주관), 한국전기연구원(공동)", role: "핵심연구자" },
      { title: "450 Wh/kg급 초경량 리튬황전지 개발", org: "글로벌 TOP 전략연구단 지원사업 / 한국전기연구원(주관)", role: "핵심연구자" },
      { title: "장수명 고에너지밀도 리튬-황 전지 개발", org: "산업통상자원부 글로벌산업기술협력센터 / 롯데에너지머티리얼즈(주관), Fraunhofer IWS(국제공동), 한국전기연구원(공동), 고려대학교(공동), 이화여자대학교(공동), 광주과학기술원(공동), 한양대학교(공동)", role: "연구책임자" },
    ],

    awards: [
      { year: "2025", title: "대통령 표창", text: "대한민국 대통령 · 「과학기술·ICT 발전 및 국가연구개발사업 성과평가」 공로, 2025년 과학·ICT의 날 기념 수여" },
      { year: "2025", title: "에코프로 젊은 과학자상", text: "에코프로 · 제3회 에코프로 젊은 과학자상 에너지 분야 수상" },
      { year: "2024", title: "KERI 대상", text: "한국전기연구원 원장 · 전고체전지 분야 논문 5편 성과(상위 3% JCR 논문 포함)" },
      { year: "2023", title: "산업통상자원부 장관상", text: "산업통상자원부 · 「친환경 모빌리티용 고성능 차세대 이차전지 사업」 리튬-황 전지 분야 기획 및 예비타당성 조사 승인" },
      { year: "2023", title: "과학기술정보통신부 장관상", text: "과학기술정보통신부 · 「국가연구개발 우수성과 100선」 선정 및 비가연성 전고체전지용 황화물계 고체전해질 저비용·대량생산 기술 개발 공로로 대상 수상" },
      { year: "2023", title: "산업통상자원부 장관 표창", text: "산업통상자원부 · 제3회 배터리산업인의 날 기념, 국내 배터리 산업 발전 기여" },
      { year: "2023", title: "KERI 대상", text: "한국전기연구원 원장 · 황화물계 전고체전지 개발 성과" },
      { year: "2022", title: "KERI 연구 우수상(2021)", text: "한국전기연구원 원장 · 고에너지밀도 유연전지 원천기술 개발" },
      { year: "2022", title: "과학기술정보통신부 장관상", text: "과학기술정보통신부 · 소재·부품·장비 분야 국가연구인프라(3N) 기관 중 우수 국가연구실(N-Lab) 선정" },
      { year: "2021", title: "KERI 이달의 직원상(2021)", text: "한국전기연구원 원장 · 황화물계 고체전해질 습식합성 관련 로열티 성과" },
      { year: "2021", title: "산업통상자원부 장관상", text: "산업통상자원부 · 이차전지 에너지 효율 개선 기여" },
    ],

    media: [
      { title: "[사이언스포럼] 2차 전지, 난제를 풀다", source: "YTN 사이언스", url: "https://youtu.be/aOWG5cGUzkI?si=9MGn3rAtMAMhopKo" },
      { title: "전고체배터리 소개", source: "KBS 뉴스", url: "https://news.kbs.co.kr/news/view.do?ncd=7678144&ref=A" },
      { title: "[지식웨비나] 전고체 배터리, 상용화 앞당길 대량 생산 기술 혁신!", source: "알파캠퍼스", url: "https://www.youtube.com/watch?v=7R1Oyamxtls" },
    ],

    press: [   /* 수상 · 대표 성과 기사만 (중요한 순서). 전체 기사 목록은 아래 news(소식)에 있습니다 */
      { title: "[대통령 표창] 과학·정보통신의 날 과학기술진흥 유공", source: "뉴시스", url: "https://www.newsis.com/view/NISX20250424_0003152083" },
      { title: "[수상] 에코프로 '젊은 과학자상(EYSA)' 에너지 분야", source: "브레이크뉴스", url: "https://www.breaknews.com/1169925" },
      { title: "[선정] 전고체전지 소재 기술, 출연(연) 10대 우수 연구성과", source: "일요신문", url: "https://www.ilyo.co.kr/?ac=article_view&entry_id=440778" },
      { title: "[장관 표창] 배터리산업인의 날 산업통상자원부 장관 표창", source: "에너지데일리", url: "https://www.energydaily.co.kr/news/articleView.html?idxno=141312" },
      { title: "[수상] 2020 한국에너지대상", source: "에너지데일리", url: "https://www.energydaily.co.kr/news/articleView.html?idxno=114755" },
      { title: "UST가 키운 국가대표 과학자 — 세계 상위 0.1% 석학이 가르친다", source: "충청투데이", url: "https://v.daum.net/v/20260420184804323" },
      { title: "'꿈의 배터리' 전고체전지 대량생산 기술 개발, 비용 90% 절감 (40여 개 언론 보도)", source: "연합뉴스", url: "https://www.yna.co.kr/view/AKR20200908049600052?input=1195m" },
      { title: "UAM 핵심 리튬황전지 최대 난제 해결, 1,000 mAh급 시제품 (30여 개 언론 보도)", source: "연합뉴스", url: "https://v.daum.net/v/20250120090015719" },
      { title: "전고체전지용 고체전해질, 공정은 줄이고 품질은 2배로 (30여 개 언론 보도)", source: "중앙일보", url: "https://v.daum.net/v/20240318190028820" },
      { title: "리튬황전지 연구성과 해외 소개 (미국과학진흥협회)", source: "EurekAlert!", url: "https://www.eurekalert.org/news-releases/952325" },
      { title: "박준우 박사 소개", source: "KCC 그룹지", url: "https://webzine.kccworld.co.kr/kcc/cn.do?rid=217" },
    ],
  },

  /* ---------- 현재 구성원 (Members 페이지) ---------- */
  /* skills: 주요 연구 역량 / metrics: 학술지표 한 줄 / edu: 학력·경력 / awards: 수상
     비워 둔 항목( "" 또는 [] )은 화면에 나오지 않습니다.
     연구원·인턴 같은 묶음을 추가하려면 { group: "...", people: [ ... ] }, 덩어리를 복사해 붙이세요. */
  members: [
    {
      group: "박사과정",
      people: [
        {
          name: "허준영", role: "UST 박사과정 (3년차)", email: "", photo: "images/people/heo-junyeong.jpg",
          skills: ["리튬-황 전지용 LiPS 용출 억제기술 개발", "고에너지밀도 리튬-황 전지 프로토타입 파우치 제작 기술", "리튬-황 전지용 고로딩 Freestanding 전극 제작 기술", "리튬-황 전고체 전지용 복합 양극 제작 기술"],
          metrics: "SCI(E) 논문 20편 · 특허 10건 · 논문 인용 329 · H-index 7",
          edu: ["영남대학교 전기공학과 학사 (2016~2023)", "UST 전기기능소재공학 석사 (2023~2024)", "UST 전기기능소재공학 박사 (2024~현재)"],
          awards: ["한국전지학회 우수 논문 발표상 (2024)", "한국전기연구원 교내 문화제 원장상 (2024)", "한국태양에너지학회 우수 논문 발표상 (2025)", "UST 우수 RA 선정 (2025)", "UST Proposal Challenge 우수상 (2026)", "UST 해외연수지원사업 선정 (2026)"],
        },
        {
          name: "김동희", role: "UST 박사과정 (1년차)", email: "", photo: "images/people/kim-donghee.jpg",
          skills: ["전고체전지 계면 설계", "습식합성 기반 황화물계 고체전해질 입도 제어 기술", "산화물계 고체전해질 저온 소결 기술", "저온·저압용 황화물계 고체전해질 기반 멤브레인", "인필트레이션 기반 전고체전지용 전극 제작 기술"],
          metrics: "SCI(E) 논문 12편 · 특허 출원 10건 · 논문 인용 328 · H-index 6",
          edu: ["부경대학교 금속공학과 학사 (2018~2024)", "UST 전기기능소재공학 석박통합과정 (2024~현재)"],
          awards: ["한국전지학회 우수 논문 발표상 (2024)", "에코프로 산학장학생 선정 (2025)", "나노코리아 우수 논문 발표상 (2025)", "한국전기화학회 우수 논문 발표상 (2025)", "UST 우수 RA 선정 (2025)", "박사우수장학금(이공계) 장학생 선정 (2026)"],
        },
      ],
    },
    {
      group: "석사후연구원",
      people: [
        {
          name: "임수현", role: "석사후연구원", email: "", photo: "images/people/lim-suhyeon.jpg",
          skills: ["리튬메탈 배터리용 유무기 복합 분리막 개발", "저압·저온 구동형 황화물계 복합 멤브레인 개발"],
          metrics: "SCI(E) 논문 3편 (주저자 1편, 공동저자 2편) · 특허 등록 1건, 출원 6건",
          edu: ["단국대학교 화학과 학사 (2018~2022)", "한양대학교 화학공학과 석사 (2022~2024)", "한국전기연구원 차세대전지연구센터 (2025~현재)"],
          awards: ["MDB 국제학회 우수 포스터상 (2026)", "한국화학공학회 우수 포스터상 (2026)"],
        },
        {
          name: "구하원", role: "석사후연구원", email: "", photo: "images/people/koo-hawon.jpg",
          skills: ["황 양극 소재 분석 · 고로딩 전극 제작 기술", "고에너지밀도 전지 프로토타입 파우치 제작 기술"],
          metrics: "SCI(E) 논문 7편 · 특허 7건",
          edu: ["가천대학교 신소재공학과 학사 (2020~2024)", "UST 전기기능소재공학 석사 (2024~2026)", "한국전기연구원 차세대전지연구센터 (2026~현재)"],
          awards: ["석사우수장학생(이공계) 선정 (2025)", "한국산업기술진흥협회 회장상 (2026)", "경상남도지사상 (2026)"],
        },
        {
          name: "김주현", role: "석사후연구원", email: "", photo: "images/people/kim-juhyeon.jpg",
          skills: ["리튬-황 전고체전지용 건식 양극 제조 기술", "리튬-황 전지용 황 · SPAN · Li₂S 양극 설계"],
          metrics: "SCI(E) 논문 1편 (공동 1저자 1편) · 특허 출원 6건",
          edu: ["경상대학교 나노·신소재공학부 학사 (2019~2023)", "경상대학교 나노신소재융합공학과 석사 (2023~2025)", "한국전기연구원 차세대전지연구센터 (2026~현재)"],
          awards: ["BK21 GNU 사업단 펠로우십 장학금 우수자 (2024)", "한국전기화학회 부울경 지부 우수논문상 (2025)", "한국전기화학회 우수 논문 발표상 (2025)"],
        },
      ],
    },
    {
      group: "석사과정",
      people: [
        {
          name: "허진혁", role: "UST 석사과정 (2년차)", email: "", photo: "images/people/heo-jinhyeok.jpg",
          skills: ["리튬-황 전지용 LiPS 용출 억제기술 개발", "리튬-황 전지 양극용 촉매 합성 기술"],
          metrics: "특허 출원 3건",
          edu: ["창원대학교 신소재공학부 학사 (2018~2024)", "한국전기연구원 연구 인턴십 (2024~2025)", "UST 전기기능소재공학 석박통합과정 (2025~현재)"],
          awards: ["KERI-KIMS 공동 학술제 최우수 포스터 발표상 (2026)"],
        },
        {
          name: "김근미", role: "UST 석사과정 (2년차)", email: "", photo: "images/people/kim-geunmi.jpg",
          skills: ["습식합성 기반 고체전해질 대기안정성 향상 기술", "고체전해질 미립화 및 Catholyte 도입 기술"],
          metrics: "SCI(E) 논문 1편 (공저자 1편) · 특허 출원 5건",
          edu: ["충남대학교 응용화학공학과 학사 (2023~2025)", "한국전자통신연구원(ETRI) 연구연수생 (2025)", "UST 한국전기연구원 하계 연구인턴십 (2025)", "UST 전기기능소재공학 석사 (2025~현재)"],
          awards: ["KERI·KIMS 공동 학술제 우수 포스터상 (2026)"],
        },
      ],
    },
  ],

  /* ---------- 졸업생 (Alumni 페이지) ----------
     degree: 학위 (예: "석사 졸업") / period: 재학 기간 (예: "2022.03~2024.02") / topic: 연구실에서 한 연구 분야
     학위가 둘 이상이면 degree, period 대신 degrees: [{ degree: "...", period: "..." }, { ... }] 로 적습니다 (성정환 참고)
     company: 현재 소속(취업한 곳) / job: 현재 하는 일
     logo: 회사 이름이 들어간 로고 그림. 있으면 회사 이름 글자 대신 로고가 나옵니다. 없으면 "" (글자로 표시) */
  alumniNote: "졸업생들은 배터리 소재 · 셀 · 완성차 등 이차전지 분야 주요 기업으로 진출했습니다.",
  alumni: [
    { name: "박재영", degree: "석사 졸업", period: "2016.03~2018.02", topic: "", company: "엘앤에프", logo: "images/logos/lnf-ci.png", job: "", photo: "images/people/park-jaeyoung.jpg" },
    { name: "김민주", degree: "석사 졸업", period: "2018.09~2020.09", topic: "", company: "롯데에너지머티리얼즈", logo: "images/logos/lotte-em.png", job: "", photo: "images/people/kim-minju.jpg" },
    { name: "조성찬", degree: "석사 졸업", period: "2019.09~2021.06", topic: "", company: "LG에너지솔루션", logo: "images/logos/lg-es.svg", job: "", photo: "images/people/cho-seongchan.jpg" },
    { name: "최익현", degree: "석사 졸업", period: "2020.03~2022.02", topic: "", company: "현대자동차", logo: "images/logos/hyundai-motor.svg", job: "", photo: "images/people/choi-ikhyeon.jpg" },
    { name: "홍정원", degree: "석사 졸업", period: "2021.09~2023.06", topic: "", company: "LG화학", logo: "images/logos/lg-chem.svg", job: "", photo: "images/people/hong-jeongwon.jpg" },
    { name: "조영수", degree: "석사 졸업", period: "2022.03~2024.02", topic: "", company: "LG에너지솔루션", logo: "images/logos/lg-es.svg", job: "", photo: "images/people/cho-youngsu.jpg" },
    { name: "성정환", degrees: [{ degree: "석사 졸업", period: "2018.03~2020.02" }, { degree: "박사 졸업", period: "2021.03~2025.02" }], topic: "", company: "SK On", logo: "images/logos/sk-on.png", job: "", photo: "images/people/seong-jeonghwan.jpg" },
  ],

  /* ---------- 특허 (국내 등록특허: KIPRIS 발명자 박준우 · 출원인 한국전기연구원 검색, 2026.12 기준) ----------
     논문은 publications.js 에 있습니다.
     type 은 "patent"(특허) 또는 "paper"(논문). */
  publications: [
    { type: "patent", year: 2022, title: "전고체 전지용 황화물계 고체전해질, 이를 포함하는 전고체 전지, 및 그 제조방법", authors: "", venue: "국내 등록특허 · 출원 10-2022-0163930 (2022-11-30)", link: "" },
    { type: "patent", year: 2022, title: "리튬 수지상 성장을 억제하는 금속간화합물 이중층을 포함한 전고체전지용 합금 음극, 그 제조방법", authors: "", venue: "국내 등록특허 · 출원 10-2022-0149925 (2022-11-10)", link: "" },
    { type: "patent", year: 2022, title: "리튬-황 전지 분리막용 결정질 금속산화층-폴리머 복합체 제조방법 및 이에 따라 제조된 리튬-황 전지 분리막용 결정질 금속산화층-폴리머 복합체", authors: "", venue: "국내 등록특허 · 출원 10-2022-0143385 (2022-11-01)", link: "" },
    { type: "patent", year: 2022, title: "혼합전도성 아지로다이트계 고체 전해질의 제조방법, 이에 의해 제조되는 아지로다이트계 고체 전해질, 이를 포함하는 활물질-고체 전해질 복합 분말 및 전고체 전지", authors: "", venue: "국내 등록특허 · 출원 10-2022-0005626 (2022-01-14)", link: "" },
    { type: "patent", year: 2021, title: "고체전해질의 제조방법, 이로부터 제조되는 고체전해질 및 이를 포함하는 전고체전지", authors: "", venue: "국내 등록특허 · 출원 10-2021-0056907 (2021-04-30)", link: "" },
    { type: "patent", year: 2020, title: "황 담지 탄소나노튜브 전극의 제조 방법, 이로부터 제조되는 황 담지 탄소나노튜브 전극 및 이를 포함하는 리튬-황 전지", authors: "", venue: "국내 등록특허 · 출원 10-2020-0154056 (2020-11-17)", link: "" },
    { type: "patent", year: 2020, title: "플렉시블 리튬-황 전지 집전체용 금속나노와이어-탄소나노튜브 복합체", authors: "", venue: "국내 등록특허 · 출원 10-2020-0152257 (2020-11-13)", link: "" },
    { type: "patent", year: 2020, title: "리튬 이차전지용 LPSCl 고체전해질의 제조방법", authors: "", venue: "국내 등록특허 · 출원 10-2020-0139740 (2020-10-26)", link: "" },
    { type: "patent", year: 2020, title: "리튬이차전지용 음극 구조체, 이의 제조방법 및 이를 이용한 리튬이차전지", authors: "", venue: "국내 등록특허 · 출원 10-2020-0138555 (2020-10-23)", link: "" },
    { type: "patent", year: 2020, title: "양극 활물질 복합체의 제조방법, 이로부터 제조되는 양극 활물질 복합체 및 이를 포함하는 양극 및 전고체 리튬 이차전지", authors: "", venue: "국내 등록특허 · 출원 10-2020-0128992 (2020-10-06)", link: "" },
    { type: "patent", year: 2020, title: "황화물계 고체전해질의 제조방법 및 이로부터 제조되는 황화물계 고체전해질", authors: "", venue: "국내 등록특허 · 출원 10-2020-0085856 (2020-07-13)", link: "" },
    { type: "patent", year: 2020, title: "리튬 이차전지용 고체 전해질의 제조 방법", authors: "", venue: "국내 등록특허 · 출원 10-2020-0073802 (2020-06-17)", link: "" },
    { type: "patent", year: 2020, title: "리튬-황 전지용 플렉시블 전극 및 이의 제조 방법", authors: "", venue: "국내 등록특허 · 출원 10-2020-0036200 (2020-03-25)", link: "" },
    { type: "patent", year: 2019, title: "리튬-황 이차전지용 전극의 제조 방법 및 이를 통해 제조된 전극", authors: "", venue: "국내 등록특허 · 출원 10-2019-0144289 (2019-11-12)", link: "" },
    { type: "patent", year: 2019, title: "그래핀 쉘을 포함하는 코어-쉘 구조체, 및 그 제조방법", authors: "", venue: "국내 등록특허 · 출원 10-2019-0143438 (2019-11-11)", link: "" },
    { type: "patent", year: 2019, title: "리튬-황 전지용 전극 및 그 제조방법", authors: "", venue: "국내 등록특허 · 출원 10-2019-0141417 (2019-11-07)", link: "" },
    { type: "patent", year: 2019, title: "2차 전지용 3차원 전극 구조체 및 이의 제조 방법", authors: "", venue: "국내 등록특허 · 출원 10-2019-0135321 (2019-10-29)", link: "" },
    { type: "patent", year: 2019, title: "전지의 단락에 대한 전압/전류/온도 변화 계산 방법", authors: "", venue: "국내 등록특허 · 출원 10-2019-0129659 (2019-10-18)", link: "" },
    { type: "patent", year: 2018, title: "배터리의 냉각을 통한 엔트로피 측정 방법 및 이를 이용한 배터리 온도 변화 계산 방법", authors: "", venue: "국내 등록특허 · 출원 10-2018-0138419 (2018-11-12)", link: "" },
    { type: "patent", year: 2018, title: "리튬금속 이차전지용 다공성 음극 구조체, 이의 제조방법 및 이를 포함하는 리튬금속 이차전지", authors: "", venue: "국내 등록특허 · 출원 10-2018-0135815 (2018-11-07)", link: "" },
    { type: "patent", year: 2018, title: "전고체전지의 전극, 이의 제조 방법, 및 이를 포함하는 전고체전지", authors: "", venue: "국내 등록특허 · 출원 10-2018-0133643 (2018-11-02)", link: "" },
    { type: "patent", year: 2018, title: "강화인자를 이용한 고체전해질 멤브레인의 제조방법 및 이로부터 제조된 고체전해질 멤브레인, 이를 포함하는 전고체전지", authors: "", venue: "국내 등록특허 · 출원 10-2018-0133920 (2018-11-02)", link: "" },
    { type: "patent", year: 2018, title: "보호막을 갖는 리튬 전극 및 그의 제조방법", authors: "", venue: "국내 등록특허 · 출원 10-2018-0133702 (2018-11-02)", link: "" },
    { type: "patent", year: 2018, title: "비정질 카본 분말로부터 유래하는 리튬 이차전지용 중공 카본 도전재 및 그 제조방법", authors: "", venue: "국내 등록특허 · 출원 10-2018-0131453 (2018-10-31)", link: "" },
    { type: "patent", year: 2017, title: "황화물계 고체전해질을 포함하는 고체전해질층 및 양극복합체층의 제조방법 및 이를 포함하는 전고체전지", authors: "", venue: "국내 등록특허 · 출원 10-2017-0145393 (2017-11-02)", link: "" },
    { type: "patent", year: 2017, title: "리튬을 함유하는 중간막이 코팅된 고체 전해질 분리막 및 이를 이용한 전고체 이차 전지", authors: "", venue: "국내 등록특허 · 출원 10-2017-0145547 (2017-11-02)", link: "" },
    { type: "patent", year: 2017, title: "황화물계 고체전해질 분말을 포함하는 복합체 제조방법, 이를 이용한 고체전해질층, 전극복합체층 제조방법 및 이를 포함하는 전고체전지", authors: "", venue: "국내 등록특허 · 출원 10-2017-0047411 (2017-04-12)", link: "" },
    { type: "patent", year: 2016, title: "다중 측정 가능한 배터리 가속 속도 열량계", authors: "", venue: "국내 등록특허 · 출원 10-2016-0164406 (2016-12-05)", link: "" },
    { type: "patent", year: 2016, title: "황화물계 고체전해질을 포함하는 고체전해질층 및 전극복합체층의 제조방법", authors: "", venue: "국내 등록특허 · 출원 10-2016-0155407 (2016-11-22)", link: "" },
    { type: "patent", year: 2016, title: "리튬 이차 전지용 복합 고분자 멤브레인 및 그 제조 방법", authors: "", venue: "국내 등록특허 · 출원 10-2016-0147944 (2016-11-08)", link: "" },
    { type: "patent", year: 2016, title: "이중층 고체전해질을 포함하는 전고체전지 및 그 제조방법", authors: "", venue: "국내 등록특허 · 출원 10-2016-0141888 (2016-10-28)", link: "" },
    { type: "patent", year: 2015, title: "고체 고분자 전해질 및 이를 포함하는 리튬 이차전지", authors: "", venue: "국내 등록특허 · 출원 10-2015-0164128 (2015-11-23)", link: "" },
    { type: "patent", year: 2015, title: "고체 리튬 전지용 황계 고체전해질 및 고체전해질의 상압 합성법", authors: "", venue: "국내 등록특허 · 출원 10-2015-0159897 (2015-11-13)", link: "" },
    { type: "patent", year: 2015, title: "전고체 전지 및 이의 제조방법", authors: "", venue: "국내 등록특허 · 출원 10-2015-0105670 (2015-07-27)", link: "" },
    { type: "patent", year: 2015, title: "통전에 의한 탄소재 전극 표면 개질방법, 표면개질된 탄소재 전극 및 표면개질된 탄소재 전극을 포함한 전기화학 커패시터", authors: "", venue: "국내 등록특허 · 출원 10-2015-0013972 (2015-01-29)", link: "" },
    { type: "patent", year: 2014, title: "온도 특성 개선을 위한 전해액, 전해액의 제조방법 및 이를 포함하는 에너지 저장 디바이스", authors: "", venue: "국내 등록특허 · 출원 10-2014-0119287 (2014-09-05)", link: "" },
    { type: "patent", year: 2014, title: "탄소재 수직 표면처리 장치", authors: "", venue: "국내 등록특허 · 출원 10-2014-0116385 (2014-09-02)", link: "" },
    { type: "patent", year: 2014, title: "고체 전해질 및 습윤된 이온성 액체를 구비하는 이차전지", authors: "", venue: "국내 등록특허 · 출원 10-2014-0095600 (2014-07-28)", link: "" },
    { type: "patent", year: 2014, title: "단일 전극 일체형 이온 겔 전해질의 제조방법", authors: "", venue: "국내 등록특허 · 출원 10-2014-0035569 (2014-03-26)", link: "" },
    { type: "patent", year: 2024, title: "Method for preparing solid electrolyte, solid electrolyte prepared thereby, and all-solid-state battery comprising same", authors: "", venue: "US Patent Application 18/272,597", link: "" },
    { type: "patent", year: 2016, title: "Alkali metal-sulfur-based secondary battery", authors: "", venue: "US Patent 9,406,975", link: "" },

  ],

  /* ---------- 소식 ----------
     date 는 "연도.월.일" 형식. link 를 넣으면 제목을 눌러 기사로 이동합니다. image 는 오른쪽 작은 사진. */
  news: [
    { date: "2026.04.20", title: "[언론] 충청투데이 「세계 상위 0.1% 석학이 가르친다, UST가 키운 국가대표 과학자」", text: "UST를 대표하는 우수 연구진으로 연구실의 차세대전지 연구성과가 소개되었습니다.", link: "https://v.daum.net/v/20260420184804323", image: "images/news/2026-ust-press-b.jpg" },
    { date: "2025.04.21", title: "[수상] 박준우 박사, 과학·ICT의 날 대통령 표창", text: "과학기술·ICT 발전과 국가연구개발사업 성과에 기여한 공로로 대통령 표창을 받았습니다.", link: "https://www.keri.re.kr/kor/contents/open-02-02.do?schM=view&page=1&viewCount=10&id=10197", image: "images/news/2025-award.jpg" },
    { date: "2025.01.20", title: "[연구성과] UAM 핵심 ‘리튬황전지’ 최대 난제 극복", text: "산소 작용기를 결합한 단일벽 탄소나노튜브로 리튬폴리설파이드 용출을 억제하고 1,000 mAh급 파우치형 유연 전지를 만들었습니다. Advanced Science 게재.", link: "https://www.keri.re.kr/kor/contents/open-02-02.do?schM=view&page=1&viewCount=10&id=10070", image: "images/news/2025-lis-pouch.jpg" },
    { date: "2024.03.18", title: "[연구성과] 전고체전지용 고체전해질, 공정은 줄이고 품질은 2배로", text: "분쇄 과정이 필요 없는 황화물계 고체전해질 습식 합성 공정을 개발했습니다. 이온 전도도 4.98 mS/cm. Energy Storage Materials 게재.", link: "https://www.keri.re.kr/kor/contents/open-02-02.do?schM=view&page=1&viewCount=10&id=9606", image: "images/news/2024-solid-electrolyte.jpg" },
    { date: "2023.01.09", title: "[연구성과] 전기연구원-부산대, 하이브리드형 아연-망간 레독스흐름전지 개발", text: "부산대학교와 함께 고전압 수계 아연-망간 레독스흐름전지를 개발했습니다.", link: "https://www.joongang.co.kr/article/25132240", image: "images/news/2023-redox-flow.jpg" },
    { date: "2022.04.11", title: "[연구성과] 차세대 리튬황배터리 난제 풀고 상용화 앞당겨", text: "활성탄과 인(P)으로 리튬폴리설파이드를 이중으로 잡아내 400 Wh/kg급 유연 리튬황배터리를 구현했습니다. Small 표지논문 선정.", link: "https://www.keri.re.kr/kor/contents/open-02-02.do?schM=view&page=1&viewCount=10&id=8644", image: "images/news/2022-lis-flexible.jpg" },

    /* 언론 보도 (같은 소식을 여러 언론사가 낸 경우 대표 기사 하나만 적음. image 가 없으면 사진 칸 없이 나옵니다) */
    { date: "2026.11.05", title: "[언론] 연합뉴스 「포스텍 연구팀, 리튬-황전지 수명 감소 줄이는 보호막 개발」", text: "POSTECH 이상민 교수 연구팀과 함께 리튬-황 전지의 수명을 줄이는 두 가지 문제를 한꺼번에 억제하는 음극 보호막을 개발했습니다.", link: "https://v.daum.net/v/20261105105733806", image: "images/news/press-20261105.jpg" },
    { date: "2026.10.14", title: "[언론] 아시아경제 「국립창원대, 이차전지 분야 역량 강화 나서 … 심포지엄 및 네트워크 Day」", text: "국립창원대와 함께 한·일 이차전지 전문가 초청 심포지엄을 공동으로 진행했습니다.", link: "https://v.daum.net/v/20261014141158226", image: "images/news/press-20261014.jpg" },
    { date: "2026.06.02", title: "[언론] 중앙일보 「한양대 임희대 교수 연구팀, 리튬-황 전지 수명 개선 기술 개발」", text: "한양대·중앙대와 공동으로 리튬-황 전지의 셔틀 현상을 억제하는 분리막 기술을 개발했습니다.", link: "https://v.daum.net/v/20260602150817850" },
    { date: "2025.12.17", title: "[수상] 박준우 박사, 에코프로 '젊은 과학자상(EYSA)' 에너지 분야 수상", text: "국립창원대 JA-R 교원으로 활동 중인 박준우 박사가 제3회 에코프로 젊은 과학자상 에너지 분야 수상자로 선정되었습니다. (브레이크뉴스)", link: "https://www.breaknews.com/1169925", image: "images/news/press-20251217.jpg" },
    { date: "2025.10.10", title: "[언론] 아시아경제 「부산대, 차세대 전기차용 '리튬메탈 초박막 음극' 대면적 제조 성공」", text: "부산대·부경대와 공동으로 흑연을 대체할 초박막 리튬 금속 전극의 대면적 제조 기술을 개발했습니다.", link: "https://v.daum.net/v/20251010091714688" },
    { date: "2025.09.26", title: "[언론] 베리타스알파 「한양대–전기연 공동연구팀, 전고체 배터리 핵심 난제 해결할 새로운 코팅 전략 개발」", text: "한양대 임희대 교수팀과 함께 전고체 배터리의 양극–전해질 계면 불안정성을 해결하는 코팅 전략을 제안했습니다.", link: "https://www.veritas-a.com/news/articleView.html?idxno=574803", image: "images/news/press-20250926.jpg" },
    { date: "2025.03.07", title: "[언론] 전기신문 「UAM 날개를 단 차세대 에너지 혁명 '리튬황전지'」", text: "도심항공교통(UAM)용 리튬황전지 연구와 상용화 과제가 소개되었습니다.", link: "https://www.electimes.com/news/articleView.html?idxno=351404", image: "images/news/press-20250307.jpg" },
    { date: "2024.06.25", title: "[언론] 아시아경제 「부산산업과학혁신원, '부산 미래기술혁신 포럼' 개최」", text: "'뉴 스페이스 시대, 부산의 이차전지 기술혁신' 패널 토론에 참여했습니다.", link: "https://v.daum.net/v/20240625174630353", image: "images/news/press-20240625.jpg" },
    { date: "2024.04.26", title: "[언론] PICK 「[인터뷰] AI 반도체와 전고체배터리 시대…하프늄옥사이드와 아지로다이트를 주목하라」", text: "전고체전지용 아지로다이트계 고체전해질 연구에 대한 인터뷰가 실렸습니다.", link: "https://v.daum.net/v/20240426180854980" },
    { date: "2023.11.01", title: "[수상] 제3회 배터리산업인의 날 산업통상자원부 장관 표창", text: "국내 배터리 산업 발전에 기여한 공로로 표창을 받았습니다. (에너지데일리)", link: "https://www.energydaily.co.kr/news/articleView.html?idxno=141312", image: "images/news/press-20231101.jpg" },
    { date: "2023.01.18", title: "[언론] 글로벌이코노믹 「잦은 전기차 화재…대안 '전고체 배터리' 갈 길 멀다」", text: "전고체 배터리 상용화 과제에 대한 박준우 박사의 설명이 실렸습니다.", link: "https://www.g-enews.com/view.php?ud=2023011814544645357bdb7041ec_1", image: "images/news/press-20230118.jpg" },
    { date: "2022.11.16", title: "[언론] 일요신문 「한국전기연구원 전고체전지 소재 기술, 출연(연) 10대 성과 선정」", text: "황화물계 고체전해질 저비용 대량생산 기술이 출연연 10대 우수 연구성과로 선정되었습니다.", link: "https://www.ilyo.co.kr/?ac=article_view&entry_id=440778", image: "images/news/press-20221116.jpg" },
    { date: "2022.11.15", title: "[언론] 산업일보 「전기차 주행거리 한계·화재 이슈, '고체전해질/전극 제조기술'로 해결 기여」", text: "고체전해질 및 전극 제조기술이 소개되었습니다.", link: "https://kidd.co.kr/news/230153", image: "images/news/press-20221115.jpg" },
    { date: "2022.11.02", title: "[언론] 이데일리 「화재 걱정 없는 전고체 배터리…\"전기차엔 2030년 이후에나 활용 가능\"」", text: "전고체 배터리 기술 현황과 전망에 대한 박준우 박사의 의견이 실렸습니다.", link: "https://v.daum.net/v/20221102170847345", image: "images/news/press-20221102.jpg" },
    { date: "2020.12.22", title: "[수상] 2020 한국에너지대상 포상", text: "에너지 분야 기여 공로로 2020 한국에너지대상 포상자로 선정되었습니다. (에너지데일리)", link: "https://www.energydaily.co.kr/news/articleView.html?idxno=114755" },
    { date: "2020.09.15", title: "[언론] 뉴데일리 「\"더 오래, 더 안정적으로\"… K-배터리, 연구성과 탄력」", text: "국내 배터리 주요 연구성과로 고체전해질 '특수 습식합성법'이 소개되었습니다.", link: "https://biz.newdaily.co.kr/site/data/html/2020/09/15/2020091500012.html", image: "images/news/press-20200915.jpg" },
    { date: "2020.09.08", title: "[연구성과] 꿈의 배터리 '전고체전지' 저비용 대량생산 길 열다", text: "고체전해질 재료비를 90% 이상 줄이는 '특수 습식합성법'을 개발했습니다. (연합뉴스 등 40여 개 언론 보도)", link: "https://www.yna.co.kr/view/AKR20200908049600052?input=1195m", image: "images/news/press-20200908.jpg" },
  ],

  /* ---------- 사진첩 (게시물) ----------
     블로그 글처럼 게시물 하나에 제목 · 날짜 · 글 · 사진 여러 장을 넣습니다.
     새 게시물은 아래 목록 맨 위에 복사해서 붙여 넣으세요. (날짜 순서로 자동 정렬됩니다)
       date   : "2026.11.24"  (게시물 날짜, 목록 정렬 기준)
       title  : 제목 — 예) "11월 24일 – 26일, 일본 요코하마 제67회 전지토론회"
       place  : 장소 (없으면 빼도 됩니다)
       text   : 본문. 빈 줄(\n\n)을 넣으면 문단이 나뉩니다.
       photos : 사진 목록. "경로" 만 써도 되고, { src: "경로", caption: "사진 설명" } 처럼 설명을 붙여도 됩니다.
                첫 번째 사진이 목록과 첫 화면의 대표 사진이 됩니다.
     사진 파일은 images/gallery/ 폴더에 넣으세요. */
  gallery: [
    {
      date: "2026.11.24",
      title: "11월 24일 – 26일, 일본 요코하마 제67회 전지토론회",
      place: "PACIFICO Yokohama North, 일본 요코하마",
      text: "일본 요코하마 PACIFICO에서 열린 제67회 전지토론회(The 67th Battery Symposium in Japan)에 참가했습니다. 일본 최대 규모의 이차전지 학회로, 리튬황전지와 전고체전지를 비롯한 차세대 전지의 소재 · 전극 공정 · 전해질 연구 동향을 살펴볼 수 있었습니다.\n\n황 변성 고분자 양극, 불소화 용매 기반 경량 전해액, Li₂S 양극 코팅, 리튬 금속 음극 해석 등 리튬황전지 관련 발표를 중심으로 들었고, 기업 전시 부스에서는 전극 타발 · 파우치 셀 제조 장비와 Operando 분석 기술도 둘러보았습니다.\n\n마지막 날에는 요코하마국립대학교, 도쿄대학교, 교토대학교 연구진과 만나 한 · 일 국제공동연구와 초경량 리튬황전지용 전해액 설계에 대해 이야기를 나누었습니다.",
      photos: [
        { src: "images/gallery/2026-battery-symposium-entrance.jpg", caption: "제67회 전지토론회, PACIFICO Yokohama" },
        { src: "images/gallery/2026-battery-symposium-booth1.jpg", caption: "기업 전시 부스 — 전극 타발 · 파우치 셀 제조 장비" },
        { src: "images/gallery/2026-battery-symposium-booth2.jpg", caption: "기업 전시 부스 — 전지 소재 분석 장비" },
        { src: "images/gallery/2026-battery-symposium-meeting.jpg", caption: "한 · 일 리튬황전지 연구자 교류" },
      ],
    },
  ],

  /* ---------- 신입생 모집 (Contact Us 페이지) ---------- */
  recruit: {
    headline: "차세대 이차전지를 함께 연구할 신입생을 모집합니다",
    course: "석사 / 박사 / 석·박사 통합과정 (통합과정 우대)",
    sections: [
      { title: "연구개요", items: [
        "리튬-황 전지(Li-S) 고에너지밀도 시스템 연구",
        "전고체전지(ASSBs) 핵심 소재 및 공정 기술 연구",
        "리튬-황 전고체전지(Li-S ASSBs) 복합 양극 및 셀 기술 연구",
      ] },
      { title: "연구목표", items: [
        "차세대 이차전지 소재 및 작동 메커니즘에 대한 심층 이해 확보",
        "리튬황전지 및 전고체전지의 기술적 한계 분석 및 해결 전략 도출",
        "국내·외 이차전지 산업 및 기술 트렌드 파악을 통한 연구 방향성 확립",
        "중장기적 관점에서 차세대 배터리 기술 개발 역량 확보",
      ] },
      { title: "연구방법", items: [
        "리튬황전지 및 전고체전지 관련 소재 합성 & 전기화학 특성 평가",
        "대기업 및 주요 대학(서울대, 고려대, 한양대 등)과의 공동연구 수행을 통한 실질적 연구 협력 및 기술 교류",
        "국내 학회 및 학술대회 참여를 통한 최신 연구 동향 습득",
        "국내·외 논문 및 특허 분석 기반 기술 동향 조사",
        "정기 세미나 및 그룹 미팅을 통한 연구 결과 공유 및 피드백",
        "지도교수 및 연구진과의 정기/비정기 미팅을 통한 연구 방향성 확립",
      ] },
      { title: "기대결과", items: [
        "차세대 이차전지 분야의 전문 연구역량 확보",
        "글로벌 수준의 연구 수행 능력 및 기술 경쟁력 확보",
        "핵심 소재 및 공정 기술 개발을 통한 학술·산업적 기여",
        "산학 협력 기반 기업 연계 및 취업 경쟁력 강화",
      ] },
    ],
  },

  /* ---------- 연락처 ---------- */
  contact: {
    address: "(51543) 경상남도 창원시 성산구 전기의길 12 (성주동) 한국전기연구원 차세대전지연구센터 3연구동 3409호",
    /* 지도: mapEmbed 는 페이지에 보이는 지도(오픈스트리트맵), naverMap 은 "네이버 지도에서 보기" 버튼 주소 */
    mapEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=128.7170%2C35.1883%2C128.7213%2C35.1906&layer=mapnik&marker=35.18931%2C128.71940",
    naverMap: "https://map.naver.com/p/entry/place/11642655",
    email: "parkjw@keri.re.kr",
    phone: "055-280-1684",
    links: [
      { label: "한국전기연구원", url: "https://www.keri.re.kr" },
      { label: "UST", url: "https://www.ust.ac.kr" },
    ],
  },
};
