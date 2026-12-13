# NextPublicApi 빌드 환경 및 빌드·Publish 가이드

> **대상 프로젝트**: `NextPublicApi` (`next_dev_template` / SoltXUI Web Framework)  
> **작성 기준일**: 2026-12-12  
> **기준 환경 확인값**: Node.js `v22.18.0` / npm `10.9.3` / Windows (PowerShell)

---

## 1. 빌드 환경 (Build Environment)

### 1.1 필수 소프트웨어 및 런타임 사양

| 항목 | 권장 / 현재 버전 | 비고 |
|---|---|---|
| **Node.js** | **22.x LTS** (현재 확인: `v22.18.0`, 최소 `>= 18.18`) | `@types/node: ^22.13.1` 기준, 22 LTS 권장 |
| **패키지 매니저** | **npm 10.x** (현재 확인: `10.9.3`) | `package-lock.json` 기준 (`npm ci` 사용 권장) |
| **Next.js** | `15.3.2` | App Router, Node.js 서버 실행 기반 |
| **React / React DOM** | `19.0.0` | 클라이언트 중심 MDI 아키텍처 |
| **TypeScript** | `^5` | `tsconfig.json`에서 `"strict": false` 설정 |
| **UI / Styling** | `devextreme` `25.1.3`, `sass` `^1.89.2`, `sharp` `^0.33.0` | `sharp`는 Next.js 프로덕션 이미지 최적화용 네이티브 바이너리 포함 |
| **백엔드 연동 서버** | Spring Boot API 서버 (기본 포트 `8086`) | 프론트엔드 `/api/*`, `/imageFile/*` 프록시 대상 |

### 1.2 핵심 빌드·설정 파일 구조

| 파일 | 역할 및 현재 주요 설정 |
|---|---|
| `package.json` | 스크립트: `dev` (`next dev`), `build` (`next build`), `start` (`next start`), `lint` (`next lint`) |
| `next.config.ts` | `reactStrictMode: false`, `images.remotePatterns` (`localhost:8086`), `rewrites` (`/api/*`, `/imageFile/*` → `http://localhost:8086/*`), `redirects` (`/404` → `/`) |
| `tsconfig.json` | `target: ES2017`, `strict: false`, `noEmit: true`, 경로 별칭 `@/*` → `./src/*` |
| `.eslintrc.json` | `extends: "next/core-web-vitals"` |
| `.env.development` | 개발 모드(`npm run dev`) 환경 변수 |
| `.env.production` | 프로덕션 빌드·실행(`npm run build` / `npm run start`) 환경 변수 |
| `.vscode/launch.json` | VS Code Chrome 디버거 (`http://localhost:3000`) |

### 1.3 환경 변수 명세 및 소스 내 사용처

> **중요**: `NEXT_PUBLIC_` 접두사가 붙은 변수는 **`npm run build` 시점에 클라이언트 JS 번들에 정적으로 치환(인라이닝)** 됩니다. 운영 서버에서 값만 바꿔도 재빌드하지 않으면 브라우저 번들에는 반영되지 않습니다.

| 변수명 | 개발(`.env.development`) | 운영(`.env.production`) | 코드 내 사용 위치 |
|---|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8086` | `https://localhost:8086` *(수정 필요)* | `SXFileUploader.tsx`, `SXImageViewer.tsx`, `SXHtmlEditor.tsx` (파일 다운로드·이미지 미리보기 절대 URL 조합) |
| `NEXT_PUBLIC_API_SYSTEM_CODE` | `MES` | `MES` | `src/utils/Helper/api.ts` (`P_SYSCD`), `ZM4110`/`ZM4130`/`ZM4140`, `SXFileUploader`, `SXImageViewer` |
| `NEXT_PUBLIC_API_MODE_ENV` | `development` | `production` | `src/app/layout.tsx` (`(개발모드)` 타이틀 표시), `SXErrorBoundary.tsx` (스택 트레이스 노출 여부) |

---

## 2. Publish 전 필수 점검 및 수정 체크리스트

현재 코드베이스에는 **로컬 개발(`localhost`) 기준 설정이 그대로 남아 있는 구간**이 있어, 스테이징/운영 배포 전 반드시 아래 항목을 점검·수정해야 합니다.

