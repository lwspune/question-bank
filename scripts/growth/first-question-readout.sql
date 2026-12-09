-- Readout for the growth experiment "first-question" (owner, 2026-12-09).
-- Read-only. Run in the Supabase SQL editor (or psql) on production.
--
-- Half of new accounts (the THIRD-TO-LAST character of the id is odd:
-- firstQuestionArm) get one real question on their first day: after their
-- first download (that paper's first question) and after the welcome
-- screen's exam step (the exam's question of the day). Set the dates to the
-- push date and 21 days after it; read once the last signup is 8 days old.
--
-- Groups: "download" = a free download within 24 h of signing up (the card's
-- main target), "welcome" = finished the welcome screen in 24 h without one.
--
-- Before the change (signups 10-30 Nov), day-one answered share:
--   download: card half 33.0% of 327, other half 32.5% of 286
--   welcome:  card half 79.1% of 631, other half 76.1% of 616
-- Rupees per signup over 14 days differ about 2x between the halves by chance
-- alone (welcome 3.07 vs 6.38), so revenue is a look-before-keeping guard.

with params as (
  select timestamptz '2026-12-09 00:00+05:30' as since,
         timestamptz '2026-12-30 00:00+05:30' as until
),
u as (
  select au.id, au.created_at,
    case when ('x' || lpad(substr(au.id::text, 34, 1), 8, '0'))::bit(32)::int % 2 = 1 then 'card' else 'none' end as arm
  from auth.users au, params p
  where au.created_at >= p.since and au.created_at < p.until
    and not exists (select 1 from org_members m where m.user_id = au.id)
    and not exists (select 1 from platform_admins x where x.user_id = au.id)
),
g as (
  select u.*,
    exists (select 1 from free_downloads f where f.user_id = u.id and f.created_at < u.created_at + interval '1 day') as dl0,
    (sp.onboarded_at is not null and sp.onboarded_at < u.created_at + interval '1 day') as welcomed,
    exists (select 1 from user_activity a where a.user_id = u.id
            and a.kind in ('question_practiced', 'mock_started', 'drill_started', 'answer_wrong', 'answer_correct')
            and a.created_at < u.created_at + interval '1 day') as ans0,
    exists (select 1 from user_activity a where a.user_id = u.id
            and a.kind in ('question_practiced', 'mock_started', 'drill_started', 'answer_wrong', 'answer_correct', 'learn_visit', 'note_checkpoint')
            and a.created_at >= u.created_at + interval '1 day' and a.created_at < u.created_at + interval '8 days') as back7,
    exists (select 1 from user_activity c where c.user_id = u.id and c.kind = 'surface_viewed'
            and c.metadata->>'surface' = 'first_question') as shown,
    exists (select 1 from user_activity c join user_activity a
              on a.user_id = c.user_id and a.kind = 'question_practiced' and a.ref_id = c.ref_id
            where c.user_id = u.id and c.kind = 'surface_viewed' and c.metadata->>'surface' = 'first_question') as card_answered,
    (select count(*) from entitlements e where e.user_id = u.id and e.source = 'razorpay'
       and e.created_at < u.created_at + interval '14 days')
    + (select count(*) from ebook_purchases b where b.user_id = u.id and b.status = 'active'
       and b.created_at < u.created_at + interval '14 days') as buys14,
    coalesce((select sum(e.amount_paise) from entitlements e where e.user_id = u.id and e.source = 'razorpay'
       and e.created_at < u.created_at + interval '14 days'), 0)
    + coalesce((select sum(b.amount_paise) from ebook_purchases b where b.user_id = u.id and b.status = 'active'
       and b.created_at < u.created_at + interval '14 days'), 0) as paise14
  from u left join student_profiles sp on sp.user_id = u.id
)
select arm,
  case when dl0 then 'download' when welcomed then 'welcome' else 'other' end as grp,
  count(*) as signups,
  round(100.0 * avg(ans0::int), 1) as answered_day1_pct,
  round(100.0 * avg(back7::int), 1) as back_7d_pct,
  count(*) filter (where shown) as card_shown,
  count(*) filter (where card_answered) as card_answered,
  sum(buys14) as buys_14d,
  round(avg(paise14) / 100.0, 2) as rupees_per_signup_14d
from g
group by 1, 2
order by 2, 1;
