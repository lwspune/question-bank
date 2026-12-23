-- Check as it goes (2026-12-23, migration 0372, experiment v-check-as-it-goes):
-- one quick question inside V's explanation or after its hint, signed-in only.
-- Run read-only against production at the end of the window: set from_ts to the
-- day chat_settings.check_as_it_goes was switched on.
--
-- The rule: keep it if 35%+ of the checks shown get an answer (not a skip), the
-- Yes share of "Did you understand?" under explanations is not lower than in the
-- 28 days before, and V's extra cost stays under US$0.50 a week.
--
-- A check left with no pick is one the student never answered (closed V, or
-- typed instead). Staff are left out. No names, emails or messages returned.

begin read only;
with params as (
  select timestamptz '2026-12-23 00:00+05:30' as from_ts, now() as to_ts
),
staff as (select user_id from public.org_members),
rows as (
  select c.*, c.created_at >= (select from_ts from params) as after_on
  from public.chat_interactions c
  where c.event_type = 'typed_question' and c.reply_source = 'ai' and c.user_id is not null
    and c.created_at >= (select from_ts from params) - interval '28 days'
    and c.created_at < (select to_ts from params)
    and c.user_id not in (select user_id from staff)
),
checks as (
  select r.*,
         case when r.check_pick is null then 'left'
              when r.check_pick = -1 then 'skipped'
              when r.check_pick = (r.reply_check ->> 'right')::int then 'right'
              else 'wrong' end as outcome,
         (r.reply_check ->> 'after')::int = 0 as hint_check
  from rows r
  where r.after_on and r.reply_check is not null
),
explanations as (
  select r.after_on, r.understood, r.tokens_out
  from rows r
  where r.tool_calls::text like '%explain_question%'
)
-- 1. The checks: shown, answered, skipped, left; right and wrong among the answered.
select 'checks' as part,
       count(*) as shown,
       count(distinct user_id) as students,
       count(*) filter (where outcome in ('right', 'wrong')) as answered,
       round(100.0 * count(*) filter (where outcome in ('right', 'wrong')) / nullif(count(*), 0), 1) as answered_pct,
       count(*) filter (where outcome = 'skipped') as skipped,
       count(*) filter (where outcome = 'left') as left_unanswered,
       count(*) filter (where outcome = 'right') as right_n,
       count(*) filter (where outcome = 'wrong') as wrong_n,
       count(*) filter (where hint_check) as after_a_hint
from checks
union all
-- 2. "Did you understand?" under explanations, before and with checks.
select case when after_on then 'yes_with_checks' else 'yes_28_days_before' end,
       count(*) filter (where understood is not null),
       null,
       count(*) filter (where understood),
       round(100.0 * count(*) filter (where understood) / nullif(count(*) filter (where understood is not null), 0), 1),
       null, null, null, null, null
from explanations
group by after_on
union all
-- 3. Tokens out per explanation, before and with checks (the check's extra cost).
select case when after_on then 'tokens_out_with_checks' else 'tokens_out_28_days_before' end,
       count(*), null, round(avg(tokens_out))::bigint, null, null, null, null, null, null
from explanations
group by after_on
order by part;

-- 4. Missed checks that reached the Review list.
select count(*) as review_rows, count(distinct user_id) as students
from public.user_activity
where kind = 'v_not_understood' and metadata ->> 'surface' = 'v_check'
  and created_at >= (select timestamptz '2026-12-23 00:00+05:30');
rollback;
