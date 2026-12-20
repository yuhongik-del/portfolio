# Hyun — Yu Hyunji Portfolio

모션 디자이너 Hyun(유현지)의 개인 포트폴리오 사이트예요. GitHub Pages로 배포돼요.

## 파일 구성

- `index.html`: 사이트 전체 (디자인과 동작이 이 파일 하나에 들어 있어요)
- `assets/`: 사진과 영상

## 수정하는 방법

- **색상 바꾸기**: `index.html` 맨 위의 `:root { ... }` 안 값을 바꾸면 사이트 전체 색이 바뀌어요.
- **프로젝트 추가·수정**: `<!-- Work -->` 아래의 `<article class="folder">` 하나가 프로젝트 하나예요. 복사해서 제목, 설명, 링크를 바꾸면 돼요.
- **썸네일 영상 넣기**: 영상을 `assets/`에 올리고, 해당 `<article>`의 `data-video=""`에 `assets/project1.mp4`처럼 경로를 적어요.
- **프로필 사진 넣기**: `assets/profile.jpg`로 올리고, About 섹션의 주석 안내대로 `<img>` 태그로 바꿔요.

수정 후 커밋하면 1~2분 뒤 사이트에 반영돼요.
