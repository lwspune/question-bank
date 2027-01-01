-- Experiment v-pass-talk (lib/chat/passTalk.ts, 2026-12-29): at the day's free answers, does V saying what the
-- student did today, pointing at the card and offering a free way on sell more passes than "come back tomorrow"?
--
-- The halves: an ODD seventh-to-last character of the user id gets the new words (passTalkArm). Students are
-- those whose explain_question met the limit, signed in, on www, not staff. Read-only:
--   psql "$SUPABASE_DB_URL" -X -f scripts/chat/pass-talk-readout.sql
-- Set the window to days the change was live (India time). Per half, within a day of the student's first refusal:
-- opened checkout, bought a pass, and sent V another message within 30 minutes (stayed instead of leaving).
-- Read 30 of the new replies by hand too (second query): a wrong count, a promise of marks or pressure fails it.

\set from '''2027-01-02'''
\set to   '''2027-01-29'''

with refused as (
  select c.user_id, min(c.created_at) as at
  from chat_interactions c
  where c.event_type = 'typed_question' and c.user_id is not null and c.site is distinct from 'intl'
    and c.created_at >= (:from::date)::timestamp - interval '5 hours 30 minutes'
    and c.created_at < (:to::date + 1)::timestamp - interval '5 hours 30 minutes'
    and exists (select 1 from jsonb_array_elements(case when jsonb_typeof(c.tool_calls) = 'array' then c.tool_calls else '[]' end) t
                where t->>'name' = 'explain_question' and t->>'result' like 'The student has used today%free answers%')
    and c.user_id not in (select user_id from org_members union select user_id from platform_admins)
  group by 1
)
select case when (position(substr(user_id::text, length(user_id::text) - 6, 1) in '0123456789abcdef') - 1) % 2 = 1
            then 'talk' else 'plain' end as half,
  count(*) as students,
  count(*) filter (where exists (select 1 from user_activity a where a.user_id = r.user_id and a.kind = 'paywall_event'
    and a.metadata->>'step' = 'checkout_opened' and a.created_at between r.at and r.at + interval '1 day')) as checkout_1d,
  count(*) filter (where exists (select 1 from entitlements e where e.user_id = r.user_id and e.source = 'razorpay'
    and e.created_at between r.at and r.at + interval '1 day')) as bought_1d,
  count(*) filter (where exists (select 1 from chat_interactions n where n.user_id = r.user_id and n.event_type = 'typed_question'
    and n.created_at > r.at and n.created_at <= r.at + interval '30 minutes')) as stayed_30m
from refused r group by 1 order by 1;

select c.created_at, c.message, c.reply
from chat_interactions c
where c.event_type = 'typed_question' and c.user_id is not null
  and c.created_at >= (:from::date)::timestamp - interval '5 hours 30 minutes'
  and c.tool_calls::text like '%An offer card for the%'
order by c.created_at desc limit 30;
