-- 0378_paper_limit_exempt.sql — named accounts with no daily paper limit.
--
-- WHY (owner, 2026-12-26). The daily limit (0137, 0146, 0299: 5 different
-- papers per account per IST day) covers institute staff too. One teacher used
-- all 5 on each of his first three days. The owner lifted it for that account
-- only; staff in general keep the limit.
--
-- HOW. A list of accounts, and one BEFORE INSERT trigger on the three download
-- tables that drops the row for a listed account (returns NULL). With no row,
-- the limit triggers never run and the route's early check
-- (readTodaysMockPapers) counts nothing, so no app code changes. Triggers of
-- one kind fire in NAME order and a NULL stops the rest, hence the `a_` name:
-- it must sort before the *_daily_limit triggers.
--
-- What is lost: a listed account's downloads are not in these three tables.
-- export_events still records every one. The 200 questions a file and the
-- hourly request limit are the route's and still apply.
--
-- To add or remove an account: insert or delete its row (service role).

create table public.paper_limit_exempt (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  note       text,
  created_at timestamptz not null default now()
);

comment on table public.paper_limit_exempt is
  'Accounts with no daily paper download limit (migration 0378). Service role only: RLS is on with no policies.';

alter table public.paper_limit_exempt enable row level security;
revoke all on public.paper_limit_exempt from anon, authenticated;

create function private.skip_paper_limit_if_exempt()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if exists (select 1 from public.paper_limit_exempt e where e.user_id = new.user_id) then
    return null;
  end if;
  return new;
end;
$$;

create trigger a_paper_limit_exempt before insert on public.mock_paper_downloads
  for each row execute function private.skip_paper_limit_if_exempt();
create trigger a_paper_limit_exempt before insert on public.board_paper_downloads
  for each row execute function private.skip_paper_limit_if_exempt();
create trigger a_paper_limit_exempt before insert on public.browse_paper_downloads
  for each row execute function private.skip_paper_limit_if_exempt();
