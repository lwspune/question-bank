-- V reads a typed message after an Ask V tap as about the tapped question
-- (2026-12-23, tapTurnNote in lib/chat/facts.ts). Before the fix, after "Try it
-- first" was shown, 94 first messages on a tapped question were typed instead of
-- a button, and in 43 of them V never looked the tapped question up (51 of 94,
-- 54%, looked it up; 2026-12-16 to 2026-12-23).
-- Run read-only against production, about 14 days after the push: set from_ts
-- to the push day. The number to compare is typed_after_try_first_looked_up
-- against typed_after_try_first. Staff are left out. No names, emails or
-- messages are returned.

begin read only;
with params as (
  -- the window to read: before the fix, 2026-12-16 (Try it first went live) to the push day
  select timestamptz '2026-12-16 00:00+05:30' as from_ts, now() as to_ts
),
staff as (select user_id from public.org_members),
c as (
  select c.id, c.created_at, c.conversation_id, c.user_id, c.asked_question_id::text aq, c.message,
         (select count(*) from jsonb_array_elements(coalesce(c.tool_calls,'[]'::jsonb)) t where t->>'name' in ('explain_question','get_question')
             and t->'input'->>'question_id' = c.asked_question_id::text) nq_tapped
  from public.chat_interactions c
  where c.created_at >= (select from_ts from params) and c.created_at < (select to_ts from params) and c.reply_source = 'ai' and c.conversation_id is not null
    and c.asked_question_id is not null
    and (c.user_id is null or c.user_id not in (select user_id from staff))
),
firsts as (
  -- the first message in the chat that carries this tapped question
  select c.* from c
  where not exists (select 1 from public.chat_interactions e where e.conversation_id = c.conversation_id and e.created_at < c.created_at and e.asked_question_id::text = c.aq)
),
typed as (
  select f.*, exists (select 1 from public.user_activity a where a.user_id = f.user_id and a.kind='surface_viewed'
      and a.metadata->>'surface'='v_try_first' and a.metadata->>'questionId' = f.aq
      and a.created_at between f.created_at - interval '60 minutes' and f.created_at) as after_try_first
  from firsts f
  where f.message !~ '^(I picked \([A-E]\)\. )?Explain this question\.$' and f.message not in ('I guessed.', 'Give me a hint.')
    and not exists (select 1 from public.user_activity a where a.user_id = f.user_id and a.kind='surface_viewed'
      and a.metadata->>'surface'='v_ask_first' and a.metadata->>'action'='typed' and a.metadata->>'questionId' = f.aq
      and a.created_at between f.created_at - interval '2 minutes' and f.created_at + interval '1 minute')
)
select
  (select count(*) from firsts) as first_msgs_with_tapped_q,
  (select count(*) from typed) as first_is_typed_not_button,
  (select count(*) from typed where after_try_first) as typed_after_try_first,
  (select count(*) from typed where after_try_first and nq_tapped = 0) as typed_after_try_first_no_lookup,
  (select count(*) from typed where after_try_first and nq_tapped > 0) as typed_after_try_first_looked_up,
  (select count(distinct user_id) from typed where after_try_first and nq_tapped = 0) as students_hit,
  (select count(*) from public.user_activity a where a.kind='surface_viewed' and a.metadata->>'surface'='v_try_first' and a.metadata->>'action'='shown'
     and a.created_at >= (select from_ts from params) and a.created_at < (select to_ts from params)) as try_first_shown;
rollback;
