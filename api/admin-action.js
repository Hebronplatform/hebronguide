// api/admin-action.js — HebronGuide 관리자 액션 API
// Vercel Edge Function — 서비스 키로 RLS 우회, anon 키로는 불가능한 UPDATE/DELETE 처리
// 인증: SHA-256 비밀번호 해시 토큰 검증

export const config = { runtime: 'edge' }

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Content-Type': 'application/json',
}

// 관리자 비밀번호의 SHA-256 지문.
// 평문을 여기 적지 않는다 — 이 저장소는 공개라 그대로 읽힌다.
const ADMIN_HASH = 'c0832739b0def5f86bf059aab9d58cea77ae10391ba45124d5bc4640cd94d119'

// Supabase 프로젝트: 단일 프로젝트 (vextxqzggznulwpganwt)
const SB_URLS = {
  main:  'https://vextxqzggznulwpganwt.supabase.co',
  new:   'https://vextxqzggznulwpganwt.supabase.co',
}

// 테이블 → 모두 동일 프로젝트 사용
const TABLE_DB = {
  community_items:  'new',
  content_items:    'new',
  pastor_partners:  'new',
  stories:          'new',
  ai_query_logs:    'new',
  content_reviews:  'new',
  churches:         'new',
  restaurants:      'new',
  cafes:            'new',
}

// ── 도시 슬러그 정규화 ─────────────────────────────────
function normalizeCitySlug(input) {
  if (!input) return '';
  const map = {
    '서울':'seoul','남양주':'seoul','의정부':'seoul','분당':'bundang',
    '부산':'busan','제주':'jeju',
    'la':'la','l.a.':'la','로스앤젤레스':'la','엘에이':'la',
    'los angeles':'la','치노밸리':'la','chino valley':'la','chino hills':'la','inland empire':'la',
    'seattle':'seattle','시애틀':'seattle',
    'dallas':'dallas','달라스':'dallas','다라스':'dallas','dfw':'dallas',
    'new york':'newyork','newyork':'newyork','nyc':'newyork','뉴욕':'newyork',
    'new jersey':'newjersey','newjersey':'newjersey','nj':'newjersey','뉴저지':'newjersey','뉴져지':'newjersey','버겐카운티':'newjersey','bergen':'newjersey',
    'houston':'houston','휴스턴':'houston',
    'atlanta':'atlanta','애틀랜타':'atlanta',
    'miami':'miami','마이애미':'miami',
    'philadelphia':'philadelphia','필라델피아':'philadelphia','philly':'philadelphia',
    'boston':'boston','보스턴':'boston',
    'nashville':'nashville','내쉬빌':'nashville',
    'san francisco':'sf','sf':'sf','샌프란시스코':'sf','bay area':'sf','베이에어리어':'sf',
    'kansas city':'kansascity','kansascity':'kansascity','캔자스시티':'kansascity',
    'tampa':'tampa','탬파':'tampa',
    'fairfield':'fairfield','페어필드':'fairfield','vacaville':'fairfield','fairfield/vacaville':'fairfield',
    'waynesville':'waynesville','웨인즈빌':'waynesville',
    // 리스빌 = 포트 존슨(구 포트 폭) 기지 도시. 주소의 'LA'는 루이지애나 — 로스앤젤레스 아님.
    'leesville':'leesville','리스빌':'leesville','leesville la':'leesville',
    'leesville louisiana':'leesville','fort johnson':'leesville','포트존슨':'leesville',
    'fort polk':'leesville','포트폭':'leesville',
    'chicago':'chicago','시카고':'chicago',
    'phoenix':'phoenix','피닉스':'phoenix',
    'minneapolis':'minneapolis','미니애폴리스':'minneapolis',
    'denver':'denver','덴버':'denver',
    'san diego':'sandiego','sandiego':'sandiego','샌디에고':'sandiego',
    // DC / 버지니아 / 메릴랜드는 거리가 멀어 별도 허브 (2026-07 폴 김 목사 정립).
    // 워싱턴 D.C. 자체(정부·업무·관광)만 dc.
    'dc':'dc','washington':'dc','washington dc':'dc','워싱턴':'dc','워싱턴dc':'dc',
    // NoVA(북버지니아) → 버지니아 허브
    'virginia':'virginia','va':'virginia','northern virginia':'virginia','노던버지니아':'virginia','버지니아':'virginia',
    'fairfax':'virginia','페어팩스':'virginia','페어펙스':'virginia','centreville':'virginia','센터빌':'virginia','woodbridge':'virginia','우드브리지':'virginia',
    // 메릴랜드 → 메릴랜드 허브
    'maryland':'maryland','메릴랜드':'maryland','md':'maryland',
    'silver spring':'maryland','실버스프링':'maryland','bethesda':'maryland','rockville':'maryland','ellicott city':'maryland','엘리콧시티':'maryland',
    'toronto':'toronto','토론토':'toronto',
    'vancouver':'vancouver','밴쿠버':'vancouver',
    'white rock':'vancouver','화이트락':'vancouver','화이트 락':'vancouver',
    'calgary':'calgary','캘거리':'calgary',
    'edmonton':'edmonton','에드먼튼':'edmonton',
    'ottawa':'ottawa','오타와':'ottawa',
    'winnipeg':'winnipeg','위니펙':'winnipeg',
    'prince george':'princgeorge','prince george, bc':'princgeorge','프린스조지':'princgeorge',
    'bogota':'bogota','bogotá':'bogota','보고타':'bogota',
    'mexico city':'mexicocity','mexicocity':'mexicocity','멕시코시티':'mexicocity',
    'guadalajara':'guadalajara','과달라하라':'guadalajara',
    'monterrey':'monterrey','몬테레이':'monterrey',
    'tokyo':'tokyo','도쿄':'tokyo','osaka':'osaka','오사카':'osaka',
    'singapore':'singapore','싱가포르':'singapore',
    'bangkok':'bangkok','방콕':'bangkok',
    'dubai':'dubai','두바이':'dubai',
    'london':'london','런던':'london',
    'berlin':'berlin','베를린':'berlin',
    'frankfurt':'frankfurt','프랑크푸르트':'frankfurt',
    'paris':'paris','파리':'paris',
    'amsterdam':'amsterdam','암스테르담':'amsterdam',
    'sydney':'sydney','시드니':'sydney',
    'melbourne':'melbourne','멜버른':'melbourne',
    'brisbane':'brisbane','브리즈번':'brisbane',
    'auckland':'auckland','오클랜드':'auckland',
  };
  const key = input.trim().toLowerCase();
  return map[key] || key.replace(/[^a-z0-9]/g, '').replace('princegeorge', 'princgeorge') || input;
}

