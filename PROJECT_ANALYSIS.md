# NextPublicApi (SoltXUI Web Framework) 소스코드 상세 분석 보고서

> **분석 기준일**: 2026-12-12  
> **대상 워크스페이스**: `d:\00_sckim\GitFolder\NextPublicApi`  
> **분석 범위**: 루트 설정 파일 및 `src/` 하위 전체 **266개 파일** (`.tsx` 180, `.ts` 65, `.scss` 19, `.css` 1, `.json` 1)

---

## 1. 프로젝트 개요 및 기술 스택

### 1.1 프로젝트 성격
`NextPublicApi` (`package.json` 패키지명: `next_dev_template`)는 **솔트소프트(Soltsoft)의 SoltXUI 웹 프레임워크** 기반 엔터프라이즈 **MES/ERP/인사관리 통합 관리 프론트엔드** 애플리케이션입니다.  
Next.js App Router 기반이지만 일반적인 URL 라우팅 대신 **단일 루트 레이아웃 내부에서 MDI(Multiple Document Interface) 멀티탭 방식**으로 업무 화면을 동적 로드(`next/dynamic`)하며, **메타데이터 주도(Metadata-Driven) UI** 아키텍처를 채택하고 있습니다.

### 1.2 핵심 기술 스택 (`package.json`)

| 분류 | 라이브러리 / 도구 | 버전 | 용도 |
|---|---|---|---|
| **Framework** | Next.js / React / React DOM | `15.3.2` / `19.0.0` | App Router 기반 SPA/MDI 웹 애플리케이션 |
| **Language** | TypeScript | `^5` | 정적 타입 지원 (`strict: false` 설정) |
| **UI Suite** | DevExtreme / `devextreme-react` | `25.1.3` | DataGrid, TreeList, Chart, Popup, Scheduler, HtmlEditor, Map 등 전 UI 기반 |
| **State** | Zustand | `^5.0.6` | 인증(`auth`), 메뉴(`menu`), 멀티탭(`tab`), 테마(`theme`) 전역 상태 관리 |
| **i18n** | `i18next`, `react-i18next`, `next-i18next`, `i18next-browser-languagedetector` | `^25.1.3` / `^15.5.1` | DB 동적 로딩 기반 용어(`GLOSSARY`)·메시지(`MESSAGE`) 다국어 처리 |
| **Dashboard** | `react-grid-layout` | `^1.5.2` | 메인 대시보드 드래그/리사이즈 반응형 위젯 그리드 |
| **Export / Date** | `exceljs`, `file-saver`, `jspdf`, `dayjs` | `4.4.0` / `2.0.5` / `3.0.1` / `1.11.13` | 그리드 단건/다건 Excel·PDF 내보내기 및 날짜/시간 포맷 변환 |
| **Styling / Font** | `sass`, `pretendard`, `motion` | `^1.89.2` / `^1.3.9` / `^12.0.6` | SCSS 모듈, DevExtreme Fluent Swatch 라이트/다크 테마, Pretendard 웹폰트 |
| **Utility** | `lodash`, `devextreme-datagrid-clipboard`, `react-pdf-html`, `sharp` | - | 유틸리티 및 부가 패키지 (일부 미사용) |

### 1.3 빌드·프록시·환경 설정

- **`next.config.ts`**:
  - `reactStrictMode: false` (개발 시 이중 렌더링 방지 목적 — 주석에 추후 삭제 필요 명시).
  - **API 및 이미지 프록시 (`rewrites`)**:
    - `/api/:path*` → `http://localhost:8086/:path*` (Spring Boot 백엔드 서버 프록시)
    - `/imageFile/:path*` → `http://localhost:8086/imageFile/:path*`
  - **리다이렉트**: `/404` → `/` (`permanent: true`).
  - **이미지 허용 도메인**: `http://localhost:8086/**`.
- **`tsconfig.json`**:
  - `"strict": false`로 설정되어 타입 검사가 느슨하며, 이로 인해 다수의 `.d.ts` 및 컴포넌트 타입 오류가 컴파일 시 노출되지 않고 잠복해 있습니다.
  - 경로 별칭: `@/*` → `./src/*`.
- **환경 변수 (`.env.development` / `.env.production`)**:
  - `NEXT_PUBLIC_API_BASE_URL`: 개발 `http://localhost:8086`, 운영 `https://localhost:8086` *(주의: 운영 환경도 `localhost:8086`으로 설정되어 있음)*
  - `NEXT_PUBLIC_API_SYSTEM_CODE`: `"MES"`
  - `NEXT_PUBLIC_API_MODE_ENV`: `"development"` / `"production"`

### 1.4 전체 디렉토리 구조

```text
NextPublicApi/
├── public/
│   ├── fonts/                   # Pretendard WOFF/WOFF2 폰트 (Thin~Black)
│   └── image/                   # common, content, main 등 UI 아이콘 및 이미지 리소스
└── src/
    ├── app/
    │   ├── layout.tsx           # 최상위 RootLayout & 인증/MDI 분기 게이트(AppContent)
    │   ├── page.tsx             # 빈 페이지 (return null — 실제 화면은 TabPanel에서 렌더링)
    │   ├── Login/               # 자체 로그인 및 Google/Naver/Azure 소셜 로그인 진입점
    │   ├── OAuth/               # GoogleAuth, NaverAuth OAuth 콜백 처리 페이지
    │   ├── Common/              # 공통 화면 구성요소 (TitleArea, SearchArea, Loading, Popup* 등 11개)
    │   └── (Menu)/              # MDI 탭으로 동적 로드되는 업무 화면 (총 55개 화면 모듈)
    │       ├── MAIN/            # 사용자 커스터마이징 대시보드 + 위젯 7종 + QuickMenu + WidgetPopup
    │       ├── (CD)/            # 기준정보 모듈 (CD1100 ~ CD2310, 17개 화면)
    │       ├── (HA)/            # 인사/근태 모듈 (HA1100 ~ HA1210, 12개 화면)
    │       └── (ZM)/            # 시스템 관리 모듈 (ZM1100 ~ ZM9110, 25개 화면)
    ├── components/              # DevExtreme 기반 SX* 공통 래퍼 컴포넌트 (35종, 65개 파일)
    ├── hooks/                   # 메타데이터/폼/상태 커스텀 훅 (8개)
    ├── layout/                  # Layout, AppSplitMenu, AppTopbar, AppTab/*, AppTopButton/*
    ├── store/                   # Zustand 전역 스토어 4종 (auth, menu, tab, theme)
    ├── styles/                  # DevExtreme Fluent Light/Dark Swatch + 커스텀 SCSS (20개)
    ├── types/                   # 전역 TypeScript 인터페이스 정의 (5개 .d.ts)
    └── utils/                   # API Fetch, i18n, Export, DateFormat, DevLocale(ko.json) 등
```

---

## 2. 전체 시스템 아키텍처

### 2.1 요청·렌더링 및 메타데이터 흐름

```mermaid
flowchart TD
    A["RootLayout (src/app/layout.tsx)"] --> B["AppThemeInit (테마 클래스 초기화)"]
    A --> C["AppContent (useLayoutInfo 호출)"]
    C --> D["POST /api/ZMSERVICE_LAYOUTINFO<br/>(유저정보 + 전역 용어/메시지 로드)"]
    D --> E{"isAuthenticated?"}
    E -- "false & /OAuth/*" --> F["GoogleLogin / NaverLogin 콜백"]
    E -- "false & 그 외" --> G["Login 페이지 (/api/ZMSERVICE_LOGIN)"]
    E -- "true" --> H["Layout (AppSplitMenu + AppTopbar + TabList + TabPanel)"]
    H --> I["메뉴/T-Code/즐겨찾기 클릭<br/>addTabItem() -> next/dynamic 로드"]
    I --> J["TabPanel (비활성 탭 display:none 유지)"]
    J --> K["업무 페이지 (CD / HA / ZM)"]
    K --> L["useFormInfo(menu_id, type_list)<br/>POST /api/ZMSERVICE_MENUINFO"]
    L --> M["outds1~8 분배<br/>권한·그리드·컬럼·공통코드·용어·메시지"]
    M --> N["SXDataGrid / SXTreeList / InputForm / Detail<br/>POST /api/{MENUID}_SEL01, UPD01, DEL01"]
```

### 2.2 진입점 및 MDI 멀티탭 구조
- **`src/app/layout.tsx`**:
  - Next.js의 `children`을 실제로 렌더링하지 않습니다(`src/app/page.tsx`도 `return null`).
  - `AppContent`가 `useLayoutInfo()`로 세션 유효성(`/api/ZMSERVICE_LAYOUTINFO`)을 확인하여 `useAuthStore`를 갱신합니다.
  - 미인증 상태에서는 `pathname`에 따라 `GoogleLogin`, `NaverLogin`, 또는 `Login`을 렌더링하고, 인증 상태에서는 `<Layout><TabPanel /></Layout>`을 렌더링합니다.
