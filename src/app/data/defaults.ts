/**
 * defaults.ts — HebronGuide Default Content Data
 * Used as fallback when server has no data, and as initial data for admin "Initialize" feature.
 */
import type { PlaceItem, StepItem } from "../components/ContentContext";

function pid() { return Math.random().toString(36).slice(2, 10); }

export const DEFAULT_CHURCHES: PlaceItem[] = [
  { id: pid(), emoji: "⛪", name: "시애틀 연합감리교회", nameEn: "Seattle Korean UMC", desc: "1965년 설립. 시애틀 한인 최초·최대 교회. 다운타운·벨뷰 등 다수 캠퍼스", descEn: "Est. 1965. Oldest & largest Korean church in Seattle. Multiple campuses", tags: ["감리교", "다운타운", "다세대"], active: true, order: 0 },
  { id: pid(), emoji: "⛪", name: "에베소장로교회", nameEn: "Ephesus Korean Presbyterian", desc: "Lynnwood 한인타운 중심. 청년·가족 중심 활발한 공동체. 한국어·영어 예배", descEn: "Heart of Lynnwood Koreatown. Vibrant youth & family community", tags: ["장로교", "린우드", "청년"], active: true, order: 1 },
  { id: pid(), emoji: "⛪", name: "시애틀 한인침례교회", nameEn: "Seattle Korean Baptist", desc: "Kirkland 소재. 영어권 2세 예배(EBF) 활발. 이민자 정착 지원 프로그램 운영", descEn: "Located in Kirkland. Active English worship (EBF). Immigration support programs", tags: ["침례교", "커클랜드", "2세"], active: true, order: 2 },
  { id: pid(), emoji: "⛪", name: "시애틀 순복음교회", nameEn: "Seattle Full Gospel Church", desc: "Lynnwood. 치유 사역·중보기도 중심. 새 이민자 생활 상담 사역", descEn: "Lynnwood. Healing & intercessory prayer ministry. Newcomer life counseling", tags: ["순복음", "린우드", "새이민자"], active: true, order: 3 },
  { id: pid(), emoji: "⛪", name: "은혜와진리교회", nameEn: "Grace & Truth Church", desc: "Bellevue 소재 청년·유학생 중심 교회. 영어 친화적 환경", descEn: "Bellevue. Youth & international student focused. English-friendly environment", tags: ["벨뷰", "유학생", "청년"], active: true, order: 4 },
  { id: pid(), emoji: "⛪", name: "연어교회 (Salmon Church)", nameEn: "Salmon Church Seattle", desc: "이민 2·3세 + 유학생 대상 영어 한인 교회. 현대적 예배 스타일", descEn: "English-language Korean church for 2nd-3rd gen & international students", tags: ["영어예배", "2세", "현대"], active: true, order: 5 },
];

export const DEFAULT_CAFES: PlaceItem[] = [
  { id: pid(), emoji: "☕", name: "Café Bora", nameEn: "Café Bora — Lynnwood", desc: "흑임자·쑥 라떼로 유명한 한인 감성 카페. 인스타 필수 방문 스팟", descEn: "Famous for black sesame & mugwort lattes. Must-visit Instagram spot", tags: ["린우드", "인스타", "한국감성"], active: true, order: 0 },
  { id: pid(), emoji: "☕", name: "Fog & Clover", nameEn: "Fog & Clover — Seattle", desc: "시애틀 현지인 추천 스페셜티 커피. 조용한 작업 공간으로도 좋음", descEn: "Specialty coffee recommended by Seattle locals. Great quiet workspace", tags: ["스페셜티", "작업", "조용"], active: true, order: 1 },
  { id: pid(), emoji: "☕", name: "한담 Coffee", nameEn: "Handam Coffee — Lynnwood", desc: "한인타운 내 아늑한 한국식 카페. 바나나우유·달고나 라떼 인기", descEn: "Cozy Korean-style café in Koreatown. Banana milk & dalgona latte popular", tags: ["린우드", "한인타운", "달달"], active: true, order: 2 },
  { id: pid(), emoji: "🍵", name: "Tiger Sugar", nameEn: "Tiger Sugar — Bellevue", desc: "대만 버블티 브랜드. 벨뷰 한인 밀집 지역. 흑당 버블티 명소", descEn: "Taiwanese bubble tea brand in Bellevue Korean area. Black sugar boba famous", tags: ["버블티", "벨뷰", "흑당"], active: true, order: 3 },
  { id: pid(), emoji: "☕", name: "Blaze Coffee", nameEn: "Blaze Coffee — Federal Way", desc: "페더럴웨이 한인 커뮤니티 단골 카페. 아침 일찍부터 오픈", descEn: "Community favorite in Federal Way Korean area. Opens early morning", tags: ["페더럴웨이", "아침", "단골"], active: true, order: 4 },
];

