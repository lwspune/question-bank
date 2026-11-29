-- 0275: every chapter's landing numbers in ONE call.
--
-- WHY: the chapter landing table (src/lib/questions/landing.ts,
-- listChapterLandings) is read by the home page, /browse, /questions, the exam
-- pages, the notes pages and V. It was built by asking about each of ~321
-- subjects in turn, four calls each: get_chapter_facets (count),
-- get_chapter_last_added (newest question), get_chapter_profile (years, papers,
-- difficulty) and a chapters read. Measured 2026-11-19: one build took 36.6 s
-- and ~1,280 calls reading about 7 GB of pages, and it ran ~40 times that day
-- (29 of them from local dev servers, 6 from the deploy build, 5 on the site).
-- That day the database used up its disk budget and stopped answering from
-- 00:45 to 02:17 IST.
--
-- WHAT: one pass over the PUBLIC questions, returning one row per (exam,
-- subject, chapter, kind) with the same numbers the three functions gave. As
-- jsonb, because ~3,450 rows would pass PostgREST's 1000-row cap silently.
--
-- HOW IT STAYS UNDER anon's 3 s statement timeout: counting distinct papers
-- with count(DISTINCT ...) forced a sort of all ~141k rows on disk (8.4 s,
-- 21 MB spilled). Grouping first by (chapter, year, month, sitting) and then
-- counting those groups gives the same number from two hash aggregates:
-- 0.51 s, 26,333 buffers, rehearsed on production as anon on 2026-11-20.
--
-- SAME NUMBERS AS BEFORE, by construction and by test
-- (tests/chapter-landing-stats.integration.test.ts compares this with the three
-- old functions for every subject and kind):
--   * q_count = get_chapter_facets with no filters: every PUBLIC row of the
--     chapter and kind. facets also filtered exam_id; grouping by exam_id keeps
--     that (and no question's exam differs from its subject's: 0 on 2026-11-20).
--   * last_added = max(created_at), as get_chapter_last_added.
--   * sittings = distinct (year, month, sitting note with any trailing
--     [bracket] removed, kept only when under 48 characters), as
--     get_chapter_profile (0126) and publicPyqNote.
-- The three old functions stay: /browse still calls get_chapter_facets with
-- filters, and the sitemap calls get_chapter_last_added for board chapters.
--
-- security invoker + an explicit visibility filter: the numbers are about
-- PUBLIC questions whoever calls it.

create or replace function public.get_chapter_landing_stats()
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $$
  with fine as (
    select
      q.exam_id,
      q.subject_id,
      q.chapter_id,
      q.question_kind,
      q.pyq_year,
      case when q.pyq_year is null then null
           else coalesce(q.pyq_month, '') end as month_key,
      case when q.pyq_year is null then null
           when length(regexp_replace(coalesce(q.pyq_note, ''), '\s*\[[^\]]*\]\s*$', '')) < 48
             then regexp_replace(coalesce(q.pyq_note, ''), '\s*\[[^\]]*\]\s*$', '')
           else '' end as note_key,
      count(*) as n,
      max(q.created_at) as last_added,
      count(*) filter (where q.difficulty = 'EASY') as easy_n,
      count(*) filter (where q.difficulty = 'MODERATE') as moderate_n,
      count(*) filter (where q.difficulty = 'HARD') as hard_n
    from public.questions q
    where q.visibility = 'PUBLIC'
      and q.chapter_id is not null
    group by 1, 2, 3, 4, 5, 6, 7
  ),
  per_chapter as (
    select
      f.exam_id,
      f.subject_id,
      f.chapter_id,
      f.question_kind,
      sum(f.n)::int as q_count,
      max(f.last_added) as last_added,
      min(f.pyq_year)::int as min_year,
      max(f.pyq_year)::int as max_year,
      (count(*) filter (where f.pyq_year is not null))::int as sittings,
      sum(f.easy_n)::int as easy_count,
      sum(f.moderate_n)::int as moderate_count,
      sum(f.hard_n)::int as hard_count
    from fine f
    group by 1, 2, 3, 4
  )
  select coalesce(jsonb_agg(to_jsonb(p)), '[]'::jsonb)
  from per_chapter p;
$$;

comment on function public.get_chapter_landing_stats() is
  'Every chapter''s landing numbers (count, newest question, years, papers, difficulty split) per exam, subject and kind, PUBLIC questions only, as one jsonb array. Replaces ~1,280 per-subject calls in listChapterLandings (0275).';

revoke execute on function public.get_chapter_landing_stats() from public;
grant execute on function public.get_chapter_landing_stats() to anon, authenticated, service_role;