- **동적 화면 로딩 (`src/utils/Helper/addTabItem.tsx`)**:
  - 메뉴 클릭 시 `/(Menu)${itemData.MENU_PATH}` 경로로 `next/dynamic(() => import(\`@/app/${relativePath}/page\`), { ssr: false })`를 생성하여 `tabStore`에 추가합니다.
  - 모듈 로드 실패 시 자동으로 `<SXPageNotFound path={relativePath} />`로 폴백합니다.
- **탭 상태 유지 (`src/layout/AppTab/*`)**:
  - `TabList.tsx`: 최초 진입 시 `DashBoard` (`MAIN/page.tsx`) 탭을 고정 삽입하며, 좌우 스크롤 버튼 및 우클릭 컨텍스트 메뉴(현재 탭 닫기 / 전체 탭 닫기)를 제공합니다.
  - `TabPanel.tsx`: 열린 모든 탭을 DOM에 마운트한 채 `display: activeIndex === idx ? 'block' : 'none'`으로 전환하여 탭 이동 시 입력 상태와 조회 데이터를 보존합니다.
  - `TabContent.tsx`: `React.memo`와 `<SXErrorBoundary>`로 개별 탭의 런타임 에러를 격리합니다.

### 2.3 전역 상태 관리 (`src/store/`)

| 스토어 파일 | 주요 상태 | 액션 및 역할 |
|---|---|---|
| `authStore.ts` | `isAuthenticated`, `userInfo`, `isSocialChecking` | 로그인 인증 여부, 사용자 세션 정보(`USERID`, `CORCD`, `BIZCD`, `USERNM`, `EMAIL_ADDR` 등), 소셜 로그인 중복 호출 방지 플래그 |
| `menuStore.ts` | `menus`, `selectMenuId`, `menuStatus` (`Closed=1`, `Opened=2`, `TemporaryOpened=3`) | 프로그램 타입(`MENU_TYPE === 'P'`) 메뉴 목록(T-Code 검색용), 선택 메뉴 ID, 사이드바 3단계 폭(`63px` / `180px` / `400px`) 토글 |
| `tabStore.ts` | `tabs`, `activeIndex` | MDI 탭 목록 관리. `addTab`은 동일 `id` 존재 시 기존 탭 활성화, `removeTab`은 삭제 후 인접 탭으로 포커스 재계산 |
| `themeStore.ts` | `theme` (`'light' \| 'dark'`), `isDark` | `.dx-viewport` 및 `.dx-swatch-additional` DOM 클래스 직접 치환으로 DevExtreme Swatch 라이트/다크 테마 전환 |

### 2.4 레이아웃 및 상단 툴바 (`src/layout/`)
- **`layout.tsx`**: 좌측 `aside.sidebar` (`menuStatus`에 따라 `63px` / `180px` / `400px`) + 우측 `AppTopbar` + `TabList` + DevExtreme `ScrollView`(`children`).
- **`AppSplitMenu.tsx`**:
  - 마운트 시 `/api/ZMSERVICE_MENULIST`를 호출해 `UPR_MENUID` 기반 계층 트리를 구축합니다.
  - 좌측 **대메뉴(`TopMenu`)** 클릭 시 사이드바가 `TemporaryOpened(400px)`로 확장되며 우측 **중/소메뉴(`SubMenu`)** 트리가 펼쳐집니다. `SubMenu`는 `MENUNM_ALL`, `MENUID` 기준 실시간 검색(`searchEnabled`)과 500ms 지연 툴팁을 제공합니다.
- **`AppTopbar.tsx` & `AppTopButton/*`**:
  - **`Tcode.tsx`**: DevExtreme `Autocomplete`로 `menuStore.menus`를 검색·엔터 실행하여 즉시 탭 오픈.
  - **`LangSelector.tsx`**: `/api/ZMSERVICE_LANGUAGE`로 언어 목록 조회 후 `setDevLocale(langCode)` + `i18n.changeLanguage(langCode)` 동시 적용.
  - **`DarkMode.tsx`**: `themeStore.switchTheme()` 호출.
  - **`Expand.tsx`**: 브라우저 Fullscreen API (`requestFullscreen` / `exitFullscreen`) 토글.
  - **`Chatbot.tsx`**: Ollama 연동 AI 챗봇 팝업. 동기 API(`/api/OLLAMA_CHAT`)와 **SSE 스트리밍 API(`/api/OLLAMA_CHAT_STREAM`, `postApiGetReader`)**를 구현(기본 Enter/전송은 스트리밍 사용). 답변 복사 버튼 포함(첨부파일/새 대화 버튼은 UI만 존재).
  - **`Alarm.tsx`**: 알림 팝업 UI (**하드코딩된 더미 알림 데이터** — `28` 뱃지 및 홍길동 샘플 3건).
  - **`BookMark.tsx`**: `/api/ZMSERVICE_FAVMENULIST` 조회 및 `/api/ZMSERVICE_PUT_FAVMENULIST`(`A_JOB: 'DELETE'`) 즐겨찾기 해제, 항목 클릭 시 탭 오픈.
  - **`Profile.tsx` & `EditProfile.tsx`**: 사용자명/이메일 표시, 비밀번호 수정 팝업(`/api/ZMSERVICE_PUT_PROFILE`), 로그아웃(`/api/ZMSERVICE_LOGOUT` 호출 후 인증·탭·메뉴 초기화).

### 2.5 스타일 및 테마 시스템 (`src/styles/`)
- `src/styles/index.scss`에서 DevExtreme 기본 CSS(`dx.common.css`), 커스텀 Fluent 테마(`theme.base[.dark].scss`, `theme.additional[.dark].scss`), CSS 변수 믹스인(`variables.scss`), 도메인 스타일(`login.scss`, `main.scss`, `common.scss`, `contents.scss`), `fonts.css`(Pretendard 9종 굵기)를 일괄 로드합니다.
- `variables.scss`는 `:root body`, `.dx-swatch-dark`, `.dx-swatch-additional`, `.dx-swatch-additional-dark` 스코프에 CSS 변수(`--base-text-color`, `--base-bg`, `--base-accent` 등)를 주입합니다.

---

## 3. 공통 핵심 레이어 (Utils, Hooks, Types)

### 3.1 API 통신 모듈 (`src/utils/Helper/api.ts`)
모든 백엔드 통신은 4개의 POST 헬퍼 함수로 통일되어 있습니다.

| 함수 | 용도 | Content-Type / 응답 | `credentials: 'include'` | 401 세션 만료 처리 |
|---|---|---|---|---|
| `postApi` | 일반 JSON RPC 요청 | `application/json` → JSON | O | O (`isAuthenticated = false`) |
| `postFormDataApi` | 파일/엑셀 멀티파트 업로드 (`params` 필드에 JSON 직렬화 첨부) | `FormData` → JSON | **X (누락)** | **X (누락)** |
| `postApiBufferResult` | PDF 리포트 등 바이너리 수신 | `application/json` → `ArrayBuffer` | **X (누락)** | **X (누락)** |
| `postApiGetReader` | 챗봇 SSE 스트리밍 수신 (`text/event-stream` 검증) | `application/json` → `Response` | O | **X (누락)** |

- **공통 파라미터 자동 주입 규칙**:
  - 시스템 컨텍스트 7종 자동 삽입: `P_SYSCD`, `P_MENUID`, `P_ACTION`, `P_LANGCD`, `P_USERID`, `P_CORCD`, `P_BIZCD`.
  - 사용자 `body`의 모든 키에 **`A_` 접두사 자동 부여** (이미 `A_`로 시작하면 유지), 빈 문자열 `""`·`undefined`·`null`은 모두 `null`로 정규화.

### 3.2 커스텀 훅 (`src/hooks/Common/`)

| 훅 | 호출 API | 역할 및 반환값 |
|---|---|---|
| **`useFormInfo(menu_id, type_list)`** | `POST /api/ZMSERVICE_MENUINFO` (`action="OPEN"`) | **모든 업무 화면의 핵심 부트스트랩 훅**. 단일 호출로 8개 결과셋을 수신:<br/>• `outds1`→`menuInfo` (화면명/버튼 권한)<br/>• `outds2`→`menuExInfo` (확장 버튼)<br/>• `outds3`→`gridInfo` (그리드 옵션)<br/>• `outds4`→`columnInfo` (컬럼 메타)<br/>• `outds5`→`columnJson`<br/>• `outds6`→`typeInfo` (`CLASSID`별 그룹화)<br/>• `outds7`→`i18n GLOSSARY` 번들 등록<br/>• `outds8`→`i18n MESSAGE` 번들 등록 |
| **`useLayoutInfo()`** | `POST /api/ZMSERVICE_LAYOUTINFO` | 앱 초기화 시 로그인 세션 유저(`outds1`), 전역 용어(`outds2`), 전역 메시지(`outds3`) 로드 |
| **`useDataInfo(initValue)`** | 없음 | 검색 조건 및 폼 데이터 상태 관리 튜플 `[dataValue, setDataValue, handleValueChange]` |
| **`useGridInfo(menu_id)`** | `POST /api/ZMSERVICE_GRIDINFO` | 팝업 등 독립 컴포넌트용 그리드/컬럼 메타데이터 조회 (`PopupExcel` 등에서 사용) |
| **`useMenuInfo(menu_id)`** | `POST /api/ZMSERVICE_MENULIST` | 개별 메뉴/확장 정보 조회 (레거시/단독 호출용) |
| **`useTypeInfo(menu_id, type_list)`** | `POST /api/ZMSERVICE_TYPEINFO` | 공통코드 단독 조회 |
| **`useGlossaryInfo(menu_id)`** | `POST /api/ZMSERVICE_GLOSSARY` | `GLOSSARY` 네임스페이스 단독 로드 (`Login` 등) |
| **`useMessageInfo(menu_id)`** | `POST /api/ZMSERVICE_MESSAGE` | `MESSAGE` 네임스페이스 단독 로드 (`Login` 등) |