export const DEFAULT_RESTAURANTS: PlaceItem[] = [
  { id: pid(), emoji: "🍖", name: "장원 숯불갈비", nameEn: "Jangwon BBQ — Lynnwood", desc: "린우드 한인타운 터줏대감. 숯불 갈비·삼겹살. 단체 모임 최적", descEn: "Koreatown institution. Charcoal galbi & samgyeopsal. Best for group gatherings", tags: ["갈비", "린우드", "단체"], active: true, order: 0 },
  { id: pid(), emoji: "🍜", name: "고봉 순대국", nameEn: "Gobong Soondaeguk", desc: "현지 한인이 가장 자주 찾는 국밥집. 24시간 운영. 해장국 1위", descEn: "Most frequented Korean soup restaurant by locals. 24hrs. Best hangover soup", tags: ["국밥", "24시간", "해장"], active: true, order: 1 },
  { id: pid(), emoji: "🍣", name: "경주 한식당", nameEn: "Gyeongju Korean Restaurant", desc: "정통 한정식·비빔밥. 관광객·방문자에게 인기. 반찬 인심 좋음", descEn: "Traditional Korean table d'hôte & bibimbap. Popular with tourists. Generous side dishes", tags: ["한정식", "관광객", "비빔밥"], active: true, order: 2 },
  { id: pid(), emoji: "🍛", name: "보물섬 한식부페", nameEn: "Treasure Island Korean Buffet", desc: "무한리필 한식 뷔페. $20 내외. 다양한 반찬·국·찌개 선택", descEn: "All-you-can-eat Korean buffet. ~$20. Wide selection of sides, soups & stew", tags: ["뷔페", "가성비", "다양"], active: true, order: 3 },
  { id: pid(), emoji: "🍱", name: "H-Mart 푸드코트", nameEn: "H-Mart Food Court", desc: "린우드 H-Mart 2층. 떡볶이·순대·라면·분식 총집합. 가격 착함", descEn: "2F of Lynnwood H-Mart. Tteokbokki, sundae, ramen & snacks. Very affordable", tags: ["분식", "H-Mart", "저렴"], active: true, order: 4 },
  { id: pid(), emoji: "🥟", name: "만두나라", nameEn: "Mandu Nara — Lynnwood", desc: "수제 만두 전문점. 고기·김치·해물 만두. 포장도 가능", descEn: "Handmade dumpling specialist. Meat, kimchi, seafood dumplings. Takeout available", tags: ["만두", "수제", "포장"], active: true, order: 5 },
];

export const DEFAULT_BUSINESSES: PlaceItem[] = [
  { id: pid(), emoji: "🏪", name: "H-Mart Lynnwood", nameEn: "Korean Supermarket", desc: "시애틀 최대 한인 슈퍼마켓. 린우드 한인타운 중심. 식재료·반찬·생활용품", descEn: "Largest Korean supermarket in Seattle. Heart of Lynnwood Koreatown", tags: ["마트", "식재료", "린우드"], active: true, order: 0 },
  { id: pid(), emoji: "💊", name: "한인 약국", nameEn: "Korean Pharmacy", desc: "한국어 상담 가능한 약사. 린우드·페더럴웨이 지역 운영", descEn: "Korean-speaking pharmacist. Locations in Lynnwood & Federal Way", tags: ["약국", "한국어", "건강"], active: true, order: 1 },
  { id: pid(), emoji: "✂️", name: "한인 미용실", nameEn: "Korean Hair Salon", desc: "한국식 펌·염색·커트. 린우드 한인타운 내 다수 운영. 예약 권장", descEn: "Korean-style perm, color & cut. Many in Lynnwood Koreatown. Reservation recommended", tags: ["미용", "헤어", "린우드"], active: true, order: 2 },
  { id: pid(), emoji: "🏥", name: "한인 한의원", nameEn: "Korean Oriental Medicine", desc: "침술·한약. 일부 보험 적용 가능. Lynnwood·Bellevue 지역", descEn: "Acupuncture & herbal medicine. Some insurance accepted. Lynnwood & Bellevue", tags: ["한의원", "침술", "보험"], active: true, order: 3 },
  { id: pid(), emoji: "🔑", name: "한인 부동산", nameEn: "Korean Real Estate", desc: "한국어 서비스 부동산 에이전트. 렌탈·주택 구매 상담. 초기 정착 지원", descEn: "Korean-speaking real estate agents. Rental & home purchase. Early settlement support", tags: ["부동산", "렌탈", "주택"], active: true, order: 4 },
];

