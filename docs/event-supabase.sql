-- ============================================================
-- 공구 구매인증 이벤트 — Supabase 설정
-- Supabase > SQL Editor 에서 전체 실행
-- ============================================================

-- 1. 테이블 생성
CREATE TABLE IF NOT EXISTS event_entries (
  id               UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name             TEXT,                          -- PII 파기 후 NULL
  phone            TEXT,                          -- PII 파기 후 NULL
  order_number     TEXT,                          -- PII 파기 후 NULL
  kakao_code       TEXT        NOT NULL,
  agreed_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  is_winner        BOOLEAN     NOT NULL DEFAULT false,
  prize_paid       BOOLEAN     NOT NULL DEFAULT false,
  prize_description TEXT,                         -- e.g. "네이버페이 5,000원"
  masked_name      TEXT,                          -- 지급 완료 시 생성: "김**"
  pii_deleted      BOOLEAN     NOT NULL DEFAULT false
);

-- 2. order_number 중복 방지 (NULL 값은 제외)
CREATE UNIQUE INDEX IF NOT EXISTS event_entries_order_number_key
  ON event_entries(order_number)
  WHERE order_number IS NOT NULL;

-- 3. RLS 활성화
ALTER TABLE event_entries ENABLE ROW LEVEL SECURITY;

-- 4. anon은 INSERT만 허용 (SELECT/UPDATE/DELETE 완전 차단)
DROP POLICY IF EXISTS "anon_insert_only" ON event_entries;
CREATE POLICY "anon_insert_only" ON event_entries
  FOR INSERT TO anon
  WITH CHECK (true);

-- 5. 공개용 통계 RPC (security definer → RLS 우회, 개인정보 미노출)
CREATE OR REPLACE FUNCTION get_event_public_stats()
RETURNS JSON
LANGUAGE SQL
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT JSON_BUILD_OBJECT(
    'total_entries', (
      SELECT COUNT(*)::INT FROM event_entries
    ),
    'paid_winners', (
      SELECT COALESCE(
        JSON_AGG(
          JSON_BUILD_OBJECT(
            'masked_name',       masked_name,
            'prize_description', prize_description
          ) ORDER BY created_at DESC
        ),
        '[]'::JSON
      )
      FROM event_entries
      WHERE prize_paid = true
        AND masked_name IS NOT NULL
    )
  );
$$;

-- anon에게 RPC 실행 권한 부여
GRANT EXECUTE ON FUNCTION get_event_public_stats() TO anon;
