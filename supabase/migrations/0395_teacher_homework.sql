-- 0395_teacher_homework.sql -- homework a teacher sets for a batch.
--
-- WHY (owner, 2026-12-29, "Yes end to end"). A teacher could only set a
-- published mock to a batch, and that mock used up the student's free tests.
-- Homework is any set of bank questions with a due date, answered online.
--
-- WHY IN mock_tests. The runner, saving, grading, review and progress pages
-- all read mock_tests + mock_attempts, as for a practice test (0156). Homework
-- is one more unlisted kind: status 'homework', scope 'homework', org_id set,
-- the three together or not at all. Every list reads status = 'published', so
-- a reader we missed simply does not see it. Rows are written by the server
-- only; mock_assignments (0115) says which batches have it and until when.
--
-- DRAFT / OPEN / CLOSED live on the assignment, not the homework, so two
-- batches given the same homework can close on different days. A student never
-- sees a draft, and can start only an open one. An assigned published mock has
-- the same column and is 'open' as before.
--
-- FREE FOR THE STUDENT (owner). Homework never touches a limit. A published
-- mock a teacher set starts past the limit too, and assigned_test_starts
-- remembers it, so removing the assignment later cannot charge the student for
-- it (the study_path_test_grants pattern, 0225). One started before it was set
-- still counts: the row's time is that later start.
--
-- ONE HAND-IN. The review shows the answers, so a second attempt at handed-in
-- homework is refused here, not only in the app.
--
-- A BRANCH IS NO LONGER NEEDED. A teacher in no branch could not make a batch
-- at all. They may now make one with no branch, which only they and the
-- institute's admins see (created_by, the rule reads already had). The staff
-- progress function gets the same rule: it left out a batch's own creator.
--
-- get_student_performance: the live body plus one line, leaving out written
-- homework questions, which carry no marks and would read as skipped.

-- ── mock_tests: the homework kind ──────────────────────────────────────────

alter table public.mock_tests
  add column org_id uuid references public.organizations(id) on delete cascade;

comment on column public.mock_tests.org_id is
  'The institute whose teacher set this homework (status and scope homework). NULL on every other test. 0395.';

alter table public.mock_tests
  drop constraint mock_tests_status_check,
  add constraint mock_tests_status_check
    check (status in ('draft', 'published', 'archived', 'personal', 'homework')),
  drop constraint mock_tests_scope_check,
  add constraint mock_tests_scope_check
    check (scope in ('full', 'sectional', 'custom', 'homework')),
  add constraint mock_tests_homework_shape
    check (
      (status = 'homework') = (org_id is not null)
      and (scope = 'homework') = (org_id is not null)
    );

create index mock_tests_org_idx on public.mock_tests (org_id) where org_id is not null;

-- ── mock_assignments: draft, open, closed ──────────────────────────────────

alter table public.mock_assignments
  add column state text not null default 'open'
    constraint mock_assignments_state_check check (state in ('draft', 'open', 'closed'));

create index mock_assignments_mock_idx on public.mock_assignments (mock_id);

-- ── published tests started because a teacher set them ─────────────────────

create table public.assigned_test_starts (
  user_id    uuid not null references auth.users(id) on delete cascade,
  mock_id    uuid not null references public.mock_tests(id) on delete cascade,
  started_at timestamptz not null default now(),
  primary key (user_id, mock_id)
);

create index assigned_test_starts_mock_idx on public.assigned_test_starts (mock_id);

-- No policies: only the trigger below writes it and only the limit reads it.
alter table public.assigned_test_starts enable row level security;

-- ── who may see and sit a test through a batch ─────────────────────────────

-- SECURITY DEFINER, because a policy on mock_tests that read mock_attempts, or
-- one on mock_attempts that read mock_tests, would recurse.
create or replace function private.test_set_for(p_mock uuid, p_uid uuid, p_open_only boolean)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.mock_assignments ma
    join public.batch_enrollments e on e.batch_id = ma.batch_id
    where ma.mock_id = p_mock
      and e.user_id = p_uid
      and case when p_open_only then ma.state = 'open' else ma.state <> 'draft' end
  );
$$;

-- A student it was set for or who has worked on it; the staff of its batches.
create or replace function private.can_see_homework(p_mock uuid)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select private.test_set_for(p_mock, auth.uid(), false)
    or exists (
      select 1 from public.mock_attempts a
      where a.mock_id = p_mock and a.user_id = auth.uid()
    )
    or exists (
      select 1
      from public.mock_assignments ma
      join public.batches b on b.id = ma.batch_id
      where ma.mock_id = p_mock
        and b.org_id = private.current_user_org_id()
        and (
          private.current_user_is_admin()
          or b.created_by = auth.uid()
          or b.branch_id = any (private.current_user_branch_ids())
        )
    );
