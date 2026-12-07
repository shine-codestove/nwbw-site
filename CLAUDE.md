# CLAUDE.md

## 프로젝트 개요

NWBW(No Way But Way) iOS/Apple Watch 트레일 러닝 네비게이션 앱의 공식 웹사이트.
GitHub Pages로 배포되는 정적 HTML/CSS 사이트.

## 기술 스택

- **HTML5 + CSS3** (순수 정적 사이트, 메인 스타일 `home.css`, 지원·개인정보·가이드 공용 스타일 `page.css`, 모션·동작 `motion.js`/`motion.css`)
- **글꼴**: 모든 페이지 Pretendard(jsDelivr) + Outfit(로고·헤드라인 숫자)
- **빌드 도구 없음**: 패키지 매니저, 번들러, CI/CD 파이프라인 없음
- **배포**: GitHub Pages (정적 파일 직접 서빙)

## 파일 구조

```
├── index.html          # 메인 랜딩 페이지 (앱 소개, 기능, 사용 방법) - 한국어
├── privacy.html        # 개인정보 처리방침 - 한국어
├── support.html        # 고객 지원 및 FAQ - 한국어
├── home.css            # 메인 페이지 스타일 (index 한/영 공용, 밝은 테마)
├── page.css            # 지원·개인정보·가이드 공용 스타일 (한/영, 밝은 테마)
├── motion.css          # 코스 여정·등장 효과 스타일 (index 한/영 공용)
├── motion.js           # 코스 여정·기능 아코디언·등장 효과 (index 한/영 공용)
├── sitemap.xml         # 전체 페이지 목록 (페이지 추가 시 갱신)
├── guides/             # 대회 코스 가이드 - 한국어 (허브, 일반 가이드, 국내 대회)
├── assets/             # 로고·스크린샷 (한국어 스크린샷, 언어 무관 이미지)
│   └── en/             # 영어 앱 화면 스크린샷 (en/ 페이지 전용)
└── en/                 # 영어 페이지 (한국어 페이지와 1:1 대응)
    ├── index.html
    ├── privacy.html
    ├── support.html
    └── guides/         # 대회 코스 가이드 - 영어 (허브, 일반 가이드, 해외 대회 + 트랜스제주)
```

### 대회 코스 가이드 (`guides/`, `en/guides/`, 2026-12)

- 검색 유입용 안내 페이지. 허브(`index.html`) + 일반 가이드(`gpx-to-apple-watch.html`, 한/영 1:1) + 대회별 페이지.
- 해외 대회는 영어만, 국내 대회는 한국어만 있다(트랜스제주만 한/영 둘 다). 상대 언어 페이지가 없으면
  hreflang은 자기 언어 + x-default만 두고, 언어 전환은 상대 언어 가이드 허브로 보낸다.
- 대회 수치(거리·상승·CP·컷오프)는 모두 주최 측 공개 페이지에서 확인하고 페이지 하단 '출처'에 링크한다.
  확인 못 한 수치는 쓰지 않는다. 대회 GPX 파일은 올리지 않고 주최 측 페이지로만 연결한다.
- 대회 로고·사진 사용, 공식 제휴처럼 보이는 표현 금지. 하단에 "not affiliated" 고지를 둔다.
- 각 페이지는 고유 title·description·canonical·hreflang·Open Graph와 JSON-LD(FAQPage/HowTo/BreadcrumbList)를 갖는다.
  스타일은 `page.css`(인라인 `<style>` 없음).
- **다른 앱의 코스 가이드** (2026-12): 허브 `gpx-from-apps.html` + 서비스별 `*-to-apple-watch.html`
  (Strava, Komoot, Garmin Connect, Suunto, AllTrails, gpx.studio는 한/영, 램블러는 한국어만).
  내보내기 단계·유료 조건은 각 서비스 공식 도움말에서 확인한 것만 쓰고 '출처'에 링크한다. 메뉴명은 도움말 표기 그대로(한국어 도움말이 없으면 영어).
  트랭글은 공식 GPX 내보내기 안내를 찾지 못해 페이지가 없다.

## 디자인 시스템