> **설계 유의사항**: `useFormInfo`와 `useLayoutInfo`의 `loading` 상태는 초기값이 `false`이고 로드 완료 시 `true`가 되는 **역전된 명명(실제로는 `isReady` 의미)**을 사용하므로 호출부에서 `<Loading loading={!loading}>`으로 반전하여 사용합니다.

### 3.3 기타 유틸리티 (`src/utils/Helper/`)
- **`i18n.ts`**: `i18next` + `LanguageDetector` (`localStorage['i18nextLng']` → `navigator`) 초기화. 초기 리소스 없이 동적으로 `addResourceBundle` 호출. *(주의: `debug: true`가 운영 설정 분기 없이 하드코딩되어 있음)*
- **`setDevLocale.ts`**: DevExtreme 기본 언어팩 동적 import 실패 시 커스텀 번역 파일(`src/utils/DevLocale/ko.json` 등)로 폴백, 최종 실패 시 `'en'` 적용.
- **`export.ts`**: `fn_downloadExcel` (단건 시트), `fn_downloadMultiExcel` (멀티 시트 병렬 생성), `fn_downloadPdf` (`jsPDF` 기반).
- **`dateFormat.ts`**: `dayjs` 기반 날짜 변환(`fn_dateFormat`, `fn_stringToDate`, `fn_dateToString`, `fn_stringNow`, `fn_stringNowAddDay`), 월초/월말·주초/주말(토요일 시작 기준) 계산, 출퇴근용 `HHmmss` ↔ `Date` 변환(`fn_timeToDBFormat`, `fn_timeFromDBFormat`).
- **`media-query.ts`**: `useScreenSize` (`xSmall <600`, `small 600~959`, `medium 960~1279`, `large >=1280`).
- **`showToast.ts`**: DevExtreme `notify` 하단 중앙 토스트 래퍼.

### 3.4 타입 정의 (`src/types/`)
- `zustand.d.ts`: `ThemeState`, `MenuState`, `TabItem`, `TabState`, `AuthState`
- `layout.d.ts`: `HandleState`, `AppTopProps`, `AppMenuProps`, `ProfileProps`, `TabProps`
- `content.d.ts`: `LoadingProps`, `TitleAreaProps`, `SearchAreaProps`, `SearchFieldProps`, `DetailProps`, `DetailFooterAreaProps`, `InputFormProps`, `TabFormProps`, `FormInfoProps`
- `popup.d.ts`: `PopupTypeProps`, `PopupLangProps`, `PopupExcelProps`

---

## 4. 공통 UI 컴포넌트 (`src/components`) 및 공통 모듈 (`src/app/Common`)

### 4.1 `src/components` — `SX*` UI 래퍼 컴포넌트 (총 35종)

> **공통 특징**: 모든 입력 컴포넌트는 `read?: 'Y' | 'N' | null` 규칙으로 `readOnly`를 제어합니다(`SXSearchBox`만 예외적으로 `readOnly?: boolean` 사용). **어떤 컴포넌트도 `React.forwardRef`를 사용하지 않으며**, 다크모드 대응이나 DevExtreme `<Validator>` 래퍼가 내장되어 있지 않습니다.

#### A. 기본 폼·입력 컨트롤 (13종)

| 컴포넌트 | 래핑 대상 | 주요 기능 및 기본 설정 | 확인된 이슈 |
|---|---|---|---|
| `SXButton` | DevExtreme `Button` | `buttonKey` 기반 액션 전달 `(e, key, text)`, 비동기 클릭 잠금(`blockedButtons`) | 빈 `catch{}`로 예외 무시, `children` 미렌더링, 상태 기반 잠금으로 동일 프레임 더블클릭 취약 |
| `SXTextBox` | `TextBox` | `read=='Y'` → `readOnly` 매핑 | `.d.ts` 이벤트 타입 오류 |
| `SXTextArea` | `TextArea` | 기본 높이 `34`, `read=='Y'` → `readOnly` | `.d.ts` `height?: string` 타입 불일치 |
| `SXNumberBox` | `NumberBox` | 천단위 콤마 + 자유 소수점 커스텀 포매터/파서 | 매 렌더 `format` 재생성, 빈 값 파싱 시 `NaN` 가능 |
| `SXCheckBox` | `CheckBox` | `read=='Y'` → `readOnly` | `.d.ts` 타입 오류 |
| `SXSwitch` | `Switch` | `read=='Y'` → `readOnly` | `.d.ts` 타입 오류 |
| `SXDateBox` | `DateBox` | `mode`: `'date'`(`yyyy-MM-dd`), `'time'`(`HH:mm`, 30분 리스트), `'datetime'`(`yyyy-MM-dd HH:mm`), 마스크 활성화 | `.d.ts` 프로퍼티 오타 `onValueChange` |
| `SXDateRangeBox` | `DateRangeBox` | `yyyy-MM-dd` 직렬화, 마스크 활성화, `labelMode="hidden"` | `.d.ts` 타입 오류 |
| `SXMonthBox` | `DateBox` | `yyyy-MM`, `min/maxZoomLevel="year"` | 인라인 `calendarOptions` 매 렌더 재생성 |
| `SXYearBox` | `DateBox` | `yyyy`, `decade`/`century` 줌 레벨 | 인라인 `calendarOptions` 매 렌더 재생성 |
| `SXSelectBox` | `SelectBox` | `valueExpr="TYPECD"`, `"[TYPECD] TYPENM"` 표시, 포함 검색, `clear!='N'` 시 클리어 버튼 | `displayExpr` 매 렌더 재생성 |
| `SXRadioGroup` | `RadioGroup` | `valueExpr="TYPECD"`, `displayExpr="TYPENM"`, 가로 배치(`horizontal`) | `.d.ts` 타입 오류 |
| `SXTagBox` | `TagBox` | 다중 선택 체크박스, `applyValueMode="useButtons"` | **`valueExpr="COMM_CD"`** (다른 컴포넌트의 `TYPECD`와 불일치), `displayExpr` 누락 |

#### B. 팝업 연동 복합 입력 컨트롤 (3종)

| 컴포넌트 | 역할 및 API | 확인된 이슈 |
|---|---|---|
| `SXSearchBox` | 코드/명칭 2개 `TextBox` + 돋보기 버튼 + `PopupType` 모달. `POST /api/POPUP_TYPE_${typeValue}` 호출 | **브라우저 컴포넌트에 Node.js 내장 모듈 `import { json } from 'stream/consumers'` 잔존**, 마운트/필터 참조 변경마다 선제 API 호출(팝업 열 때 지연 호출 권장), `typeValue` 의존성 누락 |
| `SXTextLangBox` | `TextBox` + 다국어 아이콘 → `PopupLang`(810×250) 오픈 | `valueSet.READONLY == false ? 'none' : 'block'` (신규 시 숨김 의도이나 `valueSet` 미정의 시 크래시 위험) |
| `SXTextLangArea` | `TextArea` + 다국어 아이콘 → `PopupLang`(810×250) 오픈 | `SXTextLangBox`와 동일한 이슈 |

#### C. 데이터 그리드·트리 (2종)

| 컴포넌트 | 핵심 기능 | 주요 버그 및 성능 이슈 |
|---|---|---|
| **`SXDataGrid`** | • `gridInfo`/`columnInfo` 기반 **최대 3단 멀티헤더(Band)** 동적 생성<br/>• 모든 행 키 대문자화 + 1-based `dataIndex`(No. 컬럼)<br/>• `NUMBER`, `DATE`, `DATETIME`, `CHECK`, `IMAGE`, `BUTTON` 셀 템플릿 및 `TYPE_CLASSID` 룩업<br/>• `window.innerHeight` 기반 동적 높이 자동 조절<br/>• 메뉴 권한(`PERM_NEW/SAVE/DEL_YN`)과 그리드 메타(`BATCH_EDIT_YN`, `USE_ROW*_YN`) 결합 편집 제어 | 1. **JSX 텍스트 버그(L579)**: `<DataGrid>` 자식 내부에 리터럴 `columns= {columns}` 텍스트 노드 출력<br/>2. **`forwardRef` 미지원**: `PopupExcel`에서 `grid1.current.instance()` 호출 시 런타임 크래시<br/>3. **성능**: `standardizeKeysToUpperCase(dataSource)` 미메모이제이션으로 매 렌더 전체 배열 재생성<br/>4. **선택 충돌**: `deferred={true}`와 제어형 `selectedRowKeys` 혼용<br/>5. **Null 안전성**: `gridMeta`/`menuMeta` 옵셔널 체이닝 누락 |
| **`SXTreeList`** | `SXDataGrid`와 동일한 메타데이터 기반 3단 헤더·권한 제어 계층형 `TreeList` (`keyExpr`, `parentIdExpr`) | 1. **JSX 텍스트 버그(L523)**: 동일한 `columns= {columns}` 리터럴<br/>2. **재귀 삭제컬럼 버그(L393)**: 삭제 버튼 `<Column>`이 재귀 함수 `renderColumn()` 내부에 있어 멀티헤더 그룹마다 중복 생성<br/>3. **자동 펼침 무력화**: `autoExpandAll={true}`와 `expandedRowKeys={[]}` 충돌 |

