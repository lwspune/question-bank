-- 0310: find one account by email, in the database.
--
-- Why: granting free premium (/dashboard/students/<id>, /dashboard/entitlements)
-- resolved the email with auth.admin.listUsers({ perPage: 1000 }), which
-- returns ONE page: the NEWEST 1,000 accounts. On 2026-12-04 there were 5,279,
-- so every student who signed up before the newest thousand got "No account
-- for that email. Ask the student to sign up first" while their own profile
-- page was open. Paging all accounts would work but downloads every account
-- (6 calls, growing) to find one; this reads one row.
--
-- Same shape as 0300's auth_user_names: security definer over auth.users,
-- empty search_path, service role only. An email with no account returns
-- null. Case and surrounding spaces are ignored, as the grant form ignores
-- them. Several rows can share an email only for SSO accounts (the unique
-- index is partial on is_sso_user = false); the oldest wins, deterministically.

create function public.auth_user_id_by_email(p_email text)
returns uuid
language sql
stable
security definer
set search_path = ''
as $$
  select u.id
  from auth.users u
  where lower(u.email) = lower(btrim(p_email))
  order by u.created_at
  limit 1;
$$;

comment on function public.auth_user_id_by_email(text) is
  'The account id for this email (case-insensitive), or null. lib/entitlements/admin grantEntitlement. Service role only.';

-- REVOKE FROM PUBLIC alone leaves the explicit anon/authenticated grants Supabase adds.
revoke execute on function public.auth_user_id_by_email(text) from public, anon, authenticated;
grant execute on function public.auth_user_id_by_email(text) to service_role;
