// api/submit-story.js
// 환대 이야기 제출 → AI Haiku 게이트 → Supabase(community_items) 저장 + 관리자 이메일
// 2층 병행: category=story_share(1층 가벼운 나눔) / story_studio(2층 큐레이션 5막)
// 패턴: submit-listing.js(AI 게이트·confidence·auto_approved) + submit-city-request.js(저장·이메일)
import { randomInt } from 'node:crypto'
import nodemailer from 'nodemailer'

const SUPABASE_URL  = 'https://vextxqzggznulwpganwt.supabase.co'
// anon(공개) 키 — RLS로 보호되는 게시 키. service_role이 아니므로 소스 노출은 안전(Supabase 설계).
// 그래도 회전 편의를 위해 환경변수를 우선한다. status=pending/approved 삽입은 RLS 허용.
const SUPABASE_ANON = process.env.SUPABASE_ANON_KEY
  || 'sb_publishable_j1cYftObx8VDVkEQAvluXg_rn20pnfX'
const ADMIN_EMAIL   = 'hebronplatform@gmail.com'
const FROM_EMAIL    = 'Hebronplatform@gmail.com'

// 절대 게시 불가 (이단·사이비)
const CRITICAL_KEYWORDS = [
  '신천지', '통일교', 'JMS', '하나님의교회', '여호와의증인',
  '몰몬교', '구원파', '세계일보', 'Scientology', '사이언톨로지',
]

const oneLine = (v, max) => (typeof v === 'string' ? v : '').replace(/\s+/g, ' ').trim().slice(0, max)
const isEmail = v => /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(v)

// 이메일은 이야기와 따로 다룬다. 본문이나 제목에 섞여 들어온 주소를 지운다.
function withoutEmail(text, email) {
  let t = text.replace(/^이메일 \/ Email:.*(?:\r?\n|$)/gm, '')
  if (email) {
    const e = email.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    t = t.replace(new RegExp(`(?:[ \\t]*/[ \\t]*)?${e}`, 'gi'), '')
  }
  return t
}
// 익명: 본문 머리의 이름과 교회 줄을 지운다.
const withoutName = text => text.replace(/^(?:이름 \/ Name|교회 \/ Church):.*(?:\r?\n|$)/gm, '')

