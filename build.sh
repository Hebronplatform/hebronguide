#!/bin/bash
# HebronGuide 빌드 스크립트 — Vercel 자동 실행
# Vercel 환경: React 앱 직접 빌드 → 항상 최신 해시 일관 배포 (검정 화면 방지)
# 로컬 환경:   기존 dist/ 재사용 (빠른 테스트)
set -e

echo "=== HebronGuide Deploy Start ==="

# ── 도시 수 자동 동기화 (명령 실행 불필요 — 배포할 때마다 자동) ──
# 실제 HEBRON_CITIES의 status:"live" 개수를 세어
# hg-config.js·index.html·HebronGuide.tsx·city-planner.js·ad-request.html을 통일.
# React 빌드 '전에' 실행해야 최신 숫자로 빌드·복사됨. 실패해도 배포는 계속.
echo "--- 도시 수 자동 동기화 ---"
node scripts/update-city-count.js || echo "  ⚠️ city-count 동기화 건너뜀 (빌드 계속)"

# 자가 점검 — 배포마다 같은 자리를 본다 (2026-09-20)
#   결과 요약은 public/audit.json 으로 나가 상황판이 읽는다.
#   치명을 찾아도 배포를 막지는 않는다 — 막으면 고치는 배포조차 못 하게 된다.
node scripts/self-audit.mjs || echo "  ⚠️ 자가 점검에서 치명 발견 — 상황판에 표시됨 (빌드 계속)"

# 0. React 앱 빌드 (Vercel에서만 실행 — $VERCEL=1 자동 설정됨)
# 이유: 로컬에서 빌드 후 커밋하면 JS 해시가 배포마다 바뀌어
#       Vercel CDN 전파 중 일부 노드가 이전 파일을 서비스 → 검정 화면 발생
#       Vercel에서 직접 빌드하면 모든 에셋이 한 번에 원자적으로 배포됨
if [ "$VERCEL" = "1" ]; then
  echo "--- [Vercel] React 앱 빌드 시작 ---"
  cd hebronguide
  npm install --no-audit 2>&1 | tail -2
  npm run build 2>&1 | tail -5
  cd ..
  echo "--- [Vercel] React 앱 빌드 완료 ---"
fi

# 1. public 초기화
rm -rf public && mkdir -p public

# 2. 루트 정적 파일
cp index.html    public/index.html
cp robots.txt    public/robots.txt
cp sitemap.xml   public/sitemap.xml
cp llms.txt      public/llms.txt
cp 98e730ad7206b7185b7b6eb16d313b3e.txt public/98e730ad7206b7185b7b6eb16d313b3e.txt   # IndexNow 열쇠 — 빙 · 네이버에 바로 알리기 (웹 노출 정본, 2026-11-07)
cp icon-192.png  public/icon-192.png
cp icon-512.png  public/icon-512.png
cp icon-192.png  public/apple-touch-icon.png
cp icon-192.png  public/apple-touch-icon-precomposed.png
cp manifest.json public/manifest.json
cp roadmap.json  public/roadmap.json  2>/dev/null || true
cp hebronguide/dist/hebronguide-logo.svg public/hebronguide-logo.svg
cp present.html  public/present.html    2>/dev/null || true   # 발표 슬라이드 뷰어(자체완결형, 루트 1회 복사)
cp earth-tex.webp public/earth-tex.webp             # 히어로 지구본 텍스처 (낮면+밤면 한 장)
cp hebronguide/public/jogakbo.css public/jogakbo.css  # 조각보 공통 스타일 (기준: docs/DESIGN_JOGAKBO.md)
cp hebronguide/public/jogakbo.js  public/jogakbo.js   # 언어 바꾸기·메뉴 — 모든 페이지 공통
cp hebronguide/public/jogakbo-music.js public/jogakbo-music.js  # 헤브론 뮤직 플레이어 — 첫 화면과 도시 안내 공통
cp hebronguide/public/city-host.js public/city-host.js  # 환대지기 안내와 입회원서가 같이 쓰는 동작
cp hebronguide/public/community.html public/community.html  # 커뮤니티 — 이웃 글·구인구직 (지금은 예시 글, noindex)

