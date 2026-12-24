-- Growth experiment "question-page-try" (2026-12-24): question pages open
-- try-first (tap an option or Show answer, then the verdict and solution) with
-- a Next question button under the answer. Run read-only against production
-- on the check date (21 days after the push). Set the dates below. Staff are
-- left out where a user is known. No names or emails.
--
-- Keep rule (lib/growth/registry.ts): 40%+ of visits that start on a question
-- page from outside go on to a second page (29% in the 7 days to 2026-12-23),
-- and outside arrivals on question pages do not fall.
--
-- A question page = a 5-segment /questions path, except /questions/mpsc/...,
-- whose chapter pages also have 5 segments. A visit starts after 30 minutes
-- with no page view. Desktop visits from outside India are left out (bots).

-- 1. Visits starting on a question page from outside, by source: how many went on.
with params as (
  select timestamptz '2026-12-24 00:00+05:30' as live_from,   -- set to the push time
         timestamptz '2027-01-14 00:00+05:30' as live_to
),
pv as (
  select s.visitor_id, s.created_at, s.path, s.source, s.country, s.device,
         lag(s.created_at) over (partition by s.visitor_id order by s.created_at) as prev_t,
         lead(s.created_at) over (partition by s.visitor_id order by s.created_at) as next_t
  from public.site_events s, params p
  where s.event = 'page_view' and coalesce(s.site, 'www') = 'www'
    and s.created_at >= p.live_from and s.created_at < p.live_to
),
starts as (
  select * from pv
  where (prev_t is null or created_at - prev_t > interval '30 min')
    and source is not null
    and path like '/questions/%' and path not like '/questions/mpsc%'
    and array_length(string_to_array(trim(both '/' from split_part(path, '?', 1)), '/'), 1) = 5
    and not (country <> 'IN' and device = 'desktop')
)
select source, count(*) as visits,
       count(*) filter (where next_t is not null and next_t - created_at <= interval '30 min') as went_on,
       round(100.0 * count(*) filter (where next_t is not null and next_t - created_at <= interval '30 min') / nullif(count(*), 0)) as went_on_pct
from starts
group by rollup (source)
order by visits desc;

-- 2. What the page's visitors did: answers by result and format, Next taps.
with params as (
  select timestamptz '2026-12-24 00:00+05:30' as live_from,
         timestamptz '2027-01-14 00:00+05:30' as live_to
),
staff as (select user_id from public.org_members union select user_id from public.platform_admins)
select e.event,
       coalesce(e.props ->> 'result', e.props ->> 'to') as what,
       coalesce(e.props ->> 'format', e.props ->> 'answered') as detail,
       count(*) as events, count(distinct e.visitor_id) as visitors
from public.site_events e, params p
where e.event in ('question_page_answer', 'question_page_next_click')
  and e.created_at >= p.live_from and e.created_at < p.live_to
  and (e.user_id is null or e.user_id not in (select user_id from staff))
group by 1, 2, 3
order by 1, 2, 3;

-- 3. Signups whose first page was a question page, by source (before: 3 ChatGPT
-- + 1 Bing from 2026-12-01 to 2026-12-23).
with params as (
  select timestamptz '2026-12-24 00:00+05:30' as live_from,
         timestamptz '2027-01-14 00:00+05:30' as live_to
),
staff as (select user_id from public.org_members union select user_id from public.platform_admins)
select sp.acq_source, count(*) as signups
from public.student_profiles sp, params p
where sp.created_at >= p.live_from and sp.created_at < p.live_to
  and sp.user_id not in (select user_id from staff)
  and sp.acq_landing like '/questions/%' and sp.acq_landing not like '/questions/mpsc%'
  and array_length(string_to_array(trim(both '/' from split_part(sp.acq_landing, '?', 1)), '/'), 1) = 5
group by 1
order by 2 desc;
