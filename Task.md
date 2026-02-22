# 🌏 K-Culture AI Agent Platform

## 완전 구현 가이드 v4.0 — Apify Actor 기반

> **K-Drama 1개 먼저 → Apify Store 등록 → 데이터 보고 확장**

|플랫폼        |언어                     |1단계             |배포                 |
|-----------|-----------------------|----------------|-------------------|
|Apify Store|TypeScript / Node.js 20|K-Drama Actor 1개|Apify 클라우드 (서버 불필요)|

-----

## v4.0 핵심 변경사항 (v3.0 대비)

|항목         |v3.0 (이전)              |v4.0 (현재)              |
|-----------|-----------------------|-----------------------|
|플랫폼        |Virtuals Protocol      |**Apify Store**        |
|수익 채널      |RapidAPI 구독            |**Apify 호출당 과금 (PPE)** |
|서버         |맥미니 M4 + PM2           |**Apify 클라우드 (서버 0원)** |
|배포         |Cloudflare Tunnel + PM2|**apify push 명령어 1개**  |
|결제 처리      |Stripe 직접 연결           |**Apify가 자동 처리**       |
|G.A.M.E SDK|필요                     |**불필요 (제거)**           |
|초기 비용      |$2,000~4,000 (토큰)      |**$1/월 (Creator Plan)**|

-----

## 목차

