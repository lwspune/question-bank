-- Experiment v-student-brief (migration 0381, lib/chat/studentBrief.ts): does V knowing the student
-- move what students do after a chat?
--
-- The halves: chat_settings.student_brief = 'split' gives the brief to accounts whose user id has an
-- ODD fourth-to-last character (studentBriefArm). Recomputed here from user_id, so the readout needs
-- nothing stored. Students are those who got an AI answer from V in the window, signed in, not staff.
--
-- Set the window to the days the switch was on 'split' (India time), then run read-only:
--   psql "$SUPABASE_DB_URL" -X -f scripts/chat/brief-readout.sql
--
-- Measures, per half:
--   students            signed-in students with an AI answer in the window
--   answers_per_student AI answers per student
--   practised_24h_pct   students who answered a question within 24 hours after a V answer
--   back_7d_pct         students with any answer on a later India day, 1 to 7 days after their first V answer
--   usd_per_answer      V's cost per AI answer, by the prices in lib/chat/interactions.ts
-- Read 30 brief-half replies by hand as well (the second query): a reply that states a number, chapter or
-- date about the student that the brief could not have held is a failure, whatever the numbers say.

\set from '''2026-12-27'''
\set to   '''2027-01-24'''

with win as (
  select (:from::date)::timestamp - interval '5 hours 30 minutes' as t0,
         (:to::date + 1)::timestamp - interval '5 hours 30 minutes' as t1
),
staff as (
  select user_id from org_members
  union select user_id from platform_admins
),
answers as (
  select c.user_id, c.created_at,
         coalesce(c.tokens_in, 0) * 0.1e-6 + coalesce(c.tokens_out, 0) * 0.5e-6
           + coalesce(c.cache_read_tokens, 0) * 0.01e-6
           + (coalesce(c.cache_write_tokens, 0) - coalesce(c.cache_write_1h_tokens, 0)) * 0.125e-6
           + coalesce(c.cache_write_1h_tokens, 0) * 0.2e-6 as usd
  from chat_interactions c, win
  where c.created_at >= win.t0 and c.created_at < win.t1
    and c.user_id is not null
    and c.reply_source = 'ai'
    and c.user_id not in (select user_id from staff)
),
halves as (
  select user_id,
         case when (position(substr(user_id::text, length(user_id::text) - 3, 1) in '0123456789abcdef') - 1) % 2 = 1
              then 'brief' else 'none' end as half,
         count(*) as n_answers,
         sum(usd) as usd,
         min(created_at) as first_at
  from answers
  group by user_id
),
practised as (
  select distinct a.user_id
  from answers a
  join user_activity u on u.user_id = a.user_id
   and u.kind in ('question_practiced', 'answer_wrong', 'answer_correct', 'mock_submitted', 'drill_completed')
   and u.created_at > a.created_at and u.created_at <= a.created_at + interval '24 hours'
),
back as (
  select distinct h.user_id
  from halves h
  join user_activity u on u.user_id = h.user_id
   and u.kind in ('question_practiced', 'answer_wrong', 'answer_correct', 'mock_submitted', 'drill_completed')
   and (u.created_at + interval '5 hours 30 minutes')::date
       between (h.first_at + interval '5 hours 30 minutes')::date + 1 and (h.first_at + interval '5 hours 30 minutes')::date + 7
)
select h.half,
       count(*) as students,
       round(avg(h.n_answers), 2) as answers_per_student,
       round(100.0 * count(p.user_id) / nullif(count(*), 0), 1) as practised_24h_pct,
       round(100.0 * count(b.user_id) / nullif(count(*), 0), 1) as back_7d_pct,
       round((sum(h.usd) / nullif(sum(h.n_answers), 0))::numeric, 5) as usd_per_answer
from halves h
left join practised p on p.user_id = h.user_id
left join back b on b.user_id = h.user_id
group by h.half
order by h.half;

-- The hand check: 30 recent replies to the brief half (made-up numbers are the failure that matters).
with win as (
  select (:from::date)::timestamp - interval '5 hours 30 minutes' as t0,
         (:to::date + 1)::timestamp - interval '5 hours 30 minutes' as t1
)
select c.created_at, left(c.message, 120) as message, left(c.reply, 400) as reply
from chat_interactions c, win
where c.created_at >= win.t0 and c.created_at < win.t1
  and c.user_id is not null and c.reply_source = 'ai'
  and (position(substr(c.user_id::text, length(c.user_id::text) - 3, 1) in '0123456789abcdef') - 1) % 2 = 1
order by c.created_at desc
limit 30;
