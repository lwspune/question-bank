-- Growth experiments "feature-preview-hint", "-step-by-step", "-fix-mistakes",
-- "-photo-question" and "-learn" (2026-12-26): the first time a signed-in
-- student meets one of these features, a tinted panel under it plays an
-- 8-second loop of the feature in use, with Got it (lib/featurePreview,
-- migrations 0382 + 0383). Once per account ever, never two on one visit.
-- Half of accounts get no popup (the 5th character from the end of user_id
-- even; lib/featurePreview/rules previewArm).
--
-- FIRST MEETING. Since 0383 public.feature_previews records the first meeting
-- for BOTH halves: shown = true (the popup played) or false (the no-popup
-- half). shown_at is that moment. So the halves are split by `shown`, not
-- recomputed from the id, and staff are left out (the owner always gets it).
--
-- USE WITHIN 7 DAYS of the first meeting, per feature:
--   hint            surface_viewed 'card_hint' action 'open'
--   step_by_step    a step_check_answers row (a step's check answered)
--   fix_mistakes    a drill_started event (/drill served a question)
--   photo_question  a v_photos row (a photo sent to V)
--   learn           a learn_visit on a LATER India day (they came back to Learn)
--
-- KNOWN BIAS: the popup half sees at most one preview a visit, so its first
-- meetings of a second feature can land a visit later than the other half's.
-- Small, and it delays the popup half, so it can only understate a lift.
--
-- Run read-only against production on the check date (28 days after the
-- feature_previews switch went on at /dashboard/chat). Set the dates below.
-- No names, emails or messages.
--
-- Keep rule (lib/growth/registry.ts), per feature: the half shown the popup
-- uses it at least 5 points more than the half without it.

with params as (
  select timestamptz '2026-12-27 09:00+05:30' as live_from,   -- set to the moment the switch went on
         timestamptz '2027-01-24 09:00+05:30' as live_to
),
staff as (
  select user_id from public.org_members
  union
  select user_id from public.platform_admins
),
firsts as (
  select fp.user_id, fp.feature, fp.shown, fp.shown_at as at
  from public.feature_previews fp, params p
  where fp.feature in ('hint', 'step_by_step', 'fix_mistakes', 'photo_question', 'learn')
    and fp.shown_at >= p.live_from and fp.shown_at < p.live_to
    and fp.user_id not in (select user_id from staff)
),
used as (
  select f.*,
    case f.feature
      when 'hint' then exists (
        select 1 from public.user_activity a
        where a.user_id = f.user_id and a.kind = 'surface_viewed'
          and a.metadata->>'surface' = 'card_hint' and a.metadata->>'action' = 'open'
          and a.created_at >= f.at and a.created_at < f.at + interval '7 days')
      when 'step_by_step' then exists (
        select 1 from public.step_check_answers s
        where s.user_id = f.user_id
          and s.created_at >= f.at and s.created_at < f.at + interval '7 days')
      when 'fix_mistakes' then exists (
        select 1 from public.user_activity a
        where a.user_id = f.user_id and a.kind = 'drill_started'
          and a.created_at >= f.at and a.created_at < f.at + interval '7 days')
      when 'photo_question' then exists (
        select 1 from public.v_photos v
        where v.user_id = f.user_id
          and v.created_at >= f.at and v.created_at < f.at + interval '7 days')
      when 'learn' then exists (
        select 1 from public.user_activity a
        where a.user_id = f.user_id and a.kind = 'learn_visit'
          and (a.created_at at time zone 'Asia/Kolkata')::date > (f.at at time zone 'Asia/Kolkata')::date
          and a.created_at < f.at + interval '7 days')
    end as used
  from firsts f
),
popup as (
  select a.metadata->>'feature' as feature, a.metadata->>'action' as action, count(distinct a.user_id) as students
  from public.user_activity a, params p
  where a.kind = 'surface_viewed'
    and a.metadata->>'surface' = 'feature_preview'
    and a.metadata->>'feature' in ('hint', 'step_by_step', 'fix_mistakes', 'photo_question', 'learn')
    and a.created_at >= p.live_from and a.created_at < p.live_to
    and a.user_id not in (select user_id from staff)
  group by 1, 2
)
select feature,
       case when shown then 'popup' else 'no popup' end as arm,
       count(*) as students,
       count(*) filter (where used) as used,
       round(100.0 * count(*) filter (where used) / nullif(count(*), 0), 1) as used_pct
from used
group by feature, shown
union all
select feature, 'popup step: ' || action, students, null, null
from popup
order by feature, arm;