- [0. Apify로 가는 이유](#0-apify로-가는-이유)
- [1. 사전 준비](#1-사전-준비)
- [2. 프로젝트 폴더 구조](#2-프로젝트-폴더-구조)
- [3. package.json 전체](#3-packagejson-전체)
- [4. 환경변수](#4-환경변수)
- [5. 공통 유틸리티](#5-공통-유틸리티)
- [6. K-Drama Actor (1단계)](#6-k-drama-actor-1단계)
- [7. K-Pop Actor (2단계)](#7-k-pop-actor-2단계)
- [8. K-Sports Actor (2단계)](#8-k-sports-actor-2단계)
- [9. K-Food Actor (2단계)](#9-k-food-actor-2단계)
- [10. Apify 배포](#10-apify-배포)
- [11. Apify Store 수익화](#11-apify-store-수익화)
- [12. 테스트](#12-테스트)
- [13. 단계별 실행 체크리스트](#13-단계별-실행-체크리스트)
- [14. 주의사항](#14-주의사항)
- [Appendix](#appendix--빠른-참조)

-----

## 0. Apify로 가는 이유

### 0-1. 기존 구조의 문제

|문제    |v3.0 상황                         |
|------|--------------------------------|
|서버 관리 |맥미니 24시간 켜두기, 절전 방지, 인터넷 끊김 리스크 |
|결제 처리 |Stripe 직접 연결, 세금 처리, 환불 처리      |
|토큰 비용 |Virtuals 에이전트 1개당 $500~1,000 선투입|
|배포 복잡도|PM2 + Cloudflare Tunnel + 도메인 설정|

### 0-2. Apify로 해결되는 것들

```
서버 관리      → Apify 클라우드가 대신
결제 처리      → Apify가 자동 처리 (개발자는 80% 수령)
배포           → apify push 명령어 하나
수익화         → Actor.charge() 한 줄 추가로 끝
노출           → Apify Store 5만+ 월간 사용자에게 자동 노출
```

### 0-3. 현실적 수익 기대치 (보수적)

|시점 |기대 수익    |비고          |
|---|---------|------------|
|1개월|$0       |인지도 없음, 정상  |
|3개월|$0~$20   |무료 사용자 유입 시작|
|6개월|$20~$100 |유료 전환 1~5명  |
|1년 |$100~$500|꾸준히 관리하면    |


> ⚠️ **솔직하게** — 첫 $1 버는 데 몇 달 걸릴 수 있어요. 그게 정상이에요. 목표는 수익 경험이지 생계가 아니에요.

-----

## 1. 사전 준비

### 1-1. 로컬 환경 세팅

```bash
# Node.js v20 확인
node --version   # v20.x.x 이어야 함
# 없으면: brew install node@20

# Apify CLI 설치
npm install -g apify-cli
apify --version  # 확인

# TypeScript 설치
npm install -g typescript ts-node
```

### 1-2. Apify 계정 설정

**Step 1 — 계정 가입**

- https://apify.com 가입 (GitHub 계정으로 가능)

**Step 2 — Creator Plan 구독 ($1/월)**

- https://apify.com/pricing/creator-plan
- $1/월로 $500 플랫폼 크레딧 제공 (6개월)
- 개발/테스트용으로 충분

**Step 3 — CLI 로그인**

```bash
apify login
# 브라우저 열림 → 로그인 → 완료
```

**Step 4 — Payout 설정 (수익 수령)**

- Apify Console → Settings → Payouts
- Stripe 또는 PayPal 연결
- ⚠️ 이거 먼저 해야 나중에 수익 수령 가능

### 1-3. 필수 API 키 발급

**KOBIS (영화진흥위원회) — K-Drama Actor 필수**

- https://www.kobis.or.kr/kobisopenapi 가입
- ‘키 발급/관리’ → REST API 키 발급
- 즉시 사용 가능, 무료

**API-Sports (KBO/K리그) — K-Sports Actor 필수**

- https://api-sports.io 가입
- Dashboard → API Key 복사
- 무료: 100 req/day (개발용 충분)

**공공데이터포털 — K-Food Actor 필수**

- https://www.data.go.kr 가입
- 마이페이지 → 개발계정 → Decoding Key 복사

**Naver Developer — K-Pop Actor 선택**

- https://developers.naver.com 앱 등록
- Client ID + Client Secret 발급
- 없으면 Mock 데이터로 대체

-----

## 2. 프로젝트 폴더 구조

Apify Actor는 각각 독립된 프로젝트예요. 한 리포에 여러 Actor를 폴더로 구분해요.

```
kculture-actors/
├── .env                        # 로컬 테스트용 키 (Git 제외)
├── .env.example                # 키 없는 템플릿 (Git 포함)
├── .gitignore
│
├── actors/
│   ├── kdrama/                 # ← 1단계: 이것만 먼저
│   │   ├── .actor/
│   │   │   └── actor.json      # Apify Actor 메타데이터
│   │   ├── src/
│   │   │   ├── main.ts         # Actor 진입점
│   │   │   ├── boxoffice.ts
│   │   │   ├── ratings.ts
│   │   │   └── streaming.ts
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── README.md           # Apify Store 노출 설명
│   │
│   ├── kpop/                   # 2단계
│   │   ├── .actor/actor.json
│   │   ├── src/main.ts
│   │   ├── package.json
│   │   └── README.md
│   │
│   ├── ksports/                # 2단계
│   │   ├── .actor/actor.json
│   │   ├── src/main.ts
│   │   ├── package.json
│   │   └── README.md
│   │
│   └── kfood/                  # 2단계
│       ├── .actor/actor.json
│       ├── src/main.ts
│       ├── package.json
│       └── README.md
│
└── shared/                     # 공통 유틸
    └── src/
        ├── cache.ts
        ├── errors.ts
        └── types.ts
```

-----

## 3. package.json 전체

### 3-1. actors/kdrama/package.json

```json
{
  "name": "kculture-kdrama-actor",
  "version": "1.0.0",
  "description": "Korean drama box office, ratings, and streaming trends",
  "main": "dist/main.js",
  "scripts": {
    "start": "node dist/main.js",
    "build": "tsc",
    "dev": "ts-node src/main.ts"
  },
  "dependencies": {
    "apify": "^3.2.0",
    "axios": "^1.6.0",
    "cheerio": "^1.0.0",
    "node-cache": "^5.1.2"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/cheerio": "^0.22.35",
    "typescript": "^5.4.0",
    "ts-node": "^10.9.2"
  }
}
```

### 3-2. actors/kdrama/tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "lib": ["ES2022"],
    "outDir": "./dist",
    "rootDir": "./src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

### 3-3. actors/kdrama/.actor/actor.json

```json
{
  "actorSpecification": 1,
  "name": "korea-drama-intelligence",
  "title": "Korea Drama & Movie Intelligence API",
  "description": "Real-time Korean drama ratings, box office rankings, and Netflix Korea streaming trends. Perfect for K-drama fans, researchers, and entertainment apps.",
  "version": "1.0.0",
  "input": "$INPUT_SCHEMA",
  "dockerfile": "./Dockerfile",
  "categories": ["ENTERTAINMENT", "DATA_EXTRACTION"],
  "defaultRunOptions": {
    "build": "latest",
    "timeoutSecs": 60,
    "memoryMbytes": 256
  }
}
```

### 3-4. actors/kdrama/.actor/INPUT_SCHEMA.json

```json
{
  "title": "Korea Drama Intelligence",
  "type": "object",
  "schemaVersion": 1,
  "properties": {
    "action": {
      "title": "Action",
      "type": "string",
      "description": "What data to fetch",
      "enum": ["boxoffice", "ratings", "streaming"],
      "enumTitles": [
        "Box Office Rankings",
        "Drama Ratings",
        "Streaming Trends"
      ],
      "default": "boxoffice"
    },
    "period": {
      "title": "Period (for box office)",
      "type": "string",
      "description": "daily or weekly",
      "enum": ["daily", "weekly"],
      "default": "daily"
    },
    "platform": {
      "title": "Platform (for streaming)",
      "type": "string",
      "description": "netflix or wavve",
      "enum": ["netflix", "wavve"],
      "default": "netflix"
    },
    "limit": {
      "title": "Number of results",
      "type": "integer",
      "description": "How many results to return",
      "minimum": 1,
      "maximum": 50,
      "default": 10
    }
  },
  "required": ["action"]
}
```

-----

## 4. 환경변수

### 4-1. .env.example

```env
# ============================================================
# K-Culture Apify Actors — 환경변수 템플릿
# cp .env.example .env 후 실제 키를 채워요
# ============================================================

# KOBIS 영화진흥위원회 (K-Drama 필수)
KOBIS_API_KEY=

# API-Sports (K-Sports 필수)
API_SPORTS_KEY=

# 공공데이터포털 (K-Food 필수)
PUBLIC_DATA_DECODING_KEY=

# Naver DataLab (K-Pop 선택 — 없으면 Mock 반환)
NAVER_CLIENT_ID=
NAVER_CLIENT_SECRET=
```

### 4-2. Apify에 환경변수 등록하는 법

로컬 `.env`는 테스트용이에요. 실제 배포된 Actor에는 Apify Console에서 등록해요.

```
Apify Console → Actors → korea-drama-intelligence
→ Settings → Environment Variables
→ KOBIS_API_KEY = your_key_here 추가
```

-----

## 5. 공통 유틸리티

### 5-1. shared/src/types.ts

```typescript
export interface KCultureResult {
  success:   boolean;
  action:    string;
  data:      Record<string, any>;
  timestamp: string;
  source:    string;
}

export interface MovieBoxOffice {
  rank:     number;
  movieNm:  string;
  movieNmEn: string;
  openDt:   string;
  salesAmt: string;
  audiCnt:  string;
  audiAcc:  string;
}

export interface DramaRating {
  rank:    number;
  title:   string;
  channel: string;
  rating:  string;
}

export interface StreamingTitle {
  rank:     number;
  title:    string;
  platform: string;
}
```

### 5-2. shared/src/cache.ts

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

### 5-3. shared/src/errors.ts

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

-----

## 6. K-Drama Actor (1단계)

📁 `actors/kdrama/src/`

### 6-1. main.ts — Actor 진입점

Apify Actor의 핵심은 `Actor.main()` 안에서 실행되고, `Actor.charge()`로 과금하고, `Actor.pushData()`로 결과를 내보내는 구조예요.

```typescript
import { Actor } from 'apify';
import { getBoxOffice } from './boxoffice';
import { getDramaRatings } from './ratings';
import { getStreamingTrend } from './streaming';

await Actor.main(async () => {
  const input = await Actor.getInput<{
    action:   string;
    period?:  string;
    platform?: string;
    limit?:   number;
  }>();

  if (!input?.action) throw new Error('action is required');

  const limit = input.limit || 10;

  // ✅ 핵심: 호출될 때마다 과금 ($0.01/건)
  await Actor.charge({ eventName: 'tool-call', count: 1 });

  let result;

  switch (input.action) {
    case 'boxoffice':
      result = await getBoxOffice(input.period || 'daily');
      break;
    case 'ratings':
      result = await getDramaRatings(limit);
      break;
    case 'streaming':
      result = await getStreamingTrend(input.platform || 'netflix', limit);
      break;
    default:
      throw new Error(`Unknown action: ${input.action}`);
  }

  // 결과 저장 (Apify Dataset에 저장됨)
  await Actor.pushData(result);

  console.log(`✅ ${input.action} completed`);
});
```

### 6-2. boxoffice.ts

```typescript
import axios from 'axios';
import { cachedFetch } from '../../shared/src/cache';
import { safeApiCall } from '../../shared/src/errors';
import type { MovieBoxOffice, KCultureResult } from '../../shared/src/types';

const KOBIS = 'http://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice';

export async function getBoxOffice(period: string): Promise<KCultureResult> {
  const key = process.env.KOBIS_API_KEY;
  if (!key) throw new Error('KOBIS_API_KEY not set');

  const yest = new Date();
  yest.setDate(yest.getDate() - 1);
  const targetDt = yest.toISOString().slice(0, 10).replace(/-/g, '');

  const endpoint = period === 'weekly'
    ? `${KOBIS}/searchWeeklyBoxOfficeList.json`
    : `${KOBIS}/searchDailyBoxOfficeList.json`;

  const movies = await cachedFetch(`boxoffice_${period}_${targetDt}`, 3600,
    () => safeApiCall(async (): Promise<MovieBoxOffice[]> => {
      const { data } = await axios.get(endpoint, {
        params: { key, targetDt, itemPerPage: 10 },
        timeout: 8000,
      });
      const list = period === 'weekly'
        ? data.weeklyBoxOfficeResult?.weeklyBoxOfficeList
        : data.boxOfficeResult?.dailyBoxOfficeList;
      return (list || []).map((m: any): MovieBoxOffice => ({
        rank:     parseInt(m.rnum, 10),
        movieNm:  m.movieNm,
        movieNmEn: m.movieNmEn || m.movieNm,
        openDt:   m.openDt,
        salesAmt: m.salesAmt,
        audiCnt:  m.audiCnt,
        audiAcc:  m.audiAcc,
      }));
    })
  );

  return {
    success:   true,
    action:    'boxoffice',
    data:      { period, targetDt, movies },
    timestamp: new Date().toISOString(),
    source:    'KOBIS (kobis.or.kr)',
  };
}
```

> ⚠️ **주의** — KOBIS API는 targetDt를 어제(D-1) 날짜로 넣어야 해요. 당일은 집계 안 됨.

### 6-3. ratings.ts

```typescript
import axios from 'axios';
import * as cheerio from 'cheerio';
import { cachedFetch } from '../../shared/src/cache';
import type { DramaRating, KCultureResult } from '../../shared/src/types';

export async function getDramaRatings(limit: number): Promise<KCultureResult> {
  const ratings = await cachedFetch('drama_ratings', 3600, async (): Promise<DramaRating[]> => {
    const { data } = await axios.get(
      'https://entertain.naver.com/ranking/list?rankingType=01',
      { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 8000 }
    );
    const $ = cheerio.load(data);
    const dramas: DramaRating[] = [];
    $('ul.list_prog li').each((i, el) => {
      dramas.push({
        rank:    i + 1,
        title:   $(el).find('.title').text().trim(),
        channel: $(el).find('.channel').text().trim(),
        rating:  $(el).find('.rate').text().trim(),
      });
    });
    return dramas;
  });

  return {
    success:   true,
    action:    'ratings',
    data:      { ratings: ratings.slice(0, limit) },
    timestamp: new Date().toISOString(),
    source:    'Naver Entertainment',
  };
}
```

### 6-4. streaming.ts

```typescript
import axios from 'axios';
import * as cheerio from 'cheerio';
import { cachedFetch } from '../../shared/src/cache';
import type { StreamingTitle, KCultureResult } from '../../shared/src/types';

export async function getStreamingTrend(
  platform: string,
  limit: number
): Promise<KCultureResult> {
  const titles = await cachedFetch(`streaming_${platform}`, 3600,
    () => platform === 'netflix' ? fetchNetflixKorea() : fetchWavve()
  );

  return {
    success:   true,
    action:    'streaming',
    data:      { platform, titles: titles.slice(0, limit) },
    timestamp: new Date().toISOString(),
    source:    `${platform} Korea trending`,
  };
}

async function fetchNetflixKorea(): Promise<StreamingTitle[]> {
  const { data } = await axios.get(
    'https://flixpatrol.com/top10/netflix/south-korea/',
    { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 10000 }
  );
  const $ = cheerio.load(data);
  const titles: StreamingTitle[] = [];
  $('table.hover tbody tr').each((i, el) => {
    const rank  = parseInt($(el).find('td:nth-child(1)').text().trim(), 10);
    const title = $(el).find('td:nth-child(2) a').text().trim();
    if (rank && title) titles.push({ rank, title, platform: 'Netflix Korea' });
  });
  return titles;
}

async function fetchWavve(): Promise<StreamingTitle[]> {
  const { data } = await axios.get(
    'https://www.wavve.com/main/real-time',
    { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 10000 }
  );
  const $ = cheerio.load(data);
  const titles: StreamingTitle[] = [];
  $('[class*="ranking"] [class*="item"]').each((i, el) => {
    const title = $(el).find('[class*="title"]').text().trim();
    if (title) titles.push({ rank: i + 1, title, platform: 'Wavve' });
  });
  return titles;
}
```

### 6-5. README.md (Apify Store 노출용)

README가 Apify Store에서 보여요. SEO와 전환율에 직결되니까 잘 써야 해요.

```markdown
# Korea Drama & Movie Intelligence API

Real-time Korean drama ratings, box office rankings, and streaming trends 
for Netflix Korea and Wavve.

## What This Actor Does

- **Box Office**: Daily/weekly Korean movie rankings (Source: KOBIS)
- **Drama Ratings**: Live TV drama viewership data
- **Streaming Trends**: What's trending on Netflix Korea and Wavve

## Use Cases

- K-drama recommendation apps
- Entertainment research and analytics
- Content trend monitoring
- Building K-culture dashboards

## Input

| Field | Type | Description | Default |
|---|---|---|---|
| action | string | boxoffice / ratings / streaming | boxoffice |
| period | string | daily or weekly | daily |
| platform | string | netflix or wavve | netflix |
| limit | integer | Number of results (1-50) | 10 |

## Example Input

\`\`\`json
{
  "action": "boxoffice",
  "period": "daily"
}
\`\`\`

## Example Output

\`\`\`json
{
  "success": true,
  "action": "boxoffice",
  "data": {
    "period": "daily",
    "movies": [
      {
        "rank": 1,
        "movieNm": "파묘",
        "movieNmEn": "Exhuma",
        "salesAmt": "2847392000",
        "audiCnt": "341821"
      }
    ]
  },
  "source": "KOBIS (kobis.or.kr)"
}
\`\`\`

## Pricing

- $0.01 per API call
- First 10 calls free (trial)

## Data Sources

- Box Office: KOBIS (Korean Film Council) — official government data
- Drama Ratings: Naver Entertainment
- Streaming: FlixPatrol (Netflix), Wavve official
```

-----

## 7. K-Pop Actor (2단계)

📁 `actors/kpop/src/`

> ⚠️ **전제조건** — K-Drama Actor 유료 사용자 1명 이상 달성 후 진행

### 7-1. .actor/actor.json

```json
{
  "actorSpecification": 1,
  "name": "korea-kpop-intelligence",
  "title": "Korea K-Pop Intelligence API",
  "description": "Real-time K-pop music charts, idol comeback schedules, and fandom trends.",
  "version": "1.0.0",
  "input": "$INPUT_SCHEMA",
  "categories": ["ENTERTAINMENT", "DATA_EXTRACTION"]
}
```

### 7-2. main.ts

```typescript
import { Actor } from 'apify';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { cachedFetch } from '../../shared/src/cache';

await Actor.main(async () => {
  const input = await Actor.getInput<{
    action:  string;
    artist?: string;
    limit?:  number;
  }>();

  if (!input?.action) throw new Error('action is required');

  await Actor.charge({ eventName: 'tool-call', count: 1 });

  let result;

  switch (input.action) {
    case 'chart':
      result = await getMusicChart(input.limit || 10);
      break;
    case 'comeback':
      if (!input.artist) throw new Error('artist is required for comeback');
      result = await getIdolComeback(input.artist);
      break;
    case 'trend':
      result = await getFandomTrend(input.artist || 'BTS');
      break;
    default:
      throw new Error(`Unknown action: ${input.action}`);
  }

  await Actor.pushData(result);
});

async function getMusicChart(limit: number) {
  const chart = await cachedFetch('music_chart', 300, async () => {
    const { data } = await axios.get(
      'https://www.kbs.co.kr/2tv/ent/musbank/ranking/index.html',
      { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 8000 }
    );
    const $ = cheerio.load(data);
    const items: any[] = [];
    $('table.rankTable tbody tr').each((i, el) => {
      const rank   = parseInt($(el).find('.rank').text().trim(), 10);
      const title  = $(el).find('.songName').text().trim();
      const artist = $(el).find('.artistName').text().trim();
      if (rank && title) items.push({ rank, title, artist });
    });
    return items;
  });

  return {
    success:   true,
    action:    'chart',
    data:      { chart: chart.slice(0, limit) },
    timestamp: new Date().toISOString(),
    source:    'KBS Music Bank',
  };
}

async function getIdolComeback(artist: string) {
  const UA = 'KCultureBot/1.0 (contact@kcultureapi.com)';
  const search = await axios.get(
    `https://musicbrainz.org/ws/2/artist/?query=${encodeURIComponent(artist)}&fmt=json`,
    { headers: { 'User-Agent': UA }, timeout: 8000 }
  );
  if (!search.data.artists?.length) {
    return { success: true, action: 'comeback', data: { artist, releases: [] },
      timestamp: new Date().toISOString(), source: 'MusicBrainz' };
  }
  const id = search.data.artists[0].id;
  const releases = await axios.get(
    `https://musicbrainz.org/ws/2/release?artist=${id}&fmt=json&limit=5&status=official`,
    { headers: { 'User-Agent': UA }, timeout: 8000 }
  );
  return {
    success: true, action: 'comeback',
    data: {
      artist,
      releases: (releases.data.releases || []).map((r: any) => ({
        title: r.title, date: r.date, status: r.status,
      })),
    },
    timestamp: new Date().toISOString(),
    source: 'MusicBrainz',
  };
}

async function getFandomTrend(artists: string) {
  const clientId     = process.env.NAVER_CLIENT_ID || '';
  const clientSecret = process.env.NAVER_CLIENT_SECRET || '';

  if (!clientId || !clientSecret) {
    return {
      success: true, action: 'trend',
      data: {
        note: 'MOCK_DATA — Naver keys not set',
        trends: artists.split(',').map(a => ({
          artist: a.trim(),
          trend:  Array.from({ length: 7 }, (_, d) => ({
            date:  new Date(Date.now() - (6-d)*86400000).toISOString().slice(0,10),
            ratio: Math.floor(Math.random() * 100),
          })),
        })),
      },
      timestamp: new Date().toISOString(),
      source: 'Mock',
    };
  }

  const artistList = artists.split(',').map(a => a.trim()).slice(0, 5);
  const endDate    = new Date().toISOString().slice(0, 10);
  const startDate  = new Date(Date.now() - 30*86400000).toISOString().slice(0, 10);

  const { data } = await axios.post(
    'https://openapi.naver.com/v1/datalab/search',
    {
      startDate, endDate, timeUnit: 'date',
      keywordGroups: artistList.map(a => ({ groupName: a, keywords: [a] })),
    },
    {
      headers: {
        'X-Naver-Client-Id': clientId,
        'X-Naver-Client-Secret': clientSecret,
        'Content-Type': 'application/json',
      },
      timeout: 8000,
    }
  );

  return {
    success: true, action: 'trend',
    data: { trends: data.results },
    timestamp: new Date().toISOString(),
    source: 'Naver DataLab',
  };
}
```

-----

## 8. K-Sports Actor (2단계)

📁 `actors/ksports/src/`

> ⚠️ **전제조건** — K-Drama Actor 유료 사용자 1명 이상 달성 후 진행

### 8-1. main.ts

```typescript
import { Actor } from 'apify';
import axios from 'axios';
import { cachedFetch } from '../../shared/src/cache';

const KBO_LEAGUE_ID   = 5;
const KLEAGUE_ID      = 292;
const LCK_ID          = '98767991314006698';
const LOL_BASE        = 'https://esports-api.lolesports.com/persisted/gw';
const LOL_API_KEY     = '0TvQnueqKa5mxJntVWt0w4LpLfEkrV1Ta8rQBb9Z';

await Actor.main(async () => {
  const input = await Actor.getInput<{
    action:  string;
    date?:   string;
    type?:   string;
  }>();

  if (!input?.action) throw new Error('action is required');

  await Actor.charge({ eventName: 'tool-call', count: 1 });

  let result;

  switch (input.action) {
    case 'kbo':
      result = await getKboScores(input.date);
      break;
    case 'kleague':
      result = await getKLeague(input.type || 'scores', input.date);
      break;
    case 'lck':
      result = await getLckResults(input.type || 'schedule');
      break;
    default:
      throw new Error(`Unknown action: ${input.action}`);
  }

  await Actor.pushData(result);
});

async function getKboScores(date?: string) {
  const key = process.env.API_SPORTS_KEY;
  if (!key) throw new Error('API_SPORTS_KEY not set');
  const targetDate = date || new Date().toISOString().slice(0, 10);
  const season     = new Date(targetDate).getFullYear();
  const scores = await cachedFetch(`kbo_${targetDate}`, 60, async () => {
    const { data } = await axios.get('https://v1.baseball.api-sports.io/games', {
      headers: { 'x-apisports-key': key },
      params:  { league: KBO_LEAGUE_ID, season, date: targetDate },
      timeout: 8000,
    });
    return (data.response || []).map((g: any) => ({
      homeTeam:  g.teams?.home?.name || '',
      awayTeam:  g.teams?.away?.name || '',
      homeScore: g.scores?.home?.total ?? 0,
      awayScore: g.scores?.away?.total ?? 0,
      status:    ['FT','AOT'].includes(g.status?.short) ? 'finished'
               : ['NS','TBD'].includes(g.status?.short) ? 'scheduled' : 'live',
      gameDate:  g.date,
    }));
  });
  return { success:true, action:'kbo', data:{ date:targetDate, scores },
    timestamp:new Date().toISOString(), source:'API-Sports' };
}

async function getKLeague(type: string, date?: string) {
  const key    = process.env.API_SPORTS_KEY;
  if (!key) throw new Error('API_SPORTS_KEY not set');
  const season = new Date().getFullYear();
  if (type === 'standings') {
    const standings = await cachedFetch(`kleague_standings_${season}`, 3600, async () => {
      const { data } = await axios.get('https://v3.football.api-sports.io/standings', {
        headers: { 'x-apisports-key': key },
        params:  { league: KLEAGUE_ID, season }, timeout: 8000,
      });
      return data.response?.[0]?.league?.standings?.[0] || [];
    });
    return { success:true, action:'kleague', data:{ type:'standings', standings },
      timestamp:new Date().toISOString(), source:'API-Sports' };
  }
  const targetDate = date || new Date().toISOString().slice(0, 10);
  const scores = await cachedFetch(`kleague_${targetDate}`, 60, async () => {
    const { data } = await axios.get('https://v3.football.api-sports.io/fixtures', {
      headers: { 'x-apisports-key': key },
      params:  { league: KLEAGUE_ID, season, date: targetDate }, timeout: 8000,
    });
    return (data.response||[]).map((g: any) => ({
      homeTeam:  g.teams?.home?.name,
      awayTeam:  g.teams?.away?.name,
      homeGoals: g.goals?.home ?? 0,
      awayGoals: g.goals?.away ?? 0,
      status:    g.fixture?.status?.long,
    }));
  });
  return { success:true, action:'kleague', data:{ date:targetDate, scores },
    timestamp:new Date().toISOString(), source:'API-Sports' };
}

async function getLckResults(type: string) {
  const hdrs = { 'x-api-key': LOL_API_KEY };
  if (type === 'live') {
    const { data } = await axios.get(`${LOL_BASE}/getLive`,
      { params:{ hl:'en-US' }, headers:hdrs, timeout:8000 });
    return { success:true, action:'lck', data:data.data?.schedule,
      timestamp:new Date().toISOString(), source:'Riot LoL Esports API' };
  }
  const events = await cachedFetch('lck_schedule', 300, async () => {
    const { data } = await axios.get(`${LOL_BASE}/getSchedule`,
      { params:{ hl:'en-US', leagueId:LCK_ID }, headers:hdrs, timeout:8000 });
    return data.data?.schedule?.events?.slice(0, 10) || [];
  });
  return { success:true, action:'lck', data:{ events },
    timestamp:new Date().toISOString(), source:'Riot LoL Esports API' };
}
```

-----

## 9. K-Food Actor (2단계)

📁 `actors/kfood/src/`

> ⚠️ **전제조건** — K-Drama Actor 유료 사용자 1명 이상 달성 후 진행

### 9-1. main.ts

```typescript
import { Actor } from 'apify';
import axios from 'axios';
import * as cheerio from 'cheerio';
import { cachedFetch } from '../../shared/src/cache';

await Actor.main(async () => {
  const input = await Actor.getInput<{
    action:     string;
    area_code?: string;
    category?:  string;
    brand?:     string;
  }>();

  if (!input?.action) throw new Error('action is required');

  await Actor.charge({ eventName: 'tool-call', count: 1 });

  let result;

  switch (input.action) {
    case 'tourism':
      result = await getTourism(input.area_code || '1');
      break;
    case 'food_trend':
      result = await getFoodTrend(input.category || 'recipe');
      break;
    case 'cvs':
      result = await getConvenienceStore(input.brand || 'all');
      break;
    default:
      throw new Error(`Unknown action: ${input.action}`);
  }

  await Actor.pushData(result);
});

async function getTourism(areaCode: string) {
  const key = process.env.PUBLIC_DATA_DECODING_KEY;
  if (!key) throw new Error('PUBLIC_DATA_DECODING_KEY not set');
  const today  = new Date().toISOString().slice(0,10).replace(/-/g,'');
  const events = await cachedFetch(`tourism_${areaCode}_${today}`, 900, async () => {
    const { data } = await axios.get(
      'https://apis.data.go.kr/B551011/KorService1/searchFestival1',
      { params:{ serviceKey:key, MobileOS:'ETC', MobileApp:'KCultureBot',
          _type:'json', areaCode, eventStartDate:today, numOfRows:10, pageNo:1 },
        timeout:8000 }
    );
    const items = data.response?.body?.items?.item || [];
    return (Array.isArray(items)?items:[items]).map((x:any)=>({
      title: x.title, addr: x.addr1,
      startDate: x.eventstartdate, endDate: x.eventenddate,
    }));
  });
  return { success:true, action:'tourism', data:{ events, areaCode },
    timestamp:new Date().toISOString(), source:'Korea Tourism Organization' };
}

async function getFoodTrend(category: string) {
  const trends = await cachedFetch(`food_trend_${category}`, 1800, async () => {
    const { data } = await axios.get('https://www.maangchi.com/recipe',
      { headers:{ 'User-Agent':'Mozilla/5.0' }, timeout:10000 });
    const $ = cheerio.load(data);
    const items: any[] = [];
    $('article.recipe-card').slice(0, 10).each((i, el) => {
      items.push({ rank:i+1, title:$(el).find('h2,h3').first().text().trim(),
        url:$(el).find('a').attr('href')||'' });
    });
    return items;
  });
  return { success:true, action:'food_trend', data:{ category, trends },
    timestamp:new Date().toISOString(), source:'Maangchi' };
}

async function getConvenienceStore(brand: string) {
  const query = brand === 'cu' ? 'CU편의점 신상품' : 'GS25 신상품';
  const items = await cachedFetch(`cvs_${brand}`, 3600, async () => {
    const { data } = await axios.get(
      `https://search.naver.com/search.naver?where=news&query=${encodeURIComponent(query)}&sort=1`,
      { headers:{ 'User-Agent':'Mozilla/5.0' }, timeout:8000 }
    );
    const $ = cheerio.load(data);
    const results: any[] = [];
    $('ul.list_news > li').slice(0, 5).each((i, el) => {
      results.push({ rank:i+1, title:$(el).find('a.news_tit').text().trim(),
        date:$(el).find('span.info').last().text().trim() });
    });
    return results;
  });
  return { success:true, action:'cvs', data:{ brand, items },
    timestamp:new Date().toISOString(), source:'Naver News' };
}
```

-----

## 10. Apify 배포

### 10-1. 로컬 테스트 (배포 전 필수)

```bash
cd actors/kdrama

# 의존성 설치
npm install

# 환경변수 설정
cp ../../.env.example ../../.env
# .env 파일에 KOBIS_API_KEY 채우기

# 로컬 실행 테스트
apify run --input='{"action":"boxoffice","period":"daily"}'

# 정상 출력 예시:
# INFO: Starting Actor...
# INFO: ✅ boxoffice completed
# INFO: Actor finished in 2.3s
```

### 10-2. Apify에 배포

```bash
cd actors/kdrama

# 최초 배포 (Actor 생성)
apify push

# 이후 업데이트 배포
apify push

# 배포 완료 후 확인
# https://console.apify.com/actors 에서 확인
```

### 10-3. 환경변수 등록 (배포 후)

```
Apify Console
→ Actors → korea-drama-intelligence
→ Settings → Environment Variables
→ + Add Variable

KOBIS_API_KEY = your_kobis_key
```

### 10-4. 테스트 실행 (Console에서)

```
Apify Console → Actors → korea-drama-intelligence
→ Input 탭
→ {
    "action": "boxoffice",
    "period": "daily"
  }
→ Start 버튼
→ Results 탭에서 결과 확인
```

-----

## 11. Apify Store 수익화

### 11-1. Pay-Per-Event 가격 설정

```
Apify Console
→ Actors → korea-drama-intelligence
→ Publication 탭
→ Monetization 섹션

Pricing Model: Pay per event
Event Name: tool-call
Price: $0.01 per call

Free Trial: 10 calls
```

> ✅ **NOTE** — 처음엔 $0.01로 싸게 시작해요. 구독자 생기면 올리면 돼요.

### 11-2. Actor Store 공개

```
Publication 탭
→ Publish to Store: ON
→ Categories: Entertainment, Data Extraction
→ Save
```

### 11-3. 수익 구조

```
사용자가 Actor 1회 실행
→ $0.01 과금
→ Apify가 수집
→ 개발자 80% = $0.008 수령
→ 매월 11일 자동 정산
```

**월 $1 벌려면:** 125번 호출
**월 $100 벌려면:** 12,500번 호출

### 11-4. README 최적화 (SEO)

Actor README가 Apify Store 검색에 영향줘요.

**검색 잘 되는 키워드들:**

- Korean drama, K-drama, Kdrama
- Korean box office, KOBIS
- Netflix Korea, Korean entertainment
- K-pop, Korean music chart
- Korea sports, KBO, K League

README 첫 문단에 이 키워드들을 자연스럽게 넣어요.

### 11-5. 확장 결정 기준

|달성 기준           |다음 액션                   |
|----------------|------------------------|
|유료 호출 0 (1개월)   |README 개선, 가격 낮추기       |
|유료 호출 100+ (1개월)|K-Pop Actor 추가          |
|월 수익 $10 이상     |K-Sports/K-Food Actor 추가|
|월 수익 $50 이상     |가격 인상 검토                |

-----

## 12. 테스트

### 12-1. 단계별 테스트 명령어

```bash
# Step 1: 환경변수 확인
node -e "require('dotenv').config({path:'../../.env'});
const k=process.env;
console.log({
  KOBIS:  k.KOBIS_API_KEY    ? 'OK' : 'MISSING',
  SPORTS: k.API_SPORTS_KEY   ? 'OK' : 'MISSING',
  DATA:   k.PUBLIC_DATA_DECODING_KEY ? 'OK' : 'MISSING',
})"

# Step 2: KOBIS API 직접 테스트
YESTERDAY=$(date -v-1d '+%Y%m%d')
curl "http://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=YOUR_KEY&targetDt=$YESTERDAY"
# 정상: {"boxOfficeResult":{"dailyBoxOfficeList":[...]}}

# Step 3: Actor 로컬 실행
cd actors/kdrama
apify run --input='{"action":"boxoffice"}'
apify run --input='{"action":"ratings","limit":5}'
apify run --input='{"action":"streaming","platform":"netflix"}'

# Step 4: 배포 후 Console에서 테스트
# https://console.apify.com/actors
```

### 12-2. 자주 발생하는 에러

|에러                     |원인 & 해결                              |
|-----------------------|-------------------------------------|
|`KOBIS_API_KEY not set`|.env 또는 Apify Console 환경변수 누락        |
|`KOBIS 오류코드 00`        |targetDt를 오늘 날짜로 설정 → 어제(D-1) 날짜 사용  |
|`API-Sports 499`       |일일 한도 초과 (무료 100/day) → 다음날 재시도      |
|`Cheerio 빈 배열`         |HTML 구조 변경 → 셀렉터 재확인 필요              |
|`Actor charged 0`      |Actor.charge() 호출 확인, 무료 트라이얼 중일 수 있음|
|`apify push failed`    |apify login 재시도                      |

-----

## 13. 단계별 실행 체크리스트

### Phase 1 — K-Drama Actor 구축 & 배포 (Day 1~5)

- [ ] Apify 가입 + Creator Plan ($1/월) 구독
- [ ] Payout 설정 완료 (Stripe/PayPal 연결)
- [ ] KOBIS API 키 발급
- [ ] `actors/kdrama/` 코드 작성 완료
- [ ] `apify run` 로컬 테스트 — 3개 액션 전부 정상 응답
- [ ] `apify push` 배포 완료
- [ ] Apify Console 환경변수 등록
- [ ] Console에서 테스트 실행 성공
- [ ] Pay-per-event $0.01 설정
- [ ] Store 공개 (Publish to Store: ON)
- [ ] README 키워드 최적화 완료

### Phase 2 — 첫 수익 & 확장 (2~6주차, 조건부)

- [ ] **전제조건: 유료 호출 1회 이상 발생**
- [ ] Apify Console Insights에서 수익 확인
- [ ] 사용 패턴 분석 (어떤 action 제일 많이 쓰이는지)
- [ ] K-Pop Actor 추가 (`actors/kpop/`)
- [ ] K-Sports Actor 추가 (`actors/ksports/`)
- [ ] K-Food Actor 추가 (`actors/kfood/`)

### Phase 3 — 최적화 (2개월 이후)

- [ ] 월 수익 $10 이상 달성
- [ ] 가격 인상 검토 ($0.01 → $0.05)
- [ ] README A/B 테스트
- [ ] 사용자 리뷰 응대

-----

## 14. 주의사항

> ⚠️ **스크래핑 주의** — Cheerio로 스크래핑하는 사이트들(Naver, FlixPatrol, Wavve)은 HTML 구조가 바뀔 수 있어요. 정기적으로 확인 필요. 공식 API(KOBIS, API-Sports)는 이 문제 없음.

> 🚫 **환경변수 보안** — API 키는 절대 코드에 하드코딩 금지. .env 파일은 Git에 올리지 말 것. Apify Console에서만 등록.

> ✅ **무료 티어 한계** — API-Sports 무료 플랜은 하루 100 req. 트래픽 늘면 유료 플랜($10/월) 필요. KOBIS는 무료 무제한.

> ⚠️ **네이버 API 상업적 이용** — Naver DataLab API는 상업적 이용 약관 확인 필요. 없으면 Mock 데이터로 대체 가능.

> ✅ **Actor 업데이트** — 코드 수정 후 `apify push`만 하면 배포 완료. PM2 재시작, 서버 접속 불필요.

-----

## Appendix — 빠른 참조

### 핵심 URL

|서비스               |URL                                                       |
|------------------|----------------------------------------------------------|
|Apify Console     |https://console.apify.com                                 |
|Apify Store       |https://apify.com/store                                   |
|Apify Creator Plan|https://apify.com/pricing/creator-plan                    |
|Apify Actor 개발 문서 |https://docs.apify.com/platform/actors                    |
|Apify 수익화 문서      |https://docs.apify.com/platform/actors/publishing/monetize|
|KOBIS OpenAPI     |https://www.kobis.or.kr/kobisopenapi                      |
|API-Sports        |https://api-sports.io                                     |
|공공데이터포털           |https://www.data.go.kr                                    |
|Naver Developers  |https://developers.naver.com                              |

### 빠른 명령어

```bash
# 로그인
apify login

# 로컬 실행
apify run --input='{"action":"boxoffice"}'

# 배포
apify push

# 배포된 Actor 목록
apify actors ls
```

### v4.0 변경 이력

|버전      |변경 내용                                  |
|--------|---------------------------------------|
|v1.0    |초기 구현 가이드                              |
|v2.0    |AWS → 맥미니 M4 전환                        |
|v2.1    |버그 수정 4개                               |
|v3.0    |현실적 수익화 전략 (K-Drama 1개 먼저)             |
|**v4.0**|**Virtuals/RapidAPI/맥미니 → Apify 전면 전환**|