async function sbFetch(table, method, id, body = null) {
  const db = TABLE_DB[table] || 'new'
  const url = `${SB_URLS[db]}/rest/v1/${table}?id=eq.${encodeURIComponent(id)}`

  // 단일 Supabase 프로젝트 — MAIN 또는 일반 키 중 설정된 것 사용
  const serviceKey = process.env.SUPABASE_SERVICE_KEY_MAIN
    || process.env.SUPABASE_SERVICE_KEY

  if (!serviceKey) {
    throw new Error('서비스 키 미설정: Vercel → Settings → Environment Variables → SUPABASE_SERVICE_KEY_MAIN 확인')
  }

  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      'apikey': serviceKey,
      'Authorization': `Bearer ${serviceKey}`,
      'Prefer': 'return=minimal',
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`Supabase 오류 (${res.status}): ${errText}`)
  }
  return true
}

/* ── 관리자 출입증 ─────────────────────────────────────────────
   지문(PW_HASH)은 화면 소스에 들어 있어 출입증이 될 수 없다 (2026-09-20).
   화면이 비밀번호를 보내면 서버가 확인하고, 서버만 아는 비밀로 서명한
   시간 제한 출입증을 내준다. 발급은 admin-action.js 의 action:'login'.
   ※ 같은 코드가 네 함수에 복사돼 있다 — 공통 파일을 두면 13번째 함수로
      세어져 배포가 조용히 실패할 위험이 있다 (2026-07 사고 2건).
   ─────────────────────────────────────────────────────────── */
const TOKEN_TTL_MS = 12 * 60 * 60 * 1000   // 12시간

const _hex = (buf) => Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('')

async function _signingKey() {
  // 서버에만 있는 값에서 서명 키를 만든다. 원래 용도와 섞이지 않게 앞에 표식을 붙인다.
  const base = process.env.SUPABASE_SERVICE_KEY_MAIN || process.env.SUPABASE_SERVICE_KEY || ''
  if (!base) throw new Error('서명 키 없음: Vercel 환경변수 SUPABASE_SERVICE_KEY_MAIN 확인')
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hebron-admin-session|' + base))
  return crypto.subtle.importKey('raw', digest, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
}

async function issueAdminToken() {
  const exp = Date.now() + TOKEN_TTL_MS
  const sig = _hex(await crypto.subtle.sign('HMAC', await _signingKey(), new TextEncoder().encode(String(exp))))
  return { token: `${exp}.${sig}`, expiresAt: exp }
}

async function validAdminToken(t) {
  // 출입증이 틀린 것과 '서버가 고장난 것'을 섞지 않는다.
  // 서명 키가 없거나 crypto 를 못 쓰면 여기서 던져서 500 으로 나가게 한다.
  // 그걸 401 로 삼키면, 관리자가 못 들어오는 이유를 영영 모른다 (2026-09-20).
  if (typeof t !== 'string' || !t.includes('.')) return false
  const [expStr, sig] = t.split('.')
  const exp = Number(expStr)
  if (!exp || exp < Date.now()) return false
  const want = _hex(await crypto.subtle.sign('HMAC', await _signingKey(), new TextEncoder().encode(expStr)))
  if (!sig || sig.length !== want.length) return false
  let diff = 0
  for (let i = 0; i < want.length; i++) diff |= sig.charCodeAt(i) ^ want.charCodeAt(i)
  return diff === 0
}

async function sha256Hex(s) {
  return _hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(s))))
}

