# MY DAILY

간단한 하루 일정 관리 웹앱입니다.

- 웹앱: https://brownkim8275-commits.github.io/my-daily/
- GitHub 저장소: https://github.com/brownkim8275-commits/my-daily

## 스마트폰에서 열기

위 웹앱 주소를 스마트폰 브라우저에서 엽니다. 자주 사용할 경우 브라우저 메뉴에서 홈 화면에 추가하면 앱 아이콘처럼 바로 열 수 있습니다.

## 내 PC에서 실행하기

1. `index.html`을 더블 클릭합니다.
2. 브라우저에서 샘플 일정을 확인합니다.
3. 일정 추가, 완료 체크, 수정, 삭제를 사용합니다.

브라우저가 파일에서 저장을 제한하면 프로젝트 폴더에서 PowerShell을 열고 `py -m http.server 8000`을 실행한 뒤 `http://localhost:8000`을 엽니다. 종료는 터미널에서 `Ctrl+C`입니다.

## 프로젝트 구조

- `index.html`: 화면과 입력 폼
- `styles.css`: 모바일·PC 반응형 디자인
- `app.js`: 일정 등록/수정/삭제, 완료율, 날짜 이동, 로컬 저장
- `.github/workflows/pages.yml`: main 브랜치 업데이트 때 GitHub Pages에 자동 배포

## 일정 저장과 기기 간 동기화

일정은 현재 브라우저의 `localStorage`에 저장됩니다. 같은 기기와 브라우저에서 다시 열면 유지되지만 PC와 스마트폰의 일정은 서로 동기화되지 않습니다. 앱 주소를 공개해도 저장소에는 샘플 코드만 공개되며, 사용자가 입력한 일정은 GitHub에 올라가지 않습니다. 두 기기에서 같은 일정을 보려면 별도 데이터 서비스와 로그인/접근 제어를 추가해야 합니다.

