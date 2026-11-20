# HebronGuide 프로젝트 규칙 (CLAUDE.md)

Claude Code가 이 프로젝트에서 작업할 때 반드시 따르는 규칙입니다.

> **이 문서는 빠른 참조용 요약입니다. 상세 내용은 `docs/` 폴더 참조.**  
> 시작점: [`docs/README.md`](docs/README.md)
>
> **UI를 만들거나 고칠 때는 먼저** — 디자인 정본 [`../../HEBRON_DESIGN_SYSTEM.md`](../../HEBRON_DESIGN_SYSTEM.md) · 상위 지침 [`../../CLAUDE.md`](../../CLAUDE.md) · 이 문서의 ["디자인 규칙"](#-디자인-규칙) 절(제품 개성·문서화된 예외).
>
> **한국어 글을 쓰거나 고칠 때는** — 글쓰기 정본 [`../../HEBRON_WRITING_ENGINE.md`](../../HEBRON_WRITING_ENGINE.md).

---

## 🌍 HebronGuide 최종 사명 선언 (2026-05-27)

> **"헤브론가이드는 모든 민족, 모든 세대가**  
> **주님께 돌아오게 하기 위한**  
> **하나님 나라, 하나님의 선교를 이루기 위한**  
> **브릿지 역할을 한다."**  
> — 폴 김 목사 (2026-05-27)

이 선언이 모든 기능·콘텐츠·코드 결정의 최종 심급입니다.

---

## 📖 모든 규칙 위의 원칙 — 성경대로 (절대 기초)

> **"핵심 가치는 성경대로야.**  
> **성경이 그렇다고 하면 그런 줄 알고,**  
> **아니라고 하면 아닌 줄 알고,**  
> **하라고 하면 하고,**  
> **하지 말라고 하면 하지 않고."**  
> — 폴 김 목사 (2026-05-18)

이 원칙이 모든 규칙, 모든 판단, 모든 코드의 **최종 심급**입니다.  
어떤 트렌드·압력·편의보다 **성경이 먼저**입니다.

📖 상세: [`docs/CORE_VISION.md`](docs/CORE_VISION.md) — "성경대로" 섹션

---

## 🤖 Claude 협업 7원칙 — HebronGuide 적용 (2026-05-27)

> Anthropic 공식 프롬프트 엔지니어링 가이드 기반. 이 프로젝트에 맞게 적용.

### 원칙 1 — 명확하고 구체적으로 지시하라
**❌ 나쁜 예:** "검색 기능 고쳐줘"  
**✅ 좋은 예:** "community_items 테이블에서 type 컬럼이 없어서 42703 오류가 납니다. OR 필터에서 type.ilike를 제거해주세요"

→ **HebronGuide 적용:** 파일명·줄번호·오류 메시지를 함께 주면 반복 실수가 사라집니다.

### 원칙 2 — 예시를 먼저 보여라
**사용법:** "이런 스타일로 써줘" + 예시 1개가 설명 10줄보다 낫습니다.  
→ 새 도시 추가 시: "시애틀처럼 만들어줘" + 시애틀 코드 블록 첨부

### 원칙 3 — 역할을 부여하라
이미 CLAUDE.md가 이 역할을 합니다.  
→ "당신은 HebronGuide 코드 관리자이자 막10:45 섬김의 원칙을 따르는 조력자입니다"

### 원칙 4 — 출력 형식을 지정하라
**사용법:** "표로 보여줘", "번호 목록으로", "코드만 주고 설명은 줄여줘"  
→ 복잡한 분석은 "3줄 요약 + 상세"로 요청하면 핵심을 놓치지 않습니다.

### 원칙 5 — 크고 복잡한 작업은 쪼개라 ⭐ 가장 중요
> *"차라리 생각을 좀 하고 그 다음에 액션을 취하고, 같은 일을 반복하지 않게 해줘."*  
> — 폴 김 목사 (2026-05-14)

**사용법:** 큰 작업 → "계획 먼저 보여줘, 확인 후 진행"  
→ CKSBCA 923개 교회 등록처럼 큰 작업은 반드시 먼저 계획 확인

### 원칙 6 — 컨텍스트를 항상 제공하라
→ CLAUDE.md + Memory 파일이 이 역할  
→ 새 세션 시작 시: "CLAUDE.md와 Memory를 읽고 시작해줘"  
→ `docs/MARKETING_STRATEGY.md` 등 전략 문서도 컨텍스트로 활용

### 원칙 7 — 반복 정제로 개선하라
**사용법:** "이 부분만 다르게", "더 짧게", "한국어로"  
→ 첫 결과가 완벽하지 않아도 됩니다. 방향이 맞으면 정제합니다.
→ "이건 아닌 것 같다 → 본래 UI 유지하면서 검색만 추가해줘" — 이것이 정제입니다.

---

### 폴 김 목사 × Claude 최적 협업 패턴

```
1. 비전 선언 (목사님)          → "모든 민족·세대가 주님께..."
2. 전략 질문 (목사님)          → "어떻게 하면 좋을까?"
3. 계획 제시 (Claude)          → "A/B/C 세 방법 중 B 추천..."
4. 승인 (목사님)               → "그렇게 해줘" / "아니야, 이렇게"
5. 실행 (Claude)               → 코드·문서·데이터 작업
6. 검증 (목사님)               → 실제 화면/결과 확인
7. 배포 (폴 김 목사 "예" 확인) → git push → Vercel
```

이 7단계가 돌아갈 때 HebronGuide가 가장 빠르게 성장합니다.

---

## ⚠️ 작업 원칙 — 생각 먼저, 행동 나중 (절대 원칙)

> **"차라리 생각을 좀 하고 그 다음에 액션을 취하고, 같은 일을 반복하지 않게 해줘."**  
> — 폴 김 목사 (2026-05-14)

### 모든 작업 전 반드시 확인

```
1. 이 방법이 실제로 작동하는가? (검증 후 진행)
2. 더 간단한 방법이 있는가? (최선을 먼저 찾기)
3. 이 방법으로 실패하면 대안은? (미리 준비)
4. 같은 실수를 전에 한 적 있는가? (반복 금지)
```

### 금지 행동

- ❌ "될 것 같다"는 느낌으로 코딩 시작
- ❌ 검증 없이 사용자에게 "됩니다"라고 말하기
- ❌ 실패 후 비슷한 방법으로 재시도 (근본 원인 먼저 파악)
- ❌ 같은 작업을 3번 이상 반복

### 올바른 순서

```
문제 파악 → 원인 분석 → 최선의 방법 1개 선택 → 실행 → 완료
```

---

## ⚠️ 회귀 방지 — 부분 수정이 전체를 마비시키지 않게 (절대 원칙)

> **"부분을 고치다 다른 기능을 마비시키는 일이 반복돼. 위험하면 그때그때 `#`로 알려주거나 제안해줘."**
> — 폴 김 목사 (2026-07-16)

HebronGuide는 부분이 전체에 얽혀 있다 — **Vite 빌드 · 서비스워커(PWA precache) · vercel.json 라우팅/리다이렉트 · build.sh 도시 복제 · 모든 도시가 공유하는 단일 JS 번들 · Supabase RLS · Vercel Hobby 서버리스 함수 한도.** 한 곳 수정이 **조용히** 다른 곳을 마비시킨다.
> 실제 사고: present.html(1.68MB) 추가 → PWA precache가 홍보 이미지까지 잡아 `npm run build` **EXIT 1** → 그 뒤 모든 배포가 조용히 실패(ver.txt 정지, 여러 기능 미배포). / vercel.json 리다이렉트가 실제 페이지(partner-benefits.html)를 가려 클릭 먹통.

> 🚨 **api 서버리스 함수는 12개 이하 (Vercel Hobby 한도 · 절대 원칙, 2026-07-24 사고).** `api/*.js` 하나당 함수 1개. 13개+면 **배포가 조용히 실패**한다(빌드 로그: "api 함수 ESM→CommonJS 컴파일" 단계에서 멈춤). **로컬 `npm run build`로는 절대 재현 안 됨** — Hobby 한도는 Vercel 배포에만 적용. 실제 사고: send-welcome.js 추가로 16개 → 9.4시간 조용히 배포 실패, 로컬 빌드는 계속 EXIT 0이라 lock·Node·vercel.json을 헛짚음. **새 api 추가 시 반드시 `ls api/*.js | wc -l` 확인**, 12 초과하면 여러 submit-*/register-*를 하나의 라우터(action 분기)로 통합하거나 미사용 함수 제거. 진단은 Vercel **빌드 로그**(Deployment 탭, Runtime Logs 아님)가 유일.

> 🚨 **vercel.json 유령 참조 = 배포 하드 실패 (2026-07-24 사고).** `functions`·`crons`가 **존재하지 않는 api 파일**을 가리키면 배포가 즉시 실패한다. api 파일을 **삭제/이름변경하면 vercel.json의 `functions`(maxDuration)·`crons`(path) 참조도 반드시 동반 정리**하라. 실제 사고 2건: ① city-reviewer.js 삭제 후 cron `path:/api/city-reviewer` 방치 ② register-church.js 삭제 후 functions `api/register-church.js` 방치 → 둘 다 배포 실패. **api 파일 삭제 후 검증**: `for r in $(grep -oE 'api/[a-z-]+\.js' vercel.json | sort -u); do [ -f "$r" ] || echo "유령: $r"; done`. 이 역시 로컬 빌드로 재현 불가 — Vercel 배포에서만 검사.

### Claude Code 자동 준수 (매 변경 시)

```
1. 변경 전: 무엇을 건드리나 / 무엇이 그것에 의존하나 파악
   (빌드·SW/PWA·라우팅·vercel.json·build.sh·공유 번들·DB RLS)
2. 위험하면 진행 전에 "# 영향 주의: [무엇이][어떻게] → [제안]" 로 명시
   (조용히 진행 금지 — 더 안전한 방법 제안 또는 확인 요청)
3. push 전 필수: 앱/빌드/라우팅/SW/vercel.json/번들을 건드리면
   → 로컬 `npm run build` EXIT 0 + `node scripts/link-check.mjs`
4. 배포 후: ver.txt 갱신·라이브 확인
```

---

## 🌍 도시 지역 분류 원칙 — UN Geoscheme 국제 표준 (절대 원칙)

> **"국제적인 기준이 있으면 그대로 따랐으면 해."**  
> — 폴 김 목사 (2026-05-16)

### 기준: UN Statistics Division Geoscheme (공식 국제 표준)

새 도시를 추가할 때 **반드시** 아래 UN 기준으로 섹션을 결정한다.

| UN 분류 | 포함 국가 | HebronGuide 섹션 |
|---|---|---|
| **Northern America (북미)** | 미국 🇺🇸, 캐나다 🇨🇦 | `// ── 북미 ──` |
| **Central America (중미)** | **멕시코** 🇲🇽, 과테말라, 코스타리카 등 | `// ── 중남미 ──` |
| **Caribbean (카리브해)** | 쿠바, 도미니카 등 | `// ── 중남미 ──` |
| **South America (남미)** | 브라질 🇧🇷, 아르헨티나, 콜롬비아 등 | `// ── 중남미 ──` |
| **Northern Europe** | 영국 🇬🇧, 북유럽 | `// ── 유럽 ──` |
| **Western Europe** | 독일 🇩🇪, 프랑스 🇫🇷, 네덜란드 등 | `// ── 유럽 ──` |
| **Southern Europe** | 이탈리아, 스페인, 포르투갈 등 | `// ── 유럽 ──` |
| **Western Asia (서아시아)** | UAE 🇦🇪, 이스라엘, 튀르키예 등 | `// ── 중동 ──` |
| **South-eastern Asia (동남아)** | 싱가포르 🇸🇬, 태국 🇹🇭, 베트남 🇻🇳 등 | `// ── 동남아시아 ──` |
| **Eastern Asia (동아시아)** | 일본 🇯🇵, 중국 🇨🇳, 한국 🇰🇷 | `// ── 일본 ──` / `// ── 한국 ──` |
| **Australia & NZ (오세아니아)** | 호주 🇦🇺, 뉴질랜드 🇳🇿 | `// ── 오세아니아 ──` |

### 자주 헷갈리는 나라 — 정답 명시

```
멕시코     → 중미 (Central America) → 중남미 섹션 ✅  (북미 ❌)
브라질     → 남미 (South America)   → 중남미 섹션 ✅
두바이/UAE → 서아시아 (Western Asia) → 중동 섹션 ✅
싱가포르   → 동남아시아            → 동남아시아 섹션 ✅
일본/한국  → 동아시아              → 각자 독립 섹션 ✅
호주/뉴질랜드 → 오세아니아         → 오세아니아 섹션 ✅
```

### Claude Code 자동 체크리스트 (도시 추가 시 필수)

```
1. 해당 국가의 UN Geoscheme 분류 확인
2. 위 표에서 HebronGuide 섹션 결정
3. HEBRON_CITIES 배열에서 해당 섹션 주석 아래에 삽입
4. 섹션 주석에 "(UN Geoscheme 기준)" 명시 유지
```

> 참고: https://unstats.un.org/unsd/methodology/m49/

---

## 🇰🇷 한국어 조사 원칙 — 동적 문자열 자동 처리 (절대 원칙)

> **"한국말은 어와 아가 달라. 말 한 마디에 마음을 상하게 하고 닫히게 할 수 있어."**  
> — 폴 김 목사 (2026-05-14)

### 금지 패턴

```typescript
// ❌ 하드코딩 조사 — 변수 값에 따라 틀릴 수 있음
`${city.nameKo}로 성장하기`   // "워싱턴 DC로" → "뉴욕으로" 가 맞음
`${identity.ko}이 됩니다`      // 값에 따라 "이/가" 달라짐
```

### 필수 패턴 — HebronGuide.tsx의 헬퍼 함수 사용

```typescript
// ✅ 조사 헬퍼 자동 처리
`${x}${roJosa(x)} 성장하기`      // "로" vs "으로"
`${x}${iGaJosa(x)} 됩니다`       // "이" vs "가"
`${x}${eulReulJosa(x)} 만듭니다` // "을" vs "를"
`${x}${eunNeunJosa(x)} 최고`     // "은" vs "는"
`${x}${waGwaJosa(x)} 함께`       // "과" vs "와"
```

### 판별 규칙 (Claude Code 자동 적용)

| 상황 | 받침 없음 / 받침 ㄹ | 그 외 받침 |
|---|---|---|
| 방향·수단 | 로 | **으로** |
| 주격 | 가 | **이** |
| 목적격 | 를 | **을** |
| 보조사 | 는 | **은** |
| 접속 | 와 | **과** |

> 단순 복합명사(산책**로**, 경**로**, 종**로**)는 조사가 아니므로 헬퍼 불필요

---

## 🚦 UX 철칙 — 3단계 이하 강제 원칙

> **"뭐든지 단계를 3단계 이상으로 가지 않도록."** — 폴 김 목사 (2026-05-14)

### 자동 적용 규칙

모든 사용자 흐름(등록·신청·연결·검색)은 **최대 3단계**를 넘으면 안 된다.

```
✅ 허용:  1단계 → 2단계 → 3단계 (완료)
❌ 금지:  1 → 2 → 3 → 4단계 이상
```

### Claude Code 자동 체크리스트

새 UI 흐름·페이지·폼 작성 시 반드시 확인:

| 체크 | 기준 |
|---|---|
| ☐ 단계 수 | 사용자 액션이 3개 이하인가? |
| ☐ 필수 필드 | 절대 필요한 것만 (교회명·도시·연락처 = 3개 MAX) |
| ☐ 버튼 수 | 한 화면에 CTA 버튼 1~2개 이하 |
| ☐ 설명 | 단계 설명은 한 줄 이하 |

### 위반 감지 시 자동 수정

- 4단계 이상 흐름 발견 → 단계 통합 또는 생략
- 필드 5개 이상 폼 → 필수 3개 + 나머지 선택(접기)
- 긴 설명 문장 → 핵심 키워드만 남기고 삭제

---

## 🔮 AI 시대 전략 철학 — 언러닝 프레임워크 (2026-06-01)

> **"AI가 모든 지식을 삼키는 시대, 인간이 가장 갈망하는 단 하나는 환대다.**
> **그 환대의 디지털 첫 관문이 HebronGuide다."**

📖 **정본**: [`docs/CORE_VISION.md`](docs/CORE_VISION.md) — "AI 시대 실행 철학 — 언러닝 전략" 섹션

### 언러닝 핵심 3단계

```
① 버릴 것: "검색 앱" 자기정의 / "기능이 사람을 모은다" / "SEO 유입" 중심
② 다시 볼 것: HebronGuide = 환대의 디지털 인프라
              사용자는 정보가 아닌 "나 같은 사람이 사는 곳"을 찾는다
③ 새로 만들 것: AI가 절대 못 하는 것 = 신앙 공동체의 맥락·환대·인과관계
```

### 5개 기업 → 1개 전략씩

| 기업 | 핵심 교훈 | HebronGuide 적용 |
|---|---|---|
| 🚗 Tesla | 비전을 팔면 영원한 갑 | "처음 미국 땅을 밟는 그 날" — 비전 문장 고수 |
| 🪟 Microsoft | 플랫폼 위에 생태계를 | 교회가 HebronGuide 위에서 커뮤니티 운영 |
| 📦 Amazon | 좁게 깊이 → 플라이휠 | 핵심 도시 검증 밀도 완성 → 자연 유입 |
| 🍎 Apple | 정체성을 팔아라 | "나는 헤브론 제단 위에 서는 사람" |
| 📱 Samsung | 반면교사 | 기능 < 영혼 — 분기별 4질문 점검 |

### 진짜 KPI — 자생적 사이클

```
보여주는 성도의 삶 → 호감 가진 영혼 접근 → HebronGuide 첫 관문
→ 준비된 교회 → 성장 → 다시 보여주는 성도 (반복)
```

다운로드 수·방문자 수가 아니라 **이 사이클이 돌아가는가**가 KPI다.

---

## 🌿 HebronGuide 사명 — 신앙 생태계의 첫 관문

> **"도시 가이드로 출발하지만, 단계적으로 도시와 도시, 사람과 사람,  
> 사람과 교회, 즉 그리스도께 자연스럽게 이끄는  
> 신앙 생태계의 첫 관문으로서 분명한 위치를 갖는다."**  
> — 폴 김 목사 (2026-05-08)

```
도시 가이드 → 도시 연결 → 사람 연결 → 교회 → 그리스도
  (정착 정보)   (17개 도시)  (커뮤니티)  (소개)  (자연스럽게)
```

**모든 콘텐츠 선별의 최종 질문**:  
*"이것이 누군가를 그리스도께 한 걸음 더 자연스럽게 안내하는가?"*

📖 **정본**: [`docs/CORE_VISION.md`](docs/CORE_VISION.md) — "신앙 생태계의 첫 관문" 섹션

---

## ⭐ 최상위 비전 — 황금률 + 지혜·순결

📖 **정본**: [`docs/CORE_VISION.md`](docs/CORE_VISION.md)

### 🌿 섬김의 정신 — Servant Leadership (DNA)

> *"인자가 온 것은 섬김을 받으려 함이 아니라 도리어 섬기려 하고"*  
> — 마가복음 10:45

> *"너희 중에 크고자 하는 자는 너희를 섬기는 자가 되어야 하리라"*  
> — 마가복음 10:43

**인생의 목적은 섬김에 있습니다. 예수님은 섬기러 오셨습니다. 섬기는 사람이 리더입니다.**

```
이민자에게  → 정보·환대로 섬긴다
교회에게    → 신뢰 연결로 섬긴다
지역사회에게 → 자연스러운 빛으로 섬긴다
```

섬김은 전략이 아니라 **정체성**입니다.  
권력이 아닌 섬김 / 소유가 아닌 나눔 / 강요가 아닌 환대.

📖 **정본**: [`docs/CORE_VISION.md`](docs/CORE_VISION.md) — "섬김의 리더십" 섹션

---

### WHY (마음 중심) — 황금률

> *"무엇이든지 남에게 대접을 받고자 하는 대로 너희도 남을 대접하라."*  
> — 마태복음 7:12

매 결정 자문: **"내가 사용자라면 이걸 받고 싶을까?"**

### HOW (실행 원리) — 지혜·순결

> *"뱀처럼 지혜롭고 비둘기처럼 순결하라."* — 마태복음 10:16

🐍 지혜 = 효과적 실행 / 🕊️ 순결 = 순수한 동기

### WHAT (결과) — 세 기둥

① 문화 상품 제작 / ② 글로벌 커뮤니티 / ③ 그리스도의 빛

### 의사결정 7질문 (매 작업 전 통과)

```
∞. 이것이 하나님의 영광을 위한 것인가? ← 모든 것의 기초 (고전10:31)
   "먹든지 마시든지 무엇을 하든지 다 하나님의 영광을 위하여 하라"
   우리는 왕의 자녀로서 기쁨으로 섬깁니다.

   🌿 섬기러 왔는가? ← 섬김의 정신 (막10:45)
     인생의 목적은 섬김. 예수님은 섬기러 오셨다. 섬기는 사람이 리더.
     이 코드·콘텐츠·관계가 누군가를 섬기고 있는가?

   ★ 황금율을 모든 것에 적용한다 ← 운영 원칙 (마7:12)
     코드·콘텐츠·서비스·수익·관계 — 예외 없이 황금율

   ★ 모든 신뢰와 믿음의 관계는 개인과 공동체를 살립니다(마25:35) ← 목적
     강요 없음. 환대가 먼저. 신뢰와 믿음의 관계가 따라옴.

0. 내가 사용자라면 이걸 받고 싶을까? ← 황금률 실천 (마7:12)
1. 시장·문화·인간 본성을 정확히 이해한 결정인가?  (지혜)
2. 효과적으로 목적을 달성하는가?                  (지혜)
3. 사람을 수단으로 쓰지 않는가?                   (순결)
4. 사용자에게 정직하고 투명한가?                  (순결)
5. 그리스도의 환대를 자연스럽게 보여주는가?         (통합)

→ ∞번이 NO이면 시작도 하지 않습니다
→ 나머지 6가지 모두 YES일 때만 진행 / 0번 NO면 ❌
```

### Hard Rules (절대 금지)

❌ 직접 전도 / 성경 도배 / 검증 안 된 정보 / 데이터 판매 / 광고 위장 / 민족주의 / 일요일 상업 활동 / 교회·LLC 자금 혼용 / 이단 등재 / AI 추측 데이터 / **신청·문서 검증·신원 조회 미통과 제공자 연결**

### 선교 신학 함정 (분기별 자가점검)

🚨 **종교 기업 변질** — 효율성이 신학 잠식 / 송영 상실 / 자기 영광 추구  
🚨 **식민주의 함정** — 한국 우월주의 / 민족 정복 마인드 / 명백한 운명식 사고  
🚨 **두 극단** — 세상과 분리(고립) ❌ / 세상에 동화(타협) ❌

✅ **올바른 자리** — 세상 한 복판에서 명확한 정체성 + 친밀한 환대 = 송영(Doxology)

📖 **상세 실행 규칙**: [`docs/EXECUTION_GUIDELINES.md`](docs/EXECUTION_GUIDELINES.md)

---

## 💡 인사이트 즉시 적용 + 자동 위생 원칙

> **"탁월한 인사이트는 놓치지 않고 항상 문서화하고 바로 적용할 것."**  
> **"반복되는 것은 잘 조정하여 보기 좋고 이해 타당하게 깔끔하게 자동 정리할 것."**  
> — 폴 김 목사 (2026-05-08)

📖 **상세**: [`docs/DOC_HYGIENE.md`](docs/DOC_HYGIENE.md)

### 자동 위생 5단계 (모든 인사이트 추가 시 자동 실행)

```
[1단계: 추가] 새 내용을 적절한 정본 문서에 추가
[2단계: 감지] 기존 문서와 중복·유사 검색 (grep)
[3단계: 통합] 중복 발견 시 정본 1곳만 + 다른 곳은 링크
[4단계: 정렬] 시각 품질 점검 (테이블·아이콘·계층)
[5단계: 동기화] README·CLAUDE.md 인덱스·변경 이력 갱신
```

### 정본 문서 (각 원칙은 단 1곳에서만 권위 있음)

| 원칙 | 정본 |
|---|---|
| 황금률·지혜·순결·3기둥 + **성경적 세계관 미디어 분별** | `CORE_VISION.md` |
| 4가지 선교·송영 | `MISSIONAL_THEOLOGY.md` |
| 9질문·8영역·Hard Rules | `EXECUTION_GUIDELINES.md` |
| Chick-fil-A 7원칙 | `OPERATING_PRINCIPLES.md` |
| 알리니파이 목표 | `GOAL_SYSTEM.md` |
| 도시 확장 | `EXPANSION_STRATEGY.md` |
| **도시별 안전·생활 시스템 평가** | `CITY_SAFETY_REPORT.md` |
| 이벤트 (월드컵 등) + **한인 미디어 취재 원칙** | `EVENT_PLAYBOOK.md` |
| **전 세계 언론 정치 성향 분석표** (70개+) | `MEDIA_BIAS_CHART.md` |
| **성경적 기독교 세계관 언론 분석표** | `CHRISTIAN_MEDIA_CHART.md` |
| 포스터·QR·다국어 | `POSTER_QR_STRATEGY.md` |
| AI 직원 6명 | `AI_WORKFORCE_STRATEGY.md` |
| Yelp UX·맛집 | `DINING_GUIDE.md` |
| LLC | `LEGAL_ENTITY.md` + `LLC_SETUP_WORKFLOW.md` |
| 수익 | `REVENUE_STRATEGY.md` |
| **한인회 디지털 네트워크** (페더럴웨이 플래그십 → 전국 확장) | `KOREAN_ASSOCIATION_NETWORK.md` |
| **HebronGuide ↔ NanuriWeb 연계 계약** (repo 분리·공개 엔드포인트 city-count.js 등) | `INTEGRATION_CONTRACT.md` |
| **도시 확장 파이프라인 City Engine v2** (AI초안→사람검증→6파일 스캐폴딩, 사람 게이트 2곳) | `CITY_ENGINE_V2.md` |
| 도시별 영혼 점검 | `_hebron_codex/02_guide/CITY_THEOLOGY_MATRIX.md` |
| **27개 도시 한인 미디어 디렉터리** | `docs/KOREAN_MEDIA_DIRECTORY.md` |
| 문서 위생 자체 | `DOC_HYGIENE.md` |
| **디자인 방향 — 밝고 맑은 환대** (밝은 화면 기본 · 색 토큰·대비 · 글꼴 교체 원칙 · 환대 여덟 습관 · 옮기는 순서) | `DESIGN_DIRECTION.md` |
| **적극 마케팅 출발 준비** (출발 전에 막을 것 5 · 팬십 장치 · SNS 8채널 순서와 주 3회 리듬 · 첫 90일 · 하나뿐인 지표) | `MARKETING_LAUNCH_READINESS.md` |
| **파트너 철학·서약·수익나눔 원칙** | `HEBRON_PARTNER_CODEX.md` |
| 4차 줌 네트워크 전략·스크립트 | `PASTOR_NETWORK_PLAYBOOK.md` |
| **시애틀 세 교회 — 6개월 첫 걸음** (행2:42-47 · 3교회 · 성장목표 없음 · 소프트웨어 최소) | `SEATTLE_PILOT_3CHURCHES.md` |
| **Hebron 마케팅 정본 — 모든 사업 공통** (양손잡이 · 첫 입구만 바뀜 · AI추천 3조건 · 나이로비 법칙 · 교회 적용 · 대량배포 금지) | `HEBRON_MARKETING_DOCTRINE.md` |
| **세 사이트 AI 노출** (HebronGuide·ijiguchon.org·NanuriWeb 실측과 적용 · 예배시간이 최우선) | `THREE_SITES_AEO.md` |
| **정착 플랫폼 진행 상황** (30~90일 로드맵 완료 · 공공지원 매핑 완료 · 015 RLS 대기 · ④에서 멈춤 · 016 스키마 보류) | `SETTLEMENT_ROADMAP_STATUS.md` |
| **교회 홈페이지 전파 — AI가 우리 교회를 답하게 하는 법** (0/9 실측 · 경쟁 교회가 인용된 근거 5개 · 48시간 실행 · 붙여넣을 문장 · 리뷰유도/대량배포 거부 · 모든 교회에 무료 제공) | `CHURCH_WEBSITE_AEO.md` |
| **도구는 변해도 본질은 변하지 않는다 — AI 노출 터널** (핵심 원리 · 7단계 터널 · 두 엔티티 상호인용 · 답할 질문) | `AI_EXPOSURE_TUNNEL.md` |
| **엔티티 등기** (이재홍 GEO 프레임워크 적용 · 등기 상태 실측 · 영어 엔티티) | `AEO_ENTITY_MAPPING.md` |
| **AEO — AI가 우리를 어떻게 소개하는가** (llms.txt를 사실에 맞추기 · 뾰족한 근거만 · 이름 세트 고정 · 답할 질문 먼저) | `AEO_PRINCIPLES.md` |
| **틈새 전략 — 아무도 밥상을 차려주지 않는다** (실측 자산 · Quibi/Duolingo/Craigslist 사례 · 하지 말아야 할 것) | `NICHE_STRATEGY.md` |
| **목장 모임 안전** (첫 방문 혼자 두지 않기 · 다음 날 확인 연락 · 먼저 내리고 나중에 확인 · 시트 권한) | `GATHERING_SAFETY.md` |
| **신뢰의 사슬 — 추천으로 이어지는 환대** (신원은 헤브론에게 · 표 세 개 · 무게별 검증 · 아무도 없는 사람의 문 · 자동 매칭 ❌) | `TRUST_CHAIN.md` |
| **낯선 사람을 집에 들이는 법** (에어비앤비 신뢰 구조 · 카우치서핑 실패 · 시나리오 7개 · 광고 도입 3원칙) | `PLATFORM_TRUST_PLAYBOOK.md` |
| **사기 방어 — 신뢰를 빌려 쓰지 못하게** (3겹: 예방·색출·배제 · 자동거절 금지, 사람 게이트) | `FRAUD_DEFENSE.md` |
| **말이 문을 연다 — 표현 원칙** (거래 연상어 금지·조급함 금지·설명 대신 보여주기·명령 대신 질문·AI 냄새 제거) | `WORDS_OPEN_DOORS.md` |
| **사용자 검증 인터뷰** (5명 · 홍보 금지·과거행동만·결과 판정표) | `USER_VALIDATION_INTERVIEW.md` |
| **플랫폼 원칙 — 없어서는 안 될 존재가 되는 길** (희소한 쪽=새로 온 사람 · 해자=검증 · 도시별 확장 · 아마존은 메커니즘만) | `PLATFORM_PRINCIPLES.md` |
| 마케팅 전략 + **경쟁 벤치마킹·한인 접근** | `MARKETING_STRATEGY.md` |
| **글로벌 한인 크리스천 커뮤니티 로드맵** (모으기·지속수익화 3층) | `GLOBAL_COMMUNITY_ROADMAP.md` |
| **디아스포라 이주 물결 전략** (예비이민자 관문·2030/4050 세그먼트·나그네 신학, 물질주의 프레임 배격) | `DIASPORA_MIGRATION_STRATEGY.md` |
| 6개 서비스 사업계획 + **헤브론 패스 검증 게이트** | `PEOPLE_CONNECT_BIZPLAN.md` |
| **HebronPeople 선정 기준 — 환대와 섬김의 루브릭** (위대함=섬김 막10:43-45 · 20년 이상 지금도 · 대상은 그리스도인(교회가 확인) · 문턱 9 · 표지 7 · 핵심 셋 2 이상+합 14 · 유명도·정치·기부·신앙의 깊이 점수 제외 · 3인 심사 · 점수 비공개) | `HEBRONPEOPLE_RUBRIC.md` |
| **HebronPeople 설계 — 함께 쓰는 기록, 여러 언어로** (열린 제안·닫힌 게시 · 다섯 자리 · 증언 링크 · 언어 무관 사실/언어별 글 분리 · 증언은 원문이 기준 · /en/ 주소+hreflang · 언어 추가 조건=검토자 · api 12 한도 대비) | `HEBRONPEOPLE_ARCHITECTURE.md` |
| **One Day's Wages(Eugene Cho)와 비교 — "환대를 보편 가치로"** (목사님 문장 2026-11-14 · 돈은 멀리, 사람은 가까이 · 한 단위 후보 "한 끼, 한 사람" · 모금 구조는 가져오지 않음) | `BENCHMARK_ODW.md` |

### 폴 김 목사가 새 인사이트 공유 시 Claude Code 자동 실행

```
✅ 문서화 (정본 문서 + 변경 이력)
✅ 코드 적용 (즉시 반영)
✅ 중복 자동 정리 (grep으로 유사 검색)
✅ 시각 품질 유지 (테이블·아이콘·계층)
✅ 인덱스 동기화 (README·CLAUDE.md)
✅ Git 커밋·푸시
```

### 누적 인사이트 문서

| 파일 | 핵심 |
|---|---|
| [`CORE_VISION.md`](docs/CORE_VISION.md) | 황금률 + 지혜·순결 + 3기둥 (영혼) |
| [`MISSIONAL_THEOLOGY.md`](docs/MISSIONAL_THEOLOGY.md) | **선교 신학**: 4가지 견해 통합 + 송영 자세 + 종교기업 함정 경고 |
| [`EXECUTION_GUIDELINES.md`](docs/EXECUTION_GUIDELINES.md) | 8영역 실행 규칙 (몸) |
| [`GOAL_SYSTEM.md`](docs/GOAL_SYSTEM.md) | Alignify (From X → To Y) |
| [`DINING_GUIDE.md`](docs/DINING_GUIDE.md) | Yelp UX (소비자 관점·필터) |
| [`DIASPORA_STRATEGY.md`](docs/DIASPORA_STRATEGY.md) | BTS·디아스포라 콘텐츠 전략 |
| [`EXPANSION_STRATEGY.md`](docs/EXPANSION_STRATEGY.md) | **확산 전략**: BTS 도시 흐름 + 복음적·제자 만드는 교회 |
| [`EVENT_PLAYBOOK.md`](docs/EVENT_PLAYBOOK.md) | **이벤트 플레이북**: 월드컵·올림픽 등 글로벌 행사 활용 6단계 |
| [`POSTER_QR_STRATEGY.md`](docs/POSTER_QR_STRATEGY.md) | **포스터·QR·3개 언어**: 셀폰에 HebronGuide 즉시 설치 |
| [`AI_WORKFORCE_STRATEGY.md`](docs/AI_WORKFORCE_STRATEGY.md) | **AI 파트너 직원**: 1인 기업의 무한 확장 (Ad/Marketing/Curator/Support/Analytics/QA AI) |
| [`OPERATING_PRINCIPLES.md`](docs/OPERATING_PRINCIPLES.md) | Chick-fil-A 7원칙 |
| [`CORE_VALUES.md`](docs/CORE_VALUES.md) | 정보 섬김 3축 (콘텐츠) |
| [`LEGAL_ENTITY.md`](docs/LEGAL_ENTITY.md) | LLC vs 비영리 |
| [`LLC_SETUP_WORKFLOW.md`](docs/LLC_SETUP_WORKFLOW.md) | LLC 신청 단계 |
| [`REVENUE_STRATEGY.md`](docs/REVENUE_STRATEGY.md) | 수익 단계별 로드맵 |

---

## 🎯 2026 연간 목표 (Alignify)

📖 [`docs/GOAL_SYSTEM.md`](docs/GOAL_SYSTEM.md)

| # | 목표 | 기한 |
|---|---|---|
| 1 | **도시**: 3 → 8 | Dec 31 |
| 2 | **MAU**: ~220 → 1,000 | Dec 31 |
| 3 | **수익**: $200 → $500/월 | Dec 31 |

작업 우선순위: 이 3가지 중 하나라도 지원하면 **고우선**

---

## 🏙️ 다도시 운영 — 시애틀 표준 + 도시 고유성

📖 [`docs/EXECUTION_GUIDELINES.md`](docs/EXECUTION_GUIDELINES.md) 영역 3

```
시애틀 = 마스터 템플릿 (구조·UI 통일)
각 도시 = 고유성 보존 (데이터·시스템 차별화)
```

### 시애틀 표준 (모든 도시 동일)
9탭 구조 / 16개 Quick Menu / ScreenHeader / Korean American 비전 / 검증 체계 / 카테고리 필터

### 도시 고유성 (반드시 보존)
TOP5 맛집·정착·탐방 / 거주지 / 면허 시스템 / 세금 / 이민 / 건강보험 / 태그라인

---

## 🆕 새 도시(허브) 추가 체크리스트 (절대 원칙)

> **0단계 — 한인회 확인 먼저.** HebronGuide의 단위는 행정구역이 아니라 **한인 커뮤니티 허브**이고, 판별 기준은 **한인회 존재**다. 새 허브는 그 지역 한인회(없으면 한인 교회 군집)를 먼저 확인하고, 한인회 앵커(이름·연락처·사이트)를 '지원기관' 최상단에 둔다. 주(州) 이름 대신 한인 허브명 사용, 주 단위는 하위 허브 병기. 상세: [`docs/KOREAN_ASSOCIATION_NETWORK.md`](docs/KOREAN_ASSOCIATION_NETWORK.md).
>
> **⚠️ 한인회는 "얇은 연결"만 — 계약적 파트너 앵커 ❌ (2026-07-24 폴 김 목사 확정).** 앵커는 교회(신뢰·영적), 한인회는 **정착 지원 정보로만** 얇게 연결한다. HebronGuide는 어느 기관에도 종속되지 않고 **성경적·환대의 자기 기준으로 주체적 판단**. 정치(선거·정당·후보) 일체 배제, 정통성 분쟁 도시는 등재 보류, 이단 필터 적용, 교회 우위 유지. 상세 폐단 분석: `docs/KOREAN_ASSOCIATION_NETWORK.md` "통치 원칙" 섹션.
>
> 그다음 아래 **여러 파일**에 등록한다. 한 곳만 빠져도 도시가 부분적으로만 노출된다.
> (2026-07-02 페더럴웨이 정립 · 2026-07-04 한인회=허브 원칙 추가)

| # | 파일 · 위치 | 무엇을 | 빠지면 |
|---|---|---|---|
| 1 | `hebronguide/src/.../HebronGuide.tsx` — `type CitySlug` | 슬러그 추가 | 타입 에러 |
| 2 | 〃 — `CITY_CONFIGS` | nameKo·nameEn·color·heroVideo(없으면 "")·population·state·tagline | 도시 config 없음 → seattle 폴백 |
| 3 | 〃 — `HEBRON_CITIES` 배열 | emoji·nameKo·nameEn·flag·url·status:"live"·color | 앱 "다른 도시"·도시 시트·통합검색에 안 뜸 |
| 4 | **루트 `index.html`** — `#cityRegions` | `<a href="/{slug}/" class="city-pill"><span class="ko">…</span><span class="en">…</span></a>` (지역 블록). **이모지 금지** — `.city-pill::before`가 CSS로 위치 핀 자동 적용(currentColor). | **랜딩 `hebronguide.com/#cities`에 안 뜸** (React 앱과 별개 파일!) |
| 5 | `build.sh` | `CITY_KO`·`CITY_EN`·`REGION_MAP`·**`CITY_GEO`(위도,경도,국가 — 랜딩 지도 핀)**·배포 for 루프·`cities.json` for 루프 | Vercel이 `/{slug}/` 안 만듦 → 404 / 지도에 핀 안 뜸 |
| 6 | `sitemap.xml` | `<url><loc>.../{slug}/</loc>...` | SEO 색인 누락 |
| 7 | **도시 수 표기** | **자동** — 손댈 필요 없음. `scripts/update-city-count.js`가 `status:"live"` 개수를 세어 전 페이지(hg-config.js·index.html·정적 HTML 전체·tsx 문자열·city-planner.js)를 통일. `build.sh`가 배포마다 자동 실행 | (자동화됨) |

> **진출 예정 도시(랜딩 지도 로드맵)**: `roadmap.json`(프로젝트 루트)에 `{nameKo,nameEn,country,region,year,lat,lng}`로 관리. 연도별 색 링(2027 민트·2028 파랑·2029 보라)으로 지도에 표시되고 `/{slug}/` 페이지는 없음. **실제 진출 시**: roadmap.json에서 제거 → tsx `HEBRON_CITIES`(status:"live") + build.sh(CITY_KO/EN/REGION_MAP/CITY_GEO/배포 루프)에 추가 → 배포하면 금색으로 자동 승격. 예정 도시는 실제 한인·고려인 커뮤니티가 있는 도시만(추측 금지), 정식 진출 시 5단계 검증.
>
> 도시 수 SSOT: `HEBRON_CITIES` 배열의 `status:"live"` 개수. `scripts/update-city-count.js`가 이 값을 세어 모든 표기를 통일하고, `build.sh`가 배포마다 실행하므로 **명령 실행조차 불필요**. 지역 카운트("미국 31개 도시" 등)는 총계 패턴과 겹치지 않아 미접촉. 새 도시는 배열에만 추가하면 숫자는 배포 시 자동 반영.

**선택 (도시별 고유성):** `CITY_HERO_SLIDES`(hero 슬라이드 — 아래 원칙) / `PARTNER_ASSOCIATIONS`(한인회 파트너 배너) / 교회·TOP5(맛집/탐방)·카페·마켓·서비스 업소 등 도시 데이터.

### hero 슬라이드 원칙 (`CITY_HERO_SLIDES[slug]` — 새 도시 반드시 추가)
> 엔트리 없으면 도시 색 단색만 남아 **정지 화면**처럼 보인다. key = slug 정확히 일치. 5~6장.

- **배열(스토리):** 지역 상징(산·항공·스카이라인) → 도시 랜드마크(건물·문화 명소) → 자연/특색 → 물·거리 → 전망 → **공동체 사람들(마무리)**. 사람들(환대)로 끝맺는다.
- **선정 (거짓 표상 금지):** 지역·랜드마크 사진 = **실제 그 도시만**(타 도시 랜드마크 금지, 스카이라인 없으면 실제 박물관·공원). 인물·공동체 사진 = 특정 도시 실주민 주장 아닌 **환대 상징 대표 이미지 OK**(alt에 도시명 단정 금지).
- **품질:** 잘 정돈·구도 멋진·**선명한** 사진만(흐림·어안 왜곡·모서리 블러·정면 게시판 사진 제외). **가능하면 드론/버드뷰 항공샷 1장** 포함(오프너 추천). 최종 선정 전 오버레이+`preview_screenshot`로 **눈으로 검수**.
- **검증(필수):** Unsplash는 **숫자-해시형 URL만** 작동(`photo-1562364692-16836a8b9b08`; 슬러그형 `photo-AbCdEf`는 404). 실제 장소는 **Wikimedia Commons** 권장(curl에 **User-Agent 필수**, 썸네일 width는 **표준 버킷 1280·1920만**, 위치는 Commons API categories/description으로 확인 — 동명이소 주의). 모든 URL은 브라우저 `Image().onload`로 로드 확인, 가로형(r≥1.33) 선호.
- **미리보기:** dev는 `base:/seattle/`라 타 도시 렌더 불가 → Image() 로드+빌드 컴파일로 검증, 화면은 배포 후 라이브 확인.

**주의:** 오픈채팅 등 도시명 링크는 하드코딩 금지 → `kakaoOpenChat(citySlug)` 헬퍼 사용 (도시명 자동).
**검증:** 빌드 통과 + `/{slug}/` 로드 + `/#cities`에 노출 + 오픈채팅이 그 도시명인지 확인.

---

## 📐 데이터 검증 시스템

📖 [`docs/EXECUTION_GUIDELINES.md`](docs/EXECUTION_GUIDELINES.md) 영역 2

### 표시 체계

이모지 대신 **글자 라벨 + 색 배지 + SVG 아이콘**으로 표시합니다(위 "디자인 규칙" 절).

| 표시 | 의미 |
|---|---|
| `검증됨` 배지 (민트 테두리 + 체크 SVG) | 공식 사이트·직접 확인 |
| `웹사이트` 링크 (링크 SVG + 글자 라벨) | 사용자가 직접 확인 가능 |
| `Yelp 4.2` (별 SVG + 숫자) | Yelp 검증 별점 |
| (표시 없음) | 미검증 → 공개 보류 |

> 기존 데이터 문자열에 남은 이모지는 **일괄 치환하지 않습니다** — 해당 화면을 고칠 때 함께 바꿉니다.

### 5단계 절차
```
1. AI 검색 → 1차 수집
2. 전화·주소 대조 확인
3. ✅ 검증 후 입력
4. 날짜 기록 (verified_at)
5. annual_update.py 연 1회 점검
```

---

## ⛪ 한인 교회 등재 4-Tier

📖 [`docs/EXECUTION_GUIDELINES.md`](docs/EXECUTION_GUIDELINES.md) 영역 7

```
Tier 1 ⭐ 신약교회 DNA (영혼구원→제자·소그룹·환대 3기준) — 최우선
           ※ IHM 인증 여부 ❌  → 사명 DNA 여부 ✅  (2026-05-18 폴 김 목사 정정)
Tier 2 ✅ SBC·정통 보수
Tier 3 ✅ 기타 정통 교단
Tier 4 🔍 독립·무소속 (사역팀 검토)
🚫 등재 X — 신천지·통일교·JMS·하나님의교회·여호와의증인·몰몬교
```

### 교회 이름·교단 표기 규칙 (2026-08-11 폴 김 목사 지시)

```
한인 교회      → 한글 이름 그대로            (예: 시애틀지구촌교회)
미국·영어권 교회 → 영어 이름 그대로, 음역 금지  (예: Bethany Baptist Church)
```

**한글로 이름이 적혀 있으면 한인 교회인 줄 압니다.** 그래서 이름에 "한인"을 덧붙이지 않습니다.
영어권 교회를 「베다니침례교회」처럼 한글로 음역하면 **원래 이름으로 검색해도 안 걸립니다.**

**교단은 약자만.** 설명을 붙이지 않습니다.

| | 쓴다 | 쓰지 않는다 |
|---|---|---|
| 한국어 | `SBC` | 한인 침례교회 · 남침례교단 소속 |
| 영어 | `Southern Baptist Convention (SBC)` | `KSBC` |

> ⚠️ **`SBC`와 `CKSBCA`는 다른 것입니다.**
> `SBC` = 교단(Southern Baptist Convention).
> `CKSBCA` = 그 교단 안의 **미주남침례회 한인교회총회**(cksbca.net) — 교단이 아니라 소속 총회.
> **`KSBC`는 어느 쪽의 공식 약자도 아닙니다.** 영어권에서는 아무도 못 알아듣습니다.
>
> 단, **영문 소개에는 `Korean`을 남깁니다.** 한글 이름이 없는 영어 문장에서는
> 독자도 AI도 한인 교회인 줄 알 방법이 없습니다.

---

## 🐔 운영 원칙 — Chick-fil-A 7원칙

📖 [`docs/OPERATING_PRINCIPLES.md`](docs/OPERATING_PRINCIPLES.md)

```
1. 일요일 안식 — 배포·상업 SNS 없음
2. 한 가지 탁월 — 한인 정착만, 범용 기능 ❌
3. My Pleasure — 따뜻한 섬기는 어조
4. 간접 증거 — 직접 전도 ❌
5. 선발 기준 — 검증된 것만
6. 장기 관점 — 단기 수익 < 장기 신뢰
7. 지역 투자 — 기본 기능 영구 무료
```

---

## ⚖️ 구조적 분리 원칙 (교회 ↔ HebronGuide)

```
Hebron Platform LLC ≠ 시애틀지구촌교회
재정 완전 분리 (계좌·인력·자원)
영적 파트너십만 유지

수익 활동 3원칙:
1. 섬김이 먼저, 수익은 결과
2. 투명한 관계
3. 담임목사 인지·동의 (서면 1년·연간 갱신)
```

📖 [`docs/REVENUE_STRATEGY.md`](docs/REVENUE_STRATEGY.md)

---

## 🌐 프로젝트 개요

- **사이트**: hebronguide.com (Vercel 배포)
- **메인 앱**: `hebronguide/` (시애틀, React + Supabase)
- **타 도시**: `dallas/`, `sf/`, `newyork/`, `nashville/`, `boston/`, `la/`, `toronto/`, `vancouver/` (시애틀 모델 복제)
- **확장 로드맵**: 2026 (8개) → 2027 (20개) → 2028+ (글로벌)

### 파일 구조 (핵심만)

```
01_HebronGuide/
├── CLAUDE.md           ← 이 파일 (Claude Code 컨텍스트)
├── docs/               ← 모든 운영 문서 (README.md 인덱스)
├── hebronguide/        ← 시애틀 메인 React 앱
│   ├── src/app/components/HebronGuide.tsx  ← 핵심
│   ├── dist/           ← 빌드 결과 (git 포함)
│   └── vite.config.ts  ← base: '/seattle/'
├── build.sh            ← Vercel 배포 (dist → public/{city}/)
├── vercel.json         ← SPA 라우팅
└── 99_Archive/         ← 옛 버전 보존
```

---

## 🔍 GSC (Google Search Console) 운영

```
hebronguide.com 도메인 1번 등록 완료
→ /seattle/, /dallas/ 등 모든 서브패스 자동 포함
→ 새 도시 추가 시 GSC 재등록 불필요 ✅

새 도시 추가 시:
1. sitemap.xml 업데이트 (필수)
2. GSC sitemap 재제출 (선택, 빠른 인덱싱)
3. URL Inspection (즉시 인덱싱)
```

---

## ⚡ 성능 — 병렬 처리 원칙

**모든 I/O 작업은 기본적으로 병렬:**
- Python: `concurrent.futures.ThreadPoolExecutor` (workers=20)
- JavaScript: `Promise.all()` / `Promise.allSettled()`
- Claude Agent: 독립적 조사는 한 메시지에 여러 Agent 동시 실행

순차 처리는 의존성이 있을 때만.

---

## 📖 성경적 세계관 미디어 분별 원칙

> **정본**: [`docs/CORE_VISION.md`](docs/CORE_VISION.md) — "성경적 세계관 미디어 분별 원칙" 섹션  
> — 폴 김 목사 지시 (2026-05-08)

```
HebronGuide는 정치적 좌파도 우파도 아니다.
성경의 진리가 유일한 기준. 어떤 인간 이념도 그 자리를 대신할 수 없다.
세속 미디어에서 사실(fact)은 취하되, 세계관(worldview)은 성경으로 걸러낸다.
```

### Claude Code 자동 적용 (미디어 기사 사용 시 매번)

| 단계 | 원칙 |
|---|---|
| ① | **FACT ONLY** — 날짜·장소·가격·행사명만 추출. 기자의 평가·해석 제거 |
| ② | **6항목 체크** — 인간존엄·생명·가정·이민자환대·정직·정의 체크리스트 통과 |
| ③ | **환대 재작성** — "나그네를 영접하였다" (마 25:35) 관점으로 재작성 |
| ④ | **정치 중립** — 좌·우 정치 언어 제거. 특정 정당 도구 절대 금지 |
| ⑤ | **의심 시 보류** — 충돌 불확실 → 제외 후 목사님 확인 |

### 절대 반영 금지

```
❌ 성경적 가정 해체 가치관  ❌ 생명을 선택으로 환원
❌ 이민자를 위협으로 프레임  ❌ 특정 정당 지지·비판
❌ 반기독교적 종교 다원주의  ❌ 사실 근거 없는 갈등 조장
```

### 한국·미국 미디어 편향 인식

```
한국 진보 계열 → 계층 갈등·젠더 이데올로기·탈기독교 담론 강함
한국 보수 계열 → 민족주의·이민자 위협 프레임 가능
미국 진보 계열 → 포스트모던 가치관·성 이데올로기
미국 보수 계열 → 이민자 위협 프레임·정치화된 기독교

→ 어느 진영도 성경적 분별의 대안이 될 수 없다
```

---

## 📰 도시별 한인 미디어 참조 소스

> **정본(전체 목록)**: [`docs/EVENT_PLAYBOOK.md`](docs/EVENT_PLAYBOOK.md) — "도시별 한인 미디어 참조 소스" 섹션  
> 🔍 웹 검색 에이전트로 실제 확인된 매체만 등재 (2026-05-08 기준)

### 품질 등급 기준
```
✅ 정론지급: 자체 편집국 + 10년+ + 공신력 확인 (독자 취재 40점 기준)
⚠️ 지역 신뢰: 원본 취재 시도 + 5년+ + 소규모 운영
❌ 제외: 포털·생활정보·타 매체 복사·운영 불명확 → 목록에서 삭제
```

### 도시별 정론지·신뢰 미디어 (✅/⚠️만 포함)

| 도시 | 매체 | URL | 등급 |
|---|---|---|---|
| **전국** | 미주중앙일보 (9개 지역판) | koreadaily.com | ✅ |
| **전국** | 미주한국일보 (9개 지역판 + 영어판) | koreatimes.com | ✅ |
| **전국** | Radio Korea | radiokorea.com | ✅ |
| **전국** | BIGKinds | bigkinds.or.kr | ✅ |
| 시애틀 | 시애틀 한국일보 | seattlekdaily.com | ⚠️ |
| 시애틀 | 시애틀 N | seattlen.com | ⚠️ |
| 달라스 | Korea Times Texas | koreatimestx.com | ⚠️ |
| 달라스 | DK NET 라디오 AM 730 | dalkora.com | ⚠️ |
| SF 베이 | 한미 라디오 AM 1120 | hanmiradio.com | ✅ |
| SF 베이 | SF Korea Daily | sfkoreadaily.com | ⚠️ |
| 뉴욕/NJ | 뉴욕중앙일보 | ny.koreadaily.com | ✅ |
| 뉴욕/NJ | Radio Korea NY | nyradiokorea.com | ✅ |
| 뉴욕/NJ | ~~byeon.com~~ | ~~byeon.com~~ | ❌ 실사 미달 |
| 보스턴 | 보스톤코리아 | bostonkorea.com | ✅ |
| LA | (전국 플랫폼 참조) | — | — |
| 토론토 | 캐나다 한국일보 | koreatimes.net | ✅ |
| 토론토 | 토론토 중앙일보 | cktimes.net | ✅ |
| 밴쿠버 | 밴쿠버 조선일보 | vanchosun.com | ✅ |
| 밴쿠버 | 밴쿠버 중앙일보 | joinsmediacanada.com | ✅ |
| 휴스턴 | Korean Journal Houston | kjhou.com | ✅ |
| 애틀랜타 | 미주중앙일보 ATL | atlanta.koreadaily.com | ✅ |
| 애틀랜타 | 애틀랜타 중앙일보 | atlantajoongang.com | ✅ |
| 캔자스시티 | KC Korean Journal | kckoreanjournal.com | ⚠️ |
| 필라델피아 | 주간필라 | koreanphila.com | ✅ |
| 내쉬빌·마이애미·멕시코 | 전국 플랫폼 + 한인회 경로 | — | — |

> 📖 **상세 평가 근거 & 전체 목록**: [`docs/EVENT_PLAYBOOK.md`](docs/EVENT_PLAYBOOK.md)

### 🌐 글로벌 와이어 서비스 — 팩트 삼각 검증 체계

> 블로그 "Chloe Choi" 11개 추천 분석 결과 (2026-05-08)

```
한국: 연합뉴스 (en.yna.co.kr)   ← 한국발 이슈
미국: AP        (apnews.com)    ← 미국 이민·생활·정책
국제: Reuters   (reuters.com)   ← 글로벌 경제·국제 정세

→ 3개 교차 확인 = HebronGuide 최강 팩트 검증 체계
```

| 매체 | URL | 등급 | 특징 |
|---|---|---|---|
| **AP** | apnews.com | ✅ | 1846년·비영리·미국 50개 주 지국·무료·퓰리처 50회+ |
| **Reuters** | reuters.com | ✅ | 1851년·국제 최강·경제·금융 특화·무료 |
| **BBC** | bbc.com | ⚠️ | 뉴스 섹션만·오피니언 주의 |
| **FT** | ft.com | ⚠️ | 창업·투자 한인 전용·페이월 있음 |
| ~~Guardian~~ | — | ❌ | 좌편향·반기독교 오피니언 빈번 |
| ~~Democracy Now~~ | — | ❌ | 극좌·MBFC Mixed·세계관 충돌 최고 |

---

### 🇰🇷 한국 전통 언론사 미주 진출 매체

| 매체 | URL | 등급 | 비고 |
|---|---|---|---|
| **연합뉴스** | en.yna.co.kr | ✅ | 국가기간통신사. DC·NY·LA 등 6개 도시 특파원. **팩트 신뢰도 최상** |
| **KBS America** | kbswa.com (시애틀) / kbsworldi.com | ✅ | **시애틀·LA·ATL·CHI 4개 도시 지국**. 시애틀 전용 kbswa.com (세금·법률·소상공인) |
| **SBS International** | lalasbs.com | ✅ | **이민 정책 특화** + K타운 성공노트 + 이브닝뉴스 YouTube(무료, 평일 매일) |
| **미주조선일보** | chosundaily.com | ⚠️ | 1920년 조선일보 계열. LA 편집국. 보수 성향 → 사실 정보만 |
| MBC America | mbc-america.com | ⚠️ | LA 기반. 미주 뉴스 제작. 진보 성향 → 사실 정보만 |
| ~~세계일보~~ | — | 🚫 | **통일교(이단) 계열. 인용·취재·연계 전면 금지** |

> 미주 서비스 없음: 동아일보·한겨레·경향신문·서울신문·문화일보·국민일보

---

### 🇺🇸 영문 로컬 미디어 — 도시별 1순위 (무료·공영 우선)

| 도시 | 1순위 (무료·공영) | 보완 (유료·일간지) |
|---|---|---|
| 시애틀 | KUOW kuow.org ✅ | Seattle Times seattletimes.com ✅ |
| 달라스 | KERA keranews.org ✅ | Dallas Morning News dallasnews.com ✅ |
| SF 베이 | KQED kqed.org ✅ | SF Chronicle sfchronicle.com ✅ |
| 뉴욕/NJ | WNYC wnyc.org ✅ | NJ.com nj.com ✅ |
| 내쉬빌 | WPLN wpln.org ✅ | The Tennessean tennessean.com ✅ |
| 보스턴 | WBUR wbur.org ✅ | Boston.com boston.com ✅ |
| LA | LAist laist.com ✅ | LA Times latimes.com ✅ |
| 토론토 | CBC cbc.ca/toronto ✅ | Globe and Mail theglobeandmail.com ✅ |
| 밴쿠버 | CBC cbc.ca/bc ✅ | The Tyee thetyee.ca ✅ |
| 휴스턴 | Houston Public Media houstonpublicmedia.org ✅ | Houston Chronicle houstonchronicle.com ✅ |
| 애틀랜타 | WABE wabe.org ✅ | AJC ajc.com ✅ |
| 캔자스시티 | KCUR kcur.org ✅ | KC Star kansascity.com ✅ |
| 필라델피아 | WHYY whyy.org ✅ | Philadelphia Inquirer inquirer.com ✅ |
| 마이애미 | WLRN wlrn.org ✅ | Miami Herald miamiherald.com ✅ |
| 멕시코 3개 도시 | Mexico News Daily mexiconewsdaily.com ✅ | — |

> **NPR/PBS 공영 계열 우선** — 비당파·무료·공익 취재 원칙  
> **진보 성향 일간지** (NYT·Globe·LA Times 등) → 사설·칼럼 제외, **사실 정보만 추출**  
> 📖 상세: [`docs/EVENT_PLAYBOOK.md`](docs/EVENT_PLAYBOOK.md)

---

### 취재·인용 3원칙 (Claude Code 자동 준수)

```
① 단일 기사 직접 인용 → 출처 명시 필수 (날짜 포함)
   예: // 출처: seattlekdaily.com (2026-MM-DD)

② 3개+ 기사 취합·응용 → 출처 불필요, 응용 작성
   예: // 취재 응용: seattlekdaily.com · seattlen.com · wowseattle.com

③ 항상 공식 출처 교차 확인 후 코드 반영
   예: King County.gov, 시 공식 사이트 등
```

> **퍼플렉시티 AI 활용 권장** — 여러 한인 미디어를 한 번에 취합·요약하여 HebronGuide 표현으로 재작성

📖 **상세 워크플로우**: [`docs/EVENT_PLAYBOOK.md`](docs/EVENT_PLAYBOOK.md)

---

## 🛡 보안 코드 위생

### 절대 금지
- 코드에 비밀번호·API 키·토큰 하드코딩
- 연도가 박힌 식별자 무기한 사용
- `.env`·`secrets/`·`*.key` 파일 git commit
- AI 도구에 비밀번호 평문 전송

### 반드시 할 것
- 모든 비밀은 `.env` / Supabase secrets / Vercel env vars 사용
- AI 도구 사용 시 `.cursorignore` + Privacy Mode
- 관리자 비밀번호 90일마다 회전

---

## 🎬 대중문화 콘텐츠 참조 소스

> 이민자·한인 커뮤니티가 관심을 갖는 대중문화 트렌드를 파악할 때 활용  
> **전제**: IMDb 평점 높다고 HebronGuide 추천 아님 — 성경적 세계관 필터 필수

### IMDb (Internet Movie Database)

| 항목 | 내용 |
|---|---|
| URL | imdb.com |
| 운영 | Amazon 자회사 (1990년~, 콜 니덤 창립) |
| 규모 | 2,590만 작품 + 1,480만 인물 데이터베이스 (2025년 기준) |
| 신뢰도 | 전 세계 40번째 방문 사이트. 등록 사용자 평점 시스템 |
| 한국 콘텐츠 | `imdb.com/search/title/?country_of_origin=KR` — K-드라마·K-영화 필터 |

### HebronGuide 활용 시나리오

```
✅ 활용 가능한 경우:
  - 도시별 "탐방" 섹션에 한국 영화관·문화 이벤트 추가 시 대중적 관심도 확인
  - K-드라마·K-영화가 미주 한인 커뮤니티에서 화제일 때 트렌드 파악
  - 도시별 한국 영화제·상영회 등 문화 행사 소개 시 작품 정보 참조
  - 한국 문화(음식·장소·행사)를 대중문화와 연결할 때 (예: 촬영지 관광)

⚠️ 반드시 성경적 세계관 필터 적용:
  - IMDb 평점 높은 작품 ≠ HebronGuide 추천 콘텐츠
  - 성(性)·폭력·반기독교적 내용 포함 시 → 언급 금지
  - K-드라마도 내용 확인 후 "가족·정착 적합성" 기준으로 선별
  - 단순 인기 지표로만 활용 (문화 관심도 파악), 가치 판단 기준 아님
```

### 함께 활용할 문화 참조 소스

| 소스 | URL | 특징 |
|---|---|---|
| IMDb | imdb.com | 영화·드라마·TV 평점 및 인기 순위 |
| Rotten Tomatoes | rottentomatoes.com | 비평가 + 관객 점수 이중 체계 |
| BillBoard Korea | billboard.com/charts/k-pop-hot-100 | K-pop 인기 순위 |
| Netflix 한국 콘텐츠 | netflix.com | 스트리밍 인기 콘텐츠 현황 |

---

## 🎨 디자인 규칙

> **정본**: [`../../HEBRON_DESIGN_SYSTEM.md`](../../HEBRON_DESIGN_SYSTEM.md) (Hebron Master Design System v1.0)
> **상위 지침**: [`../../CLAUDE.md`](../../CLAUDE.md)
> **HebronGuide 방향 정본**: [`docs/DESIGN_DIRECTION.md`](docs/DESIGN_DIRECTION.md) — 밝고 맑은 환대 · 밝은 화면 기본 · 색 토큰과 대비 · 환대가 스며드는 여덟 가지 습관 · 옮기는 순서 (2026-10-26 폴 김 목사 결정)

All UI must follow the Hebron Master Design System.
Do not introduce arbitrary fonts.
Use: Korean → Pretendard Variable · English → Geist · Monospace → Geist Mono.
Use semantic design tokens. Reuse existing components. Preserve accessibility. Preserve responsive behavior. Do not redesign unrelated areas.

고치기 전에 먼저 읽습니다(Inspect before modify). 관계없는 영역은 다시 디자인하지 않습니다.

### 제품 개성 — Hospitality · Community · International · Welcoming

HebronGuide는 처음 그 도시에 도착한 사람이 여는 첫 문입니다. 화면도 그래야 합니다.

- **환대(Hospitality)** — 먼저 반기고, 강요하지 않습니다. 거래를 연상시키는 말과 조급하게 만드는 시각 장치를 쓰지 않습니다.
- **공동체(Community)** — 정보보다 사람이 먼저 보이게 합니다. 사람·교회·모임이 화면 아래로 밀려나지 않게 합니다.
- **국제성(International)** — 한국어와 영어가 같은 무게로 보이게 합니다. 도시·지역 구분은 글자와 지역 블록으로 합니다(랜딩 `#cityRegions`의 `.city-pill::before`가 위치 핀을 CSS로 붙입니다 — 국기·이모지를 쓰지 않습니다).
- **획일성 배격 · 자유와 다양성** (핵심 원리, 2026-07-13 목사님 명확화) — 진짜 원칙은 "이모지 금지"가 아니라 **"어디서나 똑같은 판박이·범용 템플릿을 거부하고, 페이지·문안마다 개성 있게 만든다"** 입니다. 원본 SVG 일러스트 · 은은한 애니메이션 · 페이지마다 다른 색과 구성을 적극 활용합니다(예: `story-invite.html`은 기본 다크가 아니라 밤에서 호박빛으로 가는 따뜻한 구성 + 원본 SVG). 단 **화려하되 절제** 합니다.

개성이 정본을 이기지는 않습니다. **개성은 색·구성·일러스트에서, 정본은 글꼴·간격·계층·접근성·컴포넌트에서.**

### 이모지 대신 텍스트 라벨·SVG 아이콘

표준 이모지 세트는 획일성의 대표라 UI에 넣지 않습니다. **텍스트 라벨 · 색 배지 · CSS/SVG 아이콘**으로 대체합니다.
사용자가 입력한 원문은 그대로 보존하고, 기존 데이터의 이모지 접두는 **렌더할 때** 제거합니다(예: ChurchScreen의 `stripEmoji`).

검증 링크 예시 — 이모지 대신 인라인 SVG + 글자 라벨:

```html
<div style="display:flex;flex-wrap:wrap;gap:8px;">
  <a href="URL" target="_blank" rel="noopener"
     style="display:inline-flex;align-items:center;gap:6px;min-height:44px;
            color:#6EE7B7;font-weight:700;">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
         stroke-width="2" stroke-linecap="round" aria-hidden="true" focusable="false">
      <path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/>
      <path d="M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>
    </svg>
    라벨
  </a>
</div>
```

- 아이콘은 `aria-hidden="true"` — 뜻은 **옆의 글자 라벨**이 전합니다. 색이나 아이콘만으로 정보를 전달하지 않습니다.
- 누르는 링크·버튼은 **44px**를 확보하고, **12px 미만 글자는 쓰지 않습니다.**
- 새 컴포넌트를 만들기 전에 기존 것을 먼저 찾습니다(`hebronguide/src/app/components/` · 랜딩 `index.html`의 기존 클래스).

### 문서화된 예외 (v1.1에서 점진 이전)

아래는 **지금 코드에서 실제로 쓰이고 있는 값**입니다. 지금 화면을 바꾸지 않습니다.
순서는 **보존(Preserve) → 정규화(Normalize) → 개선(Improve)** 입니다.

**1. 글꼴 — 정본 3종으로 옮김 완료 (2026-11-02 실측) · 남은 예외는 로고 Cinzel 하나**

| 곳 | 불러오는 글꼴 (브라우저에서 확인) | 쓰임 |
|---|---|---|
| 랜딩 `index.html` | **Pretendard Variable** · **Geist** · **Cinzel** | 본문 = Pretendard / 로고 = Cinzel (서랍 브랜드명도 Cinzel) |
| React 앱 `hebronguide/src/styles/fonts.css` | **Geist** · **Geist Mono** · **Pretendard Variable** | UI·본문 = Geist·Pretendard / 숫자 코드 = Geist Mono |
| 앱 토큰 `hebronguide/src/styles/theme.css` | `--hebron-font-body: 'Pretendard Variable',…` · `--hebron-font-ui: 'Geist','Pretendard Variable',…` · `--hebron-font-display: 'Cinzel','Georgia',serif` | (앱은 Cinzel 웹폰트를 로드하지 않아 display 는 Georgia 로 폴백) |
| 정적 페이지 `hebronguide/public/*.html` | **Pretendard Variable** · **Geist** (+ 필요한 곳 **Geist Mono**, 로고 **Cinzel**) | 2026-11-02에 Noto Serif KR(25쪽)·Playfair Display·Fraunces·JetBrains Mono·Inter 를 모두 정본으로 바꿈 |

- **예외는 하나 — 로고의 Cinzel.** 브랜드 로고라 그대로 둔다 (2026-11-02 폴 김 목사 결정). 이야기 페이지의 명조(Noto Serif KR)도 정본 Pretendard로 바꿨다 — 페이지의 개성은 색·구성·일러스트에서 낸다.
- 새 페이지는 Pretendard Variable · Geist · Geist Mono 만 쓴다. 다른 글꼴을 Google Fonts 주소에 더하지 않는다.
- 정본은 굵기 **900을 쓰지 않습니다.** Cinzel 900 등 남은 900은 다듬을 때 800으로 내립니다.

**2. 다크 브랜드 색 — 앱 토큰 `hebronguide/src/styles/theme.css` (출처 `_hebron_codex/design-tokens/hebron-tokens.css`)**

| 역할 | 값 |
|---|---|
| 배경·표면 | `--hebron-bg #0d1117` · `--hebron-surface #1a2535` · `--hebron-surface-2 #212d3d` · `--hebron-surface-3 #273444` |
| 금색 | `--hebron-gold #C9A227` · light `#f0c040` · dark `#B8901C` |
| 민트 | `--hebron-mint #6EE7B7` · `#34d399` · `#10b981` |
| 글자 | `--hebron-text-1 #ECFDF5` · text-2 `rgba(236,253,245,0.70)` · text-3 `…0.45` · text-4 `…0.28` |
| 테두리 | `rgba(255,255,255,0.08)` · `0.14` · `0.22` |
| 상태 | red `#f87171` · green `#4ade80` · yellow `#fbbf24` |

→ 값은 그대로 두고, v1.1에서 **이름만** semantic token(`--color-background` · `--color-surface` · `--color-text-primary` · `--color-accent` · `--color-success` …)으로 옮깁니다.
→ `theme.css`의 `:root`에는 shadcn 기본 라이트 토큰(`--background #ffffff` 등)이 남아 있고, 브랜드 색은 `.dark`에 연결되어 있습니다(HebronGuide는 항상 다크). 이 이중 구조도 v1.1 정리 대상입니다.

**3. 랜딩 `index.html`은 앱과 다른 팔레트를 씁니다 (별도 파일)**

`--bg #0b1018` · `--bg2 #101726` · `--gold #C9A227` · `--gold2 #f0c040` · `--mint #6EE7B7` · `--warm #FF9F0A` · `--text #ECFDF5` · `--muted rgba(236,253,245,.6)` · `--muted2 rgba(236,253,245,.38)` · surface/border는 흰색 알파.

→ 배경이 앱(`#0d1117`)과 미세하게 다릅니다. **지금 맞추지 않습니다.** v1.1에서 두 파일을 같은 토큰 이름으로 통일할 때 함께 정합니다.

**4. 도시별 고유 색 (`CITY_CONFIGS[slug].color`) — 유지**

시애틀 `#0EA5E9` · 페더럴웨이 `#14B8A6` · 달라스 `#F59E0B` · 샌프란시스코 `#8B5CF6` · 뉴욕 `#EF4444` · 뉴저지 `#0EA5E9` · 내쉬빌 `#10B981` · 보스턴 `#3B82F6` · LA `#F97316` · 토론토 `#06B6D4` · 밴쿠버 `#22C55E` · 휴스턴 `#EA580C` … (전체는 `HebronGuide.tsx`의 `CITY_CONFIGS`)

→ 도시 고유성은 이 프로젝트의 핵심이므로 **덮어쓰지 않습니다.** v1.1에서 `--color-city-accent` 같은 semantic token으로 감싸기만 합니다. 도시 색만으로 정보를 전달하지 않도록 글자 라벨을 함께 둡니다.

**5. 기존 데이터·문자열 안의 이모지 — 일괄 치환 금지**

`HebronGuide.tsx`의 도시 데이터·안내 문구에는 아직 이모지가 섞여 있습니다. **일괄 찾아바꾸기를 하지 않습니다**(단일 공유 번들이라 회귀 위험이 큽니다 — 위 "회귀 방지" 절). 새 UI에는 넣지 않고, 그 화면을 고칠 때 그 자리에서 텍스트 라벨·SVG로 바꿉니다.

**6. 밝은 화면이 기본 (2026-10-26 방향 전환)** — 이전 원칙 "다크 모드 전용"을 바꿉니다. 지금 홈은 밝고 정착·교회 안내창·랜딩은 어둡습니다. 새 화면은 밝게 만들고, 기존 어두운 화면은 [`docs/DESIGN_DIRECTION.md`](docs/DESIGN_DIRECTION.md) "옮기는 순서"대로 하나씩 옮깁니다. 위 2·3번의 어두운 값은 지우지 않고 보존합니다(교체가 아니라 추가).

---

## 🔄 Git 커밋 규칙

- 커밋 후 반드시 `git push origin main`
- prefix 사용: `feat/fix/perf/chore/docs`
- 한국어/영어 모두 OK

---

## 📖 변경 이력 자동 기록

수정·업데이트·오류 수정 시 아래 형식으로 기록:

```
### YYYY-MM-DD | [도시 또는 영역] 제목
- **무엇을**: 변경 내용 요약
- **왜**: 변경 이유
- **교훈**: 타 지역·향후 적용 시 참고
```

📖 상세 변경 이력: [`docs/CHANGELOG.md`](docs/CHANGELOG.md) — 결정과 교훈 중심 기록.

---

## 🎯 Hebron 정신 (정체성)

> *"내가 나그네 되었을 때 너희가 영접하였다"* (마태복음 25:35)
>
> Hebron(헤브론) = 히브리어 "연합·교제·동반자" (חֶבְרוֹן)  
> 아브라함이 거류민으로 살며 하나님과 동행한 땅.

HebronGuide = 이민자들이 새 땅에서 하나님과 동행하도록 돕는 디지털 환대.

📖 상세: [`docs/CORE_VISION.md`](docs/CORE_VISION.md) "Hebron 정신 3중 의미" 섹션

---

## 🌟 운영 5대 원칙 (요약)

1. **정착자의 눈** — 그 도시에 살아본 한인이 쓴다
2. **도착 첫날부터** — 공항에서 나온 그 순간부터 쓸 수 있어야
3. **교회가 신뢰 앵커** — 광고로 살 수 없는 신뢰
4. **투명성이 권위** — 누가·언제·어떻게 확인했는지 항상 명시
5. **현지인과 함께** — 한인 가이드가 영어권 현지인도 찾는 플랫폼

---

---

## 🤖 Claude 효과적으로 쓰는 법 — HebronGuide 적용 원칙 (2026-05-28)

> Anthropic 공식 프롬프트 엔지니어링 가이드 기반, HebronGuide 맞춤 적용

### 7가지 핵심 원칙

**1. 명확하고 구체적으로 지시한다**
- ❌ "검색 고쳐줘"
- ✅ "HebronGuide.tsx 검색에서 type 컬럼 오류 고쳐줘. community_items 테이블에 type 컬럼 없음"

**2. 예시를 보여준다**
- ❌ "이런 스타일로 써줘"
- ✅ "이 문장처럼: '양들이 흩어질 때도 목자가 될 수 있는 방법입니다' — 이 톤으로"

**3. 역할을 부여한다**
- CLAUDE.md + Memory 파일이 이 역할을 담당
- 새 세션 시작 시 자동으로 컨텍스트 복원됨

**4. 출력 형식을 지정한다**
- "표로 정리해줘", "번호 목록으로", "코드만", "한국어로"
- HebronGuide 작업: "커밋 메시지까지 포함해서", "배포까지 해줘"

**5. 복잡한 작업은 단계별로 쪼갠다**
- ❌ "HebronGuide 전체 검색 시스템 만들어줘"
- ✅ "1단계: Supabase 쿼리 먼저 → 2단계: UI → 3단계: 테스트"
- **"먼저 계획 보여줘, 확인 후 진행"** 습관 → 반복 실수 대폭 감소

**6. 피드백으로 반복 개선한다**
- "이 부분만 다르게", "더 짧게", "목사님 톤으로"
- 한 번에 완벽할 필요 없음 — 반복 정제가 최선

**7. 컨텍스트를 항상 제공한다**
- CLAUDE.md, Memory 파일, docs/ 폴더가 이 역할
- 새 작업 시작 전: "이 파일 읽고 시작해줘" 습관
- 세션 압축 후: "이어서 하자" → 자동 복원

### HebronGuide 작업 시 적용 패턴

```
작업 요청 템플릿:
"[파일명/기능] [무엇을] [왜/목표]. 
 현재 상태: [지금 어떤지].
 원하는 결과: [어떻게 되면 좋은지]."
```

예시:
> "HebronGuide.tsx 맛집 TOP5에서 주류 업소 제거.
> 현재: 포차·바 업소가 섞여 있음.
> 원하는 결과: 기독교 신앙에 맞지 않는 술집 제거, 대체 업소 추가."

---

---

## 🤖 Claude 효과적으로 활용하는 법 (Anthropic 권장 + HebronGuide 적용)

### 7가지 핵심 원칙

**1. 명확하고 구체적으로 지시한다**
> ❌ "맛집 고쳐줘"
> ✅ "시애틀 TOP5 맛집에서 주류 업소 제거하고 한식당으로 교체해줘"

**2. 예시를 함께 보여준다 (few-shot)**
> "이런 형식으로 써줘: `{ name:'교촌치킨', desc:'바삭한 허니콤보' }`"

**3. 역할을 부여한다**
> "당신은 HebronGuide 개발자입니다. 막10:45 섬김의 원칙을 따릅니다."
> → CLAUDE.md가 이 역할을 항상 부여하고 있음 ✅

**4. 출력 형식을 지정한다**
> "표로 정리해줘" / "번호 목록으로" / "TypeScript 타입으로"

**5. 큰 작업은 단계별로 나눈다**
> "먼저 계획 보여줘 → 확인 후 실행" (CLAUDE.md 작업 원칙에 이미 적용 ✅)

**6. 컨텍스트를 먼저 주고 작업을 요청한다**
> "HebronGuide는 69개 도시 한인 정착 플랫폼이야. [배경 설명] → 그래서 보고타 도시 추가해줘"

**7. 피드백으로 반복 개선한다**
> "좋은데 이 부분만 바꿔줘: ___"
> → 처음부터 완벽할 필요 없음. 반복 정제가 핵심.

---

### HebronGuide 작업별 Claude 활용 팁

| 작업 | 팁 |
|------|-----|
| 새 도시 추가 | "기존 보고타 패턴을 참고해서 [도시명] 추가해줘" |
| 이메일 작성 | "목사님 목소리 유지하면서 다듬어줘" |
| DB 작업 | "Supabase vextxqzggznulwpganwt 프로젝트에 저장해줘" |
| 버그 수정 | "오류 메시지: [복사]. 이 파일의 이 줄을 고쳐줘" |
| 전략 질문 | 먼저 배경 설명 → 구체적 질문 → 선택지 요청 |

---

### 중요: Claude Code vs Claude.ai 구분

| | Claude Code (이 환경) | Claude.ai 채팅 |
|--|----------------------|----------------|
| 파일 편집 | ✅ 가능 | ❌ 불가 |
| DB 저장 | ✅ 가능 | ❌ 불가 |
| 빠른 아이디어 | 가능하나 느림 | ✅ 빠름 |
| 이메일 초안 | 가능 | ✅ 더 빠름 |
| 두 창 동시 사용 | ✅ 가능 (컨텍스트 미공유) | ✅ 가능 |

---

*마지막 업데이트: 2026-05-28*  
*상세는 모두 `docs/` 폴더 참조*
