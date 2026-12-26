-- Growth experiment "ask-box-card" (2026-12-26, replaces ask-how-line): a wrong
-- first pick on a bank MCQ (signed in) holds the solution and the card asks
-- "You picked (X). How did you get it?": three reasons (calc, guessed, unknown:
-- no AI call, they open the solution), a box with Send to V (V's reply on the
-- card, with Did that help?), and Show solution (lib/questions/askBox.ts).
-- Events: surface_viewed 'ask_box', action shown | calc | guessed | unknown |
-- sent | solution | more | relink, at most one per action, question, student
-- and India day.
-- Run read-only against production on the check date (28 days after the owner
-- switched chat_settings.ask_how_card back on after the push). Set the dates
-- below. Staff are left out. No names, emails or messages.
--
-- Keep rule (lib/growth/registry.ts): 40%+ of the students shown the box use a
-- reason or Send to V, 10%+ send working, the Yes rate on the card's replies is
-- not lower than V's "Did you understand?" Yes rate in the 28 days before, and
-- V's extra cost stays under US$1 a week (the card's AI replies at the
-- per-answer price `npm run v:cost` gives; about US$0.001 on 2026-12-22).

with params as (
  select timestamptz '2026-12-27 03:25+05:30' as live_from,   -- set to the moment the switch went on
         timestamptz '2027-01-24 03:25+05:30' as live_to,
         0.001::numeric as usd_per_answer                     -- from npm run v:cost on the check date
),
staff as (select user_id from public.org_members),
box as (
  select a.user_id,
         a.metadata->>'questionId' as question_id,
         a.metadata->>'action' as action,
         a.created_at as at
  from public.user_activity a, params p
  where a.kind = 'surface_viewed'
    and a.metadata->>'surface' = 'ask_box'
    and a.created_at >= p.live_from and a.created_at < p.live_to
    and a.user_id not in (select user_id from staff)
),
students as (
  select user_id,
         bool_or(action = 'shown') as shown,
         bool_or(action in ('calc', 'guessed', 'unknown', 'sent')) as used,
         bool_or(action = 'sent') as sent
  from box
  group by user_id
),
-- The card's AI replies: on the sent question, by that student, after the send, the same India day.
sends as (
  select user_id, question_id, min(at) as at
  from box
  where action = 'sent'
  group by user_id, question_id
),
card_replies as (
  select distinct on (s.user_id, s.question_id) c.understood
  from sends s
  join public.chat_interactions c
    on c.user_id = s.user_id
   and c.asked_question_id::text = s.question_id
   and c.created_at > s.at
   and (c.created_at at time zone 'Asia/Kolkata')::date = (s.at at time zone 'Asia/Kolkata')::date
   and c.reply_source = 'ai'
  order by s.user_id, s.question_id, c.created_at
),
-- V's "Did you understand?" Yes rate under explanations in the 28 days before.
before as (
  select c.understood
  from public.chat_interactions c, params p
  where c.event_type = 'typed_question' and c.reply_source = 'ai' and c.user_id is not null
    and c.tool_calls::text like '%explain_question%'
    and c.created_at >= p.live_from - interval '28 days' and c.created_at < p.live_from
    and c.user_id not in (select user_id from staff)
)
select
  (select count(*) from box where action = 'shown') as boxes_shown,
  (select count(*) from students where shown) as students_shown,
  (select count(*) from students where shown and used) as students_used,
  round(100.0 * (select count(*) from students where shown and used)
        / nullif((select count(*) from students where shown), 0)) as students_used_pct,
  (select count(*) from students where shown and sent) as students_sent,
  round(100.0 * (select count(*) from students where shown and sent)
        / nullif((select count(*) from students where shown), 0)) as students_sent_pct,
  (select count(*) from box where action = 'calc') as calc_taps,
  (select count(*) from box where action = 'guessed') as guessed_taps,
  (select count(*) from box where action = 'unknown') as didnt_know_taps,
  (select count(*) from box where action = 'sent') as sends,
  (select count(*) from box where action = 'solution') as show_solution_taps,
  (select count(*) from box where action = 'more') as ask_v_more_taps,
  (select count(*) from box where action = 'relink') as still_stuck_taps,
  (select count(*) from card_replies) as card_ai_replies,
  (select count(*) from card_replies where understood is not null) as helped_answered,
  round(100.0 * (select count(*) from card_replies where understood)
        / nullif((select count(*) from card_replies where understood is not null), 0), 1) as helped_yes_pct,
  round(100.0 * (select count(*) from before where understood)
        / nullif((select count(*) from before where understood is not null), 0), 1) as v_yes_pct_28_days_before,
  round((select count(*) from card_replies) * (select usd_per_answer from params)
        / greatest(1, extract(epoch from (select least(live_to, now()) - live_from from params)) / 604800), 2) as est_usd_per_week;
