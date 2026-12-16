-- 0360_sales_by_exam.sql -- the rows behind /dashboard/sales "Sales by exam" (2026-12-16).
--
-- Why: the owner wants sales broken down by exam. A book names its exam (the start of its
-- slug), but a pass covers every exam and records none: not in the Razorpay order notes, not
-- in the checkout_opened event, not on the entitlement. So a pass's exam is worked out.
--
-- The rule, measured on 130 pass sales (2026-09-27 to 2026-12-16):
--   1. the exam the buyer PRACTISED most before paying: questions answered (question_practiced,
--      answer_wrong) and mocks started, the 7 days before the purchase first, then the 30 days.
--      110 of 130 had practice in the 7 days; in 101 of them one exam made up 80%+ of it.
--   2. else the profile (focus_exam, or the only target exam), done in the page's code because
--      exam slugs live in EXAM_REGISTRY, not the database. The profile is TODAY's, not the one at
--      purchase, and 37 buyers chose several exams, so it comes second.
-- Practice after the purchase never counts: a buyer then practises on the exam they paid for, but
-- reading it would let a later change of exam rewrite an old sale.
--
-- This function returns one row per SALE, not per exam, so the rule's second half and the money
-- rules stay in one pure, tested place (src/lib/sales/byExam.ts). Sales are counted exactly as
-- sales_by_period counts them: paid passes (source 'razorpay'; Paddle grants carry it too) and
-- book purchases, a refunded sale a row flagged refunded. The window is IST days, both ends
-- included; p_from null = from the first sale.
--
-- Cost: the practice lookups run per PASS sale (a few hundred at most in a year) on
-- user_activity_user_kind_time_idx and mock_attempts_user_mock_idx. ref_id is text, so it is
-- cast to uuid to reach the questions primary key; the CASE keeps a malformed ref_id (none on
-- 2026-12-16, of 189k rows) from failing the whole page.
--
-- Platform-wide money: service role only, like sales_by_period (the page checks superadmin).

create or replace function public.sales_by_exam(p_from date, p_to date)
returns table (
  kind text,
  refunded boolean,
  amount bigint,
  currency text,
  scope text,
  ebook_slug text,
  practised_exam text,
  focus_exam text,
  target_exams text[]
)
language sql stable
security definer
set search_path = ''
as $$
  with bounds as (
    select
      case when p_from is null then null else p_from::timestamp at time zone 'Asia/Kolkata' end as lo,
      (p_to + 1)::timestamp at time zone 'Asia/Kolkata' as hi
  ),
  sales as (
    select 'p' || e.id::text as sale_id, e.user_id, e.granted_at as at, 'pass'::text as kind,
      e.status = 'revoked' as refunded, coalesce(e.amount_paise, 0)::bigint as amount,
      e.currency, e.scope, null::text as ebook_slug
    from public.entitlements e, bounds w
    where e.source = 'razorpay'
      and (w.lo is null or e.granted_at >= w.lo)
      and e.granted_at < w.hi
    union all
    select 'b' || p.id::text, p.user_id, p.created_at, 'book',
      p.status = 'revoked', p.amount_paise::bigint, 'INR', null, p.ebook_slug
    from public.ebook_purchases p, bounds w
    where (w.lo is null or p.created_at >= w.lo)
      and p.created_at < w.hi
  ),
  -- Answers grouped by question first: a wrong answer writes question_practiced AND
  -- answer_wrong, so this halves the questions lookups, the bulk of the function's cost.
  answered as (
    select s.sale_id, ua.ref_id,
      count(*) filter (where ua.created_at >= s.at - interval '7 days') as n7,
      count(*) as n30
    from sales s
    join public.user_activity ua
      on ua.user_id = s.user_id
     and ua.kind in ('question_practiced', 'answer_wrong')
     and ua.ref_kind = 'question'
     and ua.created_at >= s.at - interval '30 days'
     and ua.created_at < s.at
    where s.kind = 'pass'
    group by 1, 2
  ),
  practice as (
    select a.sale_id, q.exam_id, a.n7, a.n30
    from answered a
    join public.questions q
      on q.id = case
        when a.ref_id ~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then a.ref_id::uuid
      end
    union all
    select s.sale_id, mt.exam_id,
      (ma.started_at >= s.at - interval '7 days')::int, 1
    from sales s
    join public.mock_attempts ma
      on ma.user_id = s.user_id
     and ma.started_at >= s.at - interval '30 days'
     and ma.started_at < s.at
    join public.mock_tests mt on mt.id = ma.mock_id
    where s.kind = 'pass'
  ),
  per_exam as (
    select sale_id, exam_id, sum(n7) as n7, sum(n30) as n30
    from practice
    group by 1, 2
  ),
  pick as (
    select distinct on (pe.sale_id) pe.sale_id, x.name
    from per_exam pe
    join public.exams x on x.id = pe.exam_id
    order by pe.sale_id, pe.n7 desc, pe.n30 desc, x.name
  )
  select s.kind, s.refunded, s.amount, s.currency, s.scope, s.ebook_slug,
    pk.name, sp.focus_exam, sp.target_exams
  from sales s
  left join pick pk on pk.sale_id = s.sale_id
  left join public.student_profiles sp on sp.user_id = s.user_id
  order by s.at;
$$;

comment on function public.sales_by_exam(date, date) is
  'One row per paid sale (pass or book) in the IST days p_from..p_to, with the exam the buyer practised most in the 30 days before paying (the 7 days first) and their profile exams. /dashboard/sales places each under an exam (src/lib/sales/byExam.ts). Migration 0360.';

revoke execute on function public.sales_by_exam(date, date) from public, anon, authenticated;
grant execute on function public.sales_by_exam(date, date) to service_role;