### CSS 변수 (밝은 테마, `home.css`·`page.css` 공통)

```css
--primary: #FF5722       /* Deep Orange - 강조 */
--primary-dark: #E64A19  /* 호버·본문 링크 */
--ink: #111114           /* 본문 글자, 검은 버튼 */
--ink-2: #5B5C63         /* 보조 글자 */
--ink-3: #8B8C93         /* 흐린 글자 */
--line: rgba(17,17,20,.08)
--soft: #F5F5F7          /* 회색 카드 */
--peach-1/2              /* CTA·강조 상자 */
```

- 다크 변수(`--darker`·`--light`·`--gray`)는 메인의 `.dark-band`(코스 여정) 안에서만 쓴다.

### 메인 페이지 (index, 2026-12 Bevel 참고 개편)

[bevel.health](https://www.bevel.health/)의 구성을 참고한 밝은 레이아웃. 스타일은 `home.css`(한/영 공용), 인라인 `<style>` 없음.

- **떠 있는 알약 내비** `.topbar`: 화면 위 가운데 고정. 로고 · 가이드 · 지원 · 언어 전환 · 검은 "앱 받기" 버튼. 768px 이하에서 `.nav-links`와 로고 글자를 숨긴다.
- **히어로**: 큰 헤드라인(No Way / But Way), 한 줄 설명, App Store 버튼, 그 아래 iPhone(코스 상세) + Watch(네비게이션) 목업. 배경은 일출빛 그라데이션과 옅은 산 능선 3겹.
- **함께 쓰는**: Apple Watch · Apple 건강 · Strava · GPX 글자 로고 줄.
- **레이스 데이 카드** `.rcard`: 파스텔 카드 3장(구간 · CP · 고도), 아래에 Watch 목업이 잘려 보인다.
- **큰 패널** `.panel`: 글 + iPhone 목업 2열. `.flip`으로 좌우를 바꾼다. 코스·보급 계획(Pro)·음성 레이스 가이드(말풍선 `.bubble` + Watch, 실제 음성 문구는 앱 저장소 `docs/VOICE.md`·`VoiceGuide.swift`와 맞춘다) → (코스 여정) → 라이브 트래킹·기록.
- **코스 여정** `.journey`: 어두운 띠 `.dark-band` 안에 둔다(이 띠가 motion.css가 쓰는 `--light`·`--gray`·`--darker`를 정의). 스크롤 고정 장면, 카드 숫자는 프로필 계산과 맞춰 두었으니 프로필을 바꾸면 같이 고친다.
- **그리고 더 있습니다** `[data-more]`: 왼쪽 아코디언, 오른쪽 기기 화면. 항목의 `data-kind`(p=iPhone, w=Watch)·`data-src`·`data-alt`로 화면을 바꾸고, `data-src`가 없는 항목은 화면을 그대로 둔다.
- **무료 · Pro** `.pro-card`(어두운 카드) → **시작 3단계** `.step` → **마무리**(브랜드 문구 + App Store + 이사야 43:19) → 푸터.
- **기기 목업**: `.phone`(iPhone 1320×2868 스크린샷), `.watch`(422×514, 밴드·크라운은 CSS 의사 요소). 이미지 하나만 넣으면 된다.
- **등장 효과**: `.reveal-up`, `.rcard`, `.panel`, `.step`에 JS가 `.reveal`을 붙여 페이드업.
- `prefers-reduced-motion`이면 움직임을 끄고 코스 여정은 카드 전체 목록으로 보여준다.
- 한/영 마크업은 같은 구조. 문구만 다르니 한쪽을 고치면 다른 쪽도 같이 고친다.
- 지원·개인정보·가이드는 `page.css`: 같은 알약 내비(`.topbar`)·푸터(`.footer-content`), 760px 본문, 회색 카드(`.fact`·`.steps`·`.card`·`.faq-item`), 피치색 CTA.

### 레이아웃

- 최대 너비: index 1200px(`.wrap`) / 콘텐츠 페이지 800px
- 반응형 브레이크포인트: 768px (모바일에서 네비게이션 숨김)
- 그리드: `auto-fit minmax(280px, 1fr)` (features), `auto-fit minmax(220px, 1fr)` (tips)

## 주요 외부 링크

- **App Store (한국어)**: `https://apps.apple.com/kr/app/nwbw-running-navigator/id6758130832`
- **App Store (영어)**: `https://apps.apple.com/us/app/nwbw/id6758130832`
- **문의 이메일**: `info@codestove.io`

## 언어

한국어(ko)가 기본, 영어(en)는 `en/` 폴더에 같은 구조로 존재한다 (앱 0.3.7부터 영어 UI 지원).

- **두 언어 동시 수정 원칙**: 문구·기능 카드·FAQ·스타일·헤더/푸터를 바꿀 때는 한국어 페이지와 `en/` 페이지를 반드시 함께 수정한다.
  HTML 구조·클래스·ID는 두 언어가 동일해야 한다.
- **영어 용어**: 앱의 영어 UI 표기를 따른다 (Courses, Records, Settings, Free Run, Navigation, Map, Elevation, Stats, Laps,
  Controls, Backtrack, Sunset warning, Auto-Pause, Target Pace, Companion Mode, Live Tracking, Mark Lap, Run Assist,
  GPS Mode: High Accuracy / Balanced / Battery Saver, Apple Health).
- **경로**: `en/` 페이지는 `../assets/...`, `../home.css`, `../page.css`(가이드는 `../../page.css`), `../motion.css`, `../motion.js`를 쓰고, 영어 페이지끼리는 같은 폴더 상대 경로(`privacy.html`)로 연결한다.
- **언어 전환**: 모든 페이지 헤더의 `.lang-switch`("한국어 | English")가 상대 언어의 같은 페이지로 연결된다.
  `.nav-links`는 768px 이하에서 숨겨지므로 `.lang-switch`는 `.nav-links` 밖(`.topbar nav` 바로 안)에 둔다.
- **hreflang**: 6개 페이지 모두 `<link rel="alternate" hreflang="ko|en|x-default">`를 절대 URL
  (`https://shine-codestove.github.io/nwbw-site/...`)로 가진다. x-default는 한국어 페이지. 새 페이지 추가 시 함께 넣는다.
- **App Store 링크**: 한국어 페이지는 `apps.apple.com/kr/...`, 영어 페이지는 `https://apps.apple.com/us/app/nwbw/id6758130832`.
- **스크린샷**: 영어 페이지는 `../assets/en/`의 영어 앱 화면을 쓴다(iPhone 1320×2868, 워치 422×514, 시뮬레이터 데모 데이터로 캡처). 한국어 시스템 화면(파일 앱 GPX 가져오기, 건강 권한)과 중복 경로 이탈 알림은 영어 페이지에서 뺐다. 스플래시(`스크린샷_1.png`), Strava 인증(`스크린샷_10.PNG`), 워치 지도(`워치_10.PNG`)는 언어 무관이라 공용으로 쓴다. 원본은 앱 저장소 `appstore-screenshots/en/`, iPhone 코스 목록·코스 상세·코스 추가·라이브 트래킹·기록 상세·기록을 코스로·설정은 1.1.0 세트 `appstore-screenshots/1.1.0/{ko,en}/iphone-6.9/`(한국어 `assets/아이폰_*.png`도 같은 세트).
- **개인정보 처리방침**: 법적 문서이므로 한국어 원문을 바꾸면 영어 번역도 빠짐없이 같은 내용으로 갱신한다.

## 작업 시 유의사항

- 메인(index 한/영)은 `home.css`, 지원·개인정보·가이드는 `page.css`. 인라인 `<style>`은 쓰지 않는다.
- 헤더(알약 내비)·푸터 마크업은 모든 페이지가 같으니 바꿀 때 전부 동기화한다. 색상 변수를 바꾸면 `home.css`·`page.css` 둘 다 고친다.
- 동적 기능은 `motion.js`처럼 별도 JS 파일로 추가 (한/영 공용이면 `<html lang>`으로 문구 분기)
- 각 페이지 간 네비게이션은 상대 경로(`privacy.html`, `support.html`) 사용 (같은 언어 폴더 안에서)
