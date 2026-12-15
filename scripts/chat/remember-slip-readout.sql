-- Growth experiment "v-remember-slip" (2026-12-15): V keeps the step a
-- student's working went wrong at (after "How did you get it?") for that
-- topic, and on a later wrong pick in the same topic Ask V opens with it:
-- "Last week, in <topic>, you ... Is it the same thing here?" with Yes, same /
-- No, something else / Just explain / Forget this (lib/chat/rememberSlip.ts).
-- Run read-only against production on the check date (28 days after the owner
-- switched chat_settings.remember_slip on). Set the dates below. Staff are
-- left out. No names, emails or slip texts.
--
-- Keep rule (lib/growth/registry.ts): 40%+ of reminders get Yes, same or No,
-- something else; at most 15% get Forget this; and the student's NEXT graded
-- answer in the topic (within 7 days) is right at least as often after a
-- reminder as after a wrong-pick Ask V explanation in the 28 days before.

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
    and a.metadata->>'surface' = 'v_slip'
    and a.created_at >= p.live_from and a.created_at < p.live_to
    and a.user_id not in (select user_id from staff)
),
reminders as (
  select user_id, question_id, day, min(at) filter (where action = 'shown') as shown_at,
         bool_or(action = 'same') as same,
         bool_or(action = 'other') as other,
         bool_or(action = 'explain') as explain,
         bool_or(action = 'forget') as forget
  from steps
  group by user_id, question_id, day
  having bool_or(action = 'shown')
),
-- Graded practice answers (a bank, board, daily-card or V-card pick), with their topic.
graded as (
  select a.user_id, a.created_at as at, q.subtopic_id, ((a.metadata->>'correct') = 'true') as right_answer, a.ref_id
  from public.user_activity a
  join public.questions q on q.id::text = a.ref_id
  , params p
  where a.kind = 'question_practiced'
    and a.metadata ? 'correct'
    and a.created_at >= p.live_from - interval '28 days' and a.created_at < p.live_to + interval '7 days'
    and a.user_id not in (select user_id from staff)
),
-- After a reminder: the next graded answer in the topic, on another question, within 7 days.
after_reminder as (
  select r.user_id,
         (select g.right_answer
            from graded g
           where g.user_id = r.user_id
             and g.subtopic_id = q.subtopic_id
             and g.ref_id <> r.question_id
             and g.at > r.shown_at and g.at < r.shown_at + interval '7 days'
           order by g.at
           limit 1) as next_right
  from reminders r
  join public.questions q on q.id::text = r.question_id
),
-- Before: Ask V taps on a wrong pick in the 28 days before the switch, then the same next answer.
before_taps as (
  select c.user_id, c.asked_question_id, c.created_at, q.subtopic_id
  from public.chat_interactions c
  join public.questions q on q.id = c.asked_question_id
  join public.options o
    on o.question_id = c.asked_question_id
   and o.label::text = substring(c.message from '^I picked \(([A-E])\)\. Explain this question\.$')
   and not o.is_correct
  , params p
  where c.created_at >= p.live_from - interval '28 days' and c.created_at < p.live_from
    and c.reply_source = 'ai'
    and c.user_id is not null
    and c.user_id not in (select user_id from staff)
),
after_before as (
  select (select g.right_answer
            from graded g
           where g.user_id = b.user_id
             and g.subtopic_id = b.subtopic_id
             and g.ref_id <> b.asked_question_id::text
             and g.at > b.created_at and g.at < b.created_at + interval '7 days'
           order by g.at
           limit 1) as next_right
  from before_taps b
)
select
  (select count(*) from public.v_slips) as slips_kept_now,
  (select count(*) from reminders) as reminders,
  (select count(distinct user_id) from reminders) as students_reminded,
  (select count(*) filter (where same) from reminders) as yes_same,
  (select count(*) filter (where other) from reminders) as something_else,
  (select count(*) filter (where explain) from reminders) as just_explain,
  (select count(*) filter (where forget) from reminders) as forget_this,
  round(100.0 * (select count(*) filter (where same or other) from reminders)
        / nullif((select count(*) from reminders), 0)) as answered_pct,
  round(100.0 * (select count(*) filter (where forget) from reminders)
        / nullif((select count(*) from reminders), 0)) as forget_pct,
  (select count(*) filter (where next_right is true) from after_reminder) as after_right,
  (select count(*) filter (where next_right is not null) from after_reminder) as after_answered,
  round(100.0 * (select count(*) filter (where next_right is true) from after_reminder)
        / nullif((select count(*) filter (where next_right is not null) from after_reminder), 0)) as after_right_pct,
  (select count(*) filter (where next_right is true) from after_before) as before_right,
  (select count(*) filter (where next_right is not null) from after_before) as before_answered,
  round(100.0 * (select count(*) filter (where next_right is true) from after_before)
        / nullif((select count(*) filter (where next_right is not null) from after_before), 0)) as before_right_pct;