/* ── 교회 관계 관리판 (church-relations.html) ─────────────────
   표 넷은 019_church_relations.sql 이 만든다. 정책이 하나도 없어서
   서비스 키를 쓰는 이 함수만 읽고 쓸 수 있다. 화면이 직접 읽지 못한다.
   새 함수 파일을 두지 않는다 — /api 는 12개가 한도다.
   ─────────────────────────────────────────────────────────── */
const REL_ACTIONS = ['relations_list', 'relation_save', 'relation_log', 'relation_check', 'relation_fill', 'relation_unfill']

const REL_ENUM = {
  relation: ['partner', 'partner_requested', 'listed', 'directory'],
  stage:    ['new', 'checking', 'to_contact', 'waiting', 'active', 'hold', 'closed'],
  trust:    ['open', 'verified', 'trusted'],
  channel:  ['email', 'phone', 'kakao', 'visit', 'other'],
  direction:['out', 'in'],
  result:   ['no_answer', 'answered', 'info'],
  item:     ['name', 'address', 'phone', 'email', 'website', 'service_time', 'denomination', 'pastor', 'welcome_contact', 'partner_wish', 'city_page'],
  state:    ['confirmed', 'unconfirmed', 'mismatch'],
}
const isUuid = (v) => typeof v === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v)
const isDay  = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(Date.parse(v))

async function relFetch(table, method, query, body, prefer = 'return=minimal') {
  const key = process.env.SUPABASE_SERVICE_KEY_MAIN || process.env.SUPABASE_SERVICE_KEY
  if (!key) throw new Error('서비스 키 미설정: Vercel → Settings → Environment Variables')
  const res = await fetch(`${SB_URLS.main}/rest/v1/${table}?${new URLSearchParams(query || {})}`, {
    method,
    headers: { 'Content-Type': 'application/json', apikey: key, Authorization: `Bearer ${key}`, Prefer: prefer },
    ...(body ? { body: JSON.stringify(body) } : {}),
  })
  const text = await res.text()
  if (!res.ok) {
    const err = new Error(`Supabase 오류 (${res.status}): ${text}`)
    // 표를 아직 만들지 않은 상태와 진짜 고장을 구분한다
    err.missing = /PGRST205|42P01/.test(text)
    throw err
  }
  return text ? JSON.parse(text) : null
}

// 한 번에 1000줄만 돌려주는 설정이 있어 나눠 읽는다. 959곳이라 곧 넘는다.
async function relAll(table, query) {
  const out = []
  for (let offset = 0; offset < 20000; offset += 1000) {
    const rows = await relFetch(table, 'GET', { ...query, limit: '1000', offset: String(offset) })
    out.push(...rows)
    if (rows.length < 1000) break
  }
  return out
}

// 허용한 칸과 값만 통과시킨다. 틀린 값은 조용히 버리지 않고 알린다.
function relClean(input, spec) {
  const out = {}
  for (const [k, kind] of Object.entries(spec)) {
    if (!(k in (input || {}))) continue
    let v = input[k]
    if (v === '' || v === undefined) v = null
    if (v !== null) {
      if (Array.isArray(kind)) { if (!kind.includes(v)) throw new RelInputError(`${k} 값이 맞지 않습니다`) }
      else if (kind === 'uuid') { if (!isUuid(v)) throw new RelInputError(`${k} 값이 맞지 않습니다`) }
      else if (kind === 'day')  { if (!isDay(v))  throw new RelInputError(`${k} 날짜가 맞지 않습니다`) }
      else if (kind === 'months') { v = Number(v); if (!Number.isInteger(v) || v < 1 || v > 24) throw new RelInputError('점검 간격은 1~24개월입니다') }
      else if (kind === 'bool') v = v === true
      else v = String(v).trim().slice(0, kind)
    }
    out[k] = v
  }
  return out
}
class RelInputError extends Error {}

// 교회 기록에서 비어 있을 때만 채울 수 있는 칸. 이미 적힌 값은 이 길로 바꾸지 못한다.
const REL_FILL = { address: 300, phone: 60, email: 120, website: 300, service_time: 200, denomination: 80 }
const relBlank = (v) => v === null || v === undefined || v === false || (typeof v === 'string' && /^(없음|없습니다|n\/?a|none|[-—.]*)$/i.test(v.trim()))
const relAsked = (a) => /Hebron.*협력교회.*✅|✅.*Hebron/i.test(a.description || '') || (a.tags || []).includes('hebron_partner')