$$;

revoke all on function private.test_set_for(uuid, uuid, boolean) from public, anon;
revoke all on function private.can_see_homework(uuid) from public, anon;
grant execute on function private.test_set_for(uuid, uuid, boolean) to authenticated, service_role;
grant execute on function private.can_see_homework(uuid) to authenticated, service_role;

create policy "mock_tests_select_homework" on public.mock_tests
  for select to authenticated
  using (status = 'homework' and private.can_see_homework(id));

alter policy mock_attempts_insert_own on public.mock_attempts
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.mock_tests m
      where m.id = mock_attempts.mock_id
        and (
          m.status = 'published'
          or (m.status = 'personal' and m.owner_id = (select auth.uid()))
          or (m.status = 'homework' and private.test_set_for(m.id, (select auth.uid()), true))
        )
    )
  );

-- A student never sees a draft.
alter policy mock_assignments_select_enrolled_or_staff on public.mock_assignments
  using (
    (
      state <> 'draft'
      and exists (
        select 1 from public.batch_enrollments e
        where e.batch_id = mock_assignments.batch_id
          and e.user_id = (select auth.uid())
      )
    )
    or (
      private.current_user_org_id() is not null
      and exists (
        select 1 from public.batches b
        where b.id = mock_assignments.batch_id
          and b.org_id = private.current_user_org_id()
          and (
            private.current_user_is_admin()
            or b.created_by = (select auth.uid())
            or b.branch_id = any (private.current_user_branch_ids())
          )
      )
    )
  );

-- ── a teacher's own batch, with no branch ──────────────────────────────────

alter policy batches_insert_scoped on public.batches
  with check (
    org_id = private.current_user_org_id()
    and private.current_user_can_edit_questions()
    and (
      private.current_user_is_admin()
      or branch_id = any (private.current_user_branch_ids())
      or (branch_id is null and created_by = (select auth.uid()))
    )
  );

alter policy batches_update_scoped on public.batches
  with check (
    org_id = private.current_user_org_id()
    and private.current_user_can_edit_questions()
    and (
      private.current_user_is_admin()
      or branch_id = any (private.current_user_branch_ids())
      or (branch_id is null and created_by = (select auth.uid()))
    )
  );

-- ── the free limit (the live bodies, plus the marked lines) ────────────────

CREATE OR REPLACE FUNCTION private.enforce_free_mock_limit()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO ''
AS $function$
declare
  test_scope  text;
  test_shared uuid;
  test_exam   uuid;
  paper_free  boolean;
  marked      boolean := false;
  lim         integer;
  since       timestamptz;
  unit        text;
begin
  select t.scope, t.shared_from, t.exam_id, t.is_free into test_scope, test_shared, test_exam, paper_free
  from public.mock_tests t where t.id = new.mock_id;
  -- 0395: homework is free, and handed in once.
  if test_scope = 'homework' then
    if exists (
      select 1 from public.mock_attempts a
      where a.user_id = new.user_id and a.mock_id = new.mock_id and a.status <> 'in_progress'
    ) then
      raise exception 'You have already handed in this homework.'
        using errcode = 'PT409', hint = 'HOMEWORK_HANDED_IN';
    end if;
    return new;
  end if;
  if test_scope = 'custom' then
    if test_shared is not null then
      return new;
    end if;
    select s.free_practice_tests_per_day into lim from public.paywall_settings s;
  else
    if exists (
      select 1 from public.mock_invite_joins j
      where j.mock_id = new.mock_id and j.friend_id = new.user_id
    ) then
      return new;
    end if;
    -- 0225: the student's board path served this test.
    if exists (
      select 1 from public.study_path_test_grants g
      where g.mock_id = new.mock_id and g.user_id = new.user_id
    ) then
      return new;
    end if;
    -- 0395: a teacher set this test for the student's batch.
    if private.test_set_for(new.mock_id, new.user_id, true) then
      insert into public.assigned_test_starts (user_id, mock_id, started_at)
      values (new.user_id, new.mock_id, least(new.started_at, now()))
      on conflict do nothing;
      return new;
    end if;
    if test_scope = 'sectional' then
      select s.free_chapter_test_limit, s.chapter_tests_counts_from into lim, since
      from public.paywall_settings s;
      unit := 'chapter tests';
    else
      test_scope := 'full';
      select s.free_mock_limit, s.counts_from into lim, since
      from public.paywall_settings s;
      unit := 'mock tests';
      select coalesce(x.free_mocks_marked, false) into marked from public.exams x where x.id = test_exam;
    end if;
  end if;
  if lim is null then
    return new;
  end if;
  if private.user_has_pass(new.user_id, private.exam_pass_scope(test_exam)) then
    return new;
  end if;
  if exists (
    select 1 from public.mock_attempts a
    where a.user_id = new.user_id and a.mock_id = new.mock_id
  ) then
    return new;
  end if;
  -- 0256: on a marked-papers exam a marked paper is free, any other needs the pass.
  if marked then
    if paper_free then
      return new;
    end if;
    raise exception 'This paper needs a pass.'
      using errcode = 'PT402', hint = 'FREE_MOCK_LIMIT';
  end if;
  perform pg_advisory_xact_lock(hashtextextended('free_mock_limit:' || new.user_id::text, 0));
  if test_scope = 'custom' then
    if private.practice_tests_started_today(new.user_id) >= lim then
      raise exception 'You have used your free practice test for today.'
        using errcode = 'PT402', hint = 'FREE_PRACTICE_LIMIT';
    end if;
    return new;
  end if;
  if private.free_tests_used(new.user_id, since, test_scope) >= lim then
    raise exception 'You have used your % free %.', lim, unit
      using errcode = 'PT402', hint = 'FREE_MOCK_LIMIT';
  end if;
  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION private.free_tests_used(uid uuid, since timestamp with time zone, p_scope text)
 RETURNS integer
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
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
  )
  and not exists (
    select 1 from public.assigned_test_starts s
    where s.mock_id = firsts.mock_id
      and s.user_id = uid
      and s.started_at <= firsts.first_start
  );