| 우선순위 | 대상 파일 | 현재 상태 (문제점) | 운영 배포 전 조치 사항 |
|---|---|---|---|
| **필수 1** | `next.config.ts` | `rewrites()`와 `images.remotePatterns`에 `http://localhost:8086` 하드코딩 | 운영 백엔드 주소로 변경 또는 서버 전용 환경변수(`process.env.BACKEND_API_URL`) 기반으로 분기 |
| **필수 2** | `.env.production` | `NEXT_PUBLIC_API_BASE_URL="https://localhost:8086"` | 실제 운영 도메인/API URL(예: `https://api.company.com`)로 변경 후 빌드 |
| **필수 3** | `src/app/Login/page.tsx` (L158, L162) | Google/Naver OAuth `redirect_uri`가 `http://localhost:3000/OAuth/...`로 하드코딩, `client_id` 직기재 | 운영 도메인(`window.location.origin`) 및 환경변수로 분리, 각 OAuth 콘솔에 운영 Callback URL 등록 |
| **권장 4** | `src/utils/Helper/i18n.ts` (L22) | `debug: true` 고정 | `process.env.NEXT_PUBLIC_API_MODE_ENV === 'development'` 조건으로 분기 (콘솔 로그 과다 출력 방지) |
| **권장 5** | `src/app/(Menu)/(ZM)/ZM8120/page_bu.tsx` | 미사용 테스트 백업 파일 내 `http://localhost:8086` 잔존 | 불필요한 백업 파일 삭제 |
| **권장 6** | `src/components/SearchBox/SXSearchBox.tsx` | 브라우저 컴포넌트에 미사용 Node 모듈 `import { json } from 'stream/consumers'` 포함 | 미사용 import 제거 (웹팩/빌드 번들 오류 예방) |
| **권장 7** | `next.config.ts` | `reactStrictMode: false` | 운영 품질 검증 시 활성화 검토 |

### `next.config.ts` 환경변수화 예시 (권장)

```ts
import type { NextConfig } from "next";

const backendUrl = process.env.BACKEND_API_URL || "http://localhost:8086";
const parsedBackend = new URL(backendUrl);

const nextConfig: NextConfig = {
  // Standalone 경량 배포 사용 시 주석 해제
  // output: "standalone",
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: parsedBackend.protocol.replace(":", "") as "http" | "https",
        hostname: parsedBackend.hostname,
        port: parsedBackend.port,
        pathname: "**",
      },
    ],
  },
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${backendUrl}/:path*` },
      { source: "/imageFile/:path*", destination: `${backendUrl}/imageFile/:path*` },
    ];
  },
  async redirects() {
    return [{ source: "/404", destination: "/", permanent: true }];
  },
};

export default nextConfig;
```

---

## 3. 로컬 개발 및 프로덕션 빌드 방법

### 3.1 의존성 설치

```powershell
# 권장: package-lock.json 기준 재현 가능한 클린 설치 (CI/배포 서버)
npm ci

# 최초 개발 환경 세팅 시
npm install
```

> **Windows / Linux 교차 배포 주의**: `sharp` 패키지는 OS·CPU 아키텍처별 네이티브 바이너리를 사용합니다. Windows에서 설치한 `node_modules`를 그대로 Linux 서버에 복사하면 실행 오류가 발생하므로, **타겟 OS와 동일한 환경(또는 Docker 컨테이너)에서 `npm ci` 및 `npm run build`를 수행**해야 합니다.

### 3.2 로컬 개발 실행 및 린트 검사

```powershell
# 개발 서버 실행 (기본 포트 3000, .env.development 로드)
npm run dev

# 다른 포트로 실행 시
npx next dev -p 3001

# ESLint 정적 검사
npm run lint
```

- 브라우저 접속: `http://localhost:3000`
- VS Code에서 `F5` 실행 시 `.vscode/launch.json`을 통해 Chrome 디버거가 `http://localhost:3000`에 연결됩니다.

### 3.3 프로덕션 빌드 (`npm run build`)

```powershell
# 1. 이전 빌드 캐시 정리 (선택, 권장)
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue

# 2. 프로덕션 빌드 실행 (.env.production 자동 로드)
npm run build
```

- **메모리 부족(`JavaScript heap out of memory`) 발생 시** (DevExtreme + 대형 SCSS + 55개 페이지 동시 번들링 환경):
  ```powershell
  # PowerShell (Windows)
  $env:NODE_OPTIONS="--max-old-space-size=4096"
  npm run build
  ```
  ```bash
  # Bash (Linux / macOS)
  NODE_OPTIONS="--max-old-space-size=4096" npm run build
  ```