# 3. 도시별 메타데이터 정의 (한국어명·영어명·주/지역)
declare -A CITY_KO=(
  # 기존 17개 도시
  ["seattle"]="시애틀"       ["federalway"]="페더럴웨이"  ["dallas"]="달라스"        ["sf"]="샌프란시스코"
  ["newyork"]="뉴욕"         ["newjersey"]="뉴저지"     ["nashville"]="내쉬빌"     ["boston"]="보스턴"
  ["la"]="로스앤젤레스"       ["toronto"]="토론토"       ["vancouver"]="밴쿠버"
  ["houston"]="휴스턴"       ["atlanta"]="애틀랜타"     ["kansascity"]="캔자스시티"
  ["philadelphia"]="필라델피아" ["miami"]="마이애미"     ["orangecounty"]="오렌지카운티"
  ["mexicocity"]="멕시코시티"
  ["guadalajara"]="과달라하라" ["monterrey"]="몬테레이"  ["bogota"]="보고타"
  # 북미 확장 Tier A
  ["chicago"]="시카고"        ["dc"]="워싱턴 DC"         ["sandiego"]="샌디에고"
  ["honolulu"]="호놀룰루"     ["portland"]="포틀랜드"    ["denver"]="덴버"
  # 북미 확장 Tier B-C
  ["calgary"]="캘거리"        ["edmonton"]="에드먼턴"    ["ottawa"]="오타와"
  ["winnipeg"]="위니펙"       ["phoenix"]="피닉스"       ["charlotte"]="샬럿"
  ["raleigh"]="롤리"          ["columbus"]="콜럼버스"    ["minneapolis"]="미니애폴리스"
  ["tucson"]="투손"           ["fayetteville"]="페이엣빌" ["killeen"]="킬린"
  ["fairfield"]="페어필드"    ["waynesville"]="웨인즈빌"   ["leesville"]="리스빌"
  ["louisville"]="루이빌"     ["anchorage"]="앵커리지"
  ["tampa"]="탬파"
  ["orlando"]="올랜도"        ["maryland"]="메릴랜드"   ["princgeorge"]="프린스조지"   ["virginia"]="버지니아"   ["neworleans"]="뉴올리언스"
  ["inlandempire"]="인랜드 엠파이어" ["austin"]="오스틴"   ["huntsville"]="헌츠빌"   ["memphis"]="멤피스"
  # 한국 신규
  ["bundang"]="분당·수지"
  # 국제 확장 Tier A
  ["sydney"]="시드니"         ["melbourne"]="멜버른"     ["brisbane"]="브리즈번"
  ["perth"]="퍼스"            ["auckland"]="오클랜드"    ["saopaulo"]="상파울루"
  ["london"]="런던"
  # 국제 확장 Tier B-C
  ["singapore"]="싱가포르"    ["bangkok"]="방콕"         ["hochiminh"]="호치민"
  ["dubai"]="두바이"          ["frankfurt"]="프랑크푸르트" ["berlin"]="베를린"
  ["paris"]="파리"
  # 일본 (신규)
  ["tokyo"]="도쿄"           ["osaka"]="오사카"
  # 한국 (역이민·방문 동포)
  ["seoul"]="서울"           ["busan"]="부산"
  ["ansan"]="안산"           ["incheon"]="인천"
  ["jeju"]="제주"            ["daegu"]="대구"
  ["gwangju"]="광주"         ["daejeon"]="대전"
  ["changwon"]="창원"        ["cheonan"]="천안·아산"
)
declare -A CITY_EN=(
  # 기존 17개 도시
  ["seattle"]="Seattle"       ["federalway"]="Federal Way"  ["dallas"]="Dallas"          ["sf"]="San Francisco"
  ["newyork"]="New York"      ["newjersey"]="New Jersey"    ["nashville"]="Nashville"    ["boston"]="Boston"
  ["la"]="Los Angeles"        ["toronto"]="Toronto"        ["vancouver"]="Vancouver"
  ["houston"]="Houston"       ["atlanta"]="Atlanta"        ["kansascity"]="Kansas City"
  ["philadelphia"]="Philadelphia" ["miami"]="Miami"        ["orangecounty"]="Orange County"
  ["mexicocity"]="Mexico City"
  ["guadalajara"]="Guadalajara"   ["monterrey"]="Monterrey"  ["bogota"]="Bogota"
  # 북미 확장 Tier A
  ["chicago"]="Chicago"       ["dc"]="Washington DC"       ["sandiego"]="San Diego"
  ["honolulu"]="Honolulu"     ["portland"]="Portland"      ["denver"]="Denver"
  # 북미 확장 Tier B-C
  ["calgary"]="Calgary"       ["edmonton"]="Edmonton"      ["ottawa"]="Ottawa"
  ["winnipeg"]="Winnipeg"     ["phoenix"]="Phoenix"        ["charlotte"]="Charlotte"
  ["raleigh"]="Raleigh"       ["columbus"]="Columbus"      ["minneapolis"]="Minneapolis"
  ["tucson"]="Tucson"         ["fayetteville"]="Fayetteville" ["killeen"]="Killeen"
  ["fairfield"]="Fairfield"   ["waynesville"]="Waynesville"  ["leesville"]="Leesville"
  ["louisville"]="Louisville" ["anchorage"]="Anchorage"
  ["tampa"]="Tampa"
  ["orlando"]="Orlando"       ["maryland"]="Maryland"    ["princgeorge"]="Prince George"   ["virginia"]="Virginia"   ["neworleans"]="New Orleans"
  ["inlandempire"]="Inland Empire" ["austin"]="Austin"   ["huntsville"]="Huntsville"   ["memphis"]="Memphis"
  ["bundang"]="Bundang·Suji"
  # 국제 확장 Tier A
  ["sydney"]="Sydney"         ["melbourne"]="Melbourne"    ["brisbane"]="Brisbane"
  ["perth"]="Perth"           ["auckland"]="Auckland"      ["saopaulo"]="Sao Paulo"
  ["london"]="London"
  # 국제 확장 Tier B-C
  ["singapore"]="Singapore"   ["bangkok"]="Bangkok"        ["hochiminh"]="Ho Chi Minh City"
  ["dubai"]="Dubai"           ["frankfurt"]="Frankfurt"    ["berlin"]="Berlin"
  ["paris"]="Paris"
  # 일본 (신규)
  ["tokyo"]="Tokyo"          ["osaka"]="Osaka"
  # 한국 (역이민·이주·정착)
  ["seoul"]="Seoul"          ["busan"]="Busan"
  ["ansan"]="Ansan"          ["incheon"]="Incheon"
  ["jeju"]="Jeju"            ["daegu"]="Daegu"
  ["gwangju"]="Gwangju"      ["daejeon"]="Daejeon"
  ["changwon"]="Changwon"    ["cheonan"]="Cheonan·Asan"
)

# 4. dist/ 정리 — city 서브디렉토리 잔재 제거 (assets/, data/ 제외)
# 이전 빌드나 실수로 dist/seattle/ 등이 생기면 모든 도시에 불필요한 서브폴더가 복사되는 문제 방지
find hebronguide/dist -maxdepth 1 -mindepth 1 -type d ! -name assets ! -name data -exec rm -rf {} + 2>/dev/null || true
echo "  OK: dist/ 서브디렉토리 정리 완료"