export const DEFAULT_SHOPPING: PlaceItem[] = [
  { id: pid(), emoji: "🛒", name: "H-Mart + Galleria", nameEn: "Lynnwood Korean Shopping Center", desc: "H-Mart 옆 갤러리아 쇼핑몰. 한국 브랜드 의류·잡화·미용용품", descEn: "Galleria mall next to H-Mart. Korean brand clothing, accessories & beauty products", tags: ["갤러리아", "한국브랜드", "쇼핑몰"], active: true, order: 0 },
  { id: pid(), emoji: "💄", name: "K-Beauty 스토어", nameEn: "K-Beauty Store", desc: "TONYMOLY·이니스프리·클리오 미국 판매점. Lynnwood·Bellevue 스퀘어", descEn: "TONYMOLY, Innisfree, CLIO USA stores in Lynnwood & Bellevue Square", tags: ["뷰티", "K-Beauty", "스킨케어"], active: true, order: 1 },
  { id: pid(), emoji: "📚", name: "한국 서적·문화용품", nameEn: "Korean Books & Stationery", desc: "한국 잡지·도서·문구. H-Mart 내 한국 서적 코너. 한국 드라마 DVD도", descEn: "Korean magazines, books & stationery. Korean book section inside H-Mart", tags: ["서점", "문구", "도서"], active: true, order: 2 },
  { id: pid(), emoji: "🧴", name: "한국 식재료 전문점", nameEn: "Korean Specialty Grocery", desc: "H-Mart 외 소규모 한국 반찬·김치·떡 전문점. 린우드·페더럴웨이", descEn: "Small-batch kimchi, banchan & tteok specialty shops beyond H-Mart", tags: ["반찬", "김치", "전문점"], active: true, order: 3 },
];

export const DEFAULT_AREAS: PlaceItem[] = [
  { id: pid(), emoji: "🌲", name: "린우드 (Lynnwood)", nameEn: "Lynnwood — Korean Town Hub", desc: "시애틀 최대 한인타운. H-Mart·한식당·교회 밀집. 한인 정착 1순위 지역", descEn: "Seattle's largest Koreatown. H-Mart, Korean restaurants & churches. Top choice for new settlers", tags: ["한인타운", "H-Mart", "추천"], active: true, order: 0 },
  { id: pid(), emoji: "💼", name: "벨뷰 (Bellevue)", nameEn: "Bellevue — Tech & Affluent", desc: "Microsoft·Amazon 직원 다수 거주. 좋은 학군. 평균 렌트 높음. 한인 비율 ↑", descEn: "Many Microsoft & Amazon employees. Top school districts. Higher rent but excellent Korean community", tags: ["직장인", "학군", "테크"], active: true, order: 1 },
  { id: pid(), emoji: "🌊", name: "페더럴웨이 (Federal Way)", nameEn: "Federal Way — Affordable Korean Area", desc: "렌트 상대적 저렴. 한인 인구 많음. I-5 접근성 좋음. 한국 식당·교회 다수", descEn: "More affordable rent. Large Korean population. Good I-5 access. Many Korean restaurants & churches", tags: ["저렴", "한인", "I-5"], active: true, order: 2 },
  { id: pid(), emoji: "🏙️", name: "오번 (Auburn)", nameEn: "Auburn — Korean Community Growing", desc: "페더럴웨이 남쪽. 신흥 한인 밀집 지역. 렌트 경쟁력. 한국 마트·교회 증가 중", descEn: "South of Federal Way. Growing Korean community. Competitive rent. More Korean stores & churches opening", tags: ["오번", "성장", "가성비"], active: true, order: 3 },
  { id: pid(), emoji: "🎓", name: "대학지구 (University District)", nameEn: "U-District — Student Area", desc: "UW 인근. 유학생·대학원생 多. 한국 식당·카페 집중. 버스·링크 접근성 최고", descEn: "Near UW. Many Korean students & grad students. Concentrated Korean food. Excellent transit access", tags: ["유학생", "UW", "교통"], active: true, order: 4 },
  { id: pid(), emoji: "🏝️", name: "메서 아일랜드 (Mercer Island)", nameEn: "Mercer Island — Upscale", desc: "시애틀 동쪽 호수 섬. 고급 주거지. 한인 의사·변호사 다수 거주. I-90 접근", descEn: "Upscale lake island east of Seattle. Many Korean professionals. I-90 access", tags: ["고급", "전문직", "조용"], active: true, order: 5 },
];

