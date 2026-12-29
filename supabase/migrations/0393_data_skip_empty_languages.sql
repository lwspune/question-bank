-- 0393: no nightly file for a language an exam has nothing in (2026-12-29).
--
-- data_snapshot_due (0347) listed every language of every partner for every
-- exam it holds. A partner with 30 exams and 5 languages made that 180 files a
-- night, most of them empty: the nightly job stops at 200 calls and at 15
-- minutes, so a few more exams would have left real files unbuilt.
--
-- A language is now due only when a SHARED question of the exam has it, or
-- when its newest file still holds questions: the last translation has gone,
-- and one empty file must replace the old one, or partners would be handed
-- the old one for good. After that empty file it is not due again. English is
-- always due.
--
-- The pairs that exist are worked out once per call (a materialized CTE over
-- the translations of the exams still waiting), not once per pair: a pair with
-- nothing in it can only be answered by reading all of its translations.
--
-- The API answers such a language with 404 no_translations
-- (lib/dataApi/handlers.ts). Spec: tests/data-api-snapshot.integration.test.ts.

create or replace function public.data_snapshot_due(p_now timestamptz default null)
returns table (exam_id uuid, lang text)
language sql stable security definer set search_path = public, pg_temp as $$
  with t as (
    select (coalesce(p_now, now()) at time zone 'Asia/Kolkata')::date as today
  ),
  wanted as (
    select distinct g.exam_id as w_exam, l.code as w_lang
      from public.data_partner_grants g
      join public.data_partners p on p.id = g.partner_id
      cross join t
      cross join lateral unnest(array['en'] || p.languages) as l(code)
     where p.status = 'active'
       and (p.licence_ends_on is null or p.licence_ends_on >= t.today)
       and t.today between g.starts_on and g.ends_on
  ),
  waiting as materialized (
    select w.w_exam, w.w_lang
      from wanted w
      cross join t
     where not exists (
       select 1 from public.data_snapshots s
        where s.exam_id = w.w_exam
          and s.lang = w.w_lang
          and s.built_at >= (t.today::timestamp at time zone 'Asia/Kolkata')
     )
  ),
  translated as materialized (
    select distinct q.exam_id as t_exam, tr.lang as t_lang
      from public.question_translations tr
      join public.questions q on q.id = tr.question_id
     where q.exam_id in (select w_exam from waiting where w_lang <> 'en')
       and private.data_is_shared(q.question_kind, q.visibility, q.publish_blocked, q.exam_id, q.subject_id, q.pyq_year)
  )
  select w.w_exam, w.w_lang
    from waiting w
   where w.w_lang = 'en'
      or exists (select 1 from translated x where x.t_exam = w.w_exam and x.t_lang = w.w_lang)
      or (
        select s.question_count > 0
          from public.data_snapshots s
         where s.exam_id = w.w_exam and s.lang = w.w_lang
         order by s.built_at desc, s.id desc
         limit 1
      )
   order by w.w_exam, (w.w_lang <> 'en'), w.w_lang
$$;

revoke all on function public.data_snapshot_due(timestamptz) from public, anon, authenticated;
grant execute on function public.data_snapshot_due(timestamptz) to service_role;
