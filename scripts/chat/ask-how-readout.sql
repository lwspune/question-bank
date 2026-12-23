-- Growth experiment "ask-how-line" (2026-12-23): a wrong pick on a bank
-- question card shows "You picked (X). How did you get it?" under the answer,
-- with Tell V how (opens V's ask-first flow on that question) and Not now
-- (lib/questions/teachingMoment.ts, last in the one line's order). Once per
-- question per student, ever.
-- Run read-only against production on the check date (28 days after the owner
-- switched chat_settings.ask_how_card on). Set the dates below. Staff are left
-- out. No names, emails or messages.
--
-- Keep rule (lib/growth/registry.ts): 10%+ of the students shown the line tap
-- Tell V how at least once, and V's extra cost stays under US$1 a week (the AI
-- replies on the line's questions after a Tell V how, at the per-answer price
-- `npm run v:cost` gives; about US$0.001 on 2026-12-22).

with params as (
  select timestamptz '2026-12-24 01:00+05:30' as live_from,   -- set to the moment the switch went on
         timestamptz '2027-01-21 01:00+05:30' as live_to,
         0.001::numeric as usd_per_answer                     -- from npm run v:cost on the check date
),
staff as (select user_id from public.org_members),
line as (
  select a.user_id,
         a.metadata->>'questionId' as question_id,
         a.metadata->>'action' as action,
         a.created_at as at
  from public.user_activity a, params p
  where a.kind = 'surface_viewed'
    and a.metadata->>'surface' = 'teaching_moment'
    and a.metadata->>'moment' = 'ask_how'
    and a.created_at >= p.live_from and a.created_at < p.live_to
    and a.user_id not in (select user_id from staff)
),
students as (
  select user_id,
         bool_or(action = 'shown') as shown,
         bool_or(action = 'tell') as told,
         bool_or(action = 'later') as later
  from line
  group by user_id
),
-- What came after Tell V how, in V's window (v_ask_first events carry from = card_line).
window_steps as (
  select a.metadata->>'action' as action, a.user_id
  from public.user_activity a, params p
  where a.kind = 'surface_viewed'
    and a.metadata->>'surface' = 'v_ask_first'
    and a.metadata->>'from' = 'card_line'
    and a.created_at >= p.live_from and a.created_at < p.live_to
    and a.user_id not in (select user_id from staff)
),
-- The AI replies on a line's question after its Tell V how, the same day: the line's extra cost.
tells as (
  select user_id, question_id, min(at) as at
  from line
  where action = 'tell'
  group by user_id, question_id
),
replies as (
  select count(*) as n
  from tells t
  join public.chat_interactions c
    on c.user_id = t.user_id
   and c.asked_question_id::text = t.question_id
   and c.created_at > t.at
   and (c.created_at at time zone 'Asia/Kolkata')::date = (t.at at time zone 'Asia/Kolkata')::date
   and c.reply_source = 'ai'
)
select
  (select count(*) from line where action = 'shown') as lines_shown,
  (select count(*) from students where shown) as students_shown,
  (select count(*) from students where shown and told) as students_told,
  round(100.0 * (select count(*) from students where shown and told)
        / nullif((select count(*) from students where shown), 0)) as students_told_pct,
  (select count(*) from line where action = 'tell') as tell_taps,
  (select count(*) from line where action = 'later') as not_now_taps,
  (select count(*) from window_steps where action = 'shown') as window_asked,
  (select count(*) from window_steps where action = 'typed') as window_typed,
  (select count(*) from window_steps where action = 'guessed') as window_guessed,
  (select count(*) from window_steps where action = 'explain') as window_just_explain,
  (select n from replies) as ai_replies,
  round((select n from replies) * (select usd_per_answer from params)
        / greatest(1, extract(epoch from (select least(live_to, now()) - live_from from params)) / 604800), 2) as est_usd_per_week;