export const DEFAULT_NATURE: PlaceItem[] = [
  { id: pid(), emoji: "🏔️", name: "레이니어산 국립공원", nameEn: "Mt. Rainier National Park", desc: "시애틀 상징 화산. 여름 트레킹·겨울 스키. Paradise 전망대 꼭 방문. 1~2시간 거리", descEn: "Seattle's iconic volcano. Summer hiking & winter skiing. Must visit Paradise viewpoint. 1-2hrs away", tags: ["트레킹", "국립공원", "당일치기"], active: true, order: 0 },
  { id: pid(), emoji: "💧", name: "스노퀄미 폭포", nameEn: "Snoqualmie Falls", desc: "Twin Peaks 촬영지. 시애틀 동쪽 30분. 폭포+카페+산책로 조합 최고", descEn: "Twin Peaks filming location. 30min east of Seattle. Waterfall + café + trail combo", tags: ["폭포", "30분", "당일"], active: true, order: 1 },
  { id: pid(), emoji: "🌊", name: "올림픽 반도", nameEn: "Olympic Peninsula", desc: "우림·빙하·해안 세 가지 다 있음. 포트엔젤레스 경유 페리. 1박 2일 권장", descEn: "Rainforest, glaciers & coastline all in one. Ferry via Port Angeles. Recommend overnight", tags: ["우림", "페리", "1박"], active: true, order: 2 },
  { id: pid(), emoji: "🌺", name: "스카짓 밸리 튤립 축제", nameEn: "Skagit Valley Tulip Festival", desc: "매년 4월. 시애틀 북쪽 1시간. 10만 평 튤립 밭. 사진 명소 압도적", descEn: "Every April. 1hr north of Seattle. Massive tulip fields. Overwhelming photo opportunities", tags: ["4월", "튤립", "사진"], active: true, order: 3 },
  { id: pid(), emoji: "🏖️", name: "오션 쇼어스 해변", nameEn: "Ocean Shores Beach", desc: "태평양 해변 드라이브. 시애틀 서쪽 2.5시간. 조개 캐기·모래사장·말 타기", descEn: "Pacific Ocean beach drive. 2.5hrs west. Clam digging, sand beach & horseback riding", tags: ["해변", "드라이브", "2.5시간"], active: true, order: 4 },
  { id: pid(), emoji: "⛷️", name: "스노퀄미 패스 스키장", nameEn: "Snoqualmie Pass Ski Resort", desc: "시애틀 동쪽 1시간 스키장. 초·중급 코스 풍부. 한인 스키클럽 연계 가능", descEn: "Ski resort 1hr east. Good beginner to intermediate runs. Korean ski clubs available", tags: ["스키", "1시간", "겨울"], active: true, order: 5 },
];

export const DEFAULT_CULTURE: PlaceItem[] = [
  { id: pid(), emoji: "🎨", name: "시애틀 미술관 (SAM)", nameEn: "Seattle Art Museum", desc: "다운타운. 아시아·원주민·현대 미술 컬렉션. 매달 무료 입장일 있음", descEn: "Downtown. Asian, Native American & modern art collection. Free admission days monthly", tags: ["미술관", "다운타운", "무료일"], active: true, order: 0 },
  { id: pid(), emoji: "🌸", name: "치훌리 정원", nameEn: "Chihuly Garden and Glass", desc: "스페이스니들 옆 유리 공예 미술관. 인스타 최강. 입장료 있음($32)", descEn: "Glass art museum next to Space Needle. Best Instagram spot. Admission $32", tags: ["유리공예", "스페이스니들", "인스타"], active: true, order: 1 },
  { id: pid(), emoji: "🎭", name: "파이크 플레이스 마켓", nameEn: "Pike Place Market", desc: "시애틀 상징 재래시장. 생선 던지기 쇼·꽃·커피·수공예품. 관광객 필수 방문", descEn: "Seattle's iconic public market. Fish toss, flowers, coffee, crafts. Tourist must-visit", tags: ["관광", "시장", "필수"], active: true, order: 2 },
  { id: pid(), emoji: "🚀", name: "스페이스 니들", nameEn: "Space Needle", desc: "시애틀 랜드마크. 전망대+회전 레스토랑. 사전 예약 권장. 야경 최고", descEn: "Seattle landmark. Observatory + revolving restaurant. Pre-book recommended. Best night view", tags: ["랜드마크", "전망대", "야경"], active: true, order: 3 },
  { id: pid(), emoji: "🖥️", name: "뮤지엄 오브 팝 컬처", nameEn: "Museum of Pop Culture (MoPOP)", desc: "록·SF·공포·게임 문화 박물관. 스페이스니들 옆. 특별전 자주 변경", descEn: "Rock, sci-fi, horror & gaming culture museum next to Space Needle. Special exhibits change often", tags: ["팝컬처", "게임", "음악"], active: true, order: 4 },
  { id: pid(), emoji: "🌿", name: "워싱턴 파크 식물원", nameEn: "Washington Park Arboretum", desc: "UW 인근. 벚꽃·단풍 명소. 무료 입장. 가족 피크닉 최적", descEn: "Near UW. Famous for cherry blossoms & fall foliage. Free. Perfect for family picnics", tags: ["벚꽃", "무료", "가족"], active: true, order: 5 },
];