### 3.4 빌드 산출물 구조 (`.next/`)

빌드가 완료되면 프로젝트 루트에 `.next/` 디렉토리가 생성됩니다.

```text
.next/
├── static/          # 해시된 JS 청크, CSS, 폰트 등 정적 에셋 (CDN/리버스프록시 캐싱 가능)
├── server/          # App Router 서버 번들 및 라우트 매니페스트
├── cache/           # 증분 빌드 캐시 (배포 시 제외 가능)
├── BUILD_ID         # 고유 빌드 식별자
└── routes-manifest.json
```

### 3.5 로컬 프로덕션 기동 테스트

```powershell
# 프로덕션 빌드 결과물 실행 (기본 3000 포트)
npm run start

# 포트 및 호스트 지정 실행
npx next start -H 0.0.0.0 -p 3000
```

---

## 4. Publish (배포) 방법

> **정적 Export(`output: 'export'`)를 사용하지 않는 이유**  
> 본 프로젝트는 `next.config.ts`의 서버 측 **`rewrites()`(`/api/*` → 백엔드 프록시)** 및 **`redirects()`** 기능을 사용하고 있습니다. Next.js 정적 HTML 내보내기(`output: 'export'`)는 `rewrites`/`redirects`를 지원하지 않으므로, **Node.js 서버 기반 Publish** 방식을 사용해야 합니다.

운영 인프라에 따라 아래 4가지 방식 중 적합한 방식을 선택합니다.

---

### 방식 A: 표준 Node.js 서버 + PM2 배포 (가장 간편)

운영 서버에 Node.js 22 LTS와 PM2를 설치해 무중단/자동 재시작 프로세스로 서비스하는 방식입니다.

#### 1) 배포 대상 파일 (운영 서버로 복사 또는 `git pull`)
- `package.json`, `package-lock.json`
- `next.config.ts`, `.env.production`
- `.next/` (타겟 OS에서 빌드 완료된 폴더 — `.next/cache` 제외 가능)
- `public/`

#### 2) 운영 서버 의존성 설치 및 PM2 설정 (`ecosystem.config.js`)

```js
// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: "next-public-api",
      script: "node_modules/next/dist/bin/next",
      args: "start -H 0.0.0.0 -p 3000",
      cwd: "/app/NextPublicApi", // Windows 예: "D:/deploy/NextPublicApi"
      instances: 2,              // CPU 코어 수에 맞게 조정 (단일 프로세스는 1)
      exec_mode: "cluster",      // Windows 환경에서는 "fork" 권장
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },
      max_memory_restart: "1G",
    },
  ],
};
```

#### 3) 기동 및 운영 명령

```bash
# 운영 의존성만 설치
npm ci --omit=dev

# PM2 최초 실행
pm2 start ecosystem.config.js

# 재배포(무중단 리로드)
pm2 reload next-public-api

# 상태·로그 확인 및 서버 재부팅 자동 시작 등록
pm2 status
pm2 logs next-public-api
pm2 save
```

---

### 방식 B: 경량 Standalone 패키징 배포 (폐쇄망·Windows/Linux 서버 최적)

`next.config.ts`에 `output: "standalone"`을 추가하면 Next.js가 실행에 필요한 최소 파일과 경량 `node_modules`만 `.next/standalone`에 자동 추출합니다. 전체 `node_modules`(수백 MB)를 배포 서버에 설치할 필요가 없습니다.

#### 1) `next.config.ts` 옵션 추가
```ts
const nextConfig: NextConfig = {
  output: "standalone",
  // ...기존 설정 유지
};
```

#### 2) 빌드 및 배포 패키지 조립 (PowerShell 예시)

```powershell
# 1. 클린 빌드
$env:NODE_OPTIONS="--max-old-space-size=4096"
npm ci
npm run build

# 2. publish 폴더 생성 및 필수 리소스 병합
$publishDir = ".\publish"
Remove-Item -Recurse -Force $publishDir -ErrorAction SilentlyContinue
New-Item -ItemType Directory -Force -Path $publishDir | Out-Null

# standalone 서버 복사
Copy-Item -Recurse -Force .\.next\standalone\* $publishDir
# 정적 에셋 및 public 폴더 복사 (standalone에 자동 포함되지 않으므로 필수)
New-Item -ItemType Directory -Force -Path "$publishDir\.next\static" | Out-Null
Copy-Item -Recurse -Force .\.next\static\* "$publishDir\.next\static"
Copy-Item -Recurse -Force .\public "$publishDir\public"

# 3. ZIP 아카이브 생성 (폐쇄망 반입용)
Compress-Archive -Path "$publishDir\*" -DestinationPath ".\NextPublicApi_publish.zip" -Force
```

