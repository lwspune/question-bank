-- 0299_browse_paper_daily_limit.sql — papers built on /browse count toward the
-- daily paper limit.
--
-- WHY (owner, 2026-11-28). The daily limit (0137, board papers since 0146)
-- counted only WHOLE past papers. A paper built on /browse, from filters or
-- from picked questions, had no daily limit at all: only 200 questions a file
-- and 200 requests an hour. A Premium Pass holder downloaded 842 questions of
-- one subject in two hours the evening they paid. In the 30 days before, 3
-- pass-holder days went past 5 /browse papers (17 downloads of 95). The owner
-- chose one limit for all three kinds: 5 papers a day, whichever page builds
-- them.
--
-- WHAT IS ONE PAPER. Its set of questions: `set_id` is sha256 of the sorted,
-- distinct question ids (lib/export/browsePaperLimit). The answer key of the
-- same set, the same set again, or the same questions in another order or
-- language cost nothing. A different set is a new paper.
--
-- WHO. Every account downloading a question paper or answer key from /browse,
-- staff included (the same rule as past papers, 0137). The staff paper builder
-- (/dashboard/papers) is left out by the route, only for staff. Slides and the
-- tags sheet are staff tools and are not claimed here.
--
-- WHERE. Same order as 0137: the route checks early, builds the file, then
-- claims a row here and serves the file only if the claim wins. The real limit
-- is this trigger, which takes the SAME advisory lock key as the past-paper and
-- board-paper triggers, so one queue per user and day covers all three tables.
-- papers_downloaded_today now counts this table too, so the two existing
-- triggers see /browse papers without being redefined.

create table public.browse_paper_downloads (
  user_id    uuid not null references auth.users(id) on delete cascade,
  set_id     text not null check (set_id ~ '^[0-9a-f]{64}$'),
  ist_day    date not null default ((now() at time zone 'Asia/Kolkata')::date),
  created_at timestamptz not null default now(),
  primary key (user_id, ist_day, set_id)
);

comment on table public.browse_paper_downloads is
  'One row per account, IST day and /browse paper (set of questions) downloaded (migration 0299). Counts toward the same daily limit as mock_paper_downloads (0137) and board_paper_downloads (0146). Written only by the download route (service role).';

alter table public.browse_paper_downloads enable row level security;

-- Read own rows only; no write policy, so a student cannot reset the count.
-- (select auth.uid()): read once per query, not per row (0218).
create policy browse_paper_downloads_select_own
  on public.browse_paper_downloads
  for select
  to authenticated
  using (user_id = (select auth.uid()));

create or replace function private.papers_downloaded_today(p_user uuid, p_day date)
returns bigint
language sql
stable
set search_path = ''
as $$
  select (select count(*) from public.mock_paper_downloads d where d.user_id = p_user and d.ist_day = p_day)
       + (select count(*) from public.board_paper_downloads d where d.user_id = p_user and d.ist_day = p_day)
       + (select count(*) from public.browse_paper_downloads d where d.user_id = p_user and d.ist_day = p_day);
$$;

create or replace function private.enforce_browse_paper_daily_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  lim integer;
begin
  select s.mock_papers_per_day into lim from public.paywall_settings s;
  if lim is null then
    return new;
  end if;
  -- The SAME lock key as past and board papers: one count, one queue per user and day.
  perform pg_advisory_xact_lock(
    hashtextextended('mock_paper_day:' || new.user_id::text || ':' || new.ist_day::text, 0)
  );
  -- The same set again that day (its answer key): the route's
  -- upsert(ignoreDuplicates) still fires this BEFORE INSERT trigger, and
  -- refusing it would block the key of the day's last paper.
  if exists (
    select 1 from public.browse_paper_downloads d
    where d.user_id = new.user_id and d.ist_day = new.ist_day and d.set_id = new.set_id
  ) then
    return new;
  end if;
  if private.papers_downloaded_today(new.user_id, new.ist_day) >= lim then
    raise exception 'You have downloaded % papers today.', lim
      using errcode = 'PT429', hint = 'MOCK_PAPER_DAILY_LIMIT';
  end if;
  return new;
end;
$$;

create trigger browse_paper_downloads_daily_limit
  before insert on public.browse_paper_downloads
  for each row execute function private.enforce_browse_paper_daily_limit();

comment on column public.paywall_settings.mock_papers_per_day is
  'Different papers any account may download per IST day: whole past papers, board papers and papers built on /browse (answer keys and repeats free). Enforced by triggers on mock_paper_downloads, board_paper_downloads and browse_paper_downloads. NULL = off.';
