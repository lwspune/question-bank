-- Experiment v-comes-back (migration 0385, lib/chat/comeBack.ts): when a student asked V about a question
-- on an earlier day and has not practised that topic since, V offers "Want to try one like it?" (a bubble
-- above V's button, or a card when they open V). Does it bring them back to the topic?
--
-- The halves: chat_settings.come_back = 'split' offers it to accounts whose user id has an ODD
-- sixth-to-last character (comeBackArm). Recomputed here from user_id, so the readout needs nothing
-- stored. Students are those who tapped Ask V on a question in the window, signed in, not staff.
--
-- Set the window to the days the switch was on 'split' (India time), then run read-only:
--   psql "$SUPABASE_DB_URL" -X -f scripts/chat/comeback-readout.sql
-- The same first query over the 28 days before the switch gives the halves' starting gap.
--
-- Measures, per half:
--   students          signed-in students who asked V about a question in the window
--   topic_7d_pct      students who practised the asked question's subtopic on a later India day, 1 to 7
--                     days after that ask (any of their asks counts)
--   back_7d_pct       students with any answer on a later India day, 1 to 7 days after their first ask
--   v_again_7d_pct    students who opened V again (any message) on a later India day, 1 to 7 days after
-- The second query (only once 0385 is live): offers shown, tapped, dismissed, left.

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
asks as (
  select c.user_id, c.created_at, q.subtopic_id,
         (c.created_at + interval '5 hours 30 minutes')::date as ist_day
  from chat_interactions c
  join questions q on q.id = c.asked_question_id
  cross join win
  where c.created_at >= win.t0 and c.created_at < win.t1
    and c.user_id is not null
    and c.event_type = 'typed_question'
    and c.asked_question_id is not null
    and c.user_id not in (select user_id from staff)
),
halves as (
  select user_id,
         case when (position(substr(user_id::text, length(user_id::text) - 5, 1) in '0123456789abcdef') - 1) % 2 = 1
              then 'comeback' else 'none' end as half,
         min(ist_day) as first_day
  from asks
  group by user_id
),
topic as (
  select distinct a.user_id
  from asks a
  join user_activity u on u.user_id = a.user_id and u.kind = 'question_practiced'
   and (u.created_at + interval '5 hours 30 minutes')::date between a.ist_day + 1 and a.ist_day + 7
  join questions q on q.id = case when u.ref_id ~ '^[0-9a-f-]{36}$' then u.ref_id::uuid end
   and q.subtopic_id = a.subtopic_id
),
back as (
  select distinct h.user_id
  from halves h
  join user_activity u on u.user_id = h.user_id
   and u.kind in ('question_practiced', 'answer_wrong', 'answer_correct', 'mock_submitted', 'drill_completed')
   and (u.created_at + interval '5 hours 30 minutes')::date between h.first_day + 1 and h.first_day + 7
),
v_again as (
  select distinct h.user_id
  from halves h
  join chat_interactions c on c.user_id = h.user_id
   and (c.created_at + interval '5 hours 30 minutes')::date between h.first_day + 1 and h.first_day + 7
)
select h.half,
       count(*) as students,
       round(100.0 * count(t.user_id) / nullif(count(*), 0), 1) as topic_7d_pct,
       round(100.0 * count(b.user_id) / nullif(count(*), 0), 1) as back_7d_pct,
       round(100.0 * count(v.user_id) / nullif(count(*), 0), 1) as v_again_7d_pct
from halves h
left join topic t on t.user_id = h.user_id
left join back b on b.user_id = h.user_id
left join v_again v on v.user_id = h.user_id
group by h.half
order by h.half;

-- The offers themselves (v_comebacks, 0385): one row per student per India day it was shown.
select count(*) as shown,
       count(tapped_at) as tapped,
       count(dismissed_at) as dismissed,
       count(*) - count(tapped_at) - count(dismissed_at) as left_alone,
       round(100.0 * count(tapped_at) / nullif(count(*), 0), 1) as tap_pct,
       count(distinct user_id) as students
from v_comebacks
where day between :from::date and :to::date;