// 접수번호: 메일 두 통(이야기, 연락처)을 잇고, 보낸 분이 고치거나 지워 달라고 할 때 쓴다. 저장소에는 넣지 않는다.
const REF_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const newRef = () => Array.from({ length: 8 }, () => REF_CHARS[randomInt(REF_CHARS.length)]).join('')

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.status(200).end()
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  try {
    const { type, role, city, city_slug, content, title, ebookConsent, theme } = req.body || {}
    // HebronPeople 「한 사람 추천」(2026-11-20) — 다른 사람의 이름과 이야기라 자동 공개 금지, 늘 사람 검토.
    // category는 이미 쓰는 story_studio를 그대로 쓰고 태그로 구분한다 (DB 제약을 건드리지 않으려고).
    const isPeople = type === 'people_recommend'
    const tier = (type === 'story_studio' || isPeople) ? 'story_studio' : 'story_share'
    // 이름 표시: anonymous(익명), pseudonym(가명), real(실명). 고른 값이 오지 않으면 익명으로 다룬다.
    const DISPLAY = { anonymous: '익명', pseudonym: '가명', real: '실명' }
    const display = Object.hasOwn(DISPLAY, req.body?.display) ? req.body.display : 'anonymous'
    const givenName = oneLine(req.body?.name, 60)
    const email = oneLine(req.body?.email, 254)
    if (email && !isEmail(email)) return res.status(400).json({ error: '이메일 주소를 확인해 주세요' })
    if (!isPeople && display !== 'anonymous' && !givenName) return res.status(400).json({ error: '글에 표시할 이름을 적어 주세요' })
    if (!isPeople && display === 'real' && !email) return res.status(400).json({ error: '실명으로 올리시려면 확인을 위해 이메일이 필요합니다' })
    // 이 아래로는 storedName 만 쓴다. 익명이면 받은 이름을 어디에도 남기지 않는다.
    const storedName = isPeople ? (givenName || '이름 미상') : display === 'anonymous' ? '익명' : givenName
    // 선집(eBook) 후보 태깅 — admin에서 'ebook_ok'로 골라 봄. 주제 캠페인도 태그로 묶음.
    const tags = [
      ...(isPeople ? ['people_recommend'] : []),
      ...(ebookConsent ? ['ebook_ok'] : []),
      ...(theme ? [`theme:${theme}`] : []),
      ...(isPeople ? [] : [`display:${display}`]),
    ]
    const anonymous = !isPeople && display === 'anonymous'
    let text = withoutEmail(typeof content === 'string' ? content : '', email)
    if (anonymous) text = withoutName(text)
    text = text.trim()
    if (!text || text.length < 10) return res.status(400).json({ error: '이야기 내용을 조금 더 입력해 주세요' })
    if (!city && !city_slug)       return res.status(400).json({ error: '도시를 선택해 주세요' })

    // ── 1. 금지 키워드 (즉시 거절) ──
    const lower = text.toLowerCase()
    const hitCritical = CRITICAL_KEYWORDS.find(kw => lower.includes(kw.toLowerCase()))

    // ── 2. AI Haiku 게이트 (세계관·이단·부적절·스팸·환대톤) ──
    let aiOk = null, aiNote = null
    const apiKey = process.env.ANTHROPIC_API_KEY
    if (apiKey && !hitCritical) {
      try {
        const aiRes = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, 'anthropic-version': '2023-06-01' },
          body: JSON.stringify({
            model: 'claude-haiku-4-5',
            max_tokens: 200,
            system: [
              "You are HebronGuide's story moderator.",
              'HebronGuide is a Korean immigrant community platform run by a Christian church, centered on hospitality (환대).',
              'Approve genuine settlement/hospitality/community stories generously — this is user-generated sharing.',
              'Only flag when there is a real problem: (1) hate/violence/sexual/abusive content, (2) spam/advertising/self-promotion, (3) cult content (신천지·통일교 등), (4) content actively hostile to a biblical Christian worldview, (5) clearly fake or nonsense.',
              'Ordinary personal stories, even non-religious ones, are fine.',
              'Reply ONLY with valid JSON: {"ok":true} or {"ok":false,"note":"one-line reason in Korean"}',
            ].join(' '),
            messages: [{ role: 'user', content: `도시: ${city || city_slug} | 역할: ${role || '미상'} | 이야기: ${text}` }],
          }),
        })
        const aiData = await aiRes.json()
        const raw = aiData.content?.[0]?.text || ''
        const m = raw.match(/\{[\s\S]*\}/)
        if (m) {
          const j = JSON.parse(m[0])
          aiOk = j.ok !== false
          if (j.ok === false) aiNote = j.note || '검토 필요'
        }
      } catch (_) { aiOk = null } // AI 실패 → 안전하게 검토 대기로
    }

    // ── 3. 상태 결정 ──
    let status, confidence, autoApproved
    if (hitCritical)          { status = 'rejected'; confidence = 0;  autoApproved = false; aiNote = `금지 키워드: ${hitCritical}` }
    else if (aiOk === true)   { status = 'approved'; confidence = 90; autoApproved = true  }  // 통과 → 자동 공개
    else if (aiOk === false)  { status = 'pending';  confidence = 55; autoApproved = false }  // 경계선 → admin 검토
    else                      { status = 'pending';  confidence = 50; autoApproved = false }  // AI 미가동 → 안전하게 검토 대기
    // 스튜디오 이야기와 사람 추천은 AI가 통과시켜도 바로 공개하지 않는다 (화면에서 사람이 확인한 뒤 올린다고 약속함)
    if (tier === 'story_studio' && status === 'approved') { status = 'pending'; autoApproved = false }

    // 거절: 저장 없이 부드러운 안내
    if (status === 'rejected') {
      return res.status(200).json({ ok: false, rejected: true,
        message: '이 내용은 지금 게시하기 어렵습니다. 환대의 경험을 편하게 나눠주시면 감사하겠습니다.' })
    }

    // ── 4. Supabase 저장 (admin community_items 뷰가 confidence_score·auto_approved 표시) ──
    const writeKey = process.env.SUPABASE_SERVICE_KEY_MAIN || process.env.SUPABASE_SERVICE_KEY || SUPABASE_ANON
    let givenTitle = withoutEmail(oneLine(title, 200), email).trim()
    if (anonymous && givenName && givenTitle.includes(givenName)) givenTitle = ''  // 익명인데 제목에 이름이 있으면 쓰지 않는다
    const autoTitle = givenTitle || `[이야기] ${city || city_slug} — ${anonymous ? '익명' : storedName}`
    let savedOk = false
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/community_items`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: writeKey, Authorization: `Bearer ${writeKey}`, Prefer: 'return=minimal' },
        body: JSON.stringify({
          category:     tier,
          title:        autoTitle,
          name:         storedName,
          contact:      '',   // 연락처는 저장하지 않는다. 아래 두 번째 메일로만 보낸다
          description:  text,
          city_slug:    city_slug || city || '',
          status,
          confidence_score: confidence,
          auto_approved:    autoApproved,
          ...(tags.length ? { tags } : {}),
        }),
      })
      savedOk = r.ok || r.status === 201 || r.status === 204
      if (!savedOk) {
        // 오류 본문에는 저장하려던 내용이 섞일 수 있어 오류 번호만 남긴다
        const code = await r.json().then(j => j?.code, () => '')
        console.warn('story save non-ok:', r.status, code || '')
      }
    } catch (e) { console.warn('story save failed:', e.message) }

    // ── 5. 관리자 이메일 알림: 이야기 한 통, 연락처 한 통. 접수번호로만 잇는다 ──
    const ref = newRef()
    let emailOk = false, contactOk = false
    const gmailPass = process.env.GMAIL_APP_PASS
    if (gmailPass) {
      const transporter = nodemailer.createTransport({ service: 'gmail', auth: { user: FROM_EMAIL, pass: gmailPass } })
      try {
        await transporter.sendMail({
          from:    `"HebronGuide 이야기" <${FROM_EMAIL}>`,
          to:      ADMIN_EMAIL,
          subject: isPeople
            ? `[HebronPeople] 한 사람 추천 — ${storedName} [검토대기] ${ref}`
            : `[HebronGuide] 새 이야기 (${tier === 'story_studio' ? '스튜디오' : '환대나눔'}) — ${oneLine(city || city_slug, 80)} [${status === 'approved' ? '자동게시' : '검토대기'}] ${ref}`,
          text: [
            `새 이야기가 접수되었습니다. (${status === 'approved' ? 'AI 통과 · 자동 게시됨' : '검토 대기'})`,
            '─────────────────────────────────────',
            `접수번호: ${ref}`,
            `저장: ${savedOk ? '됨' : '실패. 이 메일에만 있습니다'}`,
            `유형: ${tier}`,
            `도시: ${city || city_slug}`,
            `역할: ${role || '-'}`,
            isPeople ? `추천받은 분: ${storedName}` : `이름 표시: ${DISPLAY[display]}${anonymous ? '' : ` (${storedName})`}`,
            `연락처: ${email ? '같은 접수번호의 다른 메일로 갑니다' : '남기지 않음'}`,
            `AI 검토: ${aiOk === true ? '통과' : aiOk === false ? '보류 — ' + (aiNote || '') : '미가동'} (score ${confidence})`,
            '─────────────────────────────────────',
            text,
            '─────────────────────────────────────',
            '관리: hebronguide.com/admin.html (이야기/커뮤니티)',
          ].join('\n'),
        })
        emailOk = true
      } catch (e) { console.error('story email failed:', e.code || e.name) }
      if (email && (savedOk || emailOk)) {
        try {
          await transporter.sendMail({
            from:    `"HebronGuide 이야기" <${FROM_EMAIL}>`,
            to:      ADMIN_EMAIL,
            replyTo: email,
            subject: `[HebronGuide] 이야기 연락처 ${ref}`,
            text: [
              `접수번호: ${ref}`,
              `이메일: ${email}`,
              '',
              '이 주소는 사이트 저장소에 없습니다. 이 메일에 답장하면 보낸 분께 갑니다.',
              anonymous ? '익명을 고르신 분입니다. 이 주소를 이야기와 함께 옮겨 적지 말아 주세요.' : '',
            ].join('\n').trim(),
          })
          contactOk = true
        } catch (e) { console.error('story contact email failed:', e.code || e.name) }
      }
    }

    if (savedOk || emailOk) {
      const contactLost = !!email && !contactOk
      if (isPeople && contactLost) {
        // 추천 화면은 ok가 아닐 때 message를 보여 준다. 연락처가 빠진 것을 조용히 넘기지 않는다.
        return res.status(200).json({ ok: false, saved: savedOk, email: emailOk, contact: 'failed',
          message: `추천은 잘 도착했으니 다시 보내지 않으셔도 됩니다. 다만 이메일 주소가 전해지지 않았습니다. ${ADMIN_EMAIL}으로 한 번만 알려 주세요.` })
      }
      return res.status(200).json({
        ok: true, saved: savedOk, email: emailOk, status, auto: autoApproved,
        contact: !email ? 'none' : contactOk ? 'sent' : 'failed',
        ...(emailOk ? { ref } : {}),
        message: status === 'approved'
          ? '당신의 이야기가 도착했습니다. 이 한 편이 누군가의 밤을 밝힐 거예요. 나눠주셔서 고맙습니다.'
          : '당신의 이야기가 잘 도착했습니다. 마음을 담아 읽어본 뒤 함께 나누겠습니다. 고맙습니다.',
      })
    }
    return res.status(500).json({ error: '저장에 실패했습니다. 잠시 후 다시 시도해 주세요.' })
  } catch (e) {
    console.error('submit-story error:', e.name)
    return res.status(500).json({ error: '제출에 문제가 있었습니다. 잠시 후 다시 시도해 주세요.' })
  }
}
