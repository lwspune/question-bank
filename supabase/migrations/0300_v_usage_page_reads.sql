-- 0300: /dashboard/chat (V usage) reads totals, not rows.
--
-- The page read every chat_interactions row twice over (5,880 rows in 6
-- sequential pages for the tiles, 2,641 again in 3 pages for the
-- conversations), then downloaded every auth account (4,460, 5 pages) to name
-- ~600 people, and drew all 2,465 typed questions with V's replies: ~4 s of
-- reads and ~3 MB of page on 2026-11-29, growing with every message. Measured
-- per loader in DECISIONS_HISTORY.md.
--
-- Four read-only functions, service role only, so the page reads a handful of
-- rows plus the 100 conversations and 100 typed questions it shows:
--
-- 1. chat_event_counts(): rows per (event_type, question_id). The tiles, the
--    button-tap table, the builder funnel and the step chips are all counts of
--    these. v_followup is left out: a late answer is neither an open nor a tap
--    (the old JS summary counted the 10 of them as "Questions asked").
-- 2. chat_conversation_stats(): one row. A conversation counts when it holds an
--    exchange (a typed question, button tap or late answer WITH a reply), the
--    same rule as lib/chat/conversation groupConversations; the CHECKs
--    guarantee a typed question has text and a tap has its id, so "has a reply"
--    is the whole test.
-- 3. chat_conversation_page(p_before, p_limit): the newest conversations by
--    their last exchange, older than p_before. Paged by time, not offset: an
--    offset shifts whenever a message arrives. The page reads the rows of
--    just these ids.
-- 4. auth_user_names(p_ids): names for these accounts only. security definer
--    because auth.users is not readable through the API; it returns only id,
--    email and the two name fields, and only to the service role.

create function public.chat_event_counts()
returns table (event_type text, question_id text, n integer)
language sql
stable
security invoker
set search_path = ''
as $$
  select c.event_type, c.question_id, count(*)::integer
  from public.chat_interactions c
  where c.event_type in ('launcher_open', 'faq_click', 'typed_question', 'builder_step', 'hourly_limit', 'step_by_step')
  group by c.event_type, c.question_id;
$$;

comment on function public.chat_event_counts() is
  'V usage: chat_interactions rows per event type and button/step id (late answers left out). Service role only; /dashboard/chat.';

create function public.chat_conversation_stats()
returns table (conversations integer, helpful integer, not_helpful integer, late_answers integer, late_read integer)
language sql
stable
security invoker
set search_path = ''
as $$
  select
    (count(distinct c.conversation_id) filter (where c.reply is not null))::integer,
    (count(*) filter (where c.feedback = 1))::integer,
    (count(*) filter (where c.feedback = -1))::integer,
    (count(*) filter (where c.event_type = 'v_followup'))::integer,
    (count(*) filter (where c.event_type = 'v_followup' and c.seen_at is not null))::integer
  from public.chat_interactions c
  where c.conversation_id is not null
    and c.event_type in ('typed_question', 'faq_click', 'v_followup');
$$;

comment on function public.chat_conversation_stats() is
  'V usage: conversations with an exchange, thumbs up/down, late answers written and read. Service role only; /dashboard/chat.';

create function public.chat_conversation_page(p_before timestamptz default null, p_limit integer default 100)
returns table (conversation_id uuid, last_at timestamptz)
language sql
stable
security invoker
set search_path = ''
as $$
  select c.conversation_id, max(c.created_at) as last_at
  from public.chat_interactions c
  where c.conversation_id is not null
    and c.event_type in ('typed_question', 'faq_click', 'v_followup')
    and c.reply is not null
  group by c.conversation_id
  having p_before is null or max(c.created_at) < p_before
  order by last_at desc, c.conversation_id desc
  limit least(greatest(coalesce(p_limit, 100), 1), 500);
$$;

comment on function public.chat_conversation_page(timestamptz, integer) is
  'V usage: newest conversations by last exchange, older than p_before (time-paged). Service role only; /dashboard/chat.';

create function public.auth_user_names(p_ids uuid[])
returns table (id uuid, email text, name text, full_name text)
language sql
stable
security definer
set search_path = ''
as $$
  select u.id, u.email::text, u.raw_user_meta_data ->> 'name', u.raw_user_meta_data ->> 'full_name'
  from auth.users u
  where u.id = any (p_ids);
$$;

comment on function public.auth_user_names(uuid[]) is
  'Display-name fields for these accounts only (lib/supabase/authUsers namesForUserIds). Service role only.';

-- REVOKE FROM PUBLIC alone leaves the explicit anon/authenticated grants Supabase adds.
revoke execute on function public.chat_event_counts() from public, anon, authenticated;
revoke execute on function public.chat_conversation_stats() from public, anon, authenticated;
revoke execute on function public.chat_conversation_page(timestamptz, integer) from public, anon, authenticated;
revoke execute on function public.auth_user_names(uuid[]) from public, anon, authenticated;
grant execute on function public.chat_event_counts() to service_role;
grant execute on function public.chat_conversation_stats() to service_role;
grant execute on function public.chat_conversation_page(timestamptz, integer) to service_role;
grant execute on function public.auth_user_names(uuid[]) to service_role;