export const DEFAULT_SPORTS: PlaceItem[] = [
  { id: pid(), emoji: "⚾", name: "시애틀 매리너스", nameEn: "Seattle Mariners (MLB)", desc: "MLB 야구팀. T-Mobile Park. 한인 팬 많음. Korean Heritage Night 행사 있음", descEn: "MLB baseball at T-Mobile Park. Large Korean fan base. Korean heritage nights held", tags: ["야구", "MLB", "다운타운"], active: true, order: 0 },
  { id: pid(), emoji: "🏈", name: "시애틀 씨호크스", nameEn: "Seattle Seahawks (NFL)", desc: "NFL 미식축구. Lumen Field. 12번째 선수(12th Man) 응원 문화 유명", descEn: "NFL football at Lumen Field. Famous '12th Man' fan culture. Very loud stadium", tags: ["미식축구", "NFL", "루멘필드"], active: true, order: 1 },
  { id: pid(), emoji: "⛳", name: "골프 (한인 골프 모임)", nameEn: "Korean Golf Groups", desc: "한인 골프 클럽 다수. 에베레트·켄트·오번 퍼블릭 골프장 이용. 카카오 단톡방 활성", descEn: "Many Korean golf clubs. Public courses in Everett, Kent & Auburn. Active KakaoTalk groups", tags: ["골프", "한인모임", "퍼블릭"], active: true, order: 2 },
  { id: pid(), emoji: "🎿", name: "스키·스노보드", nameEn: "Skiing & Snowboarding", desc: "스노퀄미·스티븐스 패스·수 스키장. 한인 스키클럽 여럿. 시즌권 공동구매도", descEn: "Snoqualmie, Stevens Pass & Ski Snoqualmie. Korean ski clubs active. Group season pass deals", tags: ["스키", "보드", "클럽"], active: true, order: 3 },
  { id: pid(), emoji: "🏊", name: "수영·배드민턴", nameEn: "Swimming & Badminton", desc: "한인 배드민턴 클럽 매우 활발. 레크 센터 저렴한 수영 프로그램. 주말 모임", descEn: "Very active Korean badminton clubs. Affordable swimming at rec centers. Weekend gatherings", tags: ["배드민턴", "수영", "주말"], active: true, order: 4 },
  { id: pid(), emoji: "⚽", name: "한인 축구·농구 리그", nameEn: "Korean Soccer & Basketball League", desc: "교회 연합 한인 스포츠 리그. 봄·가을 시즌 운영. 한인 커뮤니티 네트워킹 최고", descEn: "Inter-church Korean sports leagues. Spring & fall seasons. Best Korean community networking", tags: ["교회리그", "네트워킹", "계절"], active: true, order: 5 },
];