$function$;

-- ── staff progress: a batch's creator too; no written homework ─────────────

CREATE OR REPLACE FUNCTION public.get_student_performance_for_staff(p_user_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'private', 'pg_temp'
AS $function$
DECLARE
  v_allowed boolean := false;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'not authenticated' USING ERRCODE = '42501';
  END IF;

  IF private.current_user_is_superadmin() THEN
    v_allowed := true;
  ELSIF private.current_user_org_id() IS NOT NULL THEN
    SELECT EXISTS (
      SELECT 1
      FROM public.batch_enrollments be
      JOIN public.batches b ON b.id = be.batch_id
      WHERE be.user_id = p_user_id
        AND b.org_id = private.current_user_org_id()
        AND (
          private.current_user_is_admin()
          OR b.created_by = auth.uid()
          OR (b.branch_id IS NOT NULL AND b.branch_id = ANY (private.current_user_branch_ids()))
        )
    ) INTO v_allowed;
  END IF;

  IF NOT v_allowed THEN
    RAISE EXCEPTION 'not authorized to read this student' USING ERRCODE = '42501';
  END IF;

  RETURN public.get_student_performance(p_user_id);
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_student_performance(p_user_id uuid)
 RETURNS jsonb
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO ''
AS $function$
  WITH att AS (
    SELECT a.id, a.mock_id, a.started_at, a.submitted_at, a.status,
           a.score, a.max_score
    FROM public.mock_attempts a
    WHERE a.user_id = p_user_id
  ),
  graded AS (
    SELECT * FROM att WHERE status IN ('submitted', 'expired') AND score IS NOT NULL
  ),
  snap AS (
    SELECT g.id AS attempt_id,
           (e.value ->> 'position')::int      AS position,
           (e.value ->> 'questionId')::uuid   AS question_id,
           e.value ->> 'sectionKey'           AS section_key,
           coalesce((e.value ->> 'grace')::boolean, false) AS grace,
           (e.value ->> 'marks')::numeric     AS marks,
           (e.value ->> 'negMarks')::numeric  AS neg_marks
    FROM graded g
    JOIN public.mock_tests m ON m.id = g.mock_id
    CROSS JOIN LATERAL jsonb_array_elements(m.questions) e
    WHERE NOT coalesce((e.value ->> 'written')::boolean, false)
  ),
  keyed AS (
    SELECT s.attempt_id, s.position, s.question_id, s.section_key, s.grace,
           s.marks, s.neg_marks,
           q.subject_id, q.chapter_id, q.subtopic_id,
           q.difficulty::text AS difficulty,
           q.question_format::text AS fmt,
           q.numeric_answer,
           (SELECT o.label FROM public.options o
             WHERE o.question_id = q.id AND o.is_correct LIMIT 1) AS key_label
    FROM snap s
    JOIN public.questions q ON q.id = s.question_id
  ),
  subj AS (
    SELECT x.subject_id AS id, s.name,
           (dense_rank() OVER (ORDER BY s.name))::int - 1 AS idx
    FROM (SELECT DISTINCT subject_id FROM keyed) x
    JOIN public.subjects s ON s.id = x.subject_id
  ),
  chap AS (
    SELECT x.chapter_id AS id, c.name,
           (dense_rank() OVER (ORDER BY c.name))::int - 1 AS idx
    FROM (SELECT DISTINCT chapter_id FROM keyed) x
    JOIN public.chapters c ON c.id = x.chapter_id
  ),
  subt AS (
    SELECT x.subtopic_id AS id, t.name,
           (dense_rank() OVER (ORDER BY t.name))::int - 1 AS idx
    FROM (SELECT DISTINCT subtopic_id FROM keyed) x
    JOIN public.subtopics t ON t.id = x.subtopic_id
  ),
  wt AS (
    SELECT e.name AS exam, s.name AS subject, c.name AS chapter,
           -- LEFT JOIN + coalesce, not an inner join. Today zero of 34,676
           -- PUBLIC PYQs carry a null subtopic, so this changes nothing; if one
           -- ever does, an inner join would drop its marks out of the pool
           -- SILENTLY and every other subtopic's share would quietly inflate.
           coalesce(t.name, '(unclassified)') AS subtopic,
           count(*)::int AS q
    FROM public.questions qq
    JOIN public.exams e    ON e.id = qq.exam_id
    JOIN public.subjects s ON s.id = qq.subject_id
    JOIN public.chapters c ON c.id = qq.chapter_id
    LEFT JOIN public.subtopics t ON t.id = qq.subtopic_id
    WHERE qq.question_kind = 'pyq'
      AND qq.visibility = 'PUBLIC'
      AND qq.subject_id IN (SELECT DISTINCT subject_id FROM keyed)
    GROUP BY 1, 2, 3, 4
  )
  SELECT jsonb_build_object(
    'userId', p_user_id,
    'attempts', coalesce((
      SELECT jsonb_agg(jsonb_build_object(
        'attemptId',      a.id,
        'mockSlug',       m.slug,
        'mockTitle',      m.title,
        'examName',       e.name,
        'paperCode',      m.paper_code,
        'pyqYear',        m.pyq_year,
        'source',         m.source,
        'scope',          m.scope,
        'sections',       m.sections,
        'totalQuestions', m.total_questions,
        'totalMarks',     m.total_marks,
        'durationSecs',   m.duration_secs,
        'status',         a.status,
        'startedAt',      a.started_at,
        'submittedAt',    a.submitted_at,
        'score',          a.score,
        'maxScore',       a.max_score
      ) ORDER BY a.started_at)
      FROM att a
      JOIN public.mock_tests m ON m.id = a.mock_id
      JOIN public.exams e ON e.id = m.exam_id
    ), '[]'::jsonb),
    'dims', jsonb_build_object(
      'subjects',  coalesce((SELECT jsonb_agg(s.name ORDER BY s.idx)
                               FROM (SELECT DISTINCT name, idx FROM subj) s), '[]'::jsonb),
      'chapters',  coalesce((SELECT jsonb_agg(c.name ORDER BY c.idx)
                               FROM (SELECT DISTINCT name, idx FROM chap) c), '[]'::jsonb),
      'subtopics', coalesce((SELECT jsonb_agg(t.name ORDER BY t.idx)
                               FROM (SELECT DISTINCT name, idx FROM subt) t), '[]'::jsonb)
    ),
    'facts', coalesce((
      SELECT jsonb_agg(jsonb_build_object(
        'a',  k.attempt_id,
        'p',  k.position,
        'q',  k.question_id,
        's',  subj.idx,
        'c',  chap.idx,
        't',  subt.idx,
        'd',  k.difficulty,
        'f',  k.fmt,
        'k',  k.key_label,
        'kn', k.numeric_answer,
        'r',  aa.selected_label,
        'rn', aa.numeric_response,
        'g',  k.grace,
        'm',  k.marks,
        'nm', k.neg_marks,
        'ts', coalesce(aa.time_spent_secs, 0),
        'rc', (aa.attempt_id IS NOT NULL)
      ) ORDER BY k.attempt_id, k.position)
      FROM keyed k
      JOIN subj ON subj.id = k.subject_id
      JOIN chap ON chap.id = k.chapter_id
      JOIN subt ON subt.id = k.subtopic_id
      LEFT JOIN public.attempt_answers aa
             ON aa.attempt_id = k.attempt_id AND aa.question_id = k.question_id
    ), '[]'::jsonb),
    'weightage', coalesce((
      SELECT jsonb_agg(jsonb_build_object(
        'exam', wt.exam, 'subject', wt.subject, 'chapter', wt.chapter,
        'subtopic', wt.subtopic, 'q', wt.q
      ) ORDER BY wt.exam, wt.subject, wt.q DESC)
      FROM wt
    ), '[]'::jsonb)
  );
$function$;
