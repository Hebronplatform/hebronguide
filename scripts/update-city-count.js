#!/usr/bin/env node
/**
 * HebronGuide 도시 수 자동 업데이트 스크립트 (전 페이지 통일)
 *
 * 새 도시를 HEBRON_CITIES 배열에 추가한 후 실행 (또는 build.sh 가 배포마다 자동 실행):
 *   node scripts/update-city-count.js
 *
 * 실제 도시 수 = HebronGuide.tsx 의 status:"live" 개수 (SSOT).
 * 그 값으로 아래 전부를 한 번에 통일한다:
 *   1. /js/hg-config.js               ← 모든 HTML 페이지 런타임이 여기서 읽음 (.hg-city-count)
 *   2. index.html                     ← 루트 랜딩 (meta + 본문)
 *   3. hebronguide/public/*.html      ← 전체 정적 페이지 (ad-request·story-submit·church-* 등)
 *   4. HebronGuide.tsx 정적 문자열     ← 동적 LIVE_CITY_COUNT 상수는 미접촉
 *   5. api/city-planner.js            ← AI 시스템 프롬프트
 *
 * 안전 원칙: "총계" 문구만 교체한다. 지역 카운트(예: "미국 31개 도시")는
 * 숫자(31·6·4…)도 문맥도 총계 패턴과 겹치지 않으므로 건드리지 않는다.
 */

const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');

