-- Growth experiment "feature-preview-ask-box" (2026-12-26): the first time a
-- signed-in student meets the "How did you get it?" box, a tinted panel under it
-- plays an 8-second loop of the box in use, with Got it (lib/featurePreview,
-- migration 0382). Once per account ever. Half of accounts get no popup: the
-- 5th character from the end of user_id even (lib/featurePreview/rules
-- previewArm; JS index 31 of the 36-character id = SQL substr position 32).
-- Events: surface_viewed 'ask_box' (the box: shown, calc, guessed, unknown,
-- sent, solution, more, relink) and surface_viewed 'feature_preview' (shown,
-- got_it, closed, once ever per student). Rows written: public.feature_previews.
-- Run read-only against production on the check date (28 days after the box's
-- switch went back on after the push). Set the dates below. Staff are left
-- out (the owner always gets the popup). No names, emails or messages.
--
-- Keep rule (lib/growth/registry.ts): the half shown the popup uses the box (a
-- reason or Send to V, within 7 days of first seeing it) at least 5 points more
-- than the half without it.

with params as (
  select timestamptz '2026-12-27 09:00+05:30' as live_from,   -- set to the moment the switch went on
         timestamptz '2027-01-24 09:00+05:30' as live_to
),
staff as (
  select user_id from public.org_members
  union
  select user_id from public.platform_admins
),
box as (
  select a.user_id, a.metadata->>'action' as action, a.created_at as at
  from public.user_activity a
  where a.kind = 'surface_viewed'
    and a.metadata->>'surface' = 'ask_box'
    and a.user_id not in (select user_id from staff)
),
-- Students who met the box for the FIRST time inside the window (a student who met it earlier is not new to it).
firsts as (
  select b.user_id, min(b.at) as first_at
  from box b
  where b.action = 'shown'
  group by b.user_id
  having min(b.at) >= (select live_from from params) and min(b.at) < (select live_to from params)
),
students as (
  select f.user_id,
         case when ('x' || substr(f.user_id::text, 32, 1))::bit(4)::int % 2 = 0 then 'no popup' else 'popup' end as arm,
         exists (
           select 1 from box b
           where b.user_id = f.user_id
             and b.action in ('calc', 'guessed', 'unknown', 'sent')
             and b.at >= f.first_at and b.at < f.first_at + interval '7 days'
         ) as used,
         exists (
           select 1 from box b
           where b.user_id = f.user_id and b.action = 'sent'
             and b.at >= f.first_at and b.at < f.first_at + interval '7 days'
         ) as sent
  from firsts f
),
popup as (
  select a.metadata->>'action' as action, count(distinct a.user_id) as students
  from public.user_activity a, params p
  where a.kind = 'surface_viewed'
    and a.metadata->>'surface' = 'feature_preview'
    and a.metadata->>'feature' = 'ask_box'
    and a.created_at >= p.live_from and a.created_at < p.live_to
    and a.user_id not in (select user_id from staff)
  group by 1
)
select 'box use, first 7 days' as part,
       arm,
       count(*) as students,
       count(*) filter (where used) as used,
       round(100.0 * count(*) filter (where used) / nullif(count(*), 0), 1) as used_pct,
       round(100.0 * count(*) filter (where sent) / nullif(count(*), 0), 1) as sent_pct
from students
group by arm
union all
select 'popup step: ' || action, null, students, null, null, null
from popup
order by part, arm;
