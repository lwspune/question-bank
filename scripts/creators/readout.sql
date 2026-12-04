-- The creator programme's readout (migration 0316; experiment "creators" on
-- /dashboard/growth). Read-only. Per creator: students who joined through
-- their link, students who bought anything, and purchases (passes + ebooks,
-- refunds left out) made while the creator was active. Money owed is
-- `npm run creators -- report`, which also takes off Razorpay's fee.
--
-- Rule: keep the programme if 20+ creators each bring 10+ sign-ups and their
-- students make 50+ purchases within 6 weeks of the first creator starting.

with friends as (
  select r.referrer_id as creator_id, r.friend_id
    from public.referrals r
   where r.via_creator
),
purchases as (
  select e.user_id, e.granted_at as paid_at
    from public.entitlements e
   where e.source = 'razorpay' and e.status <> 'revoked' and e.provider_ref is not null
  union all
  select b.user_id, b.created_at
    from public.ebook_purchases b
   where b.status = 'active'
)
select c.handle,
       c.started_at::date                                  as started,
       c.ended_at::date                                    as ended,
       count(distinct f.friend_id)                         as signups,
       count(distinct p.user_id)                           as buyers,
       count(p.user_id)                                    as purchases
  from public.creators c
  left join friends f   on f.creator_id = c.user_id
  left join purchases p on p.user_id = f.friend_id
                       and p.paid_at >= c.started_at
                       and (c.ended_at is null or p.paid_at < c.ended_at)
 group by c.handle, c.started_at, c.ended_at
 order by signups desc, c.handle;

-- The rule's totals:
-- select count(*) filter (where signups >= 10) as creators_with_10, sum(purchases) as purchases from (<query above>) t;
