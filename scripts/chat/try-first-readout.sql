-- Growth experiment "v-try-first" (2026-12-15): an Ask V tap on a bank question
-- the student has not answered gets Give me a hint / Let me try first / Just
-- explain before any explanation (lib/chat/tryFirst.ts).
-- Run read-only against production on the check date (28 days after the owner
-- switched chat_settings.try_first on). Set the dates below. Staff are left
-- out. No names or emails.
--
-- Keep rule (lib/growth/registry.ts): 25%+ of offers get hint or try, and 40%+
-- of the questions taken on (hint or try) are answered right the same day
-- (question_practiced on that question with metadata.correct = true, after the
-- offer).

with params as (
  select timestamptz '2026-12-15 00:00+05:30' as live_from,   -- set to the day the switch went on (India midnight)
         timestamptz '2027-01-12 00:00+05:30' as live_to
),
staff as (select user_id from public.org_members),
steps as (
  select a.user_id,
         a.metadata->>'questionId' as question_id,
         a.metadata->>'action' as action,
         a.created_at as at,
         (a.created_at at time zone 'Asia/Kolkata')::date as day
  from public.user_activity a, params p
  where a.kind = 'surface_viewed'
    and a.metadata->>'surface' = 'v_try_first'
    and a.created_at >= p.live_from and a.created_at < p.live_to
    and a.user_id not in (select user_id from staff)
),
offers as (
  select user_id, question_id, day, min(at) as shown_at,
         bool_or(action = 'hint') as hint,
         bool_or(action = 'try') as tried,
         bool_or(action = 'explain') as explain,
         bool_or(action = 'hint_try') as hint_try,
         bool_or(action = 'hint_explain') as hint_explain
  from steps
  group by user_id, question_id, day
  having bool_or(action = 'shown')
),
answered as (
  select o.*,
         exists (
           select 1 from public.user_activity q
           where q.user_id = o.user_id
             and q.kind = 'question_practiced'
             and q.ref_id = o.question_id
             and q.created_at > o.shown_at
             and (q.created_at at time zone 'Asia/Kolkata')::date = o.day
         ) as any_answer,
         exists (
           select 1 from public.user_activity q
           where q.user_id = o.user_id
             and q.kind = 'question_practiced'
             and q.ref_id = o.question_id
             and q.metadata->>'correct' = 'true'
             and q.created_at > o.shown_at
             and (q.created_at at time zone 'Asia/Kolkata')::date = o.day
         ) as right_answer
  from offers o
)
select
  count(*) as offers,
  count(distinct user_id) as students,
  count(*) filter (where hint) as hint,
  count(*) filter (where tried) as try_first,
  count(*) filter (where explain) as just_explain,
  count(*) filter (where not hint and not tried and not explain) as no_tap,
  round(100.0 * count(*) filter (where hint or tried) / nullif(count(*), 0)) as taken_on_pct,
  count(*) filter (where hint_try) as after_hint_try,
  count(*) filter (where hint_explain) as after_hint_explain,
  count(*) filter (where (hint or tried) and any_answer) as taken_on_answered,
  count(*) filter (where (hint or tried) and right_answer) as taken_on_right,
  round(100.0 * count(*) filter (where (hint or tried) and right_answer)
        / nullif(count(*) filter (where hint or tried), 0)) as taken_on_right_pct
from answered;