// 고치고 나서 이력을 남긴다. 이력을 못 남기면 고친 것도 되돌려, 까닭 모를 변경이 남지 않게 한다.
async function relPatchChurch(row, patch, op, extra) {
  const q = { id: `eq.${row.id}` }
  const before = Object.fromEntries(Object.keys(patch).map(k => [k, row[k] ?? null]))
  const saved = await relFetch('churches', 'PATCH', q, patch, 'return=representation')
  if (!saved.length) throw new RelInputError('교회 기록을 찾지 못했습니다')
  const changes = { ...Object.fromEntries(Object.keys(patch).map(k => [k, [before[k], patch[k]]])), church_id: [null, row.id], ...extra }
  try {
    const log = await relFetch('hg_church_history', 'POST', null, { church_name: row.name, what: 'church', op, changes }, 'return=representation')
    return log[0]
  } catch (e) {
    await relFetch('churches', 'PATCH', q, before)
    throw e
  }
}
const relChurch = async (id) => {
  if (!isUuid(id)) throw new RelInputError('어느 교회인지 정해지지 않았습니다')
  const rows = await relFetch('churches', 'GET', { id: `eq.${id}`, select: ['id', 'name', 'hebron_partner', 'tier', ...Object.keys(REL_FILL)].join(',') })
  if (!rows.length) throw new RelInputError('교회 기록을 찾지 못했습니다')
  return rows[0]
}

