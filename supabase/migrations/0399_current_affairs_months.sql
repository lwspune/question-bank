-- 0399_current_affairs_months.sql -- current affairs by month, and a student's scores in its tests.
--
-- Why: current affairs is 13 to 19 of the 100 marks in every MPSC Group B and C Prelims since 2018
-- and a fixed part of SSC, RRB, CDS, NDA, UPSC and other papers, and the site taught none of it
-- (owner, 2026-12-30). Facts are added every week, so they live in the database: an update is one
-- `npm run ca:publish`, not a deploy.
--
-- current_affairs_months: one row per month, holding the WHOLE month (facts and test questions, in
-- English and Marathi) as src/lib/currentAffairs/month.ts reads it. One row, not one per fact: a
-- page always shows a whole month, and one write makes an update appear all at once. `summary` holds
-- the counts the lists need, so a list never reads every month's text. The source is in git
-- (content/current-affairs/), so there is no version history here.
--
-- current_affairs_scores: the latest score of each test a signed-in student took. The student marks
-- nothing else with it, so the score may come from their own browser, as a notes checkpoint's does.

create table public.current_affairs_months (
  month text primary key constraint current_affairs_months_month check (month ~ '^20[0-9]{2}-(0[1-9]|1[0-2])$'),
  status text not null constraint current_affairs_months_status check (status in ('running', 'complete')),
  updated_on date not null,
  summary jsonb not null constraint current_affairs_months_summary check (coalesce(jsonb_typeof(summary) = 'object' and jsonb_typeof(summary -> 'facts') = 'number', false)),
  content jsonb not null,
  published_at timestamptz not null default now(),
  -- coalesce: a missing key makes jsonb_typeof NULL, and a CHECK that is NULL passes.
  constraint current_affairs_months_is_month check (coalesce(
    content ->> 'month' = month and content ->> 'status' = status
    and jsonb_typeof(content -> 'facts') = 'array' and jsonb_array_length(content -> 'facts') > 0
    and jsonb_typeof(content -> 'questions') = 'array', false)),
  constraint current_affairs_months_size check (octet_length(content::text) <= 1048576)
);

comment on table public.current_affairs_months is
  'A month of current affairs, whole. Written only by npm run ca:publish from content/current-affairs/.';

alter table public.current_affairs_months enable row level security;
create policy current_affairs_months_read on public.current_affairs_months for select to anon, authenticated using (true);
revoke all on public.current_affairs_months from anon, authenticated;
grant select on public.current_affairs_months to anon, authenticated;

create table public.current_affairs_scores (
  user_id uuid not null references auth.users (id) on delete cascade,
  -- '2026-10' a month's test, '2027-01:w2' a week's quiz, 'mix:mpsc' an exam's mixed test.
  test_key text not null constraint current_affairs_scores_key check (test_key ~ '^(20[0-9]{2}-(0[1-9]|1[0-2])(:w[1-6])?|mix:[a-z]{2,12})$'),
  score smallint not null,
  total smallint not null constraint current_affairs_scores_total check (total between 1 and 100),
  taken_at timestamptz not null default now(),
  primary key (user_id, test_key),
  constraint current_affairs_scores_range check (score between 0 and total)
);

comment on table public.current_affairs_scores is 'The latest score of each current affairs test a student took.';

alter table public.current_affairs_scores enable row level security;
create policy current_affairs_scores_read_own on public.current_affairs_scores for select to authenticated using (user_id = (select auth.uid()));
create policy current_affairs_scores_insert_own on public.current_affairs_scores for insert to authenticated with check (user_id = (select auth.uid()));
create policy current_affairs_scores_update_own on public.current_affairs_scores for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
revoke all on public.current_affairs_scores from anon, authenticated;
grant select, insert, update on public.current_affairs_scores to authenticated;
