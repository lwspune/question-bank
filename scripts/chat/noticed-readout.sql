-- Growth experiment "v-noticed" (2026-12-22): Home (/me) shows "What V
-- noticed about you", at most three lines proved from the student's own
-- answers: a slip V named in their working (public.v_slips, with the working
-- kept beside it since 0367), the same slip marked Fixed for 7 days, and
-- Getting better (2+ past mistakes fixed in one chapter in 14 days). Each line
-- has Why?; a slip line has Try one now and Forget this (lib/me/noticed.ts).
-- Run read-only against production on the check date (28 days after the owner
-- switched chat_settings.noticed_card on). Set the dates below. Staff are left
-- out. No names, emails, slip texts or working.
--
-- Keep rule (lib/growth/registry.ts): 25%+ of the students shown the card tap
-- Why? or Try one now at least once; at most 15% tap Forget this; and slips
-- kept while the card is on are fixed within 14 days at least as often as
-- slips kept in the 28 days before (small numbers: read it, do not count it).

with params as (
  select timestamptz '2026-12-23 00:00+05:30' as live_from,   -- set to the moment the switch went on
         timestamptz '2027-01-20 00:00+05:30' as live_to
),
staff as (select user_id from public.org_members),
taps as (
  select a.user_id,
         a.metadata->>'action' as action,
         a.metadata->>'line' as line
  from public.user_activity a, params p
  where a.kind = 'surface_viewed'
    and a.metadata->>'surface' = 'v_noticed'
    and a.created_at >= p.live_from and a.created_at < p.live_to
    and a.user_id not in (select user_id from staff)
),
students as (
  select user_id,
         bool_or(action = 'shown') as shown,
         bool_or(action in ('why', 'try')) as engaged,
         bool_or(action = 'why') as why,
         bool_or(action = 'try') as tried,
         bool_or(action = 'forget') as forgot,
         bool_or(action = 'undo') as undid
  from taps
  group by user_id
),
-- Every slip kept in the window or the 28 days before, and whether a right
-- answer in its topic came within 14 days (v_my_slips' fix rule).
slips as (
  select v.user_id, v.created_at, (v.created_at >= p.live_from) as with_card,
         least(
           (select min(a.created_at)
              from public.user_activity a
             where a.user_id = v.user_id
               and a.kind = 'question_practiced'
               and a.created_at > v.created_at
               and (a.metadata ->> 'correct') = 'true'
               and a.ref_id in (select qq.id::text from public.questions qq where qq.subtopic_id = v.subtopic_id)),
           (select min(ma.submitted_at)
              from public.mock_attempts ma
              join public.attempt_answers aa on aa.attempt_id = ma.id
              join public.questions qq on qq.id = aa.question_id and qq.subtopic_id = v.subtopic_id
              join public.options o on o.question_id = aa.question_id and o.is_correct and o.label::text = aa.selected_label
             where ma.user_id = v.user_id
               and ma.status in ('submitted', 'expired')
               and ma.submitted_at > v.created_at)
         ) as fixed_at
  from public.v_slips v, params p
  where v.created_at >= p.live_from - interval '28 days' and v.created_at < p.live_to - interval '14 days'
    and v.user_id not in (select user_id from staff)
)
select
  (select count(*) filter (where shown) from students) as students_shown,
  (select count(*) filter (where shown and engaged) from students) as students_why_or_try,
  round(100.0 * (select count(*) filter (where shown and engaged) from students)
        / nullif((select count(*) filter (where shown) from students), 0)) as engaged_pct,
  (select count(*) filter (where shown and why) from students) as students_why,
  (select count(*) filter (where shown and tried) from students) as students_try,
  (select count(*) filter (where shown and forgot) from students) as students_forget,
  round(100.0 * (select count(*) filter (where shown and forgot) from students)
        / nullif((select count(*) filter (where shown) from students), 0)) as forget_pct,
  (select count(*) filter (where shown and undid) from students) as students_undo,
  (select count(*) from taps where action = 'why' and line = 'slip') as why_on_slip,
  (select count(*) from taps where action = 'why' and line = 'fixed') as why_on_fixed,
  (select count(*) from taps where action = 'why' and line = 'better') as why_on_better,
  (select count(*) filter (where with_card) from slips) as slips_with_card,
  (select count(*) filter (where with_card and fixed_at < created_at + interval '14 days') from slips) as fixed_with_card,
  (select count(*) filter (where not with_card) from slips) as slips_before,
  (select count(*) filter (where not with_card and fixed_at < created_at + interval '14 days') from slips) as fixed_before;
