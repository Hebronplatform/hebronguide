-- 019_church_relations.sql
-- 교회 관계 관리판 — 관계 · 연락 · 확인 · 변경 이력
--
-- 화면: hebronguide/public/church-relations.html
-- 길  : 화면 → /api/admin-action (관리자 출입증) → 서비스 키 → 이 표
--
-- 이미 있는 churches · community_items 는 건드리지 않는다. 표 넷만 새로 만든다.
-- 교회의 전화 · 이메일 · 담당자 이름은 여기 다시 적지 않는다.
-- 원본은 churches 와 community_items 한 곳이고, 이 표는 「관계」만 적는다.
--
-- ⚠️ 정책을 하나도 만들지 않는다 (018 과 같은 방식).
--    RLS 를 켜고 비워 두면 공개 키로도, 로그인한 사용자로도 한 줄도 못 읽는다.
--    정책은 OR 로 합쳐진다. 하나만 느슨해도 전부 열린다.
--
-- 적용: Supabase → SQL Editor → 전체 붙여넣고 실행. 두 번 실행해도 된다.
-- 되돌리기: 맨 아래 주석

BEGIN;

-- 1. 관계 — 교회 하나에 한 줄
CREATE TABLE IF NOT EXISTS public.hg_church_relation (
  id                 uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  -- 등록된 교회. 교회 줄이 지워져도 관계 기록은 남는다
  church_id          uuid UNIQUE REFERENCES public.churches(id) ON DELETE SET NULL,
  -- 신청서. 등록 전인 교회는 이것만 있다
  application_id     uuid UNIQUE REFERENCES public.community_items(id) ON DELETE SET NULL,
  church_name        text NOT NULL CHECK (length(btrim(church_name)) BETWEEN 1 AND 120),
  city_slug          text CHECK (city_slug IS NULL OR length(city_slug) <= 40),

  -- partner 협력교회 · partner_requested 협력 신청 · listed 일반 등재 · directory 명부에서 옮긴 교회
  relation           text NOT NULL CHECK (relation IN ('partner','partner_requested','listed','directory')),
  -- new 접수 · checking 사실 확인 · to_contact 연락할 차례 · waiting 답 기다림
  -- active 관계 이어감 · hold 잠시 멈춤 · closed 끝
  stage              text NOT NULL DEFAULT 'new'
                     CHECK (stage IN ('new','checking','to_contact','waiting','active','hold','closed')),
  -- open 등록만 · verified 실제 운영 확인 · trusted 환대 사례 확인
  trust              text NOT NULL DEFAULT 'open' CHECK (trust IN ('open','verified','trusted')),

  last_contact_on    date,        -- 연락 기록이 들어오면 저절로 바뀐다
  failed_contacts    integer NOT NULL DEFAULT 0 CHECK (failed_contacts >= 0),  -- 이어서 답이 없던 횟수
  next_action        text CHECK (next_action IS NULL OR length(next_action) <= 300),
  next_due           date,
  check_every_months integer CHECK (check_every_months IS NULL OR check_every_months BETWEEN 1 AND 24),
  paused_reason      text CHECK (paused_reason IS NULL OR length(paused_reason) <= 300),
  note               text CHECK (note IS NULL OR length(note) <= 2000),
  created_at         timestamptz NOT NULL DEFAULT now(),
  updated_at         timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS hg_church_relation_due_idx ON public.hg_church_relation (next_due) WHERE next_due IS NOT NULL;
CREATE INDEX IF NOT EXISTS hg_church_relation_kind_idx ON public.hg_church_relation (relation, stage);

-- 2. 연락 기록
CREATE TABLE IF NOT EXISTS public.hg_church_contact (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  relation_id  uuid NOT NULL REFERENCES public.hg_church_relation(id) ON DELETE CASCADE,
  happened_on  date NOT NULL,
  channel      text NOT NULL CHECK (channel IN ('email','phone','kakao','visit','other')),
  direction    text NOT NULL DEFAULT 'out' CHECK (direction IN ('out','in')),
  result       text NOT NULL DEFAULT 'info' CHECK (result IN ('no_answer','answered','info')),
  summary      text NOT NULL CHECK (length(btrim(summary)) BETWEEN 1 AND 1000),
  created_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS hg_church_contact_rel_idx ON public.hg_church_contact (relation_id, happened_on DESC);

-- 3. 확인 — 항목마다 확인함 / 미확인 / 서로 다름, 근거와 날짜
CREATE TABLE IF NOT EXISTS public.hg_church_check (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  relation_id  uuid NOT NULL REFERENCES public.hg_church_relation(id) ON DELETE CASCADE,
  item         text NOT NULL CHECK (item IN ('name','address','phone','email','website','service_time',
                 'denomination','pastor','welcome_contact','partner_wish','city_page')),
  state        text NOT NULL CHECK (state IN ('confirmed','unconfirmed','mismatch')),
  source       text CHECK (source IS NULL OR length(source) <= 500),
  checked_on   date,
  checked_by   text CHECK (checked_by IS NULL OR length(checked_by) <= 40),
  note         text CHECK (note IS NULL OR length(note) <= 500),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  UNIQUE (relation_id, item),
  -- 근거 없이 「확인함」이라고 적을 수 없다
  CONSTRAINT hg_church_check_evidence CHECK (
    state = 'unconfirmed' OR (source IS NOT NULL AND btrim(source) <> '' AND checked_on IS NOT NULL))
);

-- 4. 변경 이력 — 덧붙이기만 된다
CREATE TABLE IF NOT EXISTS public.hg_church_history (
  id           bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  at           timestamptz NOT NULL DEFAULT now(),
  relation_id  uuid,              -- 일부러 외래키를 걸지 않는다. 관계가 지워져도 이력은 남는다
  church_name  text,
  what         text NOT NULL,     -- relation · contact · check
  op           text NOT NULL CHECK (op IN ('insert','update','delete')),
  changes      jsonb NOT NULL     -- {"칸": [전, 후]}
);
CREATE INDEX IF NOT EXISTS hg_church_history_rel_idx ON public.hg_church_history (relation_id, id DESC);

-- 5. 저절로 되는 일
CREATE OR REPLACE FUNCTION public.hg_church_touch() RETURNS trigger
LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END $$;

-- 연락을 적으면 마지막 연락일과 무응답 횟수를 기록 전체에서 다시 센다.
-- 지난 연락을 나중에 적거나 지워도 값이 맞는다.
CREATE OR REPLACE FUNCTION public.hg_church_contact_sync() RETURNS trigger
LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE rid uuid := CASE WHEN TG_OP = 'DELETE' THEN OLD.relation_id ELSE NEW.relation_id END;
        last_ok record;
BEGIN
  SELECT happened_on, created_at INTO last_ok FROM public.hg_church_contact
   WHERE relation_id = rid AND (result = 'answered' OR direction = 'in')
   ORDER BY happened_on DESC, created_at DESC LIMIT 1;
  UPDATE public.hg_church_relation r SET
    last_contact_on = (SELECT max(happened_on) FROM public.hg_church_contact WHERE relation_id = rid),
    failed_contacts = (SELECT count(*) FROM public.hg_church_contact c
                        WHERE c.relation_id = rid AND c.result = 'no_answer' AND c.direction = 'out'
                          AND (last_ok.happened_on IS NULL
                               OR (c.happened_on, c.created_at) > (last_ok.happened_on, last_ok.created_at)))
   WHERE r.id = rid;
  RETURN NULL;
END $$;

CREATE OR REPLACE FUNCTION public.hg_church_history_write() RETURNS trigger
LANGUAGE plpgsql SET search_path = '' AS $$
DECLARE o jsonb := CASE WHEN TG_OP = 'INSERT' THEN '{}'::jsonb ELSE to_jsonb(OLD) END;
        n jsonb := CASE WHEN TG_OP = 'DELETE' THEN '{}'::jsonb ELSE to_jsonb(NEW) END;
        d jsonb; rid uuid; nm text;
BEGIN
  SELECT jsonb_object_agg(k, jsonb_build_array(o->k, n->k)) INTO d
    FROM (SELECT jsonb_object_keys(o || n) AS k) keys
   WHERE (o->k) IS DISTINCT FROM (n->k)
     AND k NOT IN ('id','relation_id','created_at','updated_at')
     AND NOT (TG_OP = 'INSERT' AND n->k = 'null'::jsonb)
     AND NOT (TG_OP = 'DELETE' AND o->k = 'null'::jsonb);
  IF d IS NULL THEN RETURN NULL; END IF;
  IF TG_ARGV[0] = 'relation' THEN
    rid := COALESCE(n->>'id', o->>'id')::uuid;  nm := COALESCE(n->>'church_name', o->>'church_name');
  ELSE
    rid := COALESCE(n->>'relation_id', o->>'relation_id')::uuid;
    SELECT church_name INTO nm FROM public.hg_church_relation WHERE id = rid;
    -- 어느 항목의 확인이 바뀌었는지는 값이 그대로여도 남긴다
    IF TG_ARGV[0] = 'check' THEN d := d || jsonb_build_object('item', jsonb_build_array(o->'item', n->'item')); END IF;
  END IF;
  INSERT INTO public.hg_church_history (relation_id, church_name, what, op, changes)
  VALUES (rid, nm, TG_ARGV[0], lower(TG_OP), d);
  RETURN NULL;
END $$;

CREATE OR REPLACE FUNCTION public.hg_church_history_lock() RETURNS trigger
LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN RAISE EXCEPTION '변경 이력은 고치거나 지울 수 없습니다'; END $$;

DROP TRIGGER IF EXISTS hg_church_relation_touch ON public.hg_church_relation;
CREATE TRIGGER hg_church_relation_touch BEFORE UPDATE ON public.hg_church_relation
  FOR EACH ROW EXECUTE FUNCTION public.hg_church_touch();
DROP TRIGGER IF EXISTS hg_church_check_touch ON public.hg_church_check;
CREATE TRIGGER hg_church_check_touch BEFORE UPDATE ON public.hg_church_check
  FOR EACH ROW EXECUTE FUNCTION public.hg_church_touch();
DROP TRIGGER IF EXISTS hg_church_contact_sync ON public.hg_church_contact;
CREATE TRIGGER hg_church_contact_sync AFTER INSERT OR UPDATE OR DELETE ON public.hg_church_contact
  FOR EACH ROW EXECUTE FUNCTION public.hg_church_contact_sync();

DROP TRIGGER IF EXISTS hg_church_relation_history ON public.hg_church_relation;
CREATE TRIGGER hg_church_relation_history AFTER INSERT OR UPDATE OR DELETE ON public.hg_church_relation
  FOR EACH ROW EXECUTE FUNCTION public.hg_church_history_write('relation');
DROP TRIGGER IF EXISTS hg_church_contact_history ON public.hg_church_contact;
CREATE TRIGGER hg_church_contact_history AFTER INSERT OR UPDATE OR DELETE ON public.hg_church_contact
  FOR EACH ROW EXECUTE FUNCTION public.hg_church_history_write('contact');
DROP TRIGGER IF EXISTS hg_church_check_history ON public.hg_church_check;
CREATE TRIGGER hg_church_check_history AFTER INSERT OR UPDATE OR DELETE ON public.hg_church_check
  FOR EACH ROW EXECUTE FUNCTION public.hg_church_history_write('check');
DROP TRIGGER IF EXISTS hg_church_history_lock ON public.hg_church_history;
CREATE TRIGGER hg_church_history_lock BEFORE UPDATE OR DELETE ON public.hg_church_history
  FOR EACH ROW EXECUTE FUNCTION public.hg_church_history_lock();

-- 6. 잠금 — 정책 0개
ALTER TABLE public.hg_church_relation ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hg_church_contact  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hg_church_check    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hg_church_history  ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hg_church_relation FORCE ROW LEVEL SECURITY;
ALTER TABLE public.hg_church_contact  FORCE ROW LEVEL SECURITY;
ALTER TABLE public.hg_church_check    FORCE ROW LEVEL SECURITY;
ALTER TABLE public.hg_church_history  FORCE ROW LEVEL SECURITY;
REVOKE ALL ON public.hg_church_relation, public.hg_church_contact, public.hg_church_check, public.hg_church_history
  FROM PUBLIC, anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.hg_church_relation, public.hg_church_contact, public.hg_church_check TO service_role;
REVOKE UPDATE, DELETE, TRUNCATE ON public.hg_church_history FROM service_role;
GRANT SELECT, INSERT ON public.hg_church_history TO service_role;
REVOKE ALL ON FUNCTION public.hg_church_touch(), public.hg_church_contact_sync(),
  public.hg_church_history_write(), public.hg_church_history_lock() FROM PUBLIC, anon, authenticated;

COMMIT;

-- 확인 (실행한 뒤 눈으로 본다)
-- ① 표 넷이 모두 true, true
--    SELECT relname, relrowsecurity, relforcerowsecurity FROM pg_class
--     WHERE relname LIKE 'hg\_church\_%' AND relkind = 'r' ORDER BY 1;
-- ② 0행이어야 한다
--    SELECT tablename, policyname FROM pg_policies WHERE tablename LIKE 'hg\_church\_%';
-- ③ 0행이어야 한다
--    SELECT grantee, table_name, privilege_type FROM information_schema.role_table_grants
--     WHERE table_name LIKE 'hg\_church\_%' AND grantee IN ('anon','authenticated','PUBLIC');

-- 되돌리기 (적어 둔 관계 기록이 모두 사라진다. 먼저 내려받아 둘 것)
-- DROP TABLE IF EXISTS public.hg_church_check, public.hg_church_contact, public.hg_church_history, public.hg_church_relation;
-- DROP FUNCTION IF EXISTS public.hg_church_touch(), public.hg_church_contact_sync(),
--   public.hg_church_history_write(), public.hg_church_history_lock();