#### D. 차트 컴포넌트 (4종 + `ChartType.ts`)
- `ChartType.ts`: `BarChartType`, `PieChartType`, `LineChartType`, `ColorPalette`(15종) 상수 정의. *(주의: 각 차트 `.d.ts`가 이를 import하지 않고 존재하지 않는 `./BarChartType`를 참조)*
- `SXBarChart`: `argumentField="STR_VAL"`, 툴팁/크로스헤어/라벨/내보내기 지원. `series` 미방어 `.map()`.
- `SXPieChart`: `pie`/`doughnut`, `resolveLabelOverlapping='shift'`, 커넥터 라벨.
- `SXCombinChart`: 다중 `ValueAxis` + `ConstantLine` 혼합 차트. **심각한 버그**: `<ConstantLine>`을 `<div>`로 감싸 DevExtreme 옵션 수집이 깨짐; 데모 잔재 `argumentField="complaint"`. (`src/components/index.ts` 미수출)
- `SXLineChart`: 멀티 `Pane` 라인 차트. 데모 잔재 `argumentField="state"`, 툴팁 단위 `"B"` 하드코딩, `showLabel={false}` 무시. (`src/components/index.ts` 미수출)

#### E. 미디어·파일·스케줄러·지도·컨테이너·에러페이지 (13종)
- **`SXFileManager`**: `/api/GET_FILE_CATEGORY`, `/api/UPDATE_FILE_CATEGORY`, `/api/UPDATE_FILE_INFO`, `/api/FILE_UPLOAD_FM` 연동. **치명적 버그 다수**: 파일 삭제 시 `A_JOB: 'MOVE'` 전송(L160), 다운로드 시 `a.remove()` 후 `document.body.removeChild(a)` 이중 제거 크래시(L311), 테넌트 `A_CORCD: '1000'` 하드코딩, `...rest` 미전달.
- **`SXFileUploader`**: `/api/FILE_UPLOAD`, `/api/GET_FILE_INFO_LIST` 기반 콤마 구분 `FILEID` 관리. **치명적 버그**: `useEffect` 의존성이 `[value]`가 아닌 `[selectedFiles]`로 작성되어 업로드/삭제 직후 이전 `value`로 롤백되거나 외부 변경 무시; 0바이트 파일 시 `Math.log(0)` → `NaN` 출력; 빈 문자열에 업로드 시 선행 콤마 `",id"` 발생.
- **`SXImageViewer`**: 단일 이미지 업로더/프리뷰어. `SXFileUploader`와 동일한 `useEffect([selectedFiles])` 및 선행 콤마 버그 보유.
- **`SXHtmlEditor`**: `devextreme-quill` 기반 리치 에디터, 이미지 업로드(`/api/FILE_UPLOAD_EDITOR.do`), 언어별 폰트(`KO`/`EN`만 정의, 타 로케일 `undefined`). **보안 위험**: 커스텀 `Video` Blot이 `window.prompt` 입력 URL을 검증 없이 `<iframe src>`에 삽입(XSS/악성 iframe 삽입 가능). `Quill.register`를 `onInitialized`마다 반복 호출.
- **`SXMap`**: 마운트마다 `/api/getGoogleMapApiKey` 조회 후 Google Map 렌더링 (키 수신 전 빈 키로 초기 렌더, 캐싱 없음).
- **`SXScheduler`**: `day`/`week`/`month` 캘린더. 레거시 권한 필드(`NEW_FLAG`, `DEL_FLAG`, `SAVE_FLAG == '1'`) 사용, 매 렌더 `new Date()`/`views` 재생성.
- **`SXPopup`**: 드래그/리사이즈 가능 모달 + 양방향 `ScrollView`. 닫기 아이콘 경로 누락 `'image/content/detail_popup_close.png'`(선행 `/` 없음).
- **`SXTabPanel`**: `deferRendering={false}` 탭 패널. `name`, `className`, `read`, `...rest` 프로퍼티가 내부 `<TabPanel>`에 전달되지 않음.
- **`SXErrorBoundary` / `SXPageNotFound`**: 개발 모드에서 스택 트레이스 표시(운영 모드에서도 `errorMessage`/모듈 경로 노출), `src/components/index.ts` 미수출.

### 4.2 `src/app/Common` — 공통 화면 모듈 (10종 + `index.ts`)

| 모듈 | 역할 | 주요 이슈 |
|---|---|---|
| `TitleArea.tsx` | 화면 제목(`MENUNM (menu_id)`), 즐겨찾기 토글(`/api/ZMSERVICE_PUT_FAVMENULIST`), 권한 기반 상단 액션 버튼 바 | **권한 버그(L76~82)**: `BTN_NEW`, `BTN_SAVE`, `BTN_DELETE`, `BTN_DOWNLOAD`, `BTN_UPLOAD`, `BTN_PRINT`, `BTN_PROCESS` 모두 `PERM_SER_YN`으로 `disabled` 판정! `title_bar.png` 선행 `/` 누락, `children` 미렌더링 |
| `DetailFooterArea.tsx` | 상세 팝업 하단 버튼 바 (`menuInfo[0].PERM_*_YN` 및 `menuExInfo` 기반) | `disabled` 계산 후 `<SXButton>`에 미전달 |
| `SearchArea.tsx` / `SearchField.tsx` | 검색 조건 영역 및 라벨-입력 래퍼 (`mode='check'` 지원) | `SearchFieldProps`가 `src/types/content.d.ts`와 불일치 |
| `Loading.tsx` | `loading===true` 시 `.loader` 표시 (자식 언마운트 방식) | 로딩 토글 시 하위 컴포넌트 상태 초기화 주의 |
| `LangButton.tsx` | 레코드 단위 다국어 팝업(`PopupLang`, 810×400) 호출 버튼 | `type="button"` 누락(폼 제출 유발 위험), `Props` 미타입 |
| `WidgetWrapper.tsx` | 대시보드 위젯 카드 프레임 및 편집 모드 닫기 버튼 | `src/app/Common/index.ts` 미수출, `<div onClick>` 접근성 미흡 |
| `PopupType.tsx` | `SXSearchBox`용 2컬럼(`TYPECD`, `TYPENM`) 더블클릭 선택 팝업 | `FilterRow` 주석 처리되어 긴 목록 검색 불가, `popup.d.ts` 타입 오류 |
| `PopupLang.tsx` | `/api/POPUP_LANGUAGE`·`/api/POPUP_PUT_LANGUAGE` 기반 다국어 일괄 편집 그리드 | `loading` 불리언 반전 패턴, `keyExpr` 미지정 의존 |
| `PopupExcel.tsx` | 엑셀 템플릿 다운로드 → 업로드(`/api/EXCEL_UPLOAD`) → 검증(`excelCheckUrl`) → 저장(`excelSaveUrl`) 4단계 일괄 업로드 모달 | **런타임 크래시**: `SXDataGrid`에 `ref={grid1}` 전달 후 `grid1.current.instance()` 호출(`forwardRef` 부재). 검증 후 그리드 수정 시 `whenCheck` 미초기화(미검증 저장 허용), 파일 선택 취소 시 로드 버튼 활성화 |

---

## 5. 업무 화면 모듈 상세 분석

### 5.1 인증 및 소셜 로그인 (`Login`, `OAuth`)

