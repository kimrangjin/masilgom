-- Supabase SQL Editor에서 실행
create table if not exists instagram_follows (
  id bigint generated always as identity primary key,
  instagram_handle text not null,
  created_at timestamptz default now()
);

-- 누구나 insert 가능 (로그인 불필요)
alter table instagram_follows enable row level security;

create policy "Anyone can insert"
  on instagram_follows for insert
  with check (true);

-- 관리자만 조회
create policy "Admin can select"
  on instagram_follows for select
  using (auth.role() = 'authenticated');