export const DEFAULT_COMMUNITY: PlaceItem[] = [
  { id: pid(), emoji: "💬", name: "카카오오픈채팅 — 시애틀한인", nameEn: "KakaoTalk — 시애틀한인", desc: "시애틀 한인 최대 커뮤니티 채팅방. 정착 질문, 중고거래, 모임 공지", descEn: "Largest Korean Seattle community chat. Settlement Q&A, used goods, event announcements", tags: ["카카오", "실시간", "커뮤니티"], active: true, order: 0 },
  { id: pid(), emoji: "🏛️", name: "시애틀 한인회", nameEn: "Korean Association of Seattle", desc: "공식 한인 단체. 각종 행사·지원 사업 운영. 전화: (206) 323-5050", descEn: "Official Korean community organization. Events & support programs. Tel: (206) 323-5050", tags: ["공식", "한인회", "이벤트"], active: true, order: 1 },
  { id: pid(), emoji: "🏴", name: "주 시애틀 대한민국 총영사관", nameEn: "Korean Consulate General Seattle", desc: "여권·공증·사증. 주소: 2033 6th Ave #1125, Seattle. 전화: (206) 441-1011", descEn: "Passport, notary & visa services. 2033 6th Ave #1125, Seattle. Tel: (206) 441-1011", tags: ["영사관", "여권", "공증"], active: true, order: 2 },
  { id: pid(), emoji: "📰", name: "미주 한국일보 시애틀판", nameEn: "Korea Times Seattle", desc: "시애틀 한인 지역 소식·구인광고·부동산·커뮤니티 정보", descEn: "Seattle Korean community news, job listings, real estate & community information", tags: ["신문", "뉴스", "정보"], active: true, order: 3 },
  { id: pid(), emoji: "👩‍💻", name: "네이버 카페 — 시애틀한인생활", nameEn: "Naver Café — Seattle Korean Life", desc: "정착 경험담·질문·정보 공유. 검색: 네이버 '시애틀한인생활'", descEn: "Settlement experiences, Q&A & info sharing. Search: Naver '시애틀한인생활'", tags: ["네이버", "정보", "경험담"], active: true, order: 4 },
];

export const DEFAULT_LINKS: PlaceItem[] = [
  { id: pid(), emoji: "🏥", name: "WA Apple Health (무료 의료보험)", nameEn: "WA Apple Health (Free Health Insurance)", desc: "저소득층 무료 건강보험. 신청: wahealthplanfinder.org | 전화: 1-855-923-4633", descEn: "Free health insurance for low-income. Apply: wahealthplanfinder.org | Tel: 1-855-923-4633", tags: ["보험", "무료", "의료"], active: true, order: 0 },
  { id: pid(), emoji: "🚌", name: "ORCA 카드 (대중교통 통합 카드)", nameEn: "ORCA Card (Transit Card)", desc: "버스·링크 라이트레일·페리 통합 카드. orca.com 또는 H-Mart에서 구매", descEn: "Integrated card for bus, Link light rail & ferry. Get at orca.com or H-Mart customer service", tags: ["대중교통", "버스", "링크"], active: true, order: 1 },
  { id: pid(), emoji: "💼", name: "WorkSource WA (무료 취업 지원)", nameEn: "WorkSource WA (Free Job Center)", desc: "이력서·면접 코칭·취업 연결. 무료. 시애틀·린우드·에베레트 센터 운영", descEn: "Resume, interview coaching & job placement. Free. Seattle, Lynnwood & Everett centers", tags: ["취업", "무료", "이력서"], active: true, order: 2 },
  { id: pid(), emoji: "🏫", name: "시애틀 공립학교 등록 (SPS)", nameEn: "Seattle Public Schools Enrollment", desc: "공립학교 등록 안내. seattleschools.org | 한국어 지원 통역 서비스 있음", descEn: "Public school enrollment guide. seattleschools.org | Korean language interpreter available", tags: ["학교", "공립", "한국어"], active: true, order: 3 },
  { id: pid(), emoji: "🔒", name: "법률 지원 (무료 법률 클리닉)", nameEn: "Free Legal Clinic", desc: "이민·고용·집주인 분쟁. KCBA 법률 봉사. 한국어 지원 변호사 연결 가능", descEn: "Immigration, employment & landlord disputes. KCBA legal aid. Korean-speaking attorney referrals", tags: ["법률", "무료", "이민"], active: true, order: 4 },
];