| 경로 | API | 핵심 기능 및 발견된 문제점 |
|---|---|---|
| `src/app/Login/page.tsx` | `ZMSERVICE_LANGUAGE`, `ZMSERVICE_LOGIN` | ID/PW 로그인, 언어 선택, `localStorage` 아이디 저장, Azure/Google/Naver 소셜 로그인 버튼.<br/>• **보안/배포 이슈**: Google/Naver `client_id` 및 `redirect_uri=http://localhost:3000/OAuth/...` 하드코딩, Naver `state=STATE_STRING` 고정(CSRF 취약), Google `state` 미사용.<br/>• **기능 버그**: Azure 버튼 `onClick` 미연결; 언어 폴백 시 `setSelectedLang('EN')` 문자열 할당(객체 `{TYPECD, TYPENM}` 기대하므로 크래시/오동작 유발). |
| `src/app/OAuth/GoogleAuth/page.tsx` | `GOOGLE_OAUTH_LOGIN` (`{ A_CODE }`) | URL `code` 파라미터를 백엔드 전달 후 `authStore` 갱신 및 `/` 이동.<br/>• **버그**: `useEffect` 의존성 배열 누락으로 매 렌더 재실행 위험, `catch` 블록 주석 처리로 오류 시 영구 빈 화면, `?error=` 및 `state` 미검증. |
| `src/app/OAuth/NaverAuth/page.tsx` | `NAVER_OAUTH_LOGIN` (`{ A_CODE }`) | Naver 인가 코드 교환 후 `/` 이동.<br/>• **버그/보안**: 동일한 `useEffect` 의존성 배열 누락, `state` 미검증, `console.log`로 인가 코드 콘솔 출력, 오류 시 빈 화면 방치. |

### 5.2 메인 대시보드 및 위젯 아키텍처 (`src/app/(Menu)/MAIN`)
- **`MAIN/page.tsx`**: `react-grid-layout`(`Responsive` + `WidthProvider`, 12/10/6/2컬럼 브레이크포인트) 기반 드래그/리사이즈 대시보드.
  - 조회: `POST /api/ZMSERVICE_DASHBOARD` / 저장: `POST /api/ZMSERVICE_PUT_DASHBOARD` (`JSON_DATA`).
  - **주요 버그**: `addDashBoard`가 `layouts` 상태를 직접 변이(in-place push)하며, 초기 레이아웃이 빈 객체 `{}`인 신규 사용자는 위젯 추가가 동작하지 않음. `onBreakpointChange` 미연결로 항상 `layouts['lg']`만 렌더링. 저장 시 `MIN_W/MAX_W/MIN_H/MAX_H`를 모두 `0`으로 덮어씀.
- **`QuickMenu/page.tsx`**: 우측 하단 플로팅 확장 버튼(편집/추가/저장/취소).
- **`WidgetPopup/page.tsx`**: 위젯 선택 모달(5열 타일). **치명적 버그(L26)**: 선택 해제 시 `prevKeys.filter(key => key != key)` 변수 섀도잉으로 인해 1개 해제 시 **전체 선택이 초기화됨**.
- **위젯 7종 (`MAIN/Widget/`)**:
  - `ExampleChart1` (근태), `ExampleChart2` (게시판), `ExampleChart3` (차트), `ExampleChart6` (캘린더): 정적 플레이스홀더 이미지(`/image/main/img*.png`).
  - `ExampleChart4`: **하드코딩 더미 프로필 카드** (`홍길동 사원`, `경영기획팀`, 메일 `19`건).
  - `ExampleChart5` (`HOME_COMMUNITY`): 실제 API 연동(`POST /api/ZMSERVICE_HOME_COMU01`), 전체/공지/게시판 탭 필터링 및 더블클릭 시 `NoticeDetail` 팝업 오픈(`ZM7110_UPD01`로 조회수 증가). *(버그: `useFormInfo` `type_list`에 `'POST_DIV'` 누락)*
  - `ExampleChart7` (`HOME_LOGIN_LOG`): 최근 로그인 이력 목록(`POST /api/ZMSERVICE_HEOME_LOGIN_INFO01` — 백엔드 엔드포인트명 오타 `HEOME` 주의).

### 5.3 `(CD)` 기준정보 모듈 (17개 화면 / 35개 파일)

> `CD2230`은 존재하지 않습니다. 대부분 `Search + Single Grid + CRUD Popup` 패턴이며, `CD2120`~`CD2150`은 Master-Detail 구조입니다.

| 화면코드 | 업무명 | 파일 구성 | 패턴 | 주요 API | 비고 / 발견된 주요 이슈 |
|---|---|---|---|---|---|
| **CD1100** | 부서정보 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | `Detail`에서 `DEPT_NM` 검증이 `DEPT_CD != null` 참조(오타), `colSpan={3}` 레이아웃 불일치 |
| **CD2100** | 라인정보 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | `SXSearchBox`(`WARCD`) 2개 연동, 수정 시 `LINE_NM`/`MAT_STK`/`PROD_STK` 잠금 |
| **CD2110** | 거래처정보 | `page`, `Detail`, `Detail_flex`(미사용) | Grid+2단 Wide Popup | `SEL01`, `UPD01`, `DEL01` | **CRITICAL**: `Detail.tsx`/`Detail_flex.tsx`에서 `menuExInfo`를 props 구조분해 없이 사용하여 `ReferenceError` 발생. `Detail_flex.tsx` 데드코드 |
| **CD2120** | 비가동정보 | `page`, `InputForm` | Splitter (Master+Form+SubGrid) | `SEL01/02`, `UPD01/02`, `DEL01` | `BTN_DOWNLOAD`→`PERM_NEW_YN` 체크, `BTN_SAVE`→`PERM_SER_YN` 체크, `UPD02` 액션명 `BTN_DELETE` 오기, `NW_RSN_NM` 검증 오타 |
| **CD2130** | 불량코드정보 | `page`, `InputForm` | Splitter (Master+Form+SubGrid) | `SEL01/02`, `UPD01/02`, `DEL01` | `CD2120`과 동일한 권한/액션명 복사 버그 |
| **CD2140** | 창고코드정보 | `page`, `InputForm` | Search+Splitter+SubGrid | `SEL01/02`, `UPD01/02`, `DEL01` | **필터 미전달**: 검색 영역 `BIZCD`를 `SEL01`에 전달하지 않고 `{}` 전송. `CD2120` 권한 버그 동일 |
| **CD2150** | 설비정보 | `page`, `Detail` | 1:2 MultiGrid + Image Popup | `SEL01~03`, `UPD01~03`, `DEL01` | `SXImageViewer` 사용, 3개 그리드 멀티 엑셀. `Detail` 헤더 주석 오기(`창고코드정보`), `BTN_DOWNLOAD` 권한 버그, `EQP_CD`/`EQP_NM` null 검증 무효 |
| **CD2210** | 제품P/NO관리 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | `PROD_DIV: 'A'` 고정, `type_list` 중복(`VIN_CD`) 및 비코드 필드 포함 |
| **CD2220** | 자재P/NO관리 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | `PROD_DIV: 'M'` 고정, `type_list`에 `'MATERIAL'` 누락, 4열 테이블 마지막 행 6개 `<td>` 오류 |
| **CD2240** | 고객P/NO관리 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | 팝업 내 삭제 숨김(그리드 행 삭제만), 2열 테이블 `colSpan={3}` |
| **CD2250** | ALC 품번관리 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | **버그**: `PLANT_DIV` `SXSelectBox`에 `dataSource` 누락, `conditionData.BIZCD` 미정의로 `undefined` 참조 |
| **CD2260** | 자재단가정보 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | UI `APP_DATE` → API `STA_DATE` 매핑, 비교적 깔끔한 구현 |
| **CD2270** | 제품단가정보 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | `CD2260`의 판매 단가 버전(`SALE_TYPE`) |
| **CD2280** | 사급단가정보 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | **코드키 불일치**: `page`는 `RESALE_DIV` 요청, `Detail`은 `typeInfo["RESALE_TYPE"]` 바인딩 |
| **CD2290** | 생산 품목정보 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | **CRITICAL**: `PRE_WORK_TIME`이 `SXTextBox`와 `SXCheckBox`로 중복 렌더링되고 `LAST_LINE_YN` 필드 누락 |
| **CD2300** | 라인별작업자 | `page`, **`Deatil.tsx`** | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | **파일명 오타(`Deatil.tsx`)**, **CRITICAL**: `EMP_NO` `SXSearchBox`의 `value1`에 `tableData1.LINE_CD` 바인딩 |
| **CD2310** | 구매품목정보 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | `VENDCD`/`PARTNO`/`WARCD` 검색 팝업 4종 연동 |

### 5.4 `(HA)` 인사·근태 모듈 (12개 화면 / 23개 파일)

