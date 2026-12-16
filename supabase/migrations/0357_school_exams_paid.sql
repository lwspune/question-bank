-- 0357_school_exams_paid.sql -- every Indian exam takes a pass again.
--
-- Why (owner, 2026-12-16): "lets not keep any exam free". The 22 Indian
-- exams made free by 0210 and the rows after it (Class 9-10 boards, the
-- military-school entrances, SPI, Homi Bhabha, MH Scholarship) go back to
-- the www pass ('mocks', which the Practice and Premium Passes cover). In the
-- 30 days before, 113 students sat a mock on them, 111 used nothing else, and
-- 1 of the 167 who ever had bought a pass. ENEM stays free: the intl site
-- sells no pass for it, so its limits would offer nothing to buy.
--
-- Fresh start (owner): exams.paid_since is when an exam turned paid. A mock,
-- chapter test or save made on it before then was free and is not counted,
-- so every student still gets their free mock, chapter tests and saves
-- there. NULL = always paid, as for every other exam. The day limits
-- (answers, drill, practice tests) start each day anyway.
--
-- Apply AFTER the app that stops calling these exams free is deployed: the
-- other order shows "free" pages that the database refuses.
--
-- Undo an exam: set its pass_scope back to 'free' (paid_since can stay).

alter table public.exams add column if not exists paid_since timestamptz;

comment on column public.exams.paid_since is
  'When this exam turned paid (0357). Mocks, chapter tests and saves on it before then are not counted against the free limits. NULL = always paid.';

update public.exams
set pass_scope = 'mocks', paid_since = now()
where pass_scope = 'free'
  and name in (
    'CBSE Class 10',
    'ICSE Class 10',
    'Maharashtra State Board Class 9',
    'Maharashtra State Board Class 10',
    'SPI',
    'Foundation Course',
    'UP Board Class 10',
    'Bihar Board Class 10',
    'Rajasthan Board Class 10',
    'MP Board Class 10',
    'Karnataka SSLC',
    'AISSEE Class 6',
    'AISSEE Class 9',
    'RMS CET Class 6',
    'RMS CET Class 9',
    'RIMC',
    'Homi Bhabha Class 6',
    'Homi Bhabha Class 9',
    'MH Scholarship Class 4',
    'MH Scholarship Class 5',
    'MH Scholarship Class 7',
    'MH Scholarship Class 8'
  );

-- ── the free tests: one first started before its exam's paid_since is not
--    counted (the body as it stood, plus that one line) ─────────────────
create or replace function private.free_tests_used(uid uuid, since timestamptz, p_scope text)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::integer
  from (
    select a.mock_id, min(a.started_at) as first_start
    from public.mock_attempts a
    join public.mock_tests t on t.id = a.mock_id
    join public.exams x on x.id = t.exam_id
    where a.user_id = uid
      and t.scope = p_scope
      and private.exam_pass_scope(t.exam_id) <> 'free'
      and not (p_scope = 'full' and x.free_mocks_marked)
    group by a.mock_id, x.paid_since
    having min(a.started_at) >= since
       and (x.paid_since is null or min(a.started_at) >= x.paid_since)
  ) firsts
  where not exists (
    select 1 from public.mock_invite_joins j
    where j.mock_id = firsts.mock_id
      and j.friend_id = uid
      and j.joined_at <= firsts.first_start
  )
  and not exists (
    select 1 from public.study_path_test_grants g
    where g.mock_id = firsts.mock_id
      and g.user_id = uid
      and g.granted_at <= firsts.first_start
  );
$$;

-- ── saves: one made before its exam's paid_since is not counted ────────
create or replace function private.paid_saves(uid uuid)
returns integer
language sql
stable
security definer
set search_path = ''
as $$
  select count(*)::integer
  from public.question_bookmarks b
  join public.questions q on q.id = b.question_id
  join public.exams x on x.id = q.exam_id
  where b.user_id = uid
    and private.exam_pass_scope(q.exam_id) <> 'free'
    and (x.paid_since is null or b.created_at >= x.paid_since);
$$;