export const DEFAULT_SETTLE_WEEK1: StepItem[] = [
  { id: pid(), title: "임시 거주지 확보", titleEn: "Secure temporary housing", desc: "한인 민박, 에어비앤비, 단기 렌탈로 시작. H-Mart·Lynnwood 한인타운 인근 권장", descEn: "Korean homestay, Airbnb, or short-term rental. Near H-Mart or Lynnwood Koreatown recommended", active: true, order: 0 },
  { id: pid(), title: "휴대폰 개통", titleEn: "Activate phone", desc: "T-Mobile, AT&T, Mint Mobile. 여권+비자로 개통 가능. 선불폰부터 시작", descEn: "T-Mobile, AT&T, or Mint Mobile. Passport + visa sufficient. Prepaid is fine to start", active: true, order: 1 },
  { id: pid(), title: "SSN (사회보장번호) 신청", titleEn: "Apply for SSN", desc: "고용 비자 소지자 입국 10일 후 신청. SSA 오피스 방문 (시애틀 다운타운)", descEn: "For work visa holders: apply 10 days after arrival. Visit SSA office in Downtown Seattle", active: true, order: 2 },
  { id: pid(), title: "은행 계좌 개설 준비", titleEn: "Prepare to open bank account", desc: "여권·비자·주소 증명 준비. Chase, Wells Fargo, WA Federal 방문", descEn: "Bring passport, visa, address proof. Visit Chase, Wells Fargo, or WA Federal", active: true, order: 3 },
  { id: pid(), title: "한인 커뮤니티 연결", titleEn: "Connect to Korean community", desc: "카카오오픈채팅 '시애틀한인', H-Mart 커뮤니티 보드, 교회 방문", descEn: "KakaoTalk Open Chat '시애틀한인', H-Mart community board, visit a Korean church", active: true, order: 4 },
];

export const DEFAULT_SETTLE_MONTH1: StepItem[] = [
  { id: pid(), title: "WA 운전면허 취득", titleEn: "Get WA Driver License", desc: "필기시험(영어/한국어 선택) → 도로주행시험. Everett·Bellevue DOL 권장 (대기 적음)", descEn: "Written test (English or Korean) → road test. Everett or Bellevue DOL recommended (shorter wait)", active: true, order: 0 },
  { id: pid(), title: "건강보험 등록", titleEn: "Enroll in health insurance", desc: "직장 보험 없으면 Washington Apple Health (Medicaid) 또는 WA Healthplanfinder 마켓플레이스", descEn: "No employer plan? Try Washington Apple Health (Medicaid) or WA Healthplanfinder marketplace", active: true, order: 1 },
  { id: pid(), title: "자녀 학교 등록", titleEn: "Enroll children in school", desc: "해당 학군 거주 증명 필수 (임대 계약서). 공립학교 무료, 영어 ESL 지원", descEn: "Proof of residency required (lease agreement). Public school is free; ESL support available", active: true, order: 2 },
  { id: pid(), title: "중고차 구매 고려", titleEn: "Consider buying a used car", desc: "대중교통 제한적 → 차량 필수. CARFAX 확인, 한인 딜러 활용 가능", descEn: "Public transit is limited → car is essential. Check CARFAX; Korean dealers can help", active: true, order: 3 },
  { id: pid(), title: "우편함 주소 확보", titleEn: "Secure a mailing address", desc: "영구 주소 없으면 UPS Store 사서함 대안. 모든 행정 서류에 필요", descEn: "No permanent address? Use UPS Store mailbox. Required for all government correspondence", active: true, order: 4 },
];

export const DEFAULT_SETTLE_MONTH3: StepItem[] = [
  { id: pid(), title: "신용카드 빌드 시작", titleEn: "Start building credit", desc: "Secured Card (Capital One, Discover it) 발급 → 6개월 후 일반 카드로 업그레이드", descEn: "Apply for Secured Card (Capital One, Discover it) → upgrade to regular card after 6 months", active: true, order: 0 },
  { id: pid(), title: "세금 ID (ITIN) 신청", titleEn: "Apply for ITIN", desc: "SSN 없는 비자 소지자. IRS Form W-7 작성. 한인 CPA 도움 권장", descEn: "For non-SSN visa holders. File IRS Form W-7. Korean CPA help recommended", active: true, order: 1 },
  { id: pid(), title: "비자 상태·기간 재확인", titleEn: "Recheck visa status & expiry", desc: "I-94 만료일 체크 (cbp.dhs.gov). 연장·전환 필요시 이민 변호사 상담", descEn: "Check I-94 at cbp.dhs.gov. Consult immigration attorney for extension/change", active: true, order: 2 },
  { id: pid(), title: "장기 렌탈 계약", titleEn: "Sign long-term lease", desc: "신용 이력 부족 → 더 큰 보증금 또는 한인 집주인 우선 탐색", descEn: "Limited credit? Offer larger deposit or look for Korean landlords first", active: true, order: 3 },
  { id: pid(), title: "세금신고 준비 (연말)", titleEn: "Prepare for tax season", desc: "한국 소득 있으면 FBAR/FATCA 申告 필요. 한인 회계사 상담 필수", descEn: "Korea income? FBAR/FATCA filing required. Korean accountant consultation essential", active: true, order: 4 },
];