| 화면코드 | 업무명 | 파일 구성 | 패턴 | 주요 API | 비고 / 발견된 주요 이슈 |
|---|---|---|---|---|---|
| **HA1100** | 인사정보 등록 | `page`, `Detail` | Grid+2단 Popup (이미지/파일) | `SEL01`, `UPD01`, `DEL01` | `SXImageViewer`(사진) + `SXFileUploader`(첨부파일), 17개 코드 콤보, `ON_WORK_CD: 'J01'` 기본값 |
| **HA1110** | 인사정보현황조회 | `page` | Read-Only Grid | `SEL01` | `hideButton` 오타(`'DELETE'`), 열리지 않는 빈 `<SXPopup>` 데드코드 |
| **HA1120** | 급여정보등록 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | `SXRadioGroup`(`TAX_APP_YN`), 4대보험/수당 체크박스 7종 |
| **HA1130** | 퇴사자 조회 | `page` | Read-Only Grid | `SEL01` | `BIZCD` 관리자 잠금 미적용 |
| **HA1140** | 증명서 신청등록 | `page`, `Detail` | DateRange+Grid+Popup | `SEL01`, `UPD01`, `DEL01` | 사원 선택 시 부서/직책/직위/주소/경력/담당업무 7개 필드 자동 채움. `CARRER_*` 철자 오타 |
| **HA1150** | 개인정보등록 | `page`, `Tab/Tab1`(어학), `Tab/Tab2`(상벌) | Splitter+Tabbed SubGrids | `SEL01/02`, `UPD03/04` | `SXTabPanel`로 어학/상벌 배치 편집. **버그**: 저장 후 서브그리드 재조회 없음, 사원 미선택 시 저장 크래시, 탭 제목 하드코딩 |
| **HA1160** | 증명서 발급현황 | `page` | Read-Only Grid | `SEL01`, (`DEL01`) | `onRowDblClick`이 `showDetail1(true)` 호출하나 실제 팝업 컴포넌트 부재 |
| **HA1170** | 증명서 발급 | `page`, `Detail` | Grid+Popup+PDF 출력 | `SEL01`, `UPD01`, **`HA1170Report`** | `postApiBufferResult`로 PDF Blob 새 창 출력(`URL.revokeObjectURL` 미호출), `type_list` 일부 누락 |
| **HA1180** | 안전피복관리 | `page`, `Detail` | DateRange+Grid+Popup | `SEL01`, `UPD01`, `DEL01` | 용어키 오타 `glossary("PAT_DATE")`, 신규 시 `BIZCD: null` 필터 버그, `A_` 접두사 혼용 |
| **HA1190** | 결근휴가원등록 | `page`, `Detail`, `Detail2`(일괄등록) | Grid+Dual Popup | `SEL01/02`, `UPD01/02`, `DEL01` | **CRITICAL**: `BTN_REGISTER` 권한 조건 반전(`PERM_UP_YN === 'Y'`일 때 차단!), `Detail2` 날짜 변경이 `UPD02`에 미반영, `BIZCD` 미전달 |
| **HA1200** | 출퇴근관리 (주석: 개인별휴가사용현황) | `page`, `Detail` | Grid+Popup (시간입력) | `SEL01`, `UPD01`, `DEL01` | **CRITICAL**: 검색 시 `DEPTCD: ""` 하드코딩; `"시간입력"` 버튼이 `"HH:mm"` 문자열 세팅(`fn_timeToDBFormat`은 `Date` 기대); `page`/`Detail` 화면명 불일치 |
| **HA1210** | 연간 근태/연차 관리 (주석: 비가동정보) | `page` | Splitter+SubGrid (**미완성**) | `SEL01/02`, `UPD01/02`, `DEL01` | **미완성 복사본**: `CD2120` 복사 후 `InputForm` 누락(빈 `div`), `UPD02`에 `NW_RSN_CD` 잔존, `glossary(" BIZ_PLACE_CD")` 선행 공백, `BIZ_PLACE_CD` 미전달 |

### 5.5 `(ZM)` 시스템 관리 모듈 (25개 화면 / 47개 파일)

> **공통 심각 버그**: `InputForm` 기반 13개 화면(`ZM1110`, `ZM2110`, `ZM2120`, `ZM3100`, `ZM3110`, `ZM3170`, `ZM4110`, `ZM4120`, `ZM4130`, `ZM4140`, `ZM5110`, `ZM5120`, `ZM5140`) 모두 `BTN_SAVE`에서 `PERM_SAVE_YN` 대신 **`PERM_SER_YN === 'N'`**을 검사합니다.

| 화면코드 | 업무명 | 파일 구성 | 패턴 | 주요 API | 다국어 대상 테이블 / 주요 이슈 |
|---|---|---|---|---|---|
| **ZM1100** | 언어설정 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | 표준 기준 구현 (권한 체크 정상) |
| **ZM1110** | 시스템정보 | `page`, `InputForm` | Splitter+Form | `SEL01`, `UPD01`, `DEL01` | 다국어 `ZM0011`. `BTN_SAVE` 권한 버그, `handleRefresh` 미전달 |
| **ZM1120** | 시스템환경변수 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | `SYSCD`/`SECTION_DIV`/`ENV_KEY` 복합키 관리 |
| **ZM1190** | 라이선스정보 | `page` | Read-Only Grid | `SEL01` | 함수명 오기(`ZM1120`) |
| **ZM2110** | 법인정보 | `page`, `InputForm` | Splitter+Form | `SEL01`, `UPD01`, `DEL01` | 다국어 `ZM0021`. `BTN_SAVE` 권한 버그, `handleRefresh` 미전달 |
| **ZM2120** | 사업장정보 | `page`, `InputForm` | Search+Splitter+Form | `SEL01`, `UPD01`, `DEL01` | 다국어 `ZM0031`. `BTN_SAVE` 권한 버그, `onRefresh` 정상 전달 |
| **ZM3100** | 유형코드 분류 | `page`, `InputForm` | Splitter+Form | `SEL01`, `UPD01`, `DEL01` | 다국어 `ZM0411`. 함수명 `ZM1110` 오기, `BTN_SAVE` 권한 버그 |
| **ZM3110** | 유형코드 | `page`, `InputForm` | Splitter+4열 Form | `SEL01`, `UPD01`, `DEL01` | 다국어 `ZM0421`, 옵션값 10개(`OPTNUM/OPTSTR_VAL1~5`). 함수명 `ZM1110` 오기, `BTN_SAVE` 권한 버그 |
| **ZM3120** | 용어정보 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | 함수명 `ZM1100` 오기 |
| **ZM3130** | 메세지정보 | `page`, `Detail` | Grid+Popup | `SEL01`, `UPD01`, `DEL01` | `MSG_CON_YN`, `MSG_BTN_YN` 관리 |
| **ZM3170** | 트랜젝션코드 | `page`, `InputForm` | Splitter+Form | `SEL01`, `UPD01`, `DEL01` | 다국어 `ZM1011`. `BTN_SAVE` 권한 버그 |
| **ZM4110** | 메뉴정보 | `page`, `InputForm` | TreeList+Form+SubGrid | `SEL01/02`, `UPD01/02`, `DEL01` | `MENUID` 입력 시 `MENU_PATH` 자동 생성(`/({앞2자리})/{MENUID}`). `BTN_SAVE` 권한 버그, `UPD02` 액션명 `BTN_DELETE` 오기 |
| **ZM4120** | 그리드정보 | `page`, `InputForm` | Master+Form+SubGrid | `SEL01/02`, `UPD01/02`, `DEL01` | `SXDataGrid` 동적 메타데이터 편집. `BTN_SAVE` 권한 버그, `UPD02` 액션명 `BTN_DELETE` 오기 |
| **ZM4130** | 메뉴별 용어 매핑 | `page`, `InputForm`(미사용) | Search+2 Grids | `SEL01/02`, `UPD01`, `DEL01` | `InputForm` 미사용 데드코드, `grid2`에 `ref`와 `onInitialized` 충돌 |
| **ZM4140** | 메뉴별 메시지 매핑 | `page`, `InputForm`(미사용) | Search+2 Grids | `SEL01/02`, `UPD01`, `DEL01` | `InputForm` 주석 처리 데드코드 |
| **ZM5110** | 사용자정보 | `page`, `InputForm` | Master+Form+SubGrid+ExcelPopup | `SEL01/02`, `UPD01~03`, `DEL01`, `EXCEL_CHK01/UPD01` | `PopupExcel` 및 비밀번호 초기화(`BTN_PWDCLEAR`→`UPD02`) 보유. 두 버튼 모두 `PERM_SER_YN` 체크 버그 |
| **ZM5120** | ROLE정보 | `page`, `InputForm` | Splitter+Form | `SEL01`, `UPD01`, `DEL01` | `BTN_SAVE` 권한 버그 |
| **ZM5130** | ROLE별 권한정보 | `page` | TreeList+SubGrid | `SEL01/02`, `UPD01/02` | `onCellPrepared`에서 메뉴 `USE_*`가 `'Y'`가 아닌 `AUTH_*` 셀 동적 비활성화 처리 |
| **ZM5140** | 사용자 ROLE부여 | `page`, `InputForm` | Splitter+Form | `SEL01`, `UPD01`, `DEL01` | `BTN_SAVE` 권한 버그 |
| **ZM7110** | 공지사항 조회 | `page`, `Detail` | DateRange+Grid+Popup | `SEL01`, `UPD01`(조회수), `DEL01` | `POPUP_YN='Y'` 행 볼드 표시. **버그**: 조회 전용인데 `SXHtmlEditor`에 `read={"N"}` 전달(편집 가능 상태) |
| **ZM7120** | 공지사항 관리 | `page`, `Detail` | DateRange+Grid+Popup | `SEL01`, `UPD01`, `DEL01` | `SXFileUploader`+`SXHtmlEditor` CRUD. **버그**: `Detail` 내 `PERM_SAVE_YN`/`PERM_DEL_YN` 체크 누락, 미동작 `BTN_FULL` 버튼 잔존 |
| **ZM8110** | 액션로그 조회 | `page`, `Detail` | DateRange+Grid+Popup | `SEL01` | 최근 2일 기본 조회, 읽기 전용 상세 팝업 |
| **ZM8120** | 오류로그 조회 | `page`, `Detail`, **`page_bu.tsx`** | DateRange+Grid+Popup | `SEL01` | 팝업 타이틀 오타 `menuInfo[0].MENU_NM`(`MENUNM`이 맞음). **`page_bu.tsx` (558줄)**: 구버전 테스트 페이지(`ZD220`, `localhost:8086` 하드코딩) 잔존 — 삭제 필요 |
| **ZM8130** | 로그분석 | `page` | 4-Chart Analytics+PDF | `SEL01/02`, `SampleReport.do` | `SXBarChart`(일자별 로그인), `SXPieChart`(Top10 화면), `PolarChart`×2(일자별/시간대별 드릴다운). 중복 DOM `id="radarChart"`, 유효하지 않은 CSS `flexFlow: 'left'` |
| **ZM9110** | 환율정보 | `page` | Read-Only Grid | `SEL01` | 단순 조회 전용 그리드 |

