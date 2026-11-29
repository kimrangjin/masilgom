-- ============================================================
-- 마실곰 홈페이지 Supabase 설정
-- Supabase > SQL Editor > New Query 에서 실행하세요
-- ============================================================

-- 1. 상품 테이블
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  status TEXT NOT NULL DEFAULT '수요 조사 중',
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. 투표 테이블 (product_id + voter_id 조합은 고유해야 함)
CREATE TABLE IF NOT EXISTS votes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE NOT NULL,
  voter_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(product_id, voter_id)
);

-- 3. Row Level Security 활성화
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE votes ENABLE ROW LEVEL SECURITY;

-- 4. 보안 정책: 누구나 상품 조회 가능
CREATE POLICY "Anyone can read products"
  ON products FOR SELECT USING (true);

-- 5. 보안 정책: 누구나 투표 등록 가능
CREATE POLICY "Anyone can insert votes"
  ON votes FOR INSERT WITH CHECK (true);

-- 6. 보안 정책: 누구나 투표 조회 가능 (투표 수 확인용)
CREATE POLICY "Anyone can read votes"
  ON votes FOR SELECT USING (true);

-- 7. 보안 정책: 누구나 투표 취소 가능 (API에서 voter_key로 본인 확인)
CREATE POLICY "Anyone can delete own votes"
  ON votes FOR DELETE USING (true);
