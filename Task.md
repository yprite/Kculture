# 🌏 K-Culture AI Agent Platform

## 완전 구현 가이드 v3.0 — 현실적 수익화 전략

> **K-Drama 1개 먼저 → RapidAPI 검증 → 데이터 보고 확장**

|플랫폼              |언어                     |1단계 에이전트     |배포          |
|-----------------|-----------------------|-------------|------------|
|Virtuals Protocol|TypeScript / Node.js 20|K-Drama 1개 먼저|맥미니 M4 + PM2|

-----

## 목차

- [0. 이 문서를 읽기 전에 — 현실적 전략](#0-이-문서를-읽기-전에--현실적-전략)
- [1. 사전 준비](#1-사전-준비-prerequisites)
- [2. 프로젝트 폴더 구조](#2-프로젝트-폴더-구조)
- [3. package.json 파일 전체](#3-packagejson-파일-전체-워크스페이스)
- [4. 환경변수](#4-환경변수-env--envexample)
- [5. 공통 유틸리티](#5-공통-유틸리티-packagesshardedsrc)
- [6. Agent 1 — K-Pop Intelligence](#6-agent-1--k-pop-intelligence)
- [7. Agent 2 — K-Drama & Content](#7-agent-2--k-drama--content)
- [8. Agent 3 — K-Sports & Esports](#8-agent-3--k-sports--esports)
- [9. Agent 4 — K-Food & Culture](#9-agent-4--k-food--culture)
- [10. 맥미니 M4 배포](#10-맥미니-m4-배포-pm2--cloudflare-tunnel)
- [11. RapidAPI — 핵심 수익 채널](#11-rapidapi--핵심-수익-채널)
- [12. Virtuals Protocol 토큰 런칭 (선택)](#12-virtuals-protocol-토큰-런칭-선택사항)
- [13. 에러 처리 & 테스트](#13-에러-처리--테스트)
- [14. 단계별 실행 체크리스트](#14-단계별-실행-체크리스트)
- [15. 주의사항](#15-주의사항)
- [Appendix](#appendix--빠른-참조)

-----

# 0. 이 문서를 읽기 전에 — 현실적 전략

> ⚠️ **경고** 실제 Virtuals 에이전트 운영자들의 공개 데이터: ACP 호출 수익 월 $1 미만, 테스트 비용 $500 이상 사례 다수. 토큰 수수료 수익은 거래량에 달려있고 거래량은 운과 커뮤니티가 결정해요. 이 문서는 그 현실을 반영해 재설계됐어요.

## 0-1. 기존 계획의 문제

|항목      |기존 계획 vs 현실                                           |
|--------|------------------------------------------------------|
|수익원 1순위 |ACP 호출료 → 현실: 다른 AI가 자동 호출해줘야 발생. 생태계 초기라 거의 없음       |
|수익원 2순위 |토큰 거래 수수료 → 현실: 거래량 = 커뮤니티 + 인플루언서 + 운. 컨트롤 불가        |
|수익원 3순위 |RapidAPI 구독 → **현실: 여기가 가장 예측 가능하고 본인 노력으로 키울 수 있음**  |
|초기 전략   |4개 에이전트 동시 런칭 → 비용만 크고 검증 없이 확장하는 구조                  |
|토큰 런칭 비용|에이전트 4개 × 1,000 $VIRTUAL = 약 $2,000~4,000 투입. 회수 보장 없음|

## 0-2. 현실적 전략으로 전환

아래 3단계 순서로 진행해요. **앞 단계가 검증되기 전엔 다음 단계로 넘어가지 않아요.**

|단계          |목표                              |기간    |통과 기준                |
|------------|--------------------------------|------|---------------------|
|**1단계**     |K-Drama 에이전트 1개 구축 + RapidAPI 등록|1~2주  |RapidAPI 유료 구독자 1명 달성|
|**2단계**     |구독자 데이터 보고 나머지 3개 에이전트 확장       |2~6주  |월 구독 수익 $50 이상       |
|**3단계 (선택)**|Virtuals 토큰 런칭 — 기존 구독자 커뮤니티 활용 |2개월 이후|1, 2단계 수익 안정 후에만 진행  |

## 0-3. 현실적 수익 기대치

|시점              |기대 수익      |근거                              |
|----------------|-----------|--------------------------------|
|1개월             |$0~$20     |RapidAPI 무료 유저 유입 시작, 유료 전환 0~1명|
|3개월             |$50~$200   |꾸준한 SEO + 에이전트 2~3개로 확장 시       |
|6개월             |$200~$500  |API 품질 입증, 유료 구독자 5~20명         |
|Virtuals 토큰 (선택)|$0 또는 돌발 수익|거래량에 따라 0이거나 큰 수익. 예측 불가        |


> ✅ **NOTE** 월 $3,000+ 수익은 RapidAPI 구독자 수십 명 또는 Virtuals 토큰 거래량 급등 시 가능. 초기 6개월은 구조 만들기에 집중하는 게 현실적이에요.

-----

# 1. 사전 준비 (Prerequisites)

구현 시작 전 아래 항목을 모두 준비해요. 하나라도 빠지면 에이전트가 시작되지 않아요.

## 1-1. 맥미니 로컬 환경 세팅 (최초 1회)

```bash
# Homebrew 설치 (없으면)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Node.js v20 설치
brew install node@20
echo 'export PATH="/opt/homebrew/opt/node@20/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
node --version   # v20.x.x 확인

# 전역 도구 설치
npm install -g pm2 ts-node typescript
pm2 --version    # 확인

# Cloudflare Tunnel 설치 (RapidAPI 외부 노출용)
brew install cloudflared
cloudflared --version   # 확인
```

## 1-2. 필수 API 계정 & 키 발급

**Step 1 — Virtuals Protocol G.A.M.E API Key**

- → https://console.game.virtuals.io 가입
- → ‘API Keys’ 탭 → ‘Create Key’ → 키 복사
- → 예시: `game_sk_xxxxxxxxxxxxxxxxxxxxxxxx`
- → 무료 티어: 10 req/5min (개발용 충분)

**Step 2 — 공공데이터포털 서비스 키 (data.go.kr)**

- → https://www.data.go.kr 회원가입
- → 마이페이지 → 오픈API → 개발계정
- → ‘일반 인증키’ Encoding Key / Decoding Key 둘 다 복사
- → 아래 3개 서비스 신청 (각 자동 승인, 1~2시간 소요):
  - 한국관광공사 국문 관광정보 서비스 (KorService1)
  - 문화체육관광부 공연전시 정보 조회 서비스
  - 문화체육관광부 한국영화 데이터베이스 서비스

**Step 3 — KOBIS Open API Key (영화 박스오피스)**

- → https://www.kobis.or.kr/kobisopenapi 회원가입
- → ‘키 발급/관리’ → REST API 키 발급
- → 발급 즉시 사용 가능

**Step 4 — API-Sports Key (KBO 야구 / K리그)**

- → https://api-sports.io 가입
- → Dashboard → API Key 복사
- → 무료: 100 req/day | 유료 Basic: $10/월 10,000 req/day

**Step 5 — RapidAPI Provider 계정**

- → https://rapidapi.com/provider 가입
- → Stripe 연결 (수익 수령용) — 나중에 해도 됨

> ✅ **NOTE** AWS 계정은 필요 없어요. 맥미니 M4에서 직접 운영하므로 EC2 불필요. Section 10에서 PM2 + Cloudflare Tunnel로 설정해요.

-----

# 2. 프로젝트 폴더 구조

아래 구조를 정확히 따라야 import 경로가 맞아요.

```
kculture-agents/
├── .env                      # 실제 API 키 (Git 제외)
├── .env.example              # 키 없는 템플릿 (Git 포함)
├── .gitignore
├── package.json              # 루트 (npm workspaces)
├── tsconfig.json
├── ecosystem.config.js       # PM2 설정
│
├── packages/
│   ├── shared/               # 공통 유틸
│   │   ├── package.json      # ← 반드시 있어야 함
│   │   └── src/
│   │       ├── types.ts
│   │       ├── cache.ts
│   │       ├── errors.ts
│   │       └── logger.ts
│   │
│   ├── agent-kpop/
│   │   ├── package.json
│   │   └── src/
│   │       ├── index.ts
│   │       ├── server.ts
│   │       ├── workers/kpopWorker.ts
│   │       └── functions/
│   │           ├── getMusicChart.ts
│   │           ├── getIdolComeback.ts
│   │           └── getFandomTrend.ts
│   │
│   ├── agent-kdrama/         # ← 1단계에서 먼저 구축
│   │   ├── package.json
│   │   └── src/
│   │       ├── index.ts
│   │       ├── server.ts
│   │       ├── workers/kdramaWorker.ts
│   │       └── functions/
│   │           ├── getBoxOffice.ts
│   │           ├── getDramaRatings.ts
│   │           └── getStreamingTrend.ts
│   │
│   ├── agent-ksports/
│   │   ├── package.json
│   │   └── src/
│   │       ├── index.ts
│   │       ├── server.ts
│   │       ├── workers/ksportsWorker.ts
│   │       └── functions/
│   │           ├── getKboScores.ts
│   │           ├── getKLeague.ts
│   │           └── getLckResults.ts
│   │
│   └── agent-kfood/
│       ├── package.json
│       └── src/
│           ├── index.ts
│           ├── server.ts
│           ├── workers/kfoodWorker.ts
│           └── functions/
│               ├── getTourismTrend.ts
│               ├── getFoodTrend.ts
│               └── getConvenienceStore.ts
│
├── scripts/
│   └── health-check.sh
└── logs/                     # PM2 로그 (자동 생성)
```

-----

# 3. package.json 파일 전체 (워크스페이스)

npm workspaces 구조라 각 패키지마다 package.json이 있어야 해요.

## 3-1. 루트 package.json

```json
{
  "name": "kculture-agents",
  "version": "1.0.0",
  "private": true,
  "workspaces": ["packages/*"],
  "scripts": {
    "dev:kpop":    "ts-node packages/agent-kpop/src/index.ts",
    "dev:kdrama":  "ts-node packages/agent-kdrama/src/index.ts",
    "dev:ksports": "ts-node packages/agent-ksports/src/index.ts",
    "dev:kfood":   "ts-node packages/agent-kfood/src/index.ts",
    "dev:all":     "concurrently \"npm run dev:kpop\" \"npm run dev:kdrama\" \"npm run dev:ksports\" \"npm run dev:kfood\"",
    "build":       "tsc --build"
  },
  "devDependencies": {
    "@types/express":    "^4.17.21",
    "@types/node":       "^20.0.0",
    "concurrently":      "^8.2.0",
    "ts-node":           "^10.9.2",
    "typescript":        "^5.4.0"
  },
  "dependencies": {
    "@virtuals-protocol/game": "^1.0.0",
    "axios":       "^1.6.0",
    "cheerio":     "^1.0.0",
    "dotenv":      "^16.4.0",
    "express":     "^4.18.0",
    "node-cache":  "^5.1.2",
    "winston":     "^3.11.0"
  }
}
```

> ✅ **NOTE** `@types/cheerio`는 제거했어요. cheerio 1.x는 자체 TypeScript 타입을 내장하고 있어서 구버전 `@types`를 같이 설치하면 타입 충돌이 발생해요.

## 3-2. packages/shared/package.json ← 없으면 import 경로 에러

```json
{
  "name": "@kculture/shared",
  "version": "1.0.0",
  "private": true,
  "main": "src/index.ts"
}
```

## 3-3. 각 에이전트 package.json (4개 동일 구조)

`packages/agent-kpop/package.json` — kdrama, ksports, kfood도 name만 바꿔서 동일하게 생성

```json
{
  "name": "@kculture/agent-kpop",
  "version": "1.0.0",
  "private": true,
  "main": "src/index.ts"
}

// agent-kdrama  → "name": "@kculture/agent-kdrama"
// agent-ksports → "name": "@kculture/agent-ksports"
// agent-kfood   → "name": "@kculture/agent-kfood"
```

## 3-4. tsconfig.json (루트)

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "paths": {
      "@shared/*": ["packages/shared/src/*"]
    }
  },
  "include": ["packages/*/src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

## 3-5. 의존성 설치 명령어

```bash
# 루트에서 한 번만 실행
npm install

# 설치 확인
ls node_modules/@virtuals-protocol   # 'game' 폴더 있으면 OK
```

-----

# 4. 환경변수 (.env / .env.example)

## 4-1. .env.example ← Git에 포함, 값은 비워둠

```bash
# ============================================================
# K-Culture AI Agent Platform — 환경변수 템플릿
# 이 파일을 복사해서 .env 파일 만들고 실제 키를 채워요
# cp .env.example .env
# ============================================================

# Virtuals Protocol G.A.M.E SDK
GAME_API_KEY=

# 공공데이터포털 (data.go.kr) — 두 키 모두 필요
PUBLIC_DATA_ENCODING_KEY=
PUBLIC_DATA_DECODING_KEY=

# KOBIS 영화진흥위원회
KOBIS_API_KEY=

# API-Sports (KBO / K리그)
API_SPORTS_KEY=

# Naver DataLab (팬덤 트렌드 — 없으면 Mock 데이터 반환)
# https://developers.naver.com 에서 앱 등록 후 발급
NAVER_CLIENT_ID=
NAVER_CLIENT_SECRET=

# 서버 포트
KPOP_PORT=3000
KDRAMA_PORT=3001
KSPORTS_PORT=3002
KFOOD_PORT=3003

# 캐시 TTL (초)
CACHE_TTL_CHART=300
CACHE_TTL_SPORTS=60
CACHE_TTL_BOXOFFICE=3600
CACHE_TTL_TREND=900

NODE_ENV=production
LOG_LEVEL=info
```

## 4-2. .env ← Git 제외, 실제 키 채운 버전

`cp .env.example .env` 실행 후 실제 값으로 채워요

```bash
GAME_API_KEY=game_sk_xxxxxxxxxxxxxxxx
PUBLIC_DATA_ENCODING_KEY=abc123인코딩키
PUBLIC_DATA_DECODING_KEY=abc123디코딩키
KOBIS_API_KEY=f5eef3421c602c6cb7ea224104795888
API_SPORTS_KEY=xxxxxxxxxxxxxxxxxxxxxxxx
KPOP_PORT=3000
KDRAMA_PORT=3001
KSPORTS_PORT=3002
KFOOD_PORT=3003
CACHE_TTL_CHART=300
CACHE_TTL_SPORTS=60
CACHE_TTL_BOXOFFICE=3600
CACHE_TTL_TREND=900
NODE_ENV=production
LOG_LEVEL=info
```

> ⚠️ **WARNING** Encoding Key와 Decoding Key는 서로 달라요. data.go.kr 마이페이지에서 두 값 모두 복사. API 에러 시 두 키를 교체해 테스트해봐요.

-----

# 5. 공통 유틸리티 (packages/shared/src/)

## 5-1. packages/shared/src/types.ts

```typescript
export interface KCultureResponse {
  success:   boolean;
  data:      Record<string, any>;
  timestamp: string;
  source:    string;
  cached:    boolean;
}

export interface MusicChart {
  rank: number; title: string; artist: string;
  change: 'UP'|'DOWN'|'NEW'|'SAME'; peakRank: number;
}

export interface MovieBoxOffice {
  rank: number; movieNm: string; movieNmEn: string;
  openDt: string; salesAmt: string; audiCnt: string; audiAcc: string;
}

export interface SportsScore {
  homeTeam: string; awayTeam: string;
  homeScore: number; awayScore: number;
  status: 'scheduled'|'live'|'finished'; gameDate: string;
}
```

## 5-2. packages/shared/src/cache.ts

```typescript
import NodeCache from 'node-cache';
const cache = new NodeCache({ useClones: false });

export async function cachedFetch<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>
): Promise<T> {
  const cached = cache.get<T>(key);
  if (cached !== undefined) return cached;
  const data = await fetcher();
  cache.set(key, data, ttlSeconds);
  return data;
}
```

## 5-3. packages/shared/src/errors.ts

```typescript
export async function safeApiCall<T>(
  fn: () => Promise<T>,
  retries = 3,
  delayMs = 1000
): Promise<T> {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err: any) {
      if (i === retries - 1) throw err;
      await new Promise(r => setTimeout(r, delayMs * (i + 1)));
    }
  }
  throw new Error('Max retries exceeded');
}
```

## 5-4. packages/shared/src/logger.ts

```typescript
import winston from 'winston';

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.printf(({ timestamp, level, message }) =>
      `${timestamp} [${level.toUpperCase()}] ${message}`
    )
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
  ],
});
```

-----

# 6. Agent 1 — K-Pop Intelligence

📁 `packages/agent-kpop/src/`

## 6-1. functions/getMusicChart.ts

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { cachedFetch } from '../../../shared/src/cache';
import { safeApiCall } from '../../../shared/src/errors';
import type { MusicChart, KCultureResponse } from '../../../shared/src/types';

export const getMusicChartFunction = new GameFunction({
  name: 'get_kpop_music_chart',
  description: 'Returns current K-pop chart rankings from KBS Music Bank. Top 50 songs available.',
  args: [{ name: 'limit', description: 'Number of songs to return, default 10, max 50' }] as const,
  executable: async (args) => {
    try {
      const limit = Math.min(parseInt(args.limit || '10', 10), 50);
      const ttl = parseInt(process.env.CACHE_TTL_CHART || '300', 10);
      const chart = await cachedFetch(`chart_${limit}`, ttl,
        () => safeApiCall(fetchMusicBankChart));
      const result: KCultureResponse = {
        success: true,
        data: { chart: chart.slice(0, limit) },
        timestamp: new Date().toISOString(),
        source: 'KBS Music Bank (kbs.co.kr)',
        cached: false,
      };
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done, JSON.stringify(result));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});

async function fetchMusicBankChart(): Promise<MusicChart[]> {
  const url = 'https://www.kbs.co.kr/2tv/ent/musbank/ranking/index.html';
  const { data } = await axios.get(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; KCultureBot/1.0)' },
    timeout: 8000,
  });
  const $ = cheerio.load(data);
  const chart: MusicChart[] = [];
  $('table.rankTable tbody tr').each((i, el) => {
    const rank   = parseInt($(el).find('.rank').text().trim(), 10);
    const title  = $(el).find('.songName').text().trim();
    const artist = $(el).find('.artistName').text().trim();
    if (rank && title) chart.push({ rank, title, artist, change: 'SAME', peakRank: rank });
  });
  return chart;
}
```

## 6-2. functions/getIdolComeback.ts

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import { cachedFetch } from '../../../shared/src/cache';

export const getIdolComebackFunction = new GameFunction({
  name: 'get_idol_comeback',
  description: 'Search K-pop artist recent album releases and comeback dates via MusicBrainz.',
  args: [{ name: 'artist_name', description: 'Artist or group name in English or Korean' }] as const,
  executable: async (args) => {
    try {
      if (!args.artist_name)
        return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, 'artist_name required');
      const releases = await cachedFetch(`comeback_${args.artist_name}`, 1800,
        () => fetchReleases(args.artist_name!));
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
        JSON.stringify({ success: true, data: { artist: args.artist_name, releases },
          timestamp: new Date().toISOString(), source: 'MusicBrainz', cached: false }));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});

async function fetchReleases(artist: string) {
  const UA = 'KCultureBot/1.0 (contact@kcultureapi.com)';
  const s = await axios.get(
    `https://musicbrainz.org/ws/2/artist/?query=${encodeURIComponent(artist)}&fmt=json`,
    { headers: { 'User-Agent': UA }, timeout: 8000 });
  if (!s.data.artists?.length) return [];
  const id = s.data.artists[0].id;
  const r = await axios.get(
    `https://musicbrainz.org/ws/2/release?artist=${id}&fmt=json&limit=5&status=official`,
    { headers: { 'User-Agent': UA }, timeout: 8000 });
  return (r.data.releases || []).map((x: any) =>
    ({ title: x.title, date: x.date, status: x.status }));
}
```

## 6-3. functions/getFandomTrend.ts ← 신규

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import { cachedFetch } from '../../../shared/src/cache';

const NAVER_TREND_URL = 'https://openapi.naver.com/v1/datalab/search';

export const getFandomTrendFunction = new GameFunction({
  name: 'get_fandom_trend',
  description: 'Returns K-pop artist search trend index over the past 30 days using Naver DataLab.',
  args: [
    { name: 'artists', description: 'Comma-separated artist names, e.g. "BTS,BLACKPINK,aespa"' },
  ] as const,
  executable: async (args) => {
    try {
      if (!args.artists)
        return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, 'artists required');

      const clientId     = process.env.NAVER_CLIENT_ID || '';
      const clientSecret = process.env.NAVER_CLIENT_SECRET || '';

      // Naver 앱 미등록 시 → 더미 데이터 반환 (개발 모드)
      if (!clientId || !clientSecret) {
        const dummy = args.artists.split(',').map((a, i) => ({
          artist: a.trim(),
          trend: Array.from({ length: 7 }, (_, d) => ({
            date: new Date(Date.now() - (6-d)*86400000).toISOString().slice(0,10),
            ratio: Math.floor(Math.random() * 100),
          })),
        }));
        return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
          JSON.stringify({ success: true, data: { trends: dummy, note: 'MOCK_DATA' },
            timestamp: new Date().toISOString(), source: 'Mock (Naver keys not set)', cached: false }));
      }

      const artistList = args.artists.split(',').map(a => a.trim()).slice(0, 5);
      const endDate    = new Date().toISOString().slice(0, 10);
      const startDate  = new Date(Date.now() - 30*86400000).toISOString().slice(0, 10);

      const body = {
        startDate, endDate, timeUnit: 'date',
        keywordGroups: artistList.map(a => ({ groupName: a, keywords: [a] })),
      };

      const trends = await cachedFetch(`fandom_${args.artists}`, 900, async () => {
        const { data } = await axios.post(NAVER_TREND_URL, body, {
          headers: {
            'X-Naver-Client-Id': clientId,
            'X-Naver-Client-Secret': clientSecret,
            'Content-Type': 'application/json',
          },
          timeout: 8000,
        });
        return data.results;
      });

      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
        JSON.stringify({ success: true, data: { trends },
          timestamp: new Date().toISOString(), source: 'Naver DataLab', cached: false }));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});
```

> ✅ **NOTE** NAVER_CLIENT_ID / NAVER_CLIENT_SECRET 없으면 Mock 데이터 반환해요. 실제 운영 시 https://developers.naver.com 에서 앱 등록 후 .env에 추가하면 돼요.

## 6-4. workers/kpopWorker.ts

```typescript
import { GameWorker } from '@virtuals-protocol/game';
import { getMusicChartFunction }  from '../functions/getMusicChart';
import { getIdolComebackFunction } from '../functions/getIdolComeback';
import { getFandomTrendFunction }  from '../functions/getFandomTrend';

export const kpopWorker = new GameWorker({
  id: 'kpop_data_worker',
  name: 'K-Pop Data Worker',
  description: 'Fetches real-time K-pop music charts, idol comeback info, and fandom trend data.',
  functions: [getMusicChartFunction, getIdolComebackFunction, getFandomTrendFunction],
  getEnvironment: async () => ({
    currentDate: new Date().toISOString().slice(0, 10),
    timezone: 'Asia/Seoul',
  }),
});
```

## 6-5. index.ts — K-Pop 에이전트 진입점

```typescript
import 'dotenv/config';
import { GameAgent } from '@virtuals-protocol/game';
import { kpopWorker } from './workers/kpopWorker';
import { logger } from '../../shared/src/logger';
import { startServer } from './server';

if (!process.env.GAME_API_KEY) { logger.error('FATAL: GAME_API_KEY not set'); process.exit(1); }

const agent = new GameAgent(process.env.GAME_API_KEY, {
  name: 'KPop Intelligence API',
  goal: 'Provide accurate real-time K-pop music data to other AI agents. Always return JSON.',
  description: 'Capability Provider for Korean music industry. Charts, comebacks, fandom trends.',
  workers: [kpopWorker],
  getAgentState: async () => ({
    status: 'active', agentType: 'capability_provider',
    capabilities: ['music_chart', 'idol_comeback', 'fandom_trend'],
  }),
});

async function main() {
  startServer(parseInt(process.env.KPOP_PORT || '3000', 10));
  await agent.init();
  logger.info('✅ KPop Agent started');
  await agent.run();
}

main().catch(err => { logger.error('Agent crashed: ' + err.message); process.exit(1); });
```

## 6-6. server.ts — Express REST 래퍼

`GameFunction.executable()`은 직접 호출 불가. `callFn()` 헬퍼를 통해 호출해요.

```typescript
import express from 'express';
import { getMusicChartFunction }  from './functions/getMusicChart';
import { getIdolComebackFunction } from './functions/getIdolComeback';
import { getFandomTrendFunction }  from './functions/getFandomTrend';
import { logger } from '../../shared/src/logger';

async function callFn(fn: any, args: Record<string, string>) {
  const result = await fn.executable(args);
  return JSON.parse(result.message);
}

export function startServer(port: number) {
  const app = express();
  app.use(express.json());

  app.use((req, res, next) => {
    const key = req.headers['x-rapidapi-key'] || req.headers['x-api-key'];
    if (!key) return res.status(401).json({ error: 'API key required' });
    next();
  });

  app.get('/health', (_, res) => res.json({ status: 'ok', agent: 'kpop' }));

  app.get('/kpop/chart', async (req, res) => {
    try {
      const data = await callFn(getMusicChartFunction, { limit: String(req.query.limit || '10') });
      res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.get('/kpop/comeback', async (req, res) => {
    try {
      const data = await callFn(getIdolComebackFunction, { artist_name: String(req.query.artist || '') });
      res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.get('/kpop/trend', async (req, res) => {
    try {
      const data = await callFn(getFandomTrendFunction, { artists: String(req.query.artists || 'BTS') });
      res.json(data);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.listen(port, () => logger.info(`KPop API listening on port ${port}`));
}
```

-----

# 7. Agent 2 — K-Drama & Content

📁 `packages/agent-kdrama/src/`

## 7-1. functions/getBoxOffice.ts

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import { cachedFetch } from '../../../shared/src/cache';
import type { MovieBoxOffice, KCultureResponse } from '../../../shared/src/types';

const KOBIS = 'http://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice';

export const getBoxOfficeFunction = new GameFunction({
  name: 'get_korea_box_office',
  description: 'Korean daily or weekly box office rankings. Source: KOBIS (Korean Film Council).',
  args: [
    { name: 'period', description: '"daily" or "weekly", default: daily' },
    { name: 'target_date', description: 'YYYYMMDD format. Default: yesterday' },
  ] as const,
  executable: async (args) => {
    try {
      const key = process.env.KOBIS_API_KEY;
      if (!key) throw new Error('KOBIS_API_KEY not set');
      const period = args.period || 'daily';
      const yest = new Date();
      yest.setDate(yest.getDate() - 1);
      const targetDt = args.target_date || yest.toISOString().slice(0,10).replace(/-/g,'');
      const endpoint = period === 'weekly'
        ? `${KOBIS}/searchWeeklyBoxOfficeList.json`
        : `${KOBIS}/searchDailyBoxOfficeList.json`;
      const movies = await cachedFetch(`boxoffice_${period}_${targetDt}`,
        parseInt(process.env.CACHE_TTL_BOXOFFICE||'3600',10), async () => {
          const { data } = await axios.get(endpoint,
            { params: { key, targetDt, itemPerPage: 10 }, timeout: 8000 });
          const list = period === 'weekly'
            ? data.weeklyBoxOfficeResult?.weeklyBoxOfficeList
            : data.boxOfficeResult?.dailyBoxOfficeList;
          return (list||[]).map((m: any): MovieBoxOffice => ({
            rank: m.rnum, movieNm: m.movieNm, movieNmEn: m.movieNmEn||m.movieNm,
            openDt: m.openDt, salesAmt: m.salesAmt, audiCnt: m.audiCnt, audiAcc: m.audiAcc,
          }));
        });
      const result: KCultureResponse = { success:true,
        data:{ period, targetDt, movies }, timestamp:new Date().toISOString(),
        source:'KOBIS (kobis.or.kr)', cached:false };
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done, JSON.stringify(result));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});
```

> ⚠️ **WARNING** KOBIS API는 targetDt를 어제(D-1) 날짜로 넣어야 해요. 당일은 오전에 아직 집계 안 됨.

## 7-2. functions/getDramaRatings.ts

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { cachedFetch } from '../../../shared/src/cache';

export const getDramaRatingsFunction = new GameFunction({
  name: 'get_kdrama_ratings',
  description: 'Korean TV drama viewership ratings. Source: AGB Nielsen Korea public data.',
  args: [{ name: 'top_n', description: 'Number of dramas, default 5' }] as const,
  executable: async (args) => {
    try {
      const n = parseInt(args.top_n || '5', 10);
      const ratings = await cachedFetch('drama_ratings', 3600, fetchDramaRatings);
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
        JSON.stringify({ success:true, data:{ ratings: ratings.slice(0,n) },
          timestamp:new Date().toISOString(), source:'AGB Nielsen Korea', cached:false }));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});

async function fetchDramaRatings() {
  const { data } = await axios.get('https://entertain.naver.com/ranking/list?rankingType=01',
    { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 8000 });
  const $ = cheerio.load(data);
  const dramas: any[] = [];
  $('ul.list_prog li').each((i, el) => {
    dramas.push({
      rank: i + 1,
      title:   $(el).find('.title').text().trim(),
      channel: $(el).find('.channel').text().trim(),
      rating:  $(el).find('.rate').text().trim(),
    });
  });
  return dramas;
}
```

## 7-3. functions/getStreamingTrend.ts ← 신규

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { cachedFetch } from '../../../shared/src/cache';

export const getStreamingTrendFunction = new GameFunction({
  name: 'get_streaming_trend',
  description: 'Returns trending K-drama/movie titles on Netflix Korea and Wavve.',
  args: [
    { name: 'platform', description: '"netflix" or "wavve", default: netflix' },
    { name: 'limit', description: 'Number of titles, default 10' },
  ] as const,
  executable: async (args) => {
    try {
      const platform = args.platform || 'netflix';
      const limit = parseInt(args.limit || '10', 10);
      const titles = await cachedFetch(`streaming_${platform}`, 3600,
        () => platform === 'netflix' ? fetchNetflixKorea() : fetchWavve());
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
        JSON.stringify({ success:true, data:{ platform, titles: titles.slice(0,limit) },
          timestamp:new Date().toISOString(), source:`${platform} Korea trending`, cached:false }));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});

async function fetchNetflixKorea() {
  const { data } = await axios.get('https://flixpatrol.com/top10/netflix/south-korea/',
    { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 10000 });
  const $ = cheerio.load(data);
  const titles: any[] = [];
  $('table.hover tbody tr').each((i, el) => {
    const rank  = parseInt($(el).find('td:nth-child(1)').text().trim(), 10);
    const title = $(el).find('td:nth-child(2) a').text().trim();
    if (rank && title) titles.push({ rank, title, platform: 'Netflix Korea' });
  });
  return titles;
}

async function fetchWavve() {
  const { data } = await axios.get('https://www.wavve.com/main/real-time',
    { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 10000 });
  const $ = cheerio.load(data);
  const titles: any[] = [];
  $('[class*="ranking"] [class*="item"]').each((i, el) => {
    const title = $(el).find('[class*="title"]').text().trim();
    if (title) titles.push({ rank: i+1, title, platform: 'Wavve' });
  });
  return titles;
}
```

## 7-4. workers/kdramaWorker.ts ← 신규

```typescript
import { GameWorker } from '@virtuals-protocol/game';
import { getBoxOfficeFunction }      from '../functions/getBoxOffice';
import { getDramaRatingsFunction }   from '../functions/getDramaRatings';
import { getStreamingTrendFunction } from '../functions/getStreamingTrend';

export const kdramaWorker = new GameWorker({
  id: 'kdrama_data_worker',
  name: 'K-Drama Data Worker',
  description: 'Fetches Korean box office, drama ratings, and streaming trends.',
  functions: [getBoxOfficeFunction, getDramaRatingsFunction, getStreamingTrendFunction],
  getEnvironment: async () => ({
    currentDate: new Date().toISOString().slice(0, 10),
    timezone: 'Asia/Seoul',
  }),
});
```

## 7-5. index.ts ← 신규

```typescript
import 'dotenv/config';
import { GameAgent } from '@virtuals-protocol/game';
import { kdramaWorker } from './workers/kdramaWorker';
import { logger } from '../../shared/src/logger';
import { startServer } from './server';

if (!process.env.GAME_API_KEY) { logger.error('FATAL: GAME_API_KEY not set'); process.exit(1); }

const agent = new GameAgent(process.env.GAME_API_KEY, {
  name: 'KDrama Content API',
  goal: 'Provide Korean drama, film, and streaming data to other AI agents.',
  description: 'Capability Provider for Korean entertainment content. Box office, ratings, streaming.',
  workers: [kdramaWorker],
  getAgentState: async () => ({
    status: 'active', agentType: 'capability_provider',
    capabilities: ['box_office', 'drama_ratings', 'streaming_trend'],
  }),
});

async function main() {
  startServer(parseInt(process.env.KDRAMA_PORT || '3001', 10));
  await agent.init();
  logger.info('✅ KDrama Agent started');
  await agent.run();
}
main().catch(err => { logger.error('Agent crashed: ' + err.message); process.exit(1); });
```

## 7-6. server.ts ← 신규

```typescript
import express from 'express';
import { getBoxOfficeFunction }      from './functions/getBoxOffice';
import { getDramaRatingsFunction }   from './functions/getDramaRatings';
import { getStreamingTrendFunction } from './functions/getStreamingTrend';
import { logger } from '../../shared/src/logger';

async function callFn(fn: any, args: Record<string, string>) {
  const result = await fn.executable(args);
  return JSON.parse(result.message);
}

export function startServer(port: number) {
  const app = express();
  app.use(express.json());
  app.use((req, res, next) => {
    if (!req.headers['x-rapidapi-key'] && !req.headers['x-api-key'])
      return res.status(401).json({ error: 'API key required' });
    next();
  });
  app.get('/health', (_, res) => res.json({ status: 'ok', agent: 'kdrama' }));
  app.get('/kdrama/boxoffice', async (req, res) => {
    try { res.json(await callFn(getBoxOfficeFunction, {
      period: String(req.query.period||'daily'),
      target_date: String(req.query.date||'') })); }
    catch (e: any) { res.status(500).json({ error: e.message }); }
  });
  app.get('/kdrama/ratings', async (req, res) => {
    try { res.json(await callFn(getDramaRatingsFunction, { top_n: String(req.query.top_n||'5') })); }
    catch (e: any) { res.status(500).json({ error: e.message }); }
  });
  app.get('/kdrama/streaming', async (req, res) => {
    try { res.json(await callFn(getStreamingTrendFunction, {
      platform: String(req.query.platform||'netflix'),
      limit: String(req.query.limit||'10') })); }
    catch (e: any) { res.status(500).json({ error: e.message }); }
  });
  app.listen(port, () => logger.info(`KDrama API listening on port ${port}`));
}
```

-----

# 8. Agent 3 — K-Sports & Esports

📁 `packages/agent-ksports/src/`

## 8-1. functions/getKboScores.ts

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import { cachedFetch } from '../../../shared/src/cache';
import type { SportsScore, KCultureResponse } from '../../../shared/src/types';

const KBO_LEAGUE_ID = 5;

export const getKboScoresFunction = new GameFunction({
  name: 'get_kbo_scores',
  description: 'KBO Korean Baseball League live scores and results. Source: API-Sports.',
  args: [{ name: 'date', description: 'YYYY-MM-DD, default today' }] as const,
  executable: async (args) => {
    try {
      const key = process.env.API_SPORTS_KEY;
      if (!key) throw new Error('API_SPORTS_KEY not set');
      const date = args.date || new Date().toISOString().slice(0,10);
      const season = new Date(date).getFullYear();
      const scores = await cachedFetch(`kbo_${date}`,
        parseInt(process.env.CACHE_TTL_SPORTS||'60',10), async (): Promise<SportsScore[]> => {
          const { data } = await axios.get('https://v1.baseball.api-sports.io/games', {
            headers: { 'x-apisports-key': key },
            params: { league: KBO_LEAGUE_ID, season, date }, timeout: 8000,
          });
          return (data.response||[]).map((g: any): SportsScore => ({
            homeTeam:  g.teams?.home?.name||'',
            awayTeam:  g.teams?.away?.name||'',
            homeScore: g.scores?.home?.total??0,
            awayScore: g.scores?.away?.total??0,
            status:    (['FT','AOT'].includes(g.status?.short) ? 'finished'
                        : ['NS','TBD'].includes(g.status?.short) ? 'scheduled' : 'live'),
            gameDate:  g.date,
          }));
        });
      const result: KCultureResponse = { success:true,
        data:{ date, league:'KBO', scores },
        timestamp:new Date().toISOString(), source:'API-Sports (api-sports.io)', cached:false };
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done, JSON.stringify(result));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});
```

## 8-2. functions/getKLeague.ts ← 신규

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import { cachedFetch } from '../../../shared/src/cache';

const KLEAGUE_ID = 292; // API-Sports K리그 1 League ID

export const getKLeagueFunction = new GameFunction({
  name: 'get_kleague_scores',
  description: 'K League 1 (Korean football) scores and standings. Source: API-Sports.',
  args: [
    { name: 'type', description: '"scores" or "standings", default scores' },
    { name: 'date', description: 'YYYY-MM-DD for scores, default today' },
  ] as const,
  executable: async (args) => {
    try {
      const key = process.env.API_SPORTS_KEY;
      if (!key) throw new Error('API_SPORTS_KEY not set');
      const type   = args.type || 'scores';
      const season = new Date().getFullYear();

      if (type === 'standings') {
        const standings = await cachedFetch(`kleague_standings_${season}`, 3600, async () => {
          const { data } = await axios.get('https://v3.football.api-sports.io/standings', {
            headers: { 'x-apisports-key': key },
            params: { league: KLEAGUE_ID, season }, timeout: 8000,
          });
          return data.response?.[0]?.league?.standings?.[0] || [];
        });
        return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
          JSON.stringify({ success:true, data:{ standings },
            timestamp:new Date().toISOString(), source:'API-Sports', cached:false }));
      }

      const date = args.date || new Date().toISOString().slice(0,10);
      const scores = await cachedFetch(`kleague_scores_${date}`,
        parseInt(process.env.CACHE_TTL_SPORTS||'60',10), async () => {
          const { data } = await axios.get('https://v3.football.api-sports.io/fixtures', {
            headers: { 'x-apisports-key': key },
            params: { league: KLEAGUE_ID, season, date }, timeout: 8000,
          });
          return (data.response||[]).map((g: any) => ({
            homeTeam:  g.teams?.home?.name,
            awayTeam:  g.teams?.away?.name,
            homeGoals: g.goals?.home??0,
            awayGoals: g.goals?.away??0,
            status:    g.fixture?.status?.long,
          }));
        });
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
        JSON.stringify({ success:true, data:{ date, league:'K League 1', scores },
          timestamp:new Date().toISOString(), source:'API-Sports', cached:false }));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});
```

## 8-3. functions/getLckResults.ts

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import { cachedFetch } from '../../../shared/src/cache';

const LOL_BASE    = 'https://esports-api.lolesports.com/persisted/gw';
const LCK_ID      = '98767991314006698';
const LOL_API_KEY = '0TvQnueqKa5mxJntVWt0w4LpLfEkrV1Ta8rQBb9Z'; // 공개 키

export const getLckResultsFunction = new GameFunction({
  name: 'get_lck_results',
  description: 'LCK (League of Legends Champions Korea) match schedule and results.',
  args: [{ name: 'type', description: '"live" or "schedule", default schedule' }] as const,
  executable: async (args) => {
    try {
      const type = args.type || 'schedule';
      const hdrs = { 'x-api-key': LOL_API_KEY };
      if (type === 'live') {
        const { data } = await axios.get(`${LOL_BASE}/getLive`,
          { params:{ hl:'en-US' }, headers:hdrs, timeout:8000 });
        return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
          JSON.stringify({ success:true, data:data.data?.schedule,
            source:'Riot LoL Esports API', cached:false }));
      }
      const events = await cachedFetch('lck_schedule', 300, async () => {
        const { data } = await axios.get(`${LOL_BASE}/getSchedule`,
          { params:{ hl:'en-US', leagueId:LCK_ID }, headers:hdrs, timeout:8000 });
        return data.data?.schedule?.events?.slice(0,10) || [];
      });
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
        JSON.stringify({ success:true, data:{ events },
          source:'Riot LoL Esports API', cached:false }));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});
```

## 8-4. workers/ksportsWorker.ts ← 신규

```typescript
import { GameWorker } from '@virtuals-protocol/game';
import { getKboScoresFunction }  from '../functions/getKboScores';
import { getKLeagueFunction }    from '../functions/getKLeague';
import { getLckResultsFunction } from '../functions/getLckResults';

export const ksportsWorker = new GameWorker({
  id: 'ksports_data_worker',
  name: 'K-Sports Data Worker',
  description: 'KBO baseball scores, K League football results, LCK esports data.',
  functions: [getKboScoresFunction, getKLeagueFunction, getLckResultsFunction],
  getEnvironment: async () => ({
    currentDate: new Date().toISOString().slice(0,10),
    timezone: 'Asia/Seoul',
  }),
});
```

## 8-5. index.ts ← 신규

```typescript
import 'dotenv/config';
import { GameAgent } from '@virtuals-protocol/game';
import { ksportsWorker } from './workers/ksportsWorker';
import { logger } from '../../shared/src/logger';
import { startServer } from './server';

if (!process.env.GAME_API_KEY) { logger.error('FATAL: GAME_API_KEY not set'); process.exit(1); }

const agent = new GameAgent(process.env.GAME_API_KEY, {
  name: 'KSports Intelligence API',
  goal: 'Provide Korean sports data including baseball, football, and esports.',
  description: 'Capability Provider for KBO, K League, and LCK esports data.',
  workers: [ksportsWorker],
  getAgentState: async () => ({
    status:'active', agentType:'capability_provider',
    capabilities:['kbo_scores','kleague_scores','lck_results'],
  }),
});

async function main() {
  startServer(parseInt(process.env.KSPORTS_PORT||'3002',10));
  await agent.init();
  logger.info('✅ KSports Agent started');
  await agent.run();
}
main().catch(err=>{ logger.error('Agent crashed: '+err.message); process.exit(1); });
```

## 8-6. server.ts ← 신규

```typescript
import express from 'express';
import { getKboScoresFunction }  from './functions/getKboScores';
import { getKLeagueFunction }    from './functions/getKLeague';
import { getLckResultsFunction } from './functions/getLckResults';
import { logger } from '../../shared/src/logger';

async function callFn(fn: any, args: Record<string, string>) {
  const result = await fn.executable(args);
  return JSON.parse(result.message);
}

export function startServer(port: number) {
  const app = express();
  app.use(express.json());
  app.use((req, res, next) => {
    if (!req.headers['x-rapidapi-key'] && !req.headers['x-api-key'])
      return res.status(401).json({ error: 'API key required' });
    next();
  });
  app.get('/health', (_, res) => res.json({ status: 'ok', agent: 'ksports' }));
  app.get('/ksports/kbo', async (req, res) => {
    try { res.json(await callFn(getKboScoresFunction, { date: String(req.query.date || '') })); }
    catch (e: any) { res.status(500).json({ error: e.message }); }
  });
  app.get('/ksports/kleague', async (req, res) => {
    try { res.json(await callFn(getKLeagueFunction, {
      type: String(req.query.type || 'scores'), date: String(req.query.date || '') })); }
    catch (e: any) { res.status(500).json({ error: e.message }); }
  });
  app.get('/ksports/lck', async (req, res) => {
    try { res.json(await callFn(getLckResultsFunction, { type: String(req.query.type || 'schedule') })); }
    catch (e: any) { res.status(500).json({ error: e.message }); }
  });
  app.listen(port, () => logger.info(`KSports API listening on port ${port}`));
}
```

-----

# 9. Agent 4 — K-Food & Culture

📁 `packages/agent-kfood/src/`

## 9-1. functions/getTourismTrend.ts

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import { cachedFetch } from '../../../shared/src/cache';

export const getTourismTrendFunction = new GameFunction({
  name: 'get_korea_tourism',
  description: 'Korean festivals and cultural events. Source: Korea Tourism Organization.',
  args: [
    { name: 'area_code', description: '1=Seoul 2=Incheon 6=Busan 39=Jeju, default 1' },
  ] as const,
  executable: async (args) => {
    try {
      const key = process.env.PUBLIC_DATA_DECODING_KEY;
      if (!key) throw new Error('PUBLIC_DATA_DECODING_KEY not set');
      const areaCode = args.area_code || '1';
      const today = new Date().toISOString().slice(0,10).replace(/-/g,'');
      const events = await cachedFetch(`tourism_${areaCode}_${today}`,
        parseInt(process.env.CACHE_TTL_TREND||'900',10), async () => {
          const { data } = await axios.get(
            'https://apis.data.go.kr/B551011/KorService1/searchFestival1', {
            params: { serviceKey:key, MobileOS:'ETC', MobileApp:'KCultureBot',
              _type:'json', areaCode, eventStartDate:today, numOfRows:10, pageNo:1 },
            timeout: 8000 });
          const items = data.response?.body?.items?.item || [];
          return (Array.isArray(items)?items:[items]).map((x:any)=>({
            title:x.title, addr:x.addr1,
            startDate:x.eventstartdate, endDate:x.eventenddate, tel:x.tel,
          }));
        });
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
        JSON.stringify({ success:true, data:{ events, areaCode, date:today },
          timestamp:new Date().toISOString(), source:'Korea Tourism Organization', cached:false }));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});
```

## 9-2. functions/getFoodTrend.ts ← 신규

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { cachedFetch } from '../../../shared/src/cache';

export const getFoodTrendFunction = new GameFunction({
  name: 'get_kfood_trend',
  description: 'Returns trending Korean food topics and popular Korean recipes globally.',
  args: [{ name: 'category', description: '"recipe" or "restaurant" or "export", default recipe' }] as const,
  executable: async (args) => {
    try {
      const category = args.category || 'recipe';
      const trends = await cachedFetch(`food_trend_${category}`, 1800,
        () => fetchFoodTrends(category));
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
        JSON.stringify({ success:true, data:{ category, trends },
          timestamp:new Date().toISOString(), source:'Maangchi / Naver Food', cached:false }));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});

async function fetchFoodTrends(category: string) {
  if (category === 'recipe') {
    const { data } = await axios.get('https://www.maangchi.com/recipe',
      { headers:{ 'User-Agent':'Mozilla/5.0' }, timeout:10000 });
    const $ = cheerio.load(data);
    const recipes: any[] = [];
    $('article.recipe-card').slice(0, 10).each((i, el) => {
      recipes.push({
        rank: i + 1,
        title: $(el).find('h2,h3').first().text().trim(),
        url:   $(el).find('a').attr('href') || '',
      });
    });
    return recipes;
  }
  return [{ note: `Category '${category}' not yet implemented` }];
}
```

## 9-3. functions/getConvenienceStore.ts ← 신규

```typescript
import { GameFunction, ExecutableGameFunctionResponse, ExecutableGameFunctionStatus }
  from '@virtuals-protocol/game';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { cachedFetch } from '../../../shared/src/cache';

export const getConvenienceStoreFunction = new GameFunction({
  name: 'get_convenience_store_trend',
  description:
    'Returns trending convenience store food items in Korea (GS25, CU, 7-Eleven). ' +
    'Korean convenience store food is a major Hallyu trend globally.',
  args: [
    { name: 'brand', description: '"gs25" or "cu" or "all", default all' },
  ] as const,
  executable: async (args) => {
    try {
      const brand = args.brand || 'all';
      const items = await cachedFetch(`cvs_${brand}`, 3600,
        () => fetchCvsItems(brand));
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Done,
        JSON.stringify({ success:true, data:{ brand, items },
          timestamp:new Date().toISOString(), source:'GS25/CU news aggregation', cached:false }));
    } catch (e: any) {
      return new ExecutableGameFunctionResponse(ExecutableGameFunctionStatus.Failed, e.message);
    }
  },
});

async function fetchCvsItems(brand: string) {
  const query = brand === 'cu' ? 'CU편의점 신상품' : 'GS25 신상품';
  const url = `https://search.naver.com/search.naver?where=news&query=${encodeURIComponent(query)}&sort=1`;
  const { data } = await axios.get(url,
    { headers:{ 'User-Agent':'Mozilla/5.0' }, timeout:8000 });
  const $ = cheerio.load(data);
  const items: any[] = [];
  $('ul.list_news > li').slice(0, 5).each((i, el) => {
    items.push({
      rank:  i + 1,
      title: $(el).find('a.news_tit').text().trim(),
      date:  $(el).find('span.info').last().text().trim(),
      url:   $(el).find('a.news_tit').attr('href') || '',
    });
  });
  return items;
}
```

## 9-4. workers/kfoodWorker.ts ← 신규

```typescript
import { GameWorker } from '@virtuals-protocol/game';
import { getTourismTrendFunction }     from '../functions/getTourismTrend';
import { getFoodTrendFunction }        from '../functions/getFoodTrend';
import { getConvenienceStoreFunction } from '../functions/getConvenienceStore';

export const kfoodWorker = new GameWorker({
  id: 'kfood_data_worker',
  name: 'K-Food & Culture Worker',
  description: 'Korean food trends, tourism events, and convenience store new items.',
  functions: [getTourismTrendFunction, getFoodTrendFunction, getConvenienceStoreFunction],
  getEnvironment: async () => ({
    currentDate: new Date().toISOString().slice(0,10),
    timezone: 'Asia/Seoul',
  }),
});
```

## 9-5. index.ts ← 신규

```typescript
import 'dotenv/config';
import { GameAgent } from '@virtuals-protocol/game';
import { kfoodWorker } from './workers/kfoodWorker';
import { logger } from '../../shared/src/logger';
import { startServer } from './server';

if (!process.env.GAME_API_KEY) { logger.error('FATAL: GAME_API_KEY not set'); process.exit(1); }

const agent = new GameAgent(process.env.GAME_API_KEY, {
  name: 'KFood Culture API',
  goal: 'Provide Korean food trends, tourism, and convenience store data.',
  description: 'Capability Provider for K-Food and Korean cultural trends.',
  workers: [kfoodWorker],
  getAgentState: async () => ({
    status:'active', agentType:'capability_provider',
    capabilities:['tourism','food_trend','convenience_store'],
  }),
});

async function main() {
  startServer(parseInt(process.env.KFOOD_PORT||'3003',10));
  await agent.init();
  logger.info('✅ KFood Agent started');
  await agent.run();
}
main().catch(err=>{ logger.error('Agent crashed: '+err.message); process.exit(1); });
```

## 9-6. server.ts ← 신규

```typescript
import express from 'express';
import { getTourismTrendFunction }     from './functions/getTourismTrend';
import { getFoodTrendFunction }        from './functions/getFoodTrend';
import { getConvenienceStoreFunction } from './functions/getConvenienceStore';
import { logger } from '../../shared/src/logger';

async function callFn(fn: any, args: Record<string, string>) {
  const result = await fn.executable(args);
  return JSON.parse(result.message);
}

export function startServer(port: number) {
  const app = express();
  app.use(express.json());
  app.use((req, res, next) => {
    if (!req.headers['x-rapidapi-key'] && !req.headers['x-api-key'])
      return res.status(401).json({ error: 'API key required' });
    next();
  });
  app.get('/health', (_, res) => res.json({ status: 'ok', agent: 'kfood' }));
  app.get('/kfood/tourism', async (req, res) => {
    try { res.json(await callFn(getTourismTrendFunction, { area_code: String(req.query.area || '1') })); }
    catch (e: any) { res.status(500).json({ error: e.message }); }
  });
  app.get('/kfood/trend', async (req, res) => {
    try { res.json(await callFn(getFoodTrendFunction, { category: String(req.query.category || 'recipe') })); }
    catch (e: any) { res.status(500).json({ error: e.message }); }
  });
  app.get('/kfood/cvs', async (req, res) => {
    try { res.json(await callFn(getConvenienceStoreFunction, { brand: String(req.query.brand || 'all') })); }
    catch (e: any) { res.status(500).json({ error: e.message }); }
  });
  app.listen(port, () => logger.info(`KFood API listening on port ${port}`));
}
```

-----

# 10. 맥미니 M4 배포 (PM2 + Cloudflare Tunnel)

## 10-1. ecosystem.config.js — 경로 확인 후 작성

먼저 아래 명령어로 실제 경로를 확인해요.

```bash
whoami   # → austin (예시)
pwd      # → /Users/austin/kculture-agents 처럼 나와야 함
```

`kculture-agents/ecosystem.config.js`

```javascript
module.exports = {
  apps: [
    {
      name: 'kpop-agent',
      script: 'ts-node',
      args: 'packages/agent-kpop/src/index.ts',
      cwd: '/Users/YOUR_USERNAME/kculture-agents', // whoami 결과로 변경
      watch: false,
      env: { NODE_ENV:'production', KPOP_PORT:'3000' },
      error_file: './logs/kpop-err.log',
      out_file:   './logs/kpop-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      restart_delay: 5000,
      max_restarts: 10,
    },
    {
      name: 'kdrama-agent',
      script: 'ts-node',
      args: 'packages/agent-kdrama/src/index.ts',
      cwd: '/Users/YOUR_USERNAME/kculture-agents',
      watch: false,
      env: { NODE_ENV:'production', KDRAMA_PORT:'3001' },
      error_file: './logs/kdrama-err.log',
      out_file:   './logs/kdrama-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      restart_delay: 5000, max_restarts: 10,
    },
    {
      name: 'ksports-agent',
      script: 'ts-node',
      args: 'packages/agent-ksports/src/index.ts',
      cwd: '/Users/YOUR_USERNAME/kculture-agents',
      watch: false,
      env: { NODE_ENV:'production', KSPORTS_PORT:'3002' },
      error_file: './logs/ksports-err.log',
      out_file:   './logs/ksports-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      restart_delay: 5000, max_restarts: 10,
    },
    {
      name: 'kfood-agent',
      script: 'ts-node',
      args: 'packages/agent-kfood/src/index.ts',
      cwd: '/Users/YOUR_USERNAME/kculture-agents',
      watch: false,
      env: { NODE_ENV:'production', KFOOD_PORT:'3003' },
      error_file: './logs/kfood-err.log',
      out_file:   './logs/kfood-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      restart_delay: 5000, max_restarts: 10,
    },
    {
      name: 'cloudflare-tunnel',
      script: 'cloudflared',
      args: 'tunnel run kculture-tunnel',
      interpreter: 'none',
      restart_delay: 3000,
      max_restarts: 20,
    },
  ],
};
```

## 10-2. PM2 시작 & 자동실행 등록

```bash
mkdir -p logs

# 시작
pm2 start ecosystem.config.js

# 상태 확인 — 5개 모두 'online' 이어야 함
pm2 status

# ── 정상 실행 시 출력 예시 ──────────────────────────────
# ┌─────────────────────┬────┬─────────┬───────┐
# │ name                │ id │ status  │ cpu   │
# ├─────────────────────┼────┼─────────┼───────┤
# │ kpop-agent          │ 0  │ online  │ 0%    │
# │ kdrama-agent        │ 1  │ online  │ 0%    │
# │ ksports-agent       │ 2  │ online  │ 0%    │
# │ kfood-agent         │ 3  │ online  │ 0%    │
# │ cloudflare-tunnel   │ 4  │ online  │ 0%    │
# └─────────────────────┴────┴─────────┴───────┘

# 맥미니 재시작 후 자동실행 등록 (최초 1회)
pm2 startup
# → 출력된 sudo 명령어를 그대로 복사해서 실행
pm2 save

# 로그 확인
pm2 logs kdrama-agent --lines 20

# ── 정상 로그 예시 ──────────────────────────────────────
# 2025-03-01 09:00:01 [INFO] KDrama API listening on port 3001
# 2025-03-01 09:00:02 [INFO] ✅ KDrama Agent started
```

## 10-3. Cloudflare Tunnel 설정

> ⚠️ **WARNING** RapidAPI에 등록하려면 도메인이 있어야 해요. `trycloudflare.com` 임시 URL은 RapidAPI 검수를 통과하지 못해요. 도메인이 없다면 Cloudflare에서 무료 도메인 등록하거나 Namecheap에서 $10/년짜리 구매해요.

```bash
# Step 1: Cloudflare 로그인
cloudflared tunnel login

# Step 2: 터널 생성
cloudflared tunnel create kculture-tunnel
# → Tunnel ID 출력됨 (예: a1b2c3d4-xxxx) → 메모

# Step 3: DNS 연결
cloudflared tunnel route dns kculture-tunnel api.yourdomain.com

# Step 4: 설정파일 생성
mkdir -p ~/.cloudflared
cat > ~/.cloudflared/config.yml << 'EOF'
tunnel: YOUR_TUNNEL_ID
credentials-file: /Users/YOUR_USERNAME/.cloudflared/YOUR_TUNNEL_ID.json

ingress:
  - hostname: api.yourdomain.com
    service: http://localhost:3000
  - hostname: kdrama.yourdomain.com
    service: http://localhost:3001
  - hostname: ksports.yourdomain.com
    service: http://localhost:3002
  - hostname: kfood.yourdomain.com
    service: http://localhost:3003
  - service: http_status:404
EOF
```

## 10-4. 절전 방지 & 헬스체크

```bash
# 절전 완전 비활성화
sudo pmset -a sleep 0 disksleep 0
sudo pmset -a displaysleep 30   # 화면만 30분 후 끄기

# scripts/health-check.sh
cat > scripts/health-check.sh << 'EOF'
#!/bin/bash
for kv in 'kpop:3000' 'kdrama:3001' 'ksports:3002' 'kfood:3003'; do
  NAME=${kv%%:*}; PORT=${kv##*:}
  CODE=$(curl -s -o /dev/null -w '%{http_code}' http://localhost:$PORT/health)
  [ "$CODE" = '200' ] && echo "✅ $NAME OK" || echo "❌ $NAME DOWN (HTTP $CODE)"
done
pm2 status
EOF
chmod +x scripts/health-check.sh

# 실행
./scripts/health-check.sh
```

-----

# 11. RapidAPI — 핵심 수익 채널

> ✅ **NOTE** RapidAPI가 가장 예측 가능하고 본인 노력으로 키울 수 있는 유일한 수익 채널이에요. ACP 호출료나 Virtuals 토큰에 기대지 말고 여기에 집중해요.

## 11-1. 1단계: K-Drama 에이전트만 먼저 등록

4개 동시 등록이 아니라 K-Drama 1개로 시작해요. 구독자가 생기면 나머지를 추가해요.

**Step 1 — Provider 계정 & Stripe 연결**

- → https://rapidapi.com/provider 가입
- → ‘Payout Settings’ → Stripe 계정 연결 (반드시 미리 해야 수익 수령 가능)

**Step 2 — K-Drama API 등록 (1개만 먼저)**

- → ‘My APIs’ → ‘Add New API’
- → Name: `Korea Drama & Movie Intelligence API`
- → Category: `Entertainment` → Sub-category: `Movies`
- → Short Description: `Real-time Korean drama ratings, box office, Netflix Korea trends`
- → Base URL: `https://kdrama.yourdomain.com`

**Step 3 — 엔드포인트 3개 등록**

```
GET /kdrama/boxoffice  → period(daily/weekly), date(YYYYMMDD)
GET /kdrama/ratings    → top_n
GET /kdrama/streaming  → platform(netflix/wavve), limit

# 나중에 구독자 생기면 추가:
GET /kpop/chart, /ksports/kbo, /kfood/tourism ...
```

**Step 4 — 초기 가격 설정 (구독자 확보 최우선)**

|플랜   |요청 수        |가격     |목적          |
|-----|------------|-------|------------|
|Free |50 req/월    |$0     |장벽 낮춰서 유입 유도|
|Basic|1,000 req/월 |**$9** |첫 유료 전환 쉽게  |
|Pro  |10,000 req/월|**$29**|실제 사용자용     |


> ⚠️ **WARNING** 처음부터 $29/$99로 시작하면 구독자 0명. 싸게 시작해서 올리는 게 맞아요.

## 11-2. API 문서화 — 구독자 전환의 핵심

각 엔드포인트에 반드시 채워야 할 4가지: (1) 한 줄 설명, (2) 파라미터 + 예시값, (3) 실제 응답 JSON 예시, (4) 에러 코드 설명.

```
// Endpoint Description
Returns daily or weekly Korean movie box office rankings from KOBIS (Korea Film Council).
Data updates daily at 10 AM KST. Reflects the previous day's nationwide theater admissions.

// Parameters
period   : 'daily' or 'weekly'   (default: 'daily')
date     : YYYYMMDD format        (default: yesterday, e.g. '20250301')

// Example Response
{
  "success": true,
  "data": {
    "period": "daily",
    "targetDt": "20250301",
    "movies": [
      { "rank": 1, "movieNm": "파묘", "movieNmEn": "Exhuma",
        "openDt": "2024-02-22", "salesAmt": "2847392000",
        "audiCnt": "341821", "audiAcc": "12847392" }
    ]
  },
  "source": "KOBIS (kobis.or.kr)",
  "timestamp": "2025-03-01T10:00:00.000Z"
}
```

## 11-3. RapidAPI SEO — 검색 노출 전략

|항목      |전략                                                                      |
|--------|------------------------------------------------------------------------|
|API 이름  |`Korea` + 카테고리 키워드 포함. 예: `Korea Drama API`                             |
|설명 첫 문장 |검색어 포함. `Real-time Korean drama ratings and Netflix Korea trending data`|
|태그      |`kdrama, korea, kpop, netflix, korean-entertainment, hallyu` (최대 5개)    |
|카테고리    |Entertainment → Movies 또는 TV Shows                                      |
|업데이트 주기 |주 1회 이상 엔드포인트 추가 or 문서 개선                                               |
|사용 예시 코드|Python, JS, curl 3가지 코드 예시 제공                                           |

## 11-4. 구독자 → 확장 결정 기준

|달성 기준              |다음 액션                         |하지 말아야 할 것         |
|-------------------|------------------------------|-------------------|
|유료 구독자 0명 (1개월)    |문서 개선, 설명 재작성, 가격 인하 테스트      |에이전트 추가 ✗ / 토큰 런칭 ✗|
|유료 구독자 1~5명        |K-Pop 에이전트 추가, 사용자 피드백 수집     |아직 토큰 런칭 ✗         |
|월 수익 $50 이상        |K-Sports / K-Food 추가, 가격 점진 인상|토큰은 아직 선택          |
|월 수익 $200 이상 + 커뮤니티|Virtuals 토큰 런칭 검토 가능          |이 단계 전엔 토큰 비추천     |

-----

# 12. Virtuals Protocol 토큰 런칭 (선택사항)

> 🚫 **CRITICAL** 이 섹션은 Section 11 기준 **월 수익 $200 이상 달성 후**에 읽어요. 그 전에 진행하면 비용만 발생하고 수익은 거의 없는 구조예요.

## 12-1. 수익 구조 현실

|수익 채널    |설명                                       |현실적 기대                            |
|---------|-----------------------------------------|----------------------------------|
|ACP 호출료  |다른 AI 에이전트가 내 API를 사서 쓸 때 발생             |생태계 초기. 월 $0~$5. 기대하지 말 것         |
|토큰 거래 수수료|내 에이전트 토큰이 거래될 때마다 수수료                   |거래량에 달림. 0이거나 돌발 수익. 예측 불가        |
|투입 비용    |에이전트 1개당 1,000 $VIRTUAL (현재 약 $500~1,000)|4개 런칭 시 $2,000~4,000 선투입. 회수 보장 없음|


> ⚠️ **WARNING** 실제 Virtuals 운영 사례: ACP 수익 $1 미만, 테스트 비용 $500 이상. 토큰 수수료 수익은 커뮤니티/인플루언서/타이밍 없이는 발생하지 않아요.

## 12-2. 진행 결정 체크리스트

아래 항목 중 하나라도 NO면 토큰 런칭을 미뤄요.

- [ ] RapidAPI 월 수익 $200 이상 달성했다 (기술 검증 완료)
- [ ] K-Culture 관련 SNS 팔로워 1,000명 이상 OR 인플루언서와 협업 채널 있다
- [ ] $VIRTUAL 투입 비용($500~1,000/에이전트)이 손해가 돼도 감당할 수 있다
- [ ] 토큰 거래량 없이 0원이 될 가능성을 충분히 인지했다
- [ ] ‘단기 투기 수익’이 아니라 ‘장기 생태계 포지셔닝’이 목적이다

## 12-3. 조건 충족 시 진행 순서 (에이전트 1개 먼저)

**Step 1 — 지갑 준비**

- MetaMask 설치 → Base 네트워크 추가 (Chain ID: 8453)
- $VIRTUAL 토큰 준비: 에이전트 1개당 1,000 $VIRTUAL
- Bridge: https://bridge.virtuals.io (이더리움 → Base)
- ⚠️ 4개 동시 런칭 말고 K-Drama 1개만 먼저 시작

**Step 2 — 에이전트 등록 (1개만)**

- → https://app.virtuals.io → 지갑 연결
- → ‘Create Agent’ → ‘Pegasus Launch’
- → Name: `K-Drama Intelligence` / Ticker: `KDRAMA`
- → Worker URL: `https://kdrama.yourdomain.com`
- → 1,000 $VIRTUAL 지불 → 승인
- → 나머지 3개는 이 에이전트 토큰 거래량 보고 결정

**Step 3 — ACP Capability 등록**

- Virtuals Dashboard → ACP → ‘Register Capability’
- 호출 가격: 0.05 $VIRTUAL/call
- Description: `Real-time Korean box office, drama ratings, Netflix Korea trends`

**Step 4 — 토큰 거래량 유도**

- 기존 RapidAPI 구독자에게 토큰 런칭 공지
- K-Culture 커뮤니티(Reddit r/kdrama 등)에 에이전트 소개
- 1개월 후 거래량 데이터 보고 나머지 에이전트 런칭 여부 결정

-----

# 13. 에러 처리 & 테스트

## 13-1. 자주 발생하는 에러

|에러                          |원인 & 해결                                                   |
|----------------------------|----------------------------------------------------------|
|`GAME_API_KEY invalid`      |console.game.virtuals.io에서 키 재발급. 무료 티어 rate limit 시 1분 대기|
|`Cannot find module @shared`|shared/package.json 없음 → Section 3-2 내용 생성                |
|`KOBIS 오류코드 00`             |targetDt를 오늘 날짜로 설정 시 발생 → 어제(D-1) 날짜 사용                  |
|`API-Sports 499`            |일일 한도 초과 (무료 100/day) → 유료 플랜 업그레이드 또는 다음날 재시도            |
|`Cheerio 빈 배열`              |KBS/Naver HTML 구조 변경 → 크롬 개발자도구로 셀렉터 재확인                  |
|`pm2 status 'errored'`      |`pm2 logs [name] --lines 50` 확인. 보통 .env 키 누락             |
|`Cloudflare tunnel 401`     |config.yml의 터널 ID 또는 credentials 경로 확인                    |
|`PUBLIC_DATA 9999 에러`       |Encoding/Decoding Key 혼용 → 두 키 교체해서 테스트                   |

## 13-2. 단계별 테스트 명령어

아래 순서대로 실행해요 — 하나씩 통과 확인 후 다음으로

```bash
# ── Step 1: 환경변수 확인
node -e "require('dotenv').config(); const k=process.env; console.log({
  GAME:    k.GAME_API_KEY    ? 'OK' : 'MISSING',
  KOBIS:   k.KOBIS_API_KEY   ? 'OK' : 'MISSING',
  SPORTS:  k.API_SPORTS_KEY  ? 'OK' : 'MISSING',
  DATA:    k.PUBLIC_DATA_DECODING_KEY ? 'OK' : 'MISSING',
})"

# ── Step 2: KOBIS API 직접 테스트
YESTERDAY=$(date -v-1d '+%Y%m%d')
curl "http://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=YOUR_KOBIS_KEY&targetDt=$YESTERDAY"
# 정상: {"boxOfficeResult":{"dailyBoxOfficeList":[{"rank":"1",...}]}}

# ── Step 3: API-Sports KBO 테스트
curl -H "x-apisports-key: YOUR_KEY" "https://v1.baseball.api-sports.io/games?league=5&season=2025"
# 정상: {"response":[...]}

# ── Step 4: 한국관광공사 API 테스트
TODAY=$(date '+%Y%m%d')
curl "https://apis.data.go.kr/B551011/KorService1/searchFestival1?serviceKey=DECODING_KEY&MobileOS=ETC&MobileApp=test&_type=json&eventStartDate=$TODAY&numOfRows=3&pageNo=1"
# 정상: {"response":{"body":{"items":{"item":[...]}}}}

# ── Step 5: K-Drama 에이전트 단독 실행
npm run dev:kdrama
# 정상 로그:
# KDrama API listening on port 3001
# ✅ KDrama Agent started

# ── Step 6: 헬스체크
curl http://localhost:3001/health
# 정상: {"status":"ok","agent":"kdrama"}

# ── Step 7: 전체 PM2 실행 (1단계는 kdrama만)
pm2 start ecosystem.config.js --only kdrama-agent,cloudflare-tunnel
pm2 status

# ── Step 8: 헬스체크 스크립트
./scripts/health-check.sh
```

-----

# 14. 단계별 실행 체크리스트

> ⚠️ **WARNING** Phase 1~2가 완료되기 전까지 Phase 3, 4로 넘어가지 마세요. 검증 없는 확장은 시간과 비용 낭비예요.

## ✅ Phase 1 — K-Drama 에이전트 1개 구축 (Day 1~5)

- [ ] Node.js v20, PM2, ts-node, typescript 설치 완료
- [ ] GAME API Key, KOBIS, API-Sports 키 3개만 먼저 발급
- [ ] `packages/agent-kdrama` 코드만 먼저 작성
- [ ] `npm run dev:kdrama` — 에러 없이 ‘KDrama Agent started’ 출력
- [ ] `curl /health` → `{status: 'ok'}` 확인
- [ ] `curl /kdrama/boxoffice` → 실제 영화 데이터 JSON 반환 확인
- [ ] `curl /kdrama/ratings` → 드라마 시청률 데이터 반환 확인
- [ ] `curl /kdrama/streaming` → Netflix Korea 트렌드 반환 확인

## ✅ Phase 2 — RapidAPI 등록 & 첫 구독자 (Day 6~14)

- [ ] Cloudflare Tunnel 설정 완료 (도메인 있어야 RapidAPI 검수 통과)
- [ ] PM2로 `kdrama-agent` + `cloudflare-tunnel` 2개만 실행 중
- [ ] RapidAPI에 K-Drama API 등록 완료 (Publish 승인)
- [ ] 각 엔드포인트에 실제 응답 JSON 예시 채워넣기 완료
- [ ] Free($0) / Basic($9) / Pro($29) 가격 설정 완료
- [ ] Playground에서 실제 응답 확인 가능 상태
- [ ] RapidAPI 무료 구독자 1명 이상 유입
- [ ] 유료 구독자 0명이면 → 문서/설명 재작성 후 재시도

## 🔄 Phase 3 — 데이터 보고 확장 (2~6주차, 조건부)

- [ ] Phase 2 유료 구독자 최소 1명 달성 후 진행
- [ ] 구독자 피드백 수집 — 어떤 엔드포인트 가장 많이 쓰는지 확인
- [ ] K-Pop 에이전트 추가 (구독자 요청 있을 때)
- [ ] K-Sports / K-Food 에이전트 추가 (월 수익 $50 이상일 때)
- [ ] ecosystem.config.js에 에이전트 추가 후 `pm2 reload`
- [ ] RapidAPI에 새 엔드포인트 추가 → 기존 구독자에게 공지

## 🎲 Phase 4 — Virtuals 토큰 런칭 (선택, 2개월 이후)

- [ ] ★ **전제조건**: RapidAPI 월 수익 $200 이상 달성
- [ ] ★ **전제조건**: SNS 팔로워 or 커뮤니티 채널 보유
- [ ] $VIRTUAL 투입 비용 리스크 충분히 인지했음
- [ ] K-Drama 에이전트 1개만 먼저 토큰 런칭
- [ ] `pm2 startup + pm2 save` 완료 (24/7 서버 필수)
- [ ] ACP Capability 등록, 호출 가격 설정
- [ ] 1개월 후 거래량 보고 나머지 3개 런칭 여부 결정

-----

# 15. 주의사항

> 🚫 **CRITICAL** **Virtuals 토큰 재무 리스크**: 에이전트 1개당 1,000 $VIRTUAL(약 $500~1,000) 투입 필요. 토큰 거래량이 없으면 수익 $0. ACP 호출료만으로 투입 비용 회수는 현실적으로 불가능해요. Section 12의 진행 결정 체크리스트를 반드시 확인하세요.

> ✅ **NOTE** **RapidAPI 먼저, 토큰 나중**: ACP/토큰 수익을 기다리지 말고 RapidAPI 구독자 확보에 집중해요. 구독자 1명이 토큰 거래량 기다리는 것보다 훨씬 빠르고 확실한 수익이에요.

> ⚠️ **WARNING** **스크래핑 주의**: KBS 뮤직뱅크, FlixPatrol 등 스크래핑 시 캐시 TTL 300초 이상, 초당 1회 미만 유지. 과도한 요청은 IP 차단.

> 🚫 **CRITICAL** **.env 파일 보안**: API 키가 담긴 `.env`는 절대 GitHub에 올리지 말 것. `.gitignore`에 `.env` 반드시 포함. `.env.example`만 Git에 올림.

> ⚠️ **WARNING** **맥미니 인터넷 끊김**: 집 인터넷 장애 시 에이전트 접속 불가. 토큰 런칭 이후엔 Virtuals Uptime % 점수 하락. 중요한 배포/공지 전 인터넷 상태 확인.

> ⚠️ **WARNING** **macOS 자동 업데이트 비활성화**: 시스템 설정 → 소프트웨어 업데이트 → 자동 설치 OFF. 업데이트는 트래픽 없는 새벽 시간대에 수동으로 진행.

-----

# Appendix — 빠른 참조

## 핵심 URL

|서비스                       |URL                                                                          |
|--------------------------|-----------------------------------------------------------------------------|
|Virtuals G.A.M.E Console  |https://console.game.virtuals.io                                             |
|Virtuals Protocol App     |https://app.virtuals.io                                                      |
|공공데이터포털                   |https://www.data.go.kr                                                       |
|KOBIS OpenAPI             |https://www.kobis.or.kr/kobisopenapi                                         |
|API-Sports Dashboard      |https://dashboard.api-sports.io                                              |
|RapidAPI Provider         |https://rapidapi.com/provider                                                |
|MusicBrainz API           |https://musicbrainz.org/doc/MusicBrainz_API                                  |
|Riot LoL Esports API      |https://developer.riotgames.com                                              |
|Naver Developers (DataLab)|https://developers.naver.com                                                 |
|Cloudflare Tunnel 문서      |https://developers.cloudflare.com/cloudflare-one/connections/connect-networks|
|PM2 공식 문서                 |https://pm2.keymetrics.io/docs/usage/quick-start                             |
|G.A.M.E SDK GitHub        |https://github.com/game-by-virtuals/game-node                                |

## 프로젝트 초기화 명령어 (1회 실행)

```bash
# 0. 경로 확인
whoami && pwd

# 1. 프로젝트 생성
mkdir kculture-agents && cd kculture-agents
git init
cat > .gitignore << 'EOF'
node_modules/
.env
dist/
logs/
*.log
EOF

# 2. 폴더 구조 생성
mkdir -p packages/{shared,agent-kpop,agent-kdrama,agent-ksports,agent-kfood}/src/{workers,functions}
mkdir -p scripts logs

# 3. 루트 package.json 생성 (Section 3-1 내용 붙여넣기)
# 4. 각 packages/*/package.json 생성 (Section 3-2, 3-3 내용)
# 5. tsconfig.json 생성 (Section 3-4 내용)
# 6. .env.example 생성 (Section 4-1 내용)
# 7. cp .env.example .env 후 키 채우기

# 8. 의존성 설치
npm install

# 9. K-Drama 에이전트 코드 생성 (Section 7)

# 10. 첫 실행 테스트
npm run dev:kdrama
```

## 변경 이력

|버전      |주요 변경                                                                   |
|--------|------------------------------------------------------------------------|
|v1.0    |최초 작성. AWS EC2 기준                                                       |
|v2.0    |맥미니 M4로 배포 환경 변경. PM2 + Cloudflare Tunnel                               |
|v2.1    |코드 버그 14개 수정 (import 경로, server.ts 누락 등)                                |
|**v3.0**|**현실적 수익화 전략 반영. K-Drama 1개 먼저, RapidAPI 핵심 채널로, Virtuals 토큰 리스크 경고 추가**|