### 5.6 전체 업무 화면 UI 패턴 분류 매트릭스 및 템플릿 시안

| UI 아키타입 | 해당 화면 | 개수 | 템플릿 시안 |
|---|---|---:|---|
| **1. Single Grid + Modal Detail Popup (`Detail.tsx`)** | `CD1100`, `CD2100`, `CD2110`, `CD2210`~`CD2310`, `HA1100`, `HA1120`, `HA1140`, `HA1170`(PDF), `HA1180`, `HA1190`(이중팝업), `HA1200`, `ZM1100`, `ZM1120`, `ZM3120`, `ZM3130`, `ZM7110`, `ZM7120`, `ZM8110`, `ZM8120` | 28 | [template_01_grid_modal_popup.jpg](./docs/templates/template_01_grid_modal_popup.jpg) |
| **2. Split View: Grid + Inline Form (`InputForm.tsx`)** | `ZM1110`, `ZM2110`, `ZM2120`, `ZM3100`, `ZM3110`, `ZM3170`, `ZM5120`, `ZM5140` | 8 | [template_02_split_inline_form.jpg](./docs/templates/template_02_split_inline_form.jpg) |
| **3. Master-Detail (Splitter/Tree + SubGrid Batch Edit)** | `CD2120`, `CD2130`, `CD2140`, `CD2150`(3그리드+팝업), `HA1210`(미완성), `ZM4110`, `ZM4120`, `ZM4130`, `ZM4140`, `ZM5110`(+Excel), `ZM5130` | 11 | [template_03_master_detail_batch.jpg](./docs/templates/template_03_master_detail_batch.jpg) |
| **4. Master-Detail + Tabbed SubGrids (`SXTabPanel`)** | `HA1150` (`Tab1` 어학, `Tab2` 상벌) | 1 | [template_04_tabbed_subgrid.jpg](./docs/templates/template_04_tabbed_subgrid.jpg) |
| **5. Read-Only Grid (조회 전용)** | `HA1110`, `HA1130`, `HA1160`, `ZM1190`, `ZM9110` | 5 | [template_05_readonly_inquiry.jpg](./docs/templates/template_05_readonly_inquiry.jpg) |
| **6. 메인 대시보드 (`react-grid-layout`)** | `MAIN` (`QuickMenu`, `WidgetPopup`, `ExampleChart1~7`) | 1 | [template_06_main_dashboard.jpg](./docs/templates/template_06_main_dashboard.jpg) |
| **7. 분석 차트 대시보드 (4-Chart Analytics)** | `ZM8130` (`SXBarChart`, `SXPieChart`, `PolarChart`×2) | 1 | [template_07_analytics_charts.jpg](./docs/templates/template_07_analytics_charts.jpg) |

#### 템플릿별 화면 시안 미리보기

##### 템플릿 1: 단일 그리드 + 모달 상세 팝업 (대표: `CD1100 부서정보`)
![템플릿 1: 단일 그리드 + 모달 상세 팝업](./docs/templates/template_01_grid_modal_popup.jpg)

##### 템플릿 2: 좌우 분할 그리드 + 인라인 입력 폼 (대표: `ZM2110 법인정보`)
![템플릿 2: 좌우 분할 그리드 + 인라인 입력 폼](./docs/templates/template_02_split_inline_form.jpg)

##### 템플릿 3: 마스터-디테일 분할 + 배치 편집 서브그리드 (대표: `ZM4110 메뉴정보`)
![템플릿 3: 마스터-디테일 분할 + 배치 편집 서브그리드](./docs/templates/template_03_master_detail_batch.jpg)

##### 템플릿 4: 마스터-디테일 + 탭형 서브그리드 (대표: `HA1150 개인정보등록`)
![템플릿 4: 마스터-디테일 + 탭형 서브그리드](./docs/templates/template_04_tabbed_subgrid.jpg)

##### 템플릿 5: 조회 전용 그리드 (대표: `HA1110 인사정보현황조회`)
![템플릿 5: 조회 전용 그리드](./docs/templates/template_05_readonly_inquiry.jpg)

##### 템플릿 6: 메인 대시보드 (`MAIN` — `react-grid-layout` + `QuickMenu`)
![템플릿 6: 메인 대시보드](./docs/templates/template_06_main_dashboard.jpg)

##### 템플릿 7: 분석 차트 대시보드 (대표: `ZM8130 로그분석`)
![템플릿 7: 분석 차트 대시보드](./docs/templates/template_07_analytics_charts.jpg)

---

## 6. 백엔드 API 인터페이스 규격 및 엔드포인트 맵

### 6.1 요청/응답 규약
- **요청 형식**: `POST /api/{ENDPOINT}` (JSON Body에 공통 파라미터 `P_*` + 비즈니스 파라미터 `A_*` 자동 병합).
- **배치 저장 규약**: 그리드 `onSaving`에서 `e.cancel = true` 후 변경 건을 `{ ...row, TRANTYPE: 'INSERT' | 'UPDATE' | 'REMOVE' }` 배열로 변환하여 `{ JSON_DATA: JSON.stringify(arr) }` 형태로 전송.
- **표준 응답 형식**:
  ```json
  {
    "ErrorCode": 0,          // 0: 성공, 401: 세션 만료(자동 로그아웃), 그 외: 오류
    "ErrorMsg": "MSG_CODE",  // 다국어 MESSAGE 코드 또는 원문 에러 메시지
    "outds1": [ ... ],       // 메인 데이터셋 (다중 데이터셋 시 outds2 ~ outds8)
  }
  ```

### 6.2 공통 서비스 API 엔드포인트

| 카테고리 | 엔드포인트 | 용도 |
|---|---|---|
| **인증/세션** | `ZMSERVICE_LOGIN`, `ZMSERVICE_LOGOUT`, `GOOGLE_OAUTH_LOGIN`, `NAVER_OAUTH_LOGIN`, `ZMSERVICE_PUT_PROFILE` | 로그인, 로그아웃, OAuth 코드 교환, 비밀번호 변경 |
| **프레임워크 메타** | `ZMSERVICE_LAYOUTINFO`, `ZMSERVICE_MENULIST`, `ZMSERVICE_MENUINFO`, `ZMSERVICE_GRIDINFO`, `ZMSERVICE_TYPEINFO`, `ZMSERVICE_GLOSSARY`, `ZMSERVICE_MESSAGE`, `ZMSERVICE_LANGUAGE` | 초기 레이아웃, 메뉴 트리, 화면 통합 메타(`outds1~8`), 다국어·공통코드 |
| **대시보드/즐겨찾기** | `ZMSERVICE_DASHBOARD`, `ZMSERVICE_PUT_DASHBOARD`, `ZMSERVICE_FAVMENULIST`, `ZMSERVICE_PUT_FAVMENULIST`, `ZMSERVICE_HOME_COMU01`, `ZMSERVICE_HEOME_LOGIN_INFO01` | 대시보드 레이아웃·위젯 데이터, 즐겨찾기 관리 |
| **공통 팝업** | `POPUP_TYPE_{CODE}`, `POPUP_LANGUAGE`, `POPUP_PUT_LANGUAGE`, `EXCEL_UPLOAD` | 코드 검색 팝업, 다국어 편집, 엑셀 파싱 |
| **파일/미디어/지도** | `FILE_UPLOAD`, `FILE_UPLOAD_FM`, `FILE_UPLOAD_EDITOR.do`, `GET_FILE_INFO_LIST`, `GET_FILE_CATEGORY`, `UPDATE_FILE_CATEGORY`, `UPDATE_FILE_INFO`, `getGoogleMapApiKey` | 파일 업/다운로드, 파일매니저, 에디터 이미지, 구글맵 API 키 |
| **AI / 리포트** | `OLLAMA_CHAT`, `OLLAMA_CHAT_STREAM`, `HA1170Report`, `SampleReport.do` | Ollama 동기/SSE 스트리밍 챗봇, PDF 리포트 |
| **업무 CRUD 패턴** | `{MENUID}_SEL01~03`, `{MENUID}_UPD01~04`, `{MENUID}_DEL01`, `{MENUID}_EXCEL_CHK01`, `{MENUID}_EXCEL_UPD01` | 54개 업무 화면의 표준 RPC 엔드포인트 |

