# MY DAILY

간단한 하루 일정 관리 웹앱입니다. 설치나 회원가입 없이 브라우저에서 바로 사용할 수 있습니다.

## 프로젝트 구조

- `index.html`: 화면과 입력 폼
- `styles.css`: 모바일·PC 반응형 디자인
- `app.js`: 일정 등록/수정/삭제, 완료율, 날짜 이동, 로컬 저장
- `.github/workflows/pages.yml`: main 브랜치에 올리면 GitHub Pages로 자동 배포

## 내 PC에서 실행하기

1. `index.html`을 더블 클릭합니다.
2. 브라우저에서 샘플 일정을 확인합니다.
3. 일정 추가, 완료 체크, 수정, 삭제를 시험합니다.

브라우저가 파일에서 저장을 제한하면 프로젝트 폴더에서 PowerShell을 열고 `py -m http.server 8000`을 실행한 뒤 `http://localhost:8000`을 엽니다. 종료는 터미널에서 `Ctrl+C`입니다.

## GitHub에 올리고 웹 주소 만들기

1. GitHub에서 `my-daily` 이름의 **Private 저장소**를 새로 만듭니다. README, .gitignore, License 초기 생성은 선택하지 않습니다.
2. 이 프로젝트 폴더의 파일과 `.github` 폴더를 새 저장소에 올립니다. GitHub 웹에서는 `Add file` → `Upload files`를 선택합니다.
3. `Commit changes`를 누릅니다.
4. 저장소의 `Settings` → `Pages`에서 Build and deployment의 Source를 `GitHub Actions`로 설정합니다.
5. `Actions` 탭에서 `Publish MY DAILY to GitHub Pages` 실행이 끝날 때까지 기다립니다. 배포가 완료되면 `Settings` → `Pages`에 웹 주소가 표시됩니다.
6. 그 주소를 스마트폰에서 열고 홈 화면에 추가하면 앱처럼 빠르게 열 수 있습니다.

Private 저장소에서 Pages 배포 사용 가능 여부는 GitHub 계정/조직의 요금제 설정에 따라 달라질 수 있습니다. Pages를 사용할 수 없으면 저장소 설정 안내에 따라야 합니다.

## 일정 저장과 기기 간 동기화

일정은 브라우저의 `localStorage`에 저장됩니다. 같은 기기, 같은 브라우저에서는 다시 열어도 유지되지만 PC와 스마트폰 사이에 자동 동기화되지는 않습니다. GitHub Pages는 정적 웹 호스팅이라 여러 기기가 공유하는 데이터베이스를 제공하지 않습니다. 기기 간 동기화를 하려면 별도 데이터 서비스와 로그인/접근 제어 설정이 필요합니다. 지금 앱에는 개인정보 없는 샘플 일정만 포함되어 있습니다.