async function handleRelations(action, body) {
  const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: CORS })
  try {
    if (action === 'relations_list') {
      const [churches, applications, cities] = await Promise.all([
        relAll('churches', { order: 'id', select: 'id,created_at,name,name_en,city_slug,description,phone,email,website,address,denomination,service_time,hebron_partner,hcmi,tier,active,source,source_id' }),
        relAll('community_items', { category: 'eq.church', order: 'id', select: 'id,created_at,name,name_en,title,pastor,city_slug,description,phone,email,contact,website,status,type,tags' }),
        relAll('guide_cities', { order: 'slug', select: 'slug,name_ko,status' }),
      ])
      let ready = true, relations = [], contacts = [], checks = [], history = []
      try {
        ;[relations, contacts, checks, history] = await Promise.all([
          relAll('hg_church_relation', { order: 'id', select: '*' }),
          relAll('hg_church_contact', { order: 'happened_on.desc,created_at.desc', select: '*' }),
          relAll('hg_church_check', { order: 'id', select: '*' }),
          relFetch('hg_church_history', 'GET', { order: 'id.desc', limit: '500', select: '*' }),
        ])
      } catch (e) {
        if (!e.missing) throw e
        ready = false   // 표가 아직 없다 — 화면은 보기 전용으로 뜬다
      }
      return json({ ok: true, ready, churches, applications, cities, relations, contacts, checks, history })
    }

    if (action === 'relation_save') {
      const row = relClean(body.relation, {
        church_id: 'uuid', application_id: 'uuid', church_name: 120, city_slug: 40,
        relation: REL_ENUM.relation, stage: REL_ENUM.stage, trust: REL_ENUM.trust,
        next_action: 300, next_due: 'day', check_every_months: 'months', paused_reason: 300, note: 2000,
      })
      if (body.relation_id) {
        if (!isUuid(body.relation_id)) throw new RelInputError('관계 기록 번호가 맞지 않습니다')
        delete row.church_name
        if (!Object.keys(row).length) throw new RelInputError('바꿀 내용이 없습니다')
        const saved = await relFetch('hg_church_relation', 'PATCH', { id: `eq.${body.relation_id}` }, row, 'return=representation')
        if (!saved.length) throw new RelInputError('관계 기록을 찾지 못했습니다')
        return json({ ok: true, relation: saved[0] })
      }
      if (!row.church_name || !row.relation) throw new RelInputError('교회 이름과 관계가 필요합니다')
      if (!row.church_id && !row.application_id) throw new RelInputError('어느 교회인지 정해지지 않았습니다')
      const saved = await relFetch('hg_church_relation', 'POST', null, row, 'return=representation')
      return json({ ok: true, relation: saved[0] })
    }

    if (action === 'relation_log') {
      const row = relClean(body.contact, {
        relation_id: 'uuid', happened_on: 'day', channel: REL_ENUM.channel,
        direction: REL_ENUM.direction, result: REL_ENUM.result, summary: 1000,
      })
      if (!row.relation_id || !row.happened_on || !row.channel || !row.summary) throw new RelInputError('날짜, 방법, 내용을 적어 주세요')
      const saved = await relFetch('hg_church_contact', 'POST', null, row, 'return=representation')
      return json({ ok: true, contact: saved[0] })
    }

    if (action === 'relation_check') {
      const row = relClean(body.check, {
        relation_id: 'uuid', item: REL_ENUM.item, state: REL_ENUM.state,
        source: 500, checked_on: 'day', checked_by: 40, note: 500,
      })
      if (!row.relation_id || !row.item || !row.state) throw new RelInputError('무엇을 어떻게 확인했는지 골라 주세요')
      if (row.state !== 'unconfirmed' && (!row.source || !row.checked_on)) throw new RelInputError('확인한 근거와 날짜가 필요합니다')
      const saved = await relFetch('hg_church_check', 'POST', { on_conflict: 'relation_id,item' }, row, 'resolution=merge-duplicates,return=representation')
      return json({ ok: true, check: saved[0] })
    }

    // 빈칸 채우기. 값마다 어디서 왔는지 적어야 하고, 협력 표시는 신청서에 표시가 있을 때만 켠다.
    if (action === 'relation_fill') {
      const row = await relChurch(body.church_id)
      const patch = relClean(body.values, REL_FILL)
      if (Object.keys(patch).some(k => String(body.values[k]).trim().length > REL_FILL[k])) throw new RelInputError('적은 내용이 너무 깁니다')
      for (const k of Object.keys(patch)) if (relBlank(patch[k])) delete patch[k]
      if (patch.email && !/^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(patch.email)) throw new RelInputError('이메일 모양이 맞지 않습니다')
      if (patch.website) {
        if (!/^https?:\/\//i.test(patch.website)) patch.website = `https://${patch.website}`
        if (!/^https?:\/\/[^\s"'<>.]+(\.[^\s"'<>.]+)+$/i.test(patch.website)) throw new RelInputError('홈페이지 주소가 맞지 않습니다')
      }
      if (body.partner === true) {
        if (!isUuid(body.application_id)) throw new RelInputError('협력 신청서가 정해지지 않았습니다')
        const app = await relFetch('community_items', 'GET', { id: `eq.${body.application_id}`, category: 'eq.church', select: 'description,tags' })
        if (!app.length || !relAsked(app[0])) throw new RelInputError('신청서에 협력교회 표시가 없습니다')
        patch.hebron_partner = true
        if ((row.tier || 2) > 1) patch.tier = 1
      }
      const source = String(body.source || '').trim().slice(0, 500)
      if (!Object.keys(patch).length) throw new RelInputError('채울 내용이 없습니다')
      if (!source) throw new RelInputError('어디서 확인했는지 적어 주세요')
      const taken = Object.keys(patch).filter(k => k !== 'tier' && !relBlank(row[k]))
      if (taken.length) throw new RelInputError('그 사이 이미 채워진 칸이 있습니다. 새로고침해 주세요')
      return json({ ok: true, log: await relPatchChurch(row, patch, 'update', { source: [null, source] }) })
    }

    // 채운 것을 되돌린다. 채운 뒤에 누가 다시 고친 칸이 있으면 건드리지 않고 알린다.
    if (action === 'relation_unfill') {
      const no = Number(body.history_id)
      if (!Number.isSafeInteger(no) || no < 1) throw new RelInputError('어느 기록인지 정해지지 않았습니다')
      const log = (await relFetch('hg_church_history', 'GET', { id: `eq.${no}`, what: 'eq.church', op: 'eq.update', select: 'id,changes' }))[0]
      if (!log) throw new RelInputError('되돌릴 기록을 찾지 못했습니다')
      const row = await relChurch(log.changes.church_id[1])
      const keys = Object.keys(log.changes).filter(k => k in REL_FILL || k === 'hebron_partner' || k === 'tier')
      if (keys.some(k => (row[k] ?? null) !== log.changes[k][1])) throw new RelInputError('채운 뒤에 바뀐 칸이 있어 되돌리지 않았습니다')
      const patch = Object.fromEntries(keys.map(k => [k, log.changes[k][0]]))
      return json({ ok: true, log: await relPatchChurch(row, patch, 'delete', { undo_of: [null, no] }) })
    }
    return json({ error: `알 수 없는 액션: ${action}` }, 400)
  } catch (e) {
    if (e instanceof RelInputError) return json({ error: e.message }, 400)
    if (e.missing) return json({ error: '관계 기록 표가 아직 없습니다' }, 409)
    if (/23505/.test(e.message)) return json({ error: '이 교회의 관계 기록이 이미 있습니다. 새로고침해 주세요' }, 409)
    throw e
  }
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') return new Response(null, { headers: CORS })
  if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: CORS })

  try {
    const { action, password, id, table, status, token, church, business, city_slug, patch,
            select, order, inCol, inVals, eqCol, eqVal, neqCol, neqVal, limit, ...rest } = await req.json()

    // ── action: 'login' — 출입증 발급 ────────────────────────
    //    비밀번호 자체는 저장하지도 돌려주지도 않는다.
    //    지문이 맞으면 12시간짜리 서명 출입증만 내준다.
    if (action === 'login') {
      if (!password || (await sha256Hex(password)) !== ADMIN_HASH) {
        return new Response(JSON.stringify({ error: '비밀번호가 맞지 않습니다' }), { status: 401, headers: CORS })
      }
      const issued = await issueAdminToken()
      return new Response(JSON.stringify({ ok: true, ...issued }), { headers: CORS })
    }

    // ── 토큰 인증 ────────────────────────────────────────
    if (!(await validAdminToken(token))) {
      return new Response(JSON.stringify({ error: '인증 실패: 관리자 토큰 불일치' }), {
        status: 401, headers: CORS
      })
    }

    if (REL_ACTIONS.includes(action)) return await handleRelations(action, rest)

    // ── 입력값 검증 ──────────────────────────────────────
    // 'list'는 id 없이 table만 필요 (아래 ALLOWED_TABLES 화이트리스트는 그대로 적용됨)
    if (action === 'list') {
      if (!table) {
        return new Response(JSON.stringify({ error: 'table 필수' }), { status: 400, headers: CORS })
      }
    } else if (!['insert_church','insert_business','mark_notified','update_city_slug'].includes(action) && (!id || !table)) {
      return new Response(JSON.stringify({ error: 'id, table 필수' }), {
        status: 400, headers: CORS
      })
    }

    // 허용 테이블 화이트리스트 (SQL 인젝션 방지) — 테이블 불필요 액션은 건너뜀
    const NO_TABLE_ACTIONS = ['insert_church', 'insert_business', 'mark_notified', 'update_city_slug']
    const ALLOWED_TABLES = ['community_items','content_items','pastor_partners','stories','content_reviews','churches','restaurants','cafes']
    if (!NO_TABLE_ACTIONS.includes(action) && !ALLOWED_TABLES.includes(table)) {
      return new Response(JSON.stringify({ error: `허용되지 않는 테이블: ${table}` }), {
        status: 400, headers: CORS
      })
    }

    // ── 액션 처리 ────────────────────────────────────────
    switch (action) {
      // 관리자 전용 조회 — 서비스 키로 RLS 우회.
      // anon 키는 승인된 행만 읽을 수 있으므로(RLS), 대기·거절 신청서는 반드시 이 경로로 읽어야 한다.
      case 'list': {
        const svcKey = process.env.SUPABASE_SERVICE_KEY_MAIN || process.env.SUPABASE_SERVICE_KEY
        if (!svcKey) throw new Error('서비스 키 미설정: Vercel → Settings → Environment Variables')

        const p = new URLSearchParams()
        p.set('select', (typeof select === 'string' && /^[\w,*\s]+$/.test(select)) ? select : '*')
        if (typeof order === 'string' && /^\w+$/.test(order)) p.set('order', `${order}.desc`)
        if (typeof inCol === 'string' && /^\w+$/.test(inCol) && Array.isArray(inVals) && inVals.length) {
          const vals = inVals.slice(0, 50).map(v => `"${String(v).replace(/[",()]/g, '')}"`).join(',')
          p.set(inCol, `in.(${vals})`)
        }
        if (typeof eqCol === 'string' && /^\w+$/.test(eqCol) && eqVal != null) {
          p.append(eqCol, `eq.${String(eqVal)}`)
        }
        if (typeof neqCol === 'string' && /^\w+$/.test(neqCol) && neqVal != null) {
          p.append(neqCol, `neq.${String(neqVal)}`)
        }
        p.set('limit', String(Math.min(Number(limit) || 2000, 5000)))

        const listRes = await fetch(`${SB_URLS[TABLE_DB[table] || 'new']}/rest/v1/${table}?${p}`, {
          headers: { apikey: svcKey, Authorization: `Bearer ${svcKey}` },
        })
        if (!listRes.ok) throw new Error(`조회 실패 (${listRes.status}): ${await listRes.text()}`)
        const rows = await listRes.json()
        return new Response(JSON.stringify({ ok: true, rows, count: rows.length }), { headers: CORS })
      }

      case 'update_status':
        // 'migrated' = 신청이 churches 표에 등록되어 신청서로서는 끝난 상태 (교회 신청에만 쓴다)
        if (!['approved','rejected','pending'].includes(status)
            && !(status === 'migrated' && table === 'community_items')) {
          return new Response(JSON.stringify({ error: '잘못된 status 값' }), { status: 400, headers: CORS })
        }
        await sbFetch(table, 'PATCH', id, { status })
        // 옛 신청서는 type 이 비어 있어 승인해도 도시 페이지에 나오지 않았다. 빈 것만 채운다.
        if (table === 'community_items' && status === 'approved') {
          await relFetch('community_items', 'PATCH',
            { id: `eq.${id}`, category: 'eq.church', type: 'is.null' }, { type: 'churches' })
        }
        return new Response(JSON.stringify({ ok: true, msg: `${{ approved: '승인', rejected: '보류', pending: '대기', migrated: '등록' }[status]} 완료` }), { headers: CORS })

      case 'update_record': {
        // 등재 항목 직접 수정 — 테이블별 허용 필드만 PATCH (안전)
        const EDITABLE = {
          churches:        ['name','name_en','description','denomination','service_time','address','phone','email','website','tier','hebron_partner','hcmi','active','city_slug'],
          community_items: ['name','name_en','title','business_name','description','category','city_slug','city','address','phone','email','website','status','tags'],
          restaurants:     ['name','name_en','description','address','phone','email','website','city_slug','category'],
        }
        const allow = EDITABLE[table]
        if (!allow) return new Response(JSON.stringify({ error: `수정 불가 테이블: ${table}` }), { status: 400, headers: CORS })
        const clean = {}
        for (const k of Object.keys(patch || {})) if (allow.includes(k)) clean[k] = patch[k]
        // 타입 보정
        if ('tier' in clean) clean.tier = Number(clean.tier) || null
        for (const b of ['hebron_partner','hcmi','active']) if (b in clean) clean[b] = clean[b] === true || clean[b] === 'true'
        if (Object.keys(clean).length === 0) return new Response(JSON.stringify({ error: '수정할 필드가 없습니다' }), { status: 400, headers: CORS })
        await sbFetch(table, 'PATCH', id, clean)
        return new Response(JSON.stringify({ ok: true, msg: `수정 완료 (${Object.keys(clean).length}개 필드)`, fields: Object.keys(clean) }), { headers: CORS })
      }

      case 'delete':
        await sbFetch(table, 'DELETE', id)
        return new Response(JSON.stringify({ ok: true, msg: '삭제 완료' }), { headers: CORS })

      case 'mark_notified':
        // community_items 에 notified_at 칸이 없어 늘 실패하던 자리. 편지 표시는 tags 의 welcome_sent 가 맡는다.
        return new Response(JSON.stringify({ ok: true, msg: '발송 기록 완료' }), { headers: CORS })

      case 'verify_partner':
        await sbFetch('pastor_partners', 'PATCH', id, { verified: true })
        return new Response(JSON.stringify({ ok: true, msg: '인증 완료' }), { headers: CORS })

      case 'feature_story':
        await sbFetch('stories', 'PATCH', id, { featured: true })
        return new Response(JSON.stringify({ ok: true, msg: '피처드 설정 완료' }), { headers: CORS })

      case 'insert_church': {
        if (!church || !church.name) {
          return new Response(JSON.stringify({ error: '교회 데이터 없음' }), { status: 400, headers: CORS })
        }
        const svcKey = process.env.SUPABASE_SERVICE_KEY_MAIN || process.env.SUPABASE_SERVICE_KEY
        const SB = 'https://vextxqzggznulwpganwt.supabase.co'
        const sbHeaders = {
          'Content-Type': 'application/json',
          'apikey': svcKey,
          'Authorization': `Bearer ${svcKey}`,
          'Prefer': 'return=minimal',
        }

        const slug      = normalizeCitySlug(church.city_slug || church.city || '')
        const isPartner = church.hebron_partner || false
        const isHcmi    = church.hcmi || false
        const tier      = (isPartner || isHcmi) ? 1 : 2

        // ── 이메일 기준 중복 체크 ──────────────────────────
        let existingId  = null
        let existingRec = null
        const emailVal  = (church.email || '').trim()
        if (emailVal && emailVal !== '없음' && emailVal.includes('@')) {
          const chkRes = await fetch(
            `${SB}/rest/v1/churches?email=eq.${encodeURIComponent(emailVal)}&select=id,name,hebron_partner,tier,active&order=active.desc,hebron_partner.desc&limit=1`,
            { headers: { apikey: svcKey, Authorization: `Bearer ${svcKey}` } }
          )
          if (chkRes.ok) {
            const rows = await chkRes.json()
            if (rows.length > 0) { existingId = rows[0].id; existingRec = rows[0] }
          }
        }

        if (existingId) {
          // ── 기존 교회 업데이트 (더 자세한 정보로 보강) ──
          const patch = {}
          if (slug)                                             patch.city_slug    = slug
          // 승인은 「올린다」는 뜻이다. 명부에서 온 교회가 꺼져 있으면 켠다
          if (existingRec.active === false)                     patch.active       = true
          // 명부에는 영문 이름만 있는 교회가 있다. 신청서에 한글 이름이 있으면 채운다
          if (/[가-힣]/.test(church.name) && !/[가-힣]/.test(existingRec.name || '')) patch.name = church.name
          if (church.denomination)                              patch.denomination = church.denomination
          if (church.service_time)                              patch.service_time = church.service_time
          if (church.phone)                                     patch.phone        = church.phone
          if (church.website && church.website !== '없음')      patch.website      = church.website
          if (church.address)                                   patch.address      = church.address
          if (church.description)                               patch.description  = church.description
          if (isPartner && !existingRec.hebron_partner)         patch.hebron_partner = true
          if (isHcmi)                                           patch.hcmi         = true
          if ((isPartner || isHcmi) && (existingRec.tier || 2) > 1) patch.tier    = 1
          const upRes = await fetch(`${SB}/rest/v1/churches?id=eq.${existingId}`, {
            method: 'PATCH', headers: sbHeaders, body: JSON.stringify(patch),
          })
          if (!upRes.ok) throw new Error(`교회 업데이트 실패 (${upRes.status}): ${await upRes.text()}`)
          return new Response(JSON.stringify({ ok: true, msg: `${church.name} 기존 정보 업데이트`, updated: true }), { headers: CORS })
        }

        // ── 신규 교회 등록 ─────────────────────────────────
        const insRes = await fetch(`${SB}/rest/v1/churches`, {
          method: 'POST', headers: sbHeaders,
          body: JSON.stringify({
            name:           church.name,
            name_en:        church.name_en || church.name,
            city_slug:      slug,
            description:    church.description || '',
            phone:          church.phone || '',
            email:          emailVal,
            website:        (church.website && church.website !== '없음') ? church.website : '',
            address:        church.address || '',
            denomination:   church.denomination || '',
            service_time:   church.service_time || '',
            hebron_partner: isPartner,
            hcmi:           isHcmi,
            tier,
            active:         true,
            source:         church.source || 'admin_approved',
            source_id:      church.source_id || null,
          }),
        })
        if (!insRes.ok) throw new Error(`교회 저장 실패 (${insRes.status}): ${await insRes.text()}`)
        return new Response(JSON.stringify({ ok: true, msg: `${church.name} 등록 완료` }), { headers: CORS })
      }

      case 'update_city_slug': {
        if (!id) return new Response(JSON.stringify({ error: 'id 필수' }), { status: 400, headers: CORS })
        await sbFetch('community_items', 'PATCH', id, { city_slug: normalizeCitySlug(city_slug || '') || city_slug })
        return new Response(JSON.stringify({ ok: true, msg: 'city_slug 업데이트 완료' }), { headers: CORS })
      }

      case 'insert_business': {
        // community_items 테이블에 category='business'로 저장 (restaurants 테이블 불필요)
        const biz = business
        if (!biz || !biz.name) {
          return new Response(JSON.stringify({ error: '사업체 데이터 없음' }), { status: 400, headers: CORS })
        }
        const svcKey = process.env.SUPABASE_SERVICE_KEY_MAIN || process.env.SUPABASE_SERVICE_KEY

        const bizInsertRes = await fetch(`https://vextxqzggznulwpganwt.supabase.co/rest/v1/community_items`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': svcKey,
            'Authorization': `Bearer ${svcKey}`,
            'Prefer': 'return=minimal',
          },
          body: JSON.stringify({
            title:       biz.name,
            name:        biz.name,
            category:    'business',
            type:        biz.type || '',
            // ⚠️ community_items 실제 컬럼만 사용 (city·url 없음 → 넣으면 42703로 저장 실패)
            city_slug:   biz.city_slug || biz.city || '',
            description: biz.description || '',
            phone:       biz.phone || '',
            contact:     biz.email || '',
            website:     biz.website || '',
            status:      'approved',
          }),
        })
        if (!bizInsertRes.ok) {
          const errText = await bizInsertRes.text()
          throw new Error(`사업체 저장 실패 (${bizInsertRes.status}): ${errText}`)
        }
        return new Response(JSON.stringify({ ok: true, msg: `${biz.name} 사업체 등록 완료 (community_items)` }), { headers: CORS })
      }

      case 'insert_business_legacy': {
        // 레거시: restaurants/cafes 테이블 시도 (테이블 존재 시에만 작동)
        const biz = business
        if (!biz || !biz.name) {
          return new Response(JSON.stringify({ error: '사업체 데이터 없음' }), { status: 400, headers: CORS })
        }
        const svcKey = process.env.SUPABASE_SERVICE_KEY_MAIN || process.env.SUPABASE_SERVICE_KEY
        const bizTable = (biz.type || '').includes('카페') || (biz.type || '').includes('cafe')
          ? 'cafes' : 'restaurants'

        const bizInsertRes = await fetch(`https://vextxqzggznulwpganwt.supabase.co/rest/v1/${bizTable}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'apikey': svcKey,
            'Authorization': `Bearer ${svcKey}`,
            'Prefer': 'return=minimal',
          },
          body: JSON.stringify({
            name:        biz.name,
            name_en:     biz.name_en || biz.name,
            city_slug:   biz.city_slug || '',
            description: biz.description || '',
            phone:       biz.phone || '',
            email:       biz.email || '',
            website:     biz.website || '',
            address:     biz.address || '',
            category:    biz.type || '',
            active:      true,
            source:      biz.source || 'admin_approved',
            source_id:   biz.source_id || null,
          }),
        })
        if (!bizInsertRes.ok) {
          const errText = await bizInsertRes.text()
          throw new Error(`사업체 저장 실패 (${bizInsertRes.status}): ${errText}`)
        }
        return new Response(JSON.stringify({ ok: true, msg: `${biz.name} 사업체 등록 완료 (${bizTable})` }), { headers: CORS })
      }

      default:
        return new Response(JSON.stringify({ error: `알 수 없는 액션: ${action}` }), {
          status: 400, headers: CORS
        })
    }

  } catch (e) {
    console.error('admin-action error:', e)
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500, headers: CORS
    })
  }
}