# 5. 도시별 배포 (미리 빌드된 dist/ 사용 + index.html 메타데이터 치환)
# og:updated_time — 매 배포마다 타임스탬프 갱신 → KakaoTalk·Slack·iMessage 캐시 무효화
# 카카오는 이 값이 바뀌면 자동 재크롤하므로 44개+ 도시 글로벌 확장 시에도 캐시 문제 없음
BUILD_TIME=$(date -u +"%Y-%m-%dT%H:%M:%SZ")
echo "--- Deploying to cities (with city-specific SEO, build_time=$BUILD_TIME) ---"
for city in \
  seattle federalway dallas sf newyork newjersey nashville boston la toronto vancouver houston atlanta \
  kansascity philadelphia miami orangecounty mexicocity guadalajara monterrey bogota \
  chicago dc sandiego honolulu portland denver \
  calgary edmonton ottawa winnipeg phoenix charlotte raleigh columbus minneapolis \
  tucson fayetteville killeen fairfield waynesville leesville louisville anchorage princgeorge inlandempire austin \
  tampa \
  sydney melbourne brisbane perth auckland saopaulo london \
  singapore bangkok hochiminh dubai frankfurt berlin paris \
  tokyo osaka \
  seoul busan ansan incheon jeju daegu gwangju daejeon changwon cheonan bundang \
  orlando maryland virginia neworleans huntsville memphis; do
  mkdir -p public/$city
  cp -r hebronguide/dist/* public/$city/

  # ── 배포 용량 최적화: 시애틀 외 도시는 무거운 번들(js·css)을 복사하지 않는다 ──
  # 근거 ① vite.config.ts 의 base 가 '/seattle/' 이라 모든 도시 index.html 이
  #        /seattle/assets/... 를 '절대경로'로 참조한다 → 도시 폴더의 js·css 는 애초에 서비스되지 않는 죽은 파일.
  # 근거 ② 단, sw.js 의 precache 목록은 상대경로 "assets/icon-192-*.png" 를 요구한다.
  #        png 를 지우면 vercel.json 의 /{city}/(.*) rewrite 에 걸려 index.html 이 200 으로 응답하고
  #        워크박스가 HTML 을 PNG 로 캐싱한다(404 보다 나쁜 조용한 손상) → png 는 반드시 남긴다.
  # ⚠️ vite base 가 '/seattle/' 이 아니게 되거나 index.html 이 상대경로 자산을 쓰게 되면
  #    이 최적화는 즉시 무효다 — 그때는 이 블록을 통째로 지울 것.
  #
  # 같은 이유로 홍보 이미지(도시당 7.3MB)도 복사하지 않는다.
  #   promo-card-*.png · waba-poster-* 는 아래 '루트 공유 파일' 단계에서 public/ 루트에 따로 복사되고,
  #   이를 참조하는 ad-request.html · event-waba-2026.html 은 절대경로
  #   (https://hebronguide.com/... 또는 /waba-...)만 사용한다 → 도시 폴더 사본은 요청되지 않는다.
  #   sw.js precache 목록에도 없다(아이콘·manifest 만 등재).
  #
  # 효과: 도시당 약 12MB → 약 2.2MB. public/ 전체 약 900MB → 약 180MB.
  if [ "$city" != "seattle" ]; then
    rm -f public/$city/assets/*.js public/$city/assets/*.css
    rm -f public/$city/promo-card-*.png public/$city/waba-poster-*.jpg public/$city/planting-seed-*.jpg public/$city/servant-thanksgiving-*.jpg
  fi

  KO="${CITY_KO[$city]}"
  EN="${CITY_EN[$city]}"

  # 도시별 메타데이터 치환 (sed) — title·OG·Twitter·canonical·hreflang 모두 처리
  # 주의: JS 번들 경로(/seattle/assets/...)는 상대경로라 도메인 기반 치환에 영향 없음
  sed -i.bak \
    -e "s#<title>시애틀 한인 정착 가이드#<title>${KO} 한인 정착 가이드#g" \
    -e "s#HebronGuide Seattle</title>#HebronGuide ${EN}</title>#g" \
    -e "s#시애틀 한인 이민자·유학생·이주자를 위한#${KO} 한인 이민자·유학생·이주자를 위한#g" \
    -e "s#HebronGuide Seattle 2026#HebronGuide ${EN} 2026#g" \
    -e "s#HebronGuide 시애틀 — 처음 오신 분을 맞이합니다#HebronGuide ${KO} — 처음 오신 분을 맞이합니다#g" \
    -e "s#시애틀에 처음 오셨나요?#${KO}에 처음 오셨나요?#g" \
    -e "s#시애틀 정착 정보·교회·이웃을 한곳에.#${KO} 정착 정보·교회·이웃을 한곳에.#g" \
    -e "s#시애틀 한인 가이드#${KO} 한인 가이드#g" \
    -e "s#\"HebronGuide 시애틀\"#\"HebronGuide ${KO}\"#g" \
    -e "s#hebronguide.com/seattle/#hebronguide.com/${city}/#g" \
    -e "s#</head>#  <meta property=\"og:updated_time\" content=\"${BUILD_TIME}\" />\n  <meta name=\"build-city\" content=\"${city}\" />\n</head>#" \
    public/$city/index.html
  rm -f public/$city/index.html.bak

  echo "  OK: $city → ${KO} (${EN})"
done

# 4-b. 용량 회귀 경보 — 대용량 파일이 다시 도시마다 복제되기 시작하면 알린다.
# dist 에 큰 파일이 하나 들어오면 도시 수만큼(현재 76배) 불어난다.
# 실제 사고 이력: present.html(1.68MB) 추가 → PWA precache 가 홍보 이미지까지 잡아 빌드 EXIT 1.
# 대표 도시(dallas)만 검사하면 충분하다 — 모든 비-시애틀 도시가 동일 구성이다.
BIG=$(find public/dallas -type f -size +500k 2>/dev/null | head -5)
if [ -n "$BIG" ]; then
  echo "  ⚠️ 도시 폴더에 500KB 초과 파일이 있습니다 (도시 수만큼 복제됨):"
  echo "$BIG" | sed 's#^public/dallas/#     - #'
  echo "     → 루트에서만 서비스해도 되는 파일이면 위 도시 루프의 rm 목록에 추가하세요."
fi

# 5. 루트 공유 파일
cp hebronguide/dist/registerSW.js                  public/registerSW.js                  2>/dev/null || true
cp hebronguide/dist/manifest.webmanifest            public/manifest.webmanifest            2>/dev/null || true
cp hebronguide/dist/ad-request.html                public/ad-request.html                2>/dev/null || true
# 정적 이벤트 페이지 (hebronguide/public/ 직접 복사 — React 빌드 우회)
cp hebronguide/public/event-waba-2026.html          public/event-waba-2026.html            2>/dev/null || true
cp hebronguide/public/waba-poster-volunteers-2026.jpg public/waba-poster-volunteers-2026.jpg 2>/dev/null || true
cp hebronguide/public/promo-card-ko.png             public/promo-card-ko.png              2>/dev/null || true
cp hebronguide/public/promo-card-en.png             public/promo-card-en.png              2>/dev/null || true
cp hebronguide/public/promo-card-es.png             public/promo-card-es.png              2>/dev/null || true
cp hebronguide/public/waba-poster-official-2026.jpg   public/waba-poster-official-2026.jpg   2>/dev/null || true
cp hebronguide/public/ad-request.html               public/ad-request.html                 2>/dev/null || true
cp hebronguide/public/story-invite.html             public/story-invite.html               2>/dev/null || true
# 2nd Planting Seed Conference (2026-11) — 포스터는 이미지라 루트 복사가 없으면 404 가 난다
cp hebronguide/public/event-planting-seed-2026.html  public/event-planting-seed-2026.html   2>/dev/null || true
cp hebronguide/public/planting-seed-poster.html      public/planting-seed-poster.html       2>/dev/null || true
cp hebronguide/public/planting-seed-2026-poster.jpg  public/planting-seed-2026-poster.jpg   2>/dev/null || true
# 뉴저지 서번트교회 추수감사절 디너 처치 (2026-11-17) — 포스터는 이미지라 루트 복사가 없으면 404 가 난다
cp hebronguide/public/servant-thanksgiving-2026-poster.jpg public/servant-thanksgiving-2026-poster.jpg 2>/dev/null || true
# 환대 게시판 — 행사 목록(events.json)과 게시판 페이지. 루트 복사가 없으면 404 가 난다
cp hebronguide/public/hospitality-board.html        public/hospitality-board.html          2>/dev/null || true
# 환대 기록관 — 끝난 행사가 주마다 남는 곳 (2026-11-14). 행사 페이지도 루트에서 서비스
cp hebronguide/public/hospitality-archive.html      public/hospitality-archive.html        2>/dev/null || true
cp hebronguide/public/event-servant-thanksgiving-2026.html public/event-servant-thanksgiving-2026.html 2>/dev/null || true
# 식탁을 여는 가정 — 3종 등록의 세 번째 (2026-09-21)
cp hebronguide/public/home-table.html               public/home-table.html                 2>/dev/null || true
# 문을 하나 열어 두시겠어요 — 교회·업체·가정 셋을 하나로 (2026-09-21)
cp hebronguide/public/open.html                     public/open.html                       2>/dev/null || true
# 방금 도착하셨나요 — 네 원칙의 「인식」 (2026-09-21)
cp hebronguide/public/arrive.html                   public/arrive.html                     2>/dev/null || true
# 환대의 지도 — 지구본으로 보는 Hebron 환대 네트워크 (2026-10-15, MapLibre + OpenFreeMap, 무료)
cp hebronguide/public/map.html                      public/map.html                        2>/dev/null || true
# 환대의 라운지 — 글로벌 환대 레지스트리 (2026-10-16 초판·2026-10-17 JSON 분리·수시 확장 아키텍처)
cp hebronguide/public/lounge.html                   public/lounge.html                     2>/dev/null || true
cp hebronguide/public/lounge-sites.json             public/lounge-sites.json               2>/dev/null || true
# Seattle+ 파일럿 — 글로벌 플랫폼 융합·한국/미국 혁신 UX·독보적 상위 버전 (2026-10-16, 2026-10-17 라벨 열람형 수정)
cp hebronguide/public/seattle-plus.html             public/seattle-plus.html               2>/dev/null || true
# Light — 환대의 분광 × 숨겨진 빛 (2026-10-17 신규, Or Haganuz 신학 + chromatic UI 융합, 다크 토글 유지)
cp hebronguide/public/light.html                    public/light.html                      2>/dev/null || true
# Home Light — 메인 홈의 분광 디자인 버전 (2026-10-17 Phase 2 올인, 반응 좋으면 / 로 승격)
cp hebronguide/public/home-light.html               public/home-light.html                 2>/dev/null || true
# From — 커뮤니티별 전용 랜딩 (2026-10-17, URL 파라미터로 커뮤니티명 치환, UTM 추적)
cp hebronguide/public/from.html                     public/from.html                       2>/dev/null || true
# Pulse — 환대의 맥박 (2026-10-17 신규 · 공개 리서치 대시보드 · 월별 Top 10 질문·카테고리 분포·지역 신호)
cp hebronguide/public/pulse.html                    public/pulse.html                      2>/dev/null || true
# 광고 홍보 팝업 공통 JS (2026-10-22, 10초 뒤 또는 50% 스크롤 시 등장 · 7일 안 보기 localStorage)
cp hebronguide/public/hg-ad-popup.js                public/hg-ad-popup.js                  2>/dev/null || true
# A안 Phase 2.5 (2026-10-19) — UpGlo 응용: 커리어·자원봉사·후원 참여 레이어
cp hebronguide/public/career-ready.html             public/career-ready.html               2>/dev/null || true
cp hebronguide/public/volunteer.html                public/volunteer.html                  2>/dev/null || true
cp hebronguide/public/donate.html                   public/donate.html                     2>/dev/null || true
cp hebronguide/public/events.json                   public/events.json                     2>/dev/null || true
# 자가 점검 요약 — 상황판이 읽는다 (공개돼도 안전한 숫자만 들어 있다)
cp hebronguide/public/audit.json                    public/audit.json                      2>/dev/null || true
cp hebronguide/public/partner-benefits.html         public/partner-benefits.html           2>/dev/null || true
cp hebronguide/public/qr-preview.html               public/qr-preview.html                 2>/dev/null || true
# 파트너 교회 관리 시스템 (루트 정적 파일 직접 복사)
cp growth-plan.html      public/growth-plan.html      2>/dev/null || true
cp church-invite.html    public/church-invite.html    2>/dev/null || true
# admin-churches.html — 2026-09-20 접음. admin.html 교회 탭이 정본
cp youtube-plan.html     public/youtube-plan.html     2>/dev/null || true
cp youtube-schedule.html public/youtube-schedule.html 2>/dev/null || true
cp ops.html              public/ops.html              2>/dev/null || true
cp hero-preview.html          public/hero-preview.html          2>/dev/null || true
cp index-preview.html         public/index-preview.html         2>/dev/null || true
# 이 달의 도시 테마 — 첫 화면(index.html)과 검수 페이지가 같은 파일을 읽는다
cp hero-themes.js             public/hero-themes.js             2>/dev/null || true
# 목장 모임 — 처음 온 사람이 앉을 식탁을 찾는 자리 (구글 시트를 그대로 읽음)
cp gathering.html             public/gathering.html             2>/dev/null || true
cp ai-check.html              public/ai-check.html              2>/dev/null || true
cp ai-intro.html              public/ai-intro.html              2>/dev/null || true
cp seattle-gmc.html           public/seattle-gmc.html           2>/dev/null || true
cp seattle-aid.html           public/seattle-aid.html           2>/dev/null || true
cp church-kit.html            public/church-kit.html            2>/dev/null || true
# SQL 적용 따라하기 (목사님 전용 · noindex)
cp sql-guide.html             public/sql-guide.html             2>/dev/null || true
cp hero-theme-preview.html    public/hero-theme-preview.html    2>/dev/null || true
cp presentation-hospitality.html public/presentation-hospitality.html 2>/dev/null || true
cp hebron-story.html          public/hebron-story.html          2>/dev/null || true
# 헤브론 뮤직 신청곡 — ops.html 이 거는 페이지
cp music-requests.html       public/music-requests.html       2>/dev/null || true
cp hebronguide/dist/posters.html                   public/posters.html                   2>/dev/null || true
# 목사님 전용 운영 문서 (앱 미연결 — URL 직접 공유)
cp hebronguide/dist/church-guide.html              public/church-guide.html              2>/dev/null || true
cp hebronguide/dist/hebron-ops-church-connect.html public/hebron-ops-church-connect.html 2>/dev/null || true
cp hebronguide/dist/hebron-partner-mobilize.html   public/hebron-partner-mobilize.html   2>/dev/null || true
cp hebronguide/dist/church-submit.html             public/church-submit.html             2>/dev/null || true
cp hebronguide/dist/pastor-dashboard.html          public/pastor-dashboard.html          2>/dev/null || true
cp hebronguide/dist/story-submit.html              public/story-submit.html              2>/dev/null || true
cp hebronguide/dist/ksbc-partner.html              public/ksbc-partner.html              2>/dev/null || true
cp hebronguide/dist/register.html                  public/register.html                  2>/dev/null || true
cp hebronguide/dist/admin.html                     public/admin.html                     2>/dev/null || true
cp hebronguide/dist/biz-join.html                  public/biz-join.html                  2>/dev/null || true
cp hebronguide/dist/church-join.html               public/church-join.html               2>/dev/null || true
cp hebronguide/dist/help.html                      public/help.html                      2>/dev/null || true

# 루트 HTML 파일 전체 자동 복사 (church-guide, ksbc-partner, ops-dashboard, about 등 모두 포함)
# ⚠️ index.html 은 제외 — 13번 줄에서 루트 랜딩 페이지(index.html)가 이미 복사됨
#    이 루프가 index.html 도 복사하면 React SPA index 가 랜딩 페이지를 덮어써서 깜깜이 발생!
for f in hebronguide/dist/*.html; do
  fname=$(basename "$f")
  if [ "$fname" = "index.html" ]; then
    echo "  skipped: index.html (landing page protected)"
    continue
  fi
  cp "$f" "public/$fname"
  echo "  copied: $fname"
done
echo "  OK: all root HTML files copied (index.html protected)"

# HebronPeople (2026-11-20) — /people/ 폴더째 루트로 (사진은 *.jpg gitignore → git add -f)
# ⚠️ dist/ 가 아니라 원본(public/people)에서 복사 — 위 4단계가 dist/ 의 하위 폴더를 지운다 (2026-11-20 사고)
if [ -d hebronguide/public/people ]; then
  mkdir -p public/people
  cp -r hebronguide/public/people/* public/people/
  echo "  OK: people/ copied"
fi

# 6. API 함수는 Vercel이 자동 라우팅 (hebronguide/api/*.js → /api/*)

# 7. 배포 버전 타임스탬프 — 앱이 이 파일을 보고 캐시 자동 초기화
echo "$(date -u +%s)" > public/ver.txt
echo "  OK: ver.txt → $(cat public/ver.txt)"

# 8. cities.json 자동 생성 — admin.html 도시 필터 자동 업데이트
# build.sh의 CITY_KO/CITY_EN 배열이 유일한 소스. 도시 추가 시 여기만 수정하면 admin 자동 반영.
echo "--- Generating cities.json for admin panel ---"
declare -A REGION_MAP=(
  ["seattle"]="🇺🇸 미국"    ["federalway"]="🇺🇸 미국"  ["dallas"]="🇺🇸 미국"     ["sf"]="🇺🇸 미국"
  ["newyork"]="🇺🇸 미국"    ["newjersey"]="🇺🇸 미국"   ["la"]="🇺🇸 미국"         ["houston"]="🇺🇸 미국"
  ["atlanta"]="🇺🇸 미국"    ["chicago"]="🇺🇸 미국"     ["dc"]="🇺🇸 미국"
  ["nashville"]="🇺🇸 미국"  ["boston"]="🇺🇸 미국"      ["miami"]="🇺🇸 미국"
  ["philadelphia"]="🇺🇸 미국" ["sandiego"]="🇺🇸 미국"  ["portland"]="🇺🇸 미국"
  ["denver"]="🇺🇸 미국"     ["honolulu"]="🇺🇸 미국"    ["charlotte"]="🇺🇸 미국"
  ["raleigh"]="🇺🇸 미국"    ["columbus"]="🇺🇸 미국"    ["minneapolis"]="🇺🇸 미국"
  ["kansascity"]="🇺🇸 미국" ["orlando"]="🇺🇸 미국"     ["maryland"]="🇺🇸 미국"    ["virginia"]="🇺🇸 미국"    ["neworleans"]="🇺🇸 미국"
  ["fayetteville"]="🇺🇸 미국" ["killeen"]="🇺🇸 미국"   ["louisville"]="🇺🇸 미국"
  ["fairfield"]="🇺🇸 미국"  ["waynesville"]="🇺🇸 미국" ["tampa"]="🇺🇸 미국" ["leesville"]="🇺🇸 미국"
  ["anchorage"]="🇺🇸 미국"  ["tucson"]="🇺🇸 미국"      ["orangecounty"]="🇺🇸 미국"
  ["inlandempire"]="🇺🇸 미국" ["austin"]="🇺🇸 미국"    ["phoenix"]="🇺🇸 미국"
  ["huntsville"]="🇺🇸 미국"  ["memphis"]="🇺🇸 미국"
  ["toronto"]="🇨🇦 캐나다"  ["vancouver"]="🇨🇦 캐나다" ["calgary"]="🇨🇦 캐나다"
  ["edmonton"]="🇨🇦 캐나다" ["ottawa"]="🇨🇦 캐나다"    ["winnipeg"]="🇨🇦 캐나다"   ["princgeorge"]="🇨🇦 캐나다"
  ["mexicocity"]="🌎 중남미" ["guadalajara"]="🌎 중남미" ["monterrey"]="🌎 중남미"
  ["saopaulo"]="🌎 중남미"  ["bogota"]="🌎 중남미"
  ["london"]="🇬🇧 유럽"     ["paris"]="🇬🇧 유럽"       ["berlin"]="🇬🇧 유럽"
  ["frankfurt"]="🇬🇧 유럽"
  ["sydney"]="🇦🇺 오세아니아" ["melbourne"]="🇦🇺 오세아니아" ["brisbane"]="🇦🇺 오세아니아"
  ["perth"]="🇦🇺 오세아니아"  ["auckland"]="🇦🇺 오세아니아"
  ["singapore"]="🌏 동남아·중동" ["bangkok"]="🌏 동남아·중동"
  ["hochiminh"]="🌏 동남아·중동" ["dubai"]="🌏 동남아·중동"
  ["tokyo"]="🇯🇵 일본"      ["osaka"]="🇯🇵 일본"
  ["seoul"]="🇰🇷 한국"      ["busan"]="🇰🇷 한국"      ["incheon"]="🇰🇷 한국"
  ["ansan"]="🇰🇷 한국"      ["daejeon"]="🇰🇷 한국"    ["daegu"]="🇰🇷 한국"
  ["gwangju"]="🇰🇷 한국"    ["jeju"]="🇰🇷 한국"       ["bundang"]="🇰🇷 한국"
  ["changwon"]="🇰🇷 한국"   ["cheonan"]="🇰🇷 한국"
)

# 도시별 좌표 + 국가 (지도 자동 표시용) — "위도,경도,국가(한글)"
# 좌표는 실제 한인 커뮤니티 허브 기준(추측 아님): orangecounty=부에나파크, maryland=엘리콧시티,
# virginia=애난데일, fairfield=CA(프로젝트 contact 확인), waynesville=MO(프로젝트 contact 확인).
# 새 도시 추가 시 여기에 한 줄 넣으면 랜딩 지도에 자동으로 핀이 뜬다. 없으면 지도에서만 생략(배포는 정상).
declare -A CITY_GEO=(
  ["seattle"]="47.6062,-122.3321,미국"   ["federalway"]="47.3223,-122.3126,미국"  ["dallas"]="32.7767,-96.7970,미국"      ["sf"]="37.7749,-122.4194,미국"
  ["newyork"]="40.7128,-74.0060,미국"    ["newjersey"]="40.8484,-73.9915,미국"  ["nashville"]="36.1627,-86.7816,미국"    ["boston"]="42.3601,-71.0589,미국"      ["la"]="34.0522,-118.2437,미국"
  ["houston"]="29.7604,-95.3698,미국"    ["atlanta"]="33.7490,-84.3880,미국"      ["kansascity"]="39.0997,-94.5786,미국"  ["philadelphia"]="39.9526,-75.1652,미국"
  ["miami"]="25.7617,-80.1918,미국"      ["orangecounty"]="33.8703,-117.9865,미국" ["chicago"]="41.8781,-87.6298,미국"    ["dc"]="38.9072,-77.0369,미국"
  ["sandiego"]="32.7157,-117.1611,미국"  ["honolulu"]="21.3069,-157.8583,미국"    ["portland"]="45.5152,-122.6784,미국"   ["denver"]="39.7392,-104.9903,미국"
  ["phoenix"]="33.4484,-112.0740,미국"   ["charlotte"]="35.2271,-80.8431,미국"    ["raleigh"]="35.7796,-78.6382,미국"     ["columbus"]="39.9612,-82.9988,미국"
  ["minneapolis"]="44.9778,-93.2650,미국" ["tucson"]="32.2226,-110.9747,미국"     ["fayetteville"]="35.0527,-78.8784,미국" ["killeen"]="31.1171,-97.7278,미국"
  ["fairfield"]="38.2494,-122.0400,미국" ["waynesville"]="37.8286,-92.2001,미국"  ["leesville"]="31.1435,-93.2610,미국"  ["louisville"]="38.2527,-85.7585,미국"  ["anchorage"]="61.2181,-149.9003,미국"
  ["inlandempire"]="34.0633,-117.2898,미국" ["austin"]="30.2672,-97.7431,미국"    ["tampa"]="27.9506,-82.4572,미국"       ["orlando"]="28.5383,-81.3792,미국"
  ["maryland"]="39.2673,-76.7983,미국"   ["virginia"]="38.8304,-77.1964,미국"     ["neworleans"]="29.9511,-90.0715,미국"
  ["huntsville"]="34.7304,-86.5861,미국"  ["memphis"]="35.1495,-90.0490,미국"
  ["toronto"]="43.6532,-79.3832,캐나다"  ["vancouver"]="49.2827,-123.1207,캐나다" ["calgary"]="51.0447,-114.0719,캐나다"  ["edmonton"]="53.5461,-113.4938,캐나다"
  ["ottawa"]="45.4215,-75.6972,캐나다"   ["winnipeg"]="49.8951,-97.1384,캐나다"   ["princgeorge"]="53.9171,-122.7497,캐나다"
  ["mexicocity"]="19.4326,-99.1332,멕시코" ["guadalajara"]="20.6597,-103.3496,멕시코" ["monterrey"]="25.6866,-100.3161,멕시코"
  ["saopaulo"]="-23.5505,-46.6333,브라질" ["bogota"]="4.7110,-74.0721,콜롬비아"
  ["london"]="51.5074,-0.1278,영국"      ["paris"]="48.8566,2.3522,프랑스"        ["berlin"]="52.5200,13.4050,독일"       ["frankfurt"]="50.1109,8.6821,독일"
  ["sydney"]="-33.8688,151.2093,호주"    ["melbourne"]="-37.8136,144.9631,호주"   ["brisbane"]="-27.4698,153.0251,호주"   ["perth"]="-31.9505,115.8605,호주"
  ["auckland"]="-36.8485,174.7633,뉴질랜드"
  ["singapore"]="1.3521,103.8198,싱가포르" ["bangkok"]="13.7563,100.5018,태국"    ["hochiminh"]="10.8231,106.6297,베트남" ["dubai"]="25.2048,55.2708,UAE"
  ["tokyo"]="35.6762,139.6503,일본"      ["osaka"]="34.6937,135.5023,일본"
  ["seoul"]="37.5665,126.9780,한국"      ["busan"]="35.1796,129.0756,한국"        ["ansan"]="37.3219,126.8309,한국"       ["incheon"]="37.4563,126.7052,한국"
  ["jeju"]="33.4996,126.5312,한국"       ["daegu"]="35.8714,128.6014,한국"        ["gwangju"]="35.1595,126.8526,한국"     ["daejeon"]="36.3504,127.3845,한국"
  ["changwon"]="35.2280,128.6811,한국"   ["cheonan"]="36.8151,127.1139,한국"      ["bundang"]="37.3595,127.1052,한국"
)

printf '[' > public/cities.json
first=1
for city in \
  seattle federalway dallas sf newyork newjersey nashville boston la toronto vancouver houston atlanta \
  kansascity philadelphia miami orangecounty mexicocity guadalajara monterrey bogota \
  chicago dc sandiego honolulu portland denver \
  calgary edmonton ottawa winnipeg phoenix charlotte raleigh columbus minneapolis \
  tucson fayetteville killeen fairfield waynesville leesville louisville anchorage princgeorge inlandempire austin \
  tampa \
  sydney melbourne brisbane perth auckland saopaulo london \
  singapore bangkok hochiminh dubai frankfurt berlin paris \
  tokyo osaka \
  seoul busan ansan incheon jeju daegu gwangju daejeon changwon cheonan bundang \
  orlando maryland virginia neworleans huntsville memphis; do
  KO="${CITY_KO[$city]:-$city}"
  EN="${CITY_EN[$city]:-$city}"
  REGION="${REGION_MAP[$city]:-기타}"
  GEO="${CITY_GEO[$city]}"
  LAT="${GEO%%,*}"; GEO_REST="${GEO#*,}"; LNG="${GEO_REST%%,*}"; CTRY="${GEO_REST##*,}"
  [ -z "$GEO" ] && { LAT=0; LNG=0; CTRY=""; }
  [ $first -eq 0 ] && printf ',' >> public/cities.json
  printf '{"slug":"%s","nameKo":"%s","nameEn":"%s","region":"%s","country":"%s","lat":%s,"lng":%s}' \
    "$city" "$KO" "$EN" "$REGION" "$CTRY" "${LAT:-0}" "${LNG:-0}" >> public/cities.json
  first=0
done
printf ']' >> public/cities.json
echo "  OK: cities.json → $(wc -c < public/cities.json) bytes, $(grep -o '"slug"' public/cities.json | wc -l) cities"

# 8-b. 도시 수 공개 엔드포인트 city-count.js (자동 생성)
# 목적: NanuriWeb 등 외부 사이트 + index.html 이 <script>로 포함 → 도시 추가 시 자동 동기화 (CORS 불필요)
# 사용법(외부): <script src="https://hebronguide.com/city-count.js"></script>
#   + 숫자 표시 요소에 class="hg-city-count", "72+" 표시엔 class="hg-city-count-plus"
#
# ⚠️ 단일 숫자 원칙: 이 파일의 숫자는 update-city-count.js 가 hg-config.js 에 기록한
#    SSOT(HEBRON_CITIES 의 status:"live" 개수)에서 가져온다. 그래야 hg-config.js 를 쓰는
#    페이지(ad-request 등)와 city-count.js 를 쓰는 페이지(index)가 '항상 같은 숫자'가 된다.
#    배포 루프(cities.json) 개수와 어긋나면 아래에서 경보를 띄운다.
DEPLOY_N=$(grep -o '"slug"' public/cities.json | wc -l | tr -d ' ')
SSOT_N=$(grep -oE 'CITY_COUNT[[:space:]]*=[[:space:]]*[0-9]+' hebronguide/public/js/hg-config.js | grep -oE '[0-9]+' | head -1)
CITY_N=${SSOT_N:-$DEPLOY_N}
if [ -n "$SSOT_N" ] && [ "$SSOT_N" != "$DEPLOY_N" ]; then
  echo "  ⚠️ 도시 수 불일치! status:live=$SSOT_N vs 실제 배포=$DEPLOY_N"
  echo "     → HEBRON_CITIES(status:live)와 build.sh 배포 루프를 맞추세요. (표시는 SSOT $CITY_N 사용)"
fi
cat > public/city-count.js <<EOF
/* HebronGuide 도시 수 — build.sh 자동 생성. 수동 수정 금지. */
window.HG_CITY_COUNT = ${CITY_N};
(function(){
  function apply(){
    document.querySelectorAll('.hg-city-count').forEach(function(e){ e.textContent = ${CITY_N}; });
    document.querySelectorAll('.hg-city-count-plus').forEach(function(e){ e.textContent = '${CITY_N}+'; });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
EOF
echo "  OK: city-count.js → ${CITY_N} 도시 (SSOT=status:live${SSOT_N:+ $SSOT_N}, 배포=$DEPLOY_N)"

# 9. SEO JSON-LD 구조화 데이터 삽입 — 구글 검색 시 HebronGuide 노출
# 효과: "시애틀지구촌교회", "달라스 한인 교회" 등 검색 → HebronGuide 연결
echo "--- Injecting SEO JSON-LD structured data ---"
node seo-inject.js

# 9-b. 도시별 콘텐츠 치환 (FAQ · meta keywords · areaServed · LocalBusiness)
# 효과: hebronguide/index.html은 시애틀 전용 FAQ/keywords를 하드코딩하고 있어,
#       for 루프가 복사만 하면 모든 도시 index.html이 시애틀 FAQ를 그대로 갖게 된다.
#       city-content.json에 데이터가 있는 도시만 블록 단위로 치환해 섞임을 끊는다.
# 안전장치: 데이터 없는 도시는 그대로 둠(파일럿 안전). public/seattle/는 영구 제외(원본).
echo "--- Injecting city-specific content (FAQ · keywords · areaServed) ---"
node city-content-inject.js

# 9-c. 도시별 특화 랜딩 생성 (/{slug}-plus.html)
# 템플릿(city-plus-template.html) × 데이터(city-plus-data.json) × FAQ(city-content.json)
# → 10개 도시 특화 랜딩 자동 생성 (seoul·busan·incheon·bundang·jeju·mexicocity·monterrey·guadalajara·paris·berlin)
# seattle-plus.html은 수제 유지(스크립트에서 건너뜀).
echo "--- Generating city-plus landings ---"
node hebronguide/generate-city-plus.cjs || echo "  ⚠️ city-plus 생성 건너뜀 (빌드 계속)"

# 9-d. 파트너 스포트라이트 생성 (/spotlight/{slug}.html)
# UpGlo "Partner Spotlight" 응용 — 라운지 파트너를 블로그 형식으로 소개
# 역방향 트래픽 유발·역이민자 신뢰 신호
echo "--- Generating partner spotlights ---"
node hebronguide/generate-spotlight.cjs || echo "  ⚠️ spotlight 생성 건너뜀 (빌드 계속)"

echo "=== Deploy Complete — cities auto-synced to cities.json ==="
ls public/
