-- 0398_v_basics_check.sql
--
-- "Can I check your basics?" in V's chat, and Back to basics on Home (owner,
-- 2026-12-30, src/lib/basics/check.ts and back.ts). After "How did you get
-- it?" V offers three quick questions, each a shared step check (0374): the
-- question's own first, then others of the same notes topic. The topics
-- missed are listed on Home until answered right on two different days.
--
-- 1. chat_settings.basics_check: the switch, at /dashboard/chat. Off until the
--    owner turns it on after the push. Covers the offer and Back to basics.
--
-- 2. step_check_answers accepts three more surfaces: 'v_basics' (the three in
--    V's chat), 'v_check' (V's own check inside an explanation, when it used a
--    stored shared check) and 'back_basics' (the questions at /me/basics).
--    Back to basics is read from these rows: no table of its own.
--
-- 3. public.get_topic_basics(chapter, topics, limit): get_chapter_basics (0395)
--    for some notes topics only. That one stops at the 50 most used of a
--    chapter, and 24 chapters have more. Service role only; cached for a day.
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS: readChatSettings selects
-- basics_check, and a failed read falls back to the defaults, which switch V's
-- AI off for everyone. Additive: the deployed app never reads the new column.

set local lock_timeout = '3s';

alter table public.chat_settings
  add column if not exists basics_check boolean not null default false;

comment on column public.chat_settings.basics_check is
  'V offers three basics after "How did you get it?", and Home shows Back to basics (0398, lib/basics). Needs ai_enabled, explain_enabled, ask_first and step_by_step. Off by default.';

alter table public.step_check_answers drop constraint step_check_answers_shape;
alter table public.step_check_answers add constraint step_check_answers_shape check (
  step between 0 and 11
  and kind in ('formula', 'property', 'definition', 'fact', 'calculation')
  and (concept is null or length(concept) <= 200)
  and pick between -1 and 2
  and (pick = -1) = (correct is null)
  and (seconds is null or seconds between 0 and 3600)
  and surface in ('bank', 'board', 'daily', 'drill', 'mock', 'guide', 'notes', 'basics', 'v_basics', 'v_check', 'back_basics')
  and who ~ '^(u:[0-9a-f-]{36}|d:[A-Za-z0-9_-]{16,40})$'
  and (user_id is null) = (who like 'd:%')
);

create or replace function public.get_topic_basics(p_chapter uuid, p_topics text[], p_limit integer default 50)
returns table (check_id uuid, question_id uuid, used integer)
language sql
stable
security invoker
set search_path = ''
as $$
  select c.id, (array_agg(u.qid order by u.qid))[1], count(distinct u.qid)::integer
    from public.step_checks c
    join (
      select q.id as qid, s.value -> 'check' ->> 'use' as ref
        from public.questions q
        join public.question_steps qs on qs.question_id = q.id
        cross join lateral jsonb_array_elements(qs.steps -> 'steps') as s
       where q.chapter_id = p_chapter
         and q.visibility = 'PUBLIC'
         and jsonb_typeof(s.value -> 'check') = 'object'
         and (s.value -> 'check') ? 'use'
    ) u on u.ref = c.id::text
   where c.chapter_id = p_chapter
     and c.retired_at is null
     and split_part(c.concept, '/', 1) = any (p_topics)
   group by c.id
   order by count(distinct u.qid) desc, c.id
   limit least(greatest(p_limit, 1), 50)
$$;

comment on function public.get_topic_basics(uuid, text[], integer) is
  'The shared step checks of some notes topics of a chapter, most used first, each with one PUBLIC question that carries it (0398, src/lib/basics). Service role only.';

revoke all on function public.get_topic_basics(uuid, text[], integer) from public, anon, authenticated;
grant execute on function public.get_topic_basics(uuid, text[], integer) to service_role;
