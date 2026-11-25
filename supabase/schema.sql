-- =========================================================================
-- SUPABASE SCHEMA CHO FLASHCARDS & LỊCH HỌC IELTS
-- Chạy 1 lần duy nhất trong: Supabase Dashboard → SQL Editor → New query → Run
-- =========================================================================

-- 1. Bảng lưu dữ liệu đồng bộ theo từng người dùng và phân mục
--    namespace: 'flashcards' | 'plan' | 'settings'
create table if not exists public.user_sync (
  user_id uuid not null references auth.users(id) on delete cascade,
  namespace text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at bigint not null default 0,
  primary key (user_id, namespace)
);

-- 2. Cấp quyền bảng cho tài khoản đã đăng nhập (Supabase mới không tự grant)
--    và bật bảo mật mức dòng (Row Level Security): chỉ chủ tài khoản mới đọc/ghi được.
grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.user_sync to authenticated;

alter table public.user_sync enable row level security;

drop policy if exists "Users manage own sync rows" on public.user_sync;
create policy "Users manage own sync rows"
  on public.user_sync
  for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 3. Bật đồng bộ thời gian thực (Realtime) giữa Điện thoại ⇄ Máy tính
do $$
begin
  if not exists (
    select 1
    from pg_publication_tables
    where pubname = 'supabase_realtime'
      and schemaname = 'public'
      and tablename = 'user_sync'
  ) then
    alter publication supabase_realtime add table public.user_sync;
  end if;
end $$;
