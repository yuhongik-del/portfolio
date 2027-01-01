/* =========================================================
   작품 폴더 내용 — 이 파일만 고치면 사이트의 Work 섹션이 바뀌어요
   =========================================================

   ■ 폴더 하나 = { ... } 하나예요. 위에서부터 순서대로 보여요.
     · 순서를 바꾸려면 { ... } 덩어리를 통째로 옮기면 돼요.
     · 5개 정도를 추천해요. (3~7개까지는 탭 위치가 자동으로 맞춰져요)

   ■ 꼭 지켜야 할 3가지 (틀리면 Work 섹션이 안 보일 수 있어요)
     1. 글자는 항상 큰따옴표 " " 안에 써요.
        글 안에 큰따옴표를 쓰고 싶으면 작은따옴표 ' ' 나 “ ” 를 써요.
     2. 항목 줄 끝, 그리고 } 뒤에는 쉼표 , 를 붙여요.
     3. tags 는 ["A", "B"] 처럼 대괄호 안에 쉼표로 나눠요.

   ■ 항목 설명
     tab         폴더 탭에 보이는 짧은 이름 (영문 추천, 20자 이내)
     color       폴더 색: "yellow" / "blue" / "black" / "gray"
     category    제목 위 작은 줄 (예: "2026 · Motion Graphics")
     title       큰 제목
     subtitle    제목 아래 작은 글씨 (없으면 "" 로 비워 두기)
     description 설명 한두 문장
     tags        사용한 툴이나 분야
     link        눌렀을 때 열릴 주소 (Behance, 사이트 등)
     linkText    링크 글씨 (비우면 "View project")
     image       썸네일 사진 경로 (assets 폴더에 올린 파일, 가로형 16:10 추천)
     imageAlt    사진 설명 (화면 낭독기용, 한 문장)
     imageFit    "cover" = 꽉 채우기 / "contain" = 잘리지 않게 전체 보이기
     imageBg     contain 일 때 남는 여백 색 (예: "#E6E5FD", 비우면 회색)
     video       마우스를 올리면 재생할 짧은 영상 (예: "assets/hankook.mp4", 없으면 "")
   ========================================================= */

window.PROJECTS = [
  {
    tab: "Hankook Tea",
    color: "yellow",
    category: "2026 · Motion Graphics",
    title: "한국제다 리브랜딩",
    subtitle: "인포그래픽 비디오",
    description: "국내 70년 전통차 브랜드 '한국제다'의 이야기를 담은 인포메이션 영상 디자인 프로젝트예요.",
    tags: ["After Effects", "Figma", "Illustrator", "Photoshop"],
    link: "https://www.behance.net/gallery/260229347/Hankook_Tea-motion-graphic-video",
    linkText: "",
    image: "assets/hankook-tea.jpg",
    imageAlt: "한국제다 인포그래픽 비디오 썸네일: 찻잎을 따는 손 일러스트",
    imageFit: "cover",
    imageBg: "",
    video: "",
  },
  {
    tab: "Journalist's Room",
    color: "blue",
    category: "2026 · 3D Motion Graphics",
    title: "소년기자의 방",
    subtitle: "",
    description: "언리얼 엔진으로 구현한 소년기자의 방. 공간의 분위기를 따라가는 인테리어 시네마틱 영상이에요.",
    tags: ["Unreal Engine", "After Effects", "Pixabay"],
    link: "https://www.behance.net/gallery/260229723/Journalists-room",
    linkText: "",
    image: "assets/journalists-room.jpg",
    imageAlt: "소년기자의 방 시네마틱 장면: 햇살이 드는 책상과 타자기",
    imageFit: "cover",
    imageBg: "",
    video: "",
  },
  {
    tab: "Spicat",
    color: "black",
    category: "2026 · Card Content Design",
    title: "스피캣 카드 콘텐츠 디자인",
    subtitle: "",
    description: "기록, 정리, 가계부까지. AI 음성인식 라이프스타일 앱 '스피캣'의 카드 콘텐츠를 디자인했어요.",
    tags: ["Photoshop", "ChatGPT"],
    link: "https://www.behance.net/gallery/255158095/_",
    linkText: "",
    image: "assets/spicat.jpg",
    imageAlt: "스피캣 카드 콘텐츠 디자인 썸네일",
    imageFit: "contain",
    imageBg: "#E6E5FD",
    video: "",
  },
  {
    tab: "K-Tteukkeun",
    color: "gray",
    category: "2026 · Web · Motion · Branding",
    title: "K-뜨끈 유형 테스트",
    subtitle: "",
    description: "한국의 '뚝배기'와 스페인의 '소브레메사' 문화가 만난 로컬라이제이션 브랜딩 프로젝트예요. 웹, 모션, 캐릭터와 굿즈까지 브랜드 전체를 디자인했어요.",
    tags: ["Claude Code", "Netlify", "Illustrator", "After Effects", "GitHub"],
    link: "https://tteukken.netlify.app/#/",
    linkText: "Visit site",
    image: "assets/tteukkeun.jpg",
    imageAlt: "뜨끈 유형 테스트 첫 화면: 뚝배기 속 캐릭터 일러스트와 오늘의 매움지수 질문",
    imageFit: "cover",
    imageBg: "",
    video: "",
  },
  {
    tab: "This website",
    color: "black",
    category: "2026 · Web Design & Development",
    title: "Hyun 포트폴리오 웹사이트",
    subtitle: "Built with Claude Code",
    description: "레퍼런스 수집부터 디자인, 코딩, 배포까지 Claude Code와 함께 직접 기획하고 만든 포트폴리오 사이트예요. 지금 보고 계신 바로 이 사이트랍니다!",
    tags: ["Claude Code", "HTML/CSS", "JavaScript", "GitHub Pages"],
    link: "https://github.com/yuhongik-del/portfolio",
    linkText: "View code on GitHub",
    image: "assets/portfolio-site.jpg",
    imageAlt: "Hyun 포트폴리오 웹사이트 첫 화면",
    imageFit: "cover",
    imageBg: "",
    video: "",
  },
];