---

## 7. 발견된 주요 버그, 보안 이슈 및 개선 로드맵

### 7.1 🔴 Critical — 즉시 수정 필요 (런타임 크래시·보안·권한 우회·데이터 오류)

| 영역 | 위치 | 문제 내용 | 권장 조치 |
|---|---|---|---|
| **권한 체크 오류 (광범위)** | `TitleArea.tsx` (L76~82), `ZM` 13개 화면, `CD2120`~`CD2150`, `HA1210`, `HA1190`(L125) | • `TitleArea`: 모든 버튼이 `PERM_SER_YN`으로 활성 여부 판정<br/>• `ZM` 13개 & `CD` 4개 화면: `BTN_SAVE`가 `PERM_SER_YN` 검사, `BTN_DOWNLOAD`가 `PERM_NEW_YN` 검사<br/>• `HA1190`: `BTN_REGISTER`가 `PERM_UP_YN === 'Y'`일 때 **반대로 차단** | 각 액션(`NEW`, `SAVE`, `DEL`, `DOWN`, `UP`, `PRT`, `PROC`)에 맞는 `PERM_*_YN` 매핑으로 일괄 수정 및 백엔드 권한 검증 필수 확인 |
| **런타임 크래시** | `CD2110/Detail.tsx`, `PopupExcel.tsx` & `SXDataGrid.tsx` | • `CD2110/Detail.tsx`: `menuExInfo` 미구조분해 참조 (`ReferenceError`)<br/>• `PopupExcel`: `forwardRef` 없는 `SXDataGrid`에 `ref` 전달 후 `grid1.current.instance()` 호출 시 크래시 | `Detail.tsx`에 `menuExInfo` 구조분해 추가; `SXDataGrid`에 `React.forwardRef` 적용 |
| **보안 / XSS / OAuth** | `SXHtmlEditor.tsx`, `Login/page.tsx`, `OAuth/*/page.tsx` | • `SXHtmlEditor` 커스텀 `Video` Blot이 사용자 입력 URL을 검증 없이 `<iframe src>` 삽입(XSS 위험)<br/>• OAuth `client_id` 및 `localhost:3000` 하드코딩, Naver `state="STATE_STRING"` 고정·미검증(CSRF 취약), 인가 코드 `console.log` 노출<br/>• `postFormDataApi`/`postApiBufferResult`에 `credentials: 'include'` 및 401 처리 누락 | YouTube/허용 도메인 화이트리스트 검증; OAuth 설정 환경변수화 + 동적 랜덤 `state` 검증 + `useEffect` 의존성 고정; `api.ts` 4개 함수의 인증/오류 처리 통합 |
| **파일·이미지 상태/삭제 오류** | `SXFileUploader.tsx`, `SXImageViewer.tsx`, `SXFileManager.tsx` | • `SXFileUploader`/`SXImageViewer`: `useEffect` 의존성이 `[selectedFiles]`로 잘못 설정되어 업로드/삭제가 되돌아가거나 외부 `value` 미반영<br/>• `SXFileManager`: 파일 삭제 시 `A_JOB: 'MOVE'` 전송, 다운로드 시 DOM 이중 제거 크래시, `A_CORCD: '1000'` 하드코딩 | `useEffect` 의존성을 `[value]`로 수정, 0바이트/선행콤마 방어; `SXFileManager` `A_JOB: 'DELETE'` 수정 및 이중 `remove` 제거 |
| **업무 데이터 바인딩 버그** | `CD2290/Detail`, `CD2300/Deatil`, `HA1200`, `CD2140`, `HA1210` | • `CD2290`: `PRE_WORK_TIME` 중복 렌더링 & `LAST_LINE_YN` 누락<br/>• `CD2300`: `EMP_NO` 검색박스가 `LINE_CD` 바인딩 + 파일명 오타 `Deatil.tsx`<br/>• `HA1200`: 검색 시 `DEPTCD: ""` 하드코딩, 시간입력 버튼 타입 불일치(`string` vs `Date`)<br/>• `CD2140`: `BIZCD` 필터 미전달<br/>• `HA1210`: `CD2120` 복사 미완성(`NW_RSN_CD` 전송, 빈 폼 저장) | 화면별 바인딩/파라미터 교정 및 `HA1210` 완성 또는 메뉴 비활성화 |

### 7.2 🟠 High — 기능 오동작 및 UX 결함

1. **JSX 및 DevExtreme 렌더링 오류**:
   - `SXDataGrid.tsx` (L579), `SXTreeList.tsx` (L523): `<DataGrid>`/`<TreeList>` 내부 리터럴 텍스트 `columns= {columns}` 제거.
   - `SXTreeList.tsx` (L393): 삭제 컬럼을 재귀 `renderColumn` 밖으로 이동, `autoExpandAll`/`expandedRowKeys` 충돌 해소.
   - `SXCombinChart.tsx`: `<ValueAxis>` 내부 `<ConstantLine>`의 `<div>` 래퍼 제거.
   - `SXSearchBox.tsx`: 브라우저 번들에 포함된 Node.js `import { json } from 'stream/consumers'` 제거 및 팝업 오픈 시 지연 조회로 전환.
2. **대시보드 및 위젯 결함 (`MAIN`)**:
   - `WidgetPopup.tsx` (L26): `prevKeys.filter(key => key != key)` 변수 섀도잉 수정.
   - `MAIN/page.tsx`: `addDashBoard` 불변성 준수 및 빈 레이아웃(`{}`) 초기 추가 지원, `onBreakpointChange` 연동, 저장 시 `MIN/MAX` 0 초기화 방지.
   - `ExampleChart5.tsx`: `useFormInfo` `type_list`에 `'POST_DIV'` 추가.
3. **개별 화면 기능 누락**:
   - `CD2250/Detail.tsx`: `PLANT_DIV` `SXSelectBox` `dataSource` 누락 및 `conditionData.BIZCD` 미정의.
   - `CD2280/Detail.tsx`: `RESALE_DIV` vs `RESALE_TYPE` 코드키 불일치.
   - `HA1150/Tab1,Tab2`: 배치 저장 후 서브그리드 재조회 콜백 연결 및 사원 미선택 시 저장 방지.
   - `HA1190/Detail2`: 변경된 `ATN_QUITT_DATE`를 `UPD02`에 반영.
   - `ZM7110/Detail`: 조회 전용 화면에서 `SXHtmlEditor` `read={"Y"}`로 수정.
   - `Login/page.tsx`: 언어 폴백 `setSelectedLang('EN')` 객체 형태로 수정, Azure 버튼 핸들러 구현 또는 제거.

### 7.3 🟡 Medium / Low — 타입 안정성·성능·유지보수성 개선

1. **TypeScript 엄격화 및 `.d.ts` 복구**:
   - `src/components/**/*.d.ts` 및 `src/types/popup.d.ts`의 누락된 DevExtreme `*Types` import, 잘못된 콜백 시그니처, 깨진 `./BarChartType` 참조를 일괄 수정하고 점진적으로 `tsconfig.json`의 `strict` 옵션을 활성화.
   - `useState<Record<string, any>>([])`와 같은 잘못된 초기값 타입(`[]` → `{}`) 및 `useFormInfo`의 `loading` 명명(`isLoaded`) 개선.
2. **렌더링 성능 최적화**:
   - `SXDataGrid`/`SXTreeList`의 `dataSource` 대문자 변환 로직을 `useMemo`로 감싸 불필요한 그리드 리셋 방지.
   - `InputForm` 부모 화면의 `handleChildData`를 `useCallback`으로 메모이제이션하여 `useEffect` 연쇄 실행 방지.
   - `SXNumberBox` `format`, `SXMonthBox`/`SXYearBox` `calendarOptions`, `SXScheduler` `currentDate`/`views` 메모이제이션.
3. **데드코드·하드코딩·오타 정리**:
   - 백업/미사용 파일 제거: `ZM8120/page_bu.tsx`, `CD2110/Detail_flex.tsx`, `ZM4130/InputForm.tsx`, `ZM4140/InputForm.tsx`.
   - 프로덕션 설정 점검: `.env.production`의 `localhost:8086`, `i18n.ts`의 `debug: true`, `next.config.ts`의 `reactStrictMode: false`.
   - 상대 이미지 경로 통일: 선행 `/` 누락된 `image/...` 경로(`TitleArea`, `SXPopup`, `TabList`, `TabItem`, `Login`)를 `/image/...`로 통일.
   - 미수출 배럴 정리: `src/components/index.ts` (`SXCombinChart`, `SXLineChart`, `SXErrorBoundary`, `SXPageNotFound`) 및 `src/app/Common/index.ts` (`WidgetWrapper`).
   - 미구현 더미 모듈 정리: `Alarm.tsx`, `ExampleChart1~4/6` 실제 API 연동 또는 명시적 비활성화.
