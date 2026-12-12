-- Supabase SQL Editor에서 실행
-- event_entries 테이블에 instagram_handle 컬럼 추가
alter table event_entries
  add column if not exists instagram_handle text,
  alter column name drop not null,
  alter column phone drop not null;