#### 3) 운영 서버 실행

```powershell
# 압축 해제 후 Node.js만으로 즉시 기동 (npm install 불필요)
$env:PORT=3000
$env:HOSTNAME="0.0.0.0"
node server.js
```

> Windows 서버에서 백그라운드 서비스로 상시 구동하려면 **PM2(`pm2 start server.js`)** 또는 **NSSM(Non-Sucking Service Manager)**으로 Windows 서비스 등록을 권장합니다.

---

### 방식 C: Docker 컨테이너 Publish (클라우드 / 사내 컨테이너 환경)

`next.config.ts`에 `output: "standalone"`을 활성화한 뒤 멀티 스테이지 빌드로 경량 이미지를 생성합니다.

#### `Dockerfile`

```dockerfile
# 1. 의존성 설치 스테이지
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# 2. 빌드 스테이지
FROM node:22-alpine AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# 빌드 타임 환경변수 주입 (필요 시 --build-arg로 오버라이드)
ARG NEXT_PUBLIC_API_BASE_URL=https://api.example.com
ARG NEXT_PUBLIC_API_SYSTEM_CODE=MES
ARG NEXT_PUBLIC_API_MODE_ENV=production
ARG BACKEND_API_URL=http://backend:8086

ENV NEXT_PUBLIC_API_BASE_URL=$NEXT_PUBLIC_API_BASE_URL
ENV NEXT_PUBLIC_API_SYSTEM_CODE=$NEXT_PUBLIC_API_SYSTEM_CODE
ENV NEXT_PUBLIC_API_MODE_ENV=$NEXT_PUBLIC_API_MODE_ENV
ENV BACKEND_API_URL=$BACKEND_API_URL
ENV NODE_OPTIONS="--max-old-space-size=4096"

RUN npm run build

# 3. 프로덕션 실행 스테이지
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
```

#### 빌드 및 실행 명령

```bash
# 이미지 빌드
docker build \
  --build-arg NEXT_PUBLIC_API_BASE_URL=https://mes.company.com \
  --build-arg BACKEND_API_URL=http://10.0.0.20:8086 \
  -t next-public-api:1.0.0 .

# 컨테이너 실행
docker run -d \
  --name next-public-api \
  --restart unless-stopped \
  -p 3000:3000 \
  next-public-api:1.0.0
```

---

### 방식 D: 리버스 프록시 연동 (Nginx / Windows IIS)

운영 환경에서는 외부 80/443 포트를 **Nginx** 또는 **Windows IIS(ARR + URL Rewrite)**가 수신하고, 내부 `127.0.0.1:3000`(Next.js) 및 `127.0.0.1:8086`(Spring Boot)으로 라우팅하는 구성을 권장합니다.

#### Nginx 설정 예시

```nginx
server {
    listen 443 ssl http2;
    server_name mes.company.com;

    ssl_certificate     /etc/nginx/ssl/fullchain.pem;
    ssl_certificate_key /etc/nginx/ssl/privkey.pem;

    # 파일/엑셀/이미지 업로드 최대 크기
    client_max_body_size 50M;

    # 정적 Next.js 번들 장기 캐싱
    location /_next/static/ {
        proxy_pass http://127.0.0.1:3000;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Ollama 챗봇 SSE 스트리밍 (버퍼링 비활성화 필수!)
    location /api/OLLAMA_CHAT_STREAM {
        proxy_pass http://127.0.0.1:8086/OLLAMA_CHAT_STREAM;
        proxy_http_version 1.1;
        proxy_set_header Connection "";
        proxy_buffering off;
        proxy_cache off;
        proxy_read_timeout 300s;
    }

    # 백엔드 API 직접 프록시 (선택: Next.js rewrites 부하 경감)
    location /api/ {
        proxy_pass http://127.0.0.1:8086/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Next.js 애플리케이션
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

#### Windows IIS 연동 시 핵심 사항
1. **IIS ARR(Application Request Routing)** + **URL Rewrite** 모듈 설치 후 `Enable Proxy` 활성화.
2. `web.config`에서 모든 요청을 `http://127.0.0.1:3000/{R:1}`로 리버스 프록시.
3. 대용량 엑셀/파일 업로드를 위해 `<requestLimits maxAllowedContentLength="52428800" />` (50MB) 설정.
4. `OLLAMA_CHAT_STREAM` SSE 스트리밍 사용 시 ARR의 `Response Buffer Threshold`를 `0`으로 설정.

