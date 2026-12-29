-- 0395_chapter_basics.sql
--
-- The basics behind your mistakes (owner, 2026-12-29, src/lib/basics): a short
-- set for one chapter, made from the shared step checks (0374) behind the
-- questions a student got wrong there, ending on one of those questions.
--
-- 1. step_check_answers accepts surface 'basics', so its picks can be read
--    apart from Step by step's. Unlike the others, a wrong pick there never
--    puts the question on the Review list: a basic added from the chapter
--    hangs off a question the student may never have seen.
--
-- 2. public.get_chapter_basics(chapter, limit): the chapter's shared checks by
--    how many PUBLIC questions use each, with one question that carries it
--    (the pick is graded there). Most students have fewer than five basics of
--    their own in a chapter, and these fill the set. PostgREST cannot count
--    inside the steps JSON, and reading every set of a chapter to count in the
--    server would move megabytes. Service role only; the caller caches it for
--    a day.
--
-- Additive. Until it is applied, the deployed code shows sets without the
-- top-up (the read fails and is logged) and does not keep the picks.

set local lock_timeout = '3s';

alter table public.step_check_answers drop constraint step_check_answers_shape;
alter table public.step_check_answers add constraint step_check_answers_shape check (
  step between 0 and 11
  and kind in ('formula', 'property', 'definition', 'fact', 'calculation')
  and (concept is null or length(concept) <= 200)
  and pick between -1 and 2
  and (pick = -1) = (correct is null)
  and (seconds is null or seconds between 0 and 3600)
  and surface in ('bank', 'board', 'daily', 'drill', 'mock', 'guide', 'notes', 'basics')
  and who ~ '^(u:[0-9a-f-]{36}|d:[A-Za-z0-9_-]{16,40})$'
  and (user_id is null) = (who like 'd:%')
);

create or replace function public.get_chapter_basics(p_chapter uuid, p_limit integer default 12)
returns table (check_id uuid, question_id uuid, used integer)
language sql
stable
security invoker
set search_path = ''
as $$
  select c.id, (array_agg(u.qid order by u.qid))[1], count(distinct u.qid)::integer
    from (
      select q.id as qid, s.value -> 'check' ->> 'use' as ref
        from public.questions q
        join public.question_steps qs on qs.question_id = q.id
        cross join lateral jsonb_array_elements(qs.steps -> 'steps') as s
       where q.chapter_id = p_chapter
         and q.visibility = 'PUBLIC'
         and jsonb_typeof(s.value -> 'check') = 'object'
         and (s.value -> 'check') ? 'use'
    ) u
    join public.step_checks c on c.id::text = u.ref and c.chapter_id = p_chapter and c.retired_at is null
   group by c.id
   order by count(distinct u.qid) desc, c.id
   limit least(greatest(p_limit, 1), 50)
$$;

comment on function public.get_chapter_basics(uuid, integer) is
  'A chapter''s shared step checks, most used first, each with one PUBLIC question that carries it (0395, src/lib/basics). Service role only.';

revoke all on function public.get_chapter_basics(uuid, integer) from public, anon, authenticated;
grant execute on function public.get_chapter_basics(uuid, integer) to service_role;
