-- Run this once in the Supabase SQL Editor.
-- A teacher must have an existing Supabase Auth account.
-- Replace the UUID with the teacher's own Auth user ID from Authentication > Users.
create table if not exists public.teacher_access (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.teacher_access enable row level security;
revoke all on table public.teacher_access from anon;
grant select on table public.teacher_access to authenticated;
drop policy if exists teacher_can_read_own_access on public.teacher_access;
create policy teacher_can_read_own_access on public.teacher_access
  for select to authenticated using ((select auth.uid()) = user_id);

-- After creating the teacher's auth account, run separately, replacing the UUID:
-- insert into public.teacher_access (user_id)
-- values ('00000000-0000-0000-0000-000000000000')
-- on conflict (user_id) do nothing;