// ── 1. 실제 도시 수 계산 (SSOT) ───────────────────────────────
const tsxPath = path.join(ROOT, 'hebronguide/src/app/components/HebronGuide.tsx');
const tsxSrc = fs.readFileSync(tsxPath, 'utf8');
// 2026-09-19 사고: 글자 세기(/status:"live"/)는 '주석'까지 한 도시로 세었다.
// (HebronGuide.tsx 1023줄 주석에 그 글자가 들어 있어 온 사이트가 82개라고 말했다.)
// 이제 url 이 함께 있는 '도시 덩어리'만 세고, 슬러그 집합이라 중복도 안 센다.
const CITY_SLUGS = new Set();
for (const m of tsxSrc.matchAll(/\{[^{}]*status:\s*["']live["'][^{}]*\}/g)) {
  const u = m[0].match(/url:\s*["']\/([a-z0-9-]+)\/["']/);
  if (u) CITY_SLUGS.add(u[1]);
}
const COUNT = CITY_SLUGS.size;
console.log(`✅ HEBRON_CITIES live 도시 수: ${COUNT}개`);

// ── 2. 총계 도시 수 문구 통일 함수 ────────────────────────────
// 오직 "전체 도시 총계"를 가리키는 문구만 매칭한다.
function syncCount(t) {
  // ── 목표 수치 보호 (2026-07-16) ─────────────────────────────
  // <span class="hg-goal">500</span> 로 표시된 숫자는 "현재 총계"가 아니라 "목표"다.
  // 예: "2030년까지 전 세계 500개 도시" — 현재 도시 수로 덮어쓰면 목표가 사라진다.
  // 치환 전에 잠시 치워두고(placeholder), 모든 치환이 끝난 뒤 원래대로 복원한다.
  const goalStash = [];
  t = t.replace(/<span class="hg-goal">[\s\S]*?<\/span>/g, (m) => {
    goalStash.push(m);
    return `@@HGGOAL${goalStash.length - 1}@@`;
  });

  t = t
    // ── 한국어 총계 ──
    .replace(/전 세계 \d+개\+ 도시/g, `전 세계 ${COUNT}개+ 도시`)
    .replace(/전 세계 \d+개 도시/g, `전 세계 ${COUNT}개 도시`)
    .replace(/\d+개\+ 도시/g, `${COUNT}개+ 도시`)        // '개+' = 총계 (지역 카운트는 '개'만)
    .replace(/현재 \d+개 도시/g, `현재 ${COUNT}개 도시`)
    .replace(/HebronGuide는 \d+개 도시/g, `HebronGuide는 ${COUNT}개 도시`)
    .replace(/\d+개 도시의 이야기/g, `${COUNT}개 도시의 이야기`)
    .replace(/\d+개 도시 한인/g, `${COUNT}개 도시 한인`)   // "N개 도시 한인 커뮤니티/한인을 만납니다"
    // 접두어 없는 맨 "N개 도시" 총계 — 단, 지역 pill(미국/캐나다/중남미/유럽/오세아니아 N개)은 제외
    // 2026-11-02 사고: 총계가 아닌 숫자까지 81로 바꿨다 — "하루 5개 도시" → "81개 도시/일",
    // "다음 추가할 5개 도시", "+ 65개 도시"(나머지), "나머지 7개 도시". 그런 앞뒤 말은 건너뛴다.
    .replace(/(?<!\d)(?<!미국 |캐나다 |중남미 |유럽 |오세아니아 |동남아 |일본 |한국 |중동 |나머지 |추가할 |오늘 |하루 |통해 |\+ |외 )\d+개 도시(?!\/일| 확장 시작| 리서치)/g, `${COUNT}개 도시`)
    // ── 영어 총계 ──
    .replace(/\d+\+ Cities/g, `${COUNT}+ Cities`)
    .replace(/\b\d+ Cities\b/g, `${COUNT} Cities`)
    .replace(/across \d+ cities/gi, `across ${COUNT} cities`)
    .replace(/serves? \d+ cities/gi, `serves ${COUNT} cities`)
    .replace(/\b\d+ cities\b/g, `${COUNT} cities`)          // en 총계 ("N cities. One community")
    .replace(/\d+-city\b/g, `${COUNT}-city`)
    // .hg-city-count 스팬의 fallback 텍스트 (JS 미로드 시 대비 — 런타임엔 city-count.js가 갱신)
    .replace(/hg-city-count">\d+</g, `hg-city-count">${COUNT}<`)
    .replace(/hg-city-count-plus">\d+/g, `hg-city-count-plus">${COUNT}`);

  // 보호해둔 목표 수치(hg-goal) 원상 복원
  return t.replace(/@@HGGOAL(\d+)@@/g, (_, i) => goalStash[Number(i)]);
}

let changed = [];

function syncFile(absPath, label) {
  if (!fs.existsSync(absPath)) return;
  const before = fs.readFileSync(absPath, 'utf8');
  const after = syncCount(before);
  if (after !== before) {
    fs.writeFileSync(absPath, after, 'utf8');
    changed.push(label);
    console.log(`  ✅ ${label} → ${COUNT}`);
  }
}

// ── 3. hg-config.js (런타임 핵심 — .hg-city-count 요소 자동 반영) ──
const configPath = path.join(ROOT, 'hebronguide/public/js/hg-config.js');
let cfg = fs.readFileSync(configPath, 'utf8');
const cfgAfter = cfg.replace(/CITY_COUNT\s*=\s*\d+/, `CITY_COUNT = ${COUNT}`);
if (cfgAfter !== cfg) {
  fs.writeFileSync(configPath, cfgAfter, 'utf8');
  console.log(`  ✅ hg-config.js → ${COUNT}`);
}

// ── 4. index.html (루트 랜딩) ────────────────────────────────
syncFile(path.join(ROOT, 'index.html'), 'index.html');

// ── 4-a. 첫 화면 지역별 도시 수 (조각보 2026-12-30) — 지역 안의 도시 링크를 세어 맞춘다
{
  const p = path.join(ROOT, 'index.html');
  const before = fs.readFileSync(p, 'utf8');
  const after = before.replace(/<section class="region-block[\s\S]*?<\/section>/g, (sec) =>
    sec.replace(/<span class="cnt">\d+<\/span>/, `<span class="cnt">${(sec.match(/class="city-pill[" ]/g) || []).length}</span>`));
  if (after !== before) { fs.writeFileSync(p, after, 'utf8'); changed.push('index.html 지역별 수'); }
}

// ── 4-b. 앱 설치 정보 (홈 화면에 더할 때 보이는 설명)
syncFile(path.join(ROOT, 'manifest.json'), 'manifest.json');
syncFile(path.join(ROOT, 'hebronguide/vite.config.ts'), 'vite.config.ts');

// ── 5. 전체 정적 페이지 (hebronguide/public/*.html) ──────────
const pubDir = path.join(ROOT, 'hebronguide/public');
for (const f of fs.readdirSync(pubDir)) {
  if (f.endsWith('.html')) syncFile(path.join(pubDir, f), `public/${f}`);
}

// ── 5-a. 루트 정적 페이지 (*.html) ──────────────────────────
// 2026-09-19 사고: ops.html 상황판이 「활성 도시 71+」에 멈춰 있었다.
// 이 스크립트가 hebronguide/public 만 쓸어서 루트 페이지는 아무도 안 고쳤다.
// build.sh 가 루트에서 복사해 배포하는 페이지들이므로 여기도 같이 맞춘다.
for (const f of fs.readdirSync(ROOT)) {
  if (!f.endsWith('.html') || f === 'index.html') continue;   // index.html 은 4번에서 처리
  syncFile(path.join(ROOT, f), f);
}

// ── 5-b. llms.txt (AI가 우리를 소개받는 문서) ────────────────
// 2026-08-11 사고: 자동 갱신 대상이 아니라 2026-07-09에 멈춰 있었고,
// 목사님이 8/2에 지운 "2030년 500개 목표"를 AI에게는 계속 말하고 있었다.
// 화면에서 지운 문장이 여기 남으면 AI가 그걸 인용한다.
syncFile(path.join(ROOT, 'llms.txt'), 'llms.txt');

// ── 6. HebronGuide.tsx 정적 문자열 (동적 LIVE_CITY_COUNT 상수는 미접촉) ──
syncFile(tsxPath, 'HebronGuide.tsx');

// ── 7. api/city-planner.js (AI 시스템 프롬프트) ──────────────
// 초대 편지 본문에 '71개+ 도시' 가 박혀 있었다 (2026-09-20 발견, 실제 81).
// 메일은 화면보다 오래 남으므로 여기도 같이 맞춘다.
syncFile(path.join(ROOT, 'api/send-welcome.js'), 'api/send-welcome.js')

const cpPath = path.join(ROOT, 'api/city-planner.js');
if (fs.existsSync(cpPath)) {
  let cp = fs.readFileSync(cpPath, 'utf8');
  const cpAfter = syncCount(cp).replace(/2025: \d+ cities/g, `2025: ${COUNT} cities`);
  if (cpAfter !== cp) {
    fs.writeFileSync(cpPath, cpAfter, 'utf8');
    console.log(`  ✅ city-planner.js → ${COUNT}`);
  }
}

console.log(`\n완료: 도시 수 ${COUNT}개로 통일 (변경 ${changed.length}곳)`);