---

## 5. 배포 후 검증 체크리스트 및 트러블슈팅

### 5.1 배포 직후 스모크 테스트 항목

- [ ] **브라우저 타이틀 확인**: `(개발모드)` 접두사 없이 `"솔트소프트 SoltXUI 웹프레임워크(Soltsoft SoltXUI Webframework)"` 출력 여부 (`NEXT_PUBLIC_API_MODE_ENV=production` 검증)
- [ ] **인증 및 세션 쿠키**: 로그인(`/api/ZMSERVICE_LOGIN`) 성공 → 새로고침(`F5`) 시 `/api/ZMSERVICE_LAYOUTINFO`로 세션 유지 여부
- [ ] **다국어·메뉴·MDI 탭**: 좌측 메뉴 트리 조회(`/api/ZMSERVICE_MENULIST`), 언어 전환(`LangSelector`), 임의 화면(`CD1100`, `HA1100`, `ZM1100`) 동적 탭 오픈 및 조회
- [ ] **파일·이미지·에디터**: `HA1100`/`ZM7120`에서 이미지 미리보기 및 첨부파일 다운로드 URL이 `localhost:8086`이 아닌 운영 도메인으로 요청되는지 확인
- [ ] **리포트·엑셀**: `ZM8130`/`HA1170` PDF Blob 출력 및 그리드 Excel 다운로드 동작 확인
- [ ] **소셜 로그인(사용 시)**: Google/Naver 로그인 후 운영 도메인 `/OAuth/*Auth` 콜백 정상 리다이렉트 확인
- [ ] **챗봇(사용 시)**: `/api/OLLAMA_CHAT_STREAM` 토큰이 버퍼링 없이 실시간 스트리밍되는지 확인

### 5.2 주요 트러블슈팅

| 증상 | 주요 원인 | 해결 방법 |
|---|---|---|
| 운영 서버에서 `.env.production`을 수정했는데 반영되지 않음 | `NEXT_PUBLIC_*` 변수는 빌드 시 JS 번들에 고정 삽입됨 | 환경변수 수정 후 반드시 `npm run build` 재실행 |
| 로그인 후 새로고침 시 로그아웃되거나 `ErrorCode: 401` 반복 | HTTPS 환경에서 백엔드 세션 쿠키의 `SameSite`/`Secure` 속성 불일치 또는 프록시 헤더 누락 | 동일 도메인 리버스 프록시(`/api/*`) 사용, `X-Forwarded-Proto` 전달 및 Spring Boot 쿠키 정책 확인 |
| 파일 업로드(`postFormDataApi`)·PDF 리포트(`postApiBufferResult`)에서 401/인증 실패 | `src/utils/Helper/api.ts`의 해당 두 함수에 `credentials: "include"` 누락 | 두 함수의 `fetch` 옵션에 `credentials: "include"` 추가 |
| `SXImageViewer`/`SXHtmlEditor` 이미지가 엑박(404) 또는 Mixed Content 차단 | `NEXT_PUBLIC_API_BASE_URL`이 `http://`이거나 `localhost:8086`으로 빌드됨 | `.env.production`에 HTTPS 운영 URL 설정 후 재빌드 |
| 빌드 시 `JavaScript heap out of memory` 중단 | 대용량 DevExtreme + SCSS 컴파일 메모리 초과 | `NODE_OPTIONS="--max-old-space-size=4096"` 지정 후 빌드 |
| 챗봇 스트리밍이 한꺼번에 늦게 출력되거나 타임아웃 발생 | Nginx/IIS 리버스 프록시의 응답 버퍼링 활성화 | `/api/OLLAMA_CHAT_STREAM` 경로에 `proxy_buffering off` 적용 |
| Linux 배포 서버에서 `sharp` 관련 오류 발생 | Windows에서 생성한 `node_modules`를 그대로 복사 | Linux 환경(또는 Docker Linux 스테이지)에서 `npm ci` 및 `npm run build` 수행 |
