# PicLingo — AI 여행 번역·회화 웹앱

100% 한국어 인터페이스의 모바일 웹앱입니다. 첫 화면(스플래시) → 로그인 / 회원가입 → 홈·카메라·회화·저장·설정 흐름을 모두 포함합니다.

## 파일 구성
- `index.html` + `app.js` : 배포용 (구조 분리 버전)
- `piclingo.html` : 단일 파일 버전 (더블클릭으로 바로 실행 / 미리보기용)

## 바로 실행
`piclingo.html` 더블클릭 → 브라우저에서 열림. (별도 설치 불필요)

## 웹사이트로 배포하기 (택1)

### 방법 1 · Netlify Drop (가장 빠름, 1분)
1. https://app.netlify.com/drop 접속
2. `index.html`, `app.js` 두 파일을 폴더째 드래그&드롭
3. 즉시 `https://랜덤이름.netlify.app` 주소 발급

### 방법 2 · Vercel
1. https://vercel.com 가입 후 "Add New > Project"
2. 파일 업로드 또는 GitHub 연동 → Deploy

### 방법 3 · GitHub Pages
1. 새 저장소 생성 후 `index.html`, `app.js` 업로드
2. Settings > Pages > Branch: main / root 선택 > Save
3. `https://아이디.github.io/저장소명/` 으로 공개

## 동작 기능
- 듣기(TTS), 복사, 저장(북마크), 검색·필터, 빠른 번역(AI 시도 후 오프라인 대체)

## 참고
빠른 번역의 AI 호출은 배포 환경에서 막힐 수 있습니다. 실제 서비스로 운영하려면
번역 API 키를 백엔드(서버리스 함수 등)에 두고 호출하도록 연결하는 것을 권장합니다.