export const DEFAULT_SETTLE_ADMIN: StepItem[] = [
  { id: pid(), title: "SSN 신청", titleEn: "SSN Application", desc: "사회보장청(SSA) 오피스 | 2201 6th Ave, Seattle | 전화: 800-772-1213", descEn: "Social Security Office | 2201 6th Ave, Seattle | Phone: 800-772-1213", active: true, order: 0 },
  { id: pid(), title: "WA 운전면허 (DOL)", titleEn: "WA Driver License (DOL)", desc: "Lynnwood DOL: 18918 33rd Ave W | Everett DOL: 3601 Wetmore Ave", descEn: "Lynnwood DOL: 18918 33rd Ave W | Everett DOL: 3601 Wetmore Ave", active: true, order: 1 },
  { id: pid(), title: "ITIN 신청", titleEn: "ITIN Application", desc: "세금 신고용 개인 번호 | IRS Form W-7 | 한인 CPA 통해 신청 권장", descEn: "Tax ID for non-SSN holders | IRS Form W-7 | Korean CPA assistance recommended", active: true, order: 2 },
  { id: pid(), title: "영주권·비자 갱신", titleEn: "Green Card / Visa Renewal", desc: "USCIS 공식 사이트: uscis.gov | Lynnwood 이민 변호사 다수 활동", descEn: "USCIS official site: uscis.gov | Many immigration attorneys active in Lynnwood", active: true, order: 3 },
  { id: pid(), title: "시민권 신청 (N-400)", titleEn: "Citizenship (N-400)", desc: "영주권 5년 후 신청 가능 | 영어·시민권 시험 준비 클래스 교회에서 운영", descEn: "Eligible 5 years after green card | English & civics prep classes at Korean churches", active: true, order: 4 },
];

export const DEFAULT_SETTLE_FINANCE: StepItem[] = [
  { id: pid(), title: "Chase Total Checking", titleEn: "Chase Total Checking", desc: "한인 커뮤니티 추천 1위. 전국 ATM 많음. $500 개설 보너스 이벤트 자주 있음", descEn: "#1 in Korean community. Many ATMs nationwide. Frequent $500 opening bonus offers", active: true, order: 0 },
  { id: pid(), title: "WA Federal Credit Union", titleEn: "WA Federal Credit Union", desc: "시애틀 한인 선호 신협. 자동차 대출 금리 경쟁력 있음", descEn: "Korean community favorite. Competitive auto loan rates", active: true, order: 1 },
  { id: pid(), title: "신용카드 빌드 순서", titleEn: "Credit building order", desc: "Secured → 1년 후 Quicksilver / Freedom → 2년 후 Chase Sapphire 목표", descEn: "Secured → Quicksilver/Freedom (1yr) → Chase Sapphire (2yr target)", active: true, order: 2 },
  { id: pid(), title: "WA 세금 특이사항", titleEn: "WA tax highlights", desc: "주 소득세 없음 (No State Income Tax). 판매세(Sales Tax) 약 10.2% (시애틀)", descEn: "No State Income Tax. Sales Tax ~10.2% in Seattle", active: true, order: 3 },
  { id: pid(), title: "은퇴 계좌 (401K/IRA)", titleEn: "Retirement accounts (401K/IRA)", desc: "직장 401K 매칭 100% 챙기기. Roth IRA는 영주권·시민권 이후 장기 투자", descEn: "Max employer 401K match. Roth IRA best started after green card/citizenship", active: true, order: 4 },
];

export const ALL_DEFAULTS: Record<string, any[]> = {
  churches: DEFAULT_CHURCHES,
  cafes: DEFAULT_CAFES,
  restaurants: DEFAULT_RESTAURANTS,
  businesses: DEFAULT_BUSINESSES,
  shopping: DEFAULT_SHOPPING,
  areas: DEFAULT_AREAS,
  nature: DEFAULT_NATURE,
  culture: DEFAULT_CULTURE,
  sports: DEFAULT_SPORTS,
  community: DEFAULT_COMMUNITY,
  links: DEFAULT_LINKS,
  settle_week1: DEFAULT_SETTLE_WEEK1,
  settle_month1: DEFAULT_SETTLE_MONTH1,
  settle_month3: DEFAULT_SETTLE_MONTH3,
  settle_admin: DEFAULT_SETTLE_ADMIN,
  settle_finance: DEFAULT_SETTLE_FINANCE,
};
