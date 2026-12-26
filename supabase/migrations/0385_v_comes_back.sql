-- 0385: V comes back (owner, 2026-12-26; V_SPEC.md "V knows the student", step 4).
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS. readChatSettings selects
-- come_back, and a failed settings read falls back to the defaults, which
-- switch V's AI off for everyone. The pulse calls v_my_comeback_facts() only
-- while the switch is on, and a failed call is no offer. Additive: the
-- deployed app never reads any of this.
--
-- WHAT. A signed-in student who asked V about a question on an earlier day
-- gets one offer a day to try a question like it: a bubble above V's button
-- ("Last time you asked me about a Vectors question. Want to try one like
-- it?"), and a card in V's window. The rules live in lib/chat/comeBack.ts;
-- this migration holds the switch, a table of offers, and two functions.
--
-- WHY. Of the 688 signed-in students who tapped Ask V on a question in the
-- three weeks to 2026-12-19, 419 came back to the site within 7 days and 217
-- of those never opened V again. A tutor picks up where the student left off.
--
-- public.chat_settings.come_back: 'off' | 'split' | 'on', edited at
--   /dashboard/chat. 'split' = half of accounts (the sixth-to-last character
--   of the user id is odd), experiment v-comes-back. Off by default.
--
-- public.v_comebacks: one row per student per India day an offer was shown,
--   with when it was tapped (Try one) or set aside (Not now). It enforces
--   once a day (primary key), gives the readout its numbers, and lets the
--   rules stop after 3 offers not taken. Row security on, no policies: only
--   the two definer functions touch it.
--
-- v_my_comeback_facts(): the caller's raw facts as jsonb, read by auth.uid()
--   alone (the v_my_recent_chats pattern, 0384): their Ask V questions of the
--   last 8 days after their Clear chat cutoff (latest ask per question,
--   PUBLIC questions with a topic, at most 10), each with its chapter and
--   whether they have practised that topic since; and their last 10 offers.
--   Uses chat_interactions_user_recent_idx and user_activity_user_kind_time_idx.
--
-- v_mark_comeback(question, action): 'shown' records today's offer; 'tap' and
--   'dismiss' stamp it. Refused (false) for a question the caller has not
--   asked V about in 8 days, so the table only ever holds real offers.
--
-- REJECTED. Storing the offer when it is computed (the pulse runs on every
-- page load; only a shown offer is a fact); a push or email version (the
-- due-nudge already reaches students by push and email).

alter table public.chat_settings
  add column if not exists come_back text not null default 'off';

alter table public.chat_settings
  drop constraint if exists chat_settings_come_back_check;
alter table public.chat_settings
  add constraint chat_settings_come_back_check check (come_back in ('off', 'split', 'on'));

comment on column public.chat_settings.come_back is
  'V comes back (0385, lib/chat/comeBack.ts): off, split (half of accounts by the user id''s sixth-to-last character, experiment v-comes-back) or on. Off by default.';

create table if not exists public.v_comebacks (
  user_id      uuid not null references auth.users(id) on delete cascade,
  day          date not null,
  question_id  uuid not null references public.questions(id) on delete cascade,
  shown_at     timestamptz not null default now(),
  tapped_at    timestamptz,
  dismissed_at timestamptz,
  primary key (user_id, day)
);

comment on table public.v_comebacks is
  'V comes back (0385): one row per student per India day an offer was shown (lib/chat/comeBack.ts), with Try one (tapped_at) or Not now (dismissed_at). Touched only by v_mark_comeback and v_my_comeback_facts.';

alter table public.v_comebacks enable row level security;
revoke all on table public.v_comebacks from anon, authenticated;

create or replace function public.v_my_comeback_facts()
returns jsonb
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  with me as (
    select auth.uid() as uid
  ),
  cutoff as (
    select coalesce(
      (select f.forgotten_at from public.v_chat_forget f join me on f.user_id = me.uid),
      '-infinity'::timestamptz
    ) as t
  ),
  asked as (
    select distinct on (ci.asked_question_id) ci.asked_question_id as qid, ci.created_at
    from public.chat_interactions ci
    join me on ci.user_id = me.uid
    cross join cutoff
    where ci.conversation_id is not null
      and ci.event_type = 'typed_question'
      and ci.asked_question_id is not null
      and ci.created_at > now() - interval '8 days'
      and ci.created_at > cutoff.t
    order by ci.asked_question_id, ci.created_at desc
  ),
  asks as (
    select
      a.qid,
      a.created_at,
      ch.name as chapter,
      exists (
        select 1
        from public.user_activity ua
        join public.questions q2
          on q2.id = (case when ua.ref_id ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then ua.ref_id::uuid end)
        where ua.user_id = (select uid from me)
          and ua.kind = 'question_practiced'
          and ua.created_at > a.created_at
          and q2.subtopic_id = q.subtopic_id
      ) as practised
    from asked a
    join public.questions q on q.id = a.qid and q.visibility = 'PUBLIC' and q.subtopic_id is not null
    left join public.chapters ch on ch.id = q.chapter_id
    order by a.created_at desc
    limit 10
  ),
  offers as (
    select c.day, c.question_id, ch.name as chapter, c.tapped_at is not null as tapped, c.dismissed_at is not null as dismissed
    from me
    join public.v_comebacks c on c.user_id = me.uid
    left join public.questions q on q.id = c.question_id
    left join public.chapters ch on ch.id = q.chapter_id
    order by c.day desc
    limit 10
  )
  select case when (select uid from me) is null then null else jsonb_build_object(
    'asks', coalesce(
      (select jsonb_agg(jsonb_build_object('questionId', qid, 'chapter', chapter, 'askedAt', created_at, 'practisedSince', practised) order by created_at desc) from asks),
      '[]'::jsonb
    ),
    'rows', coalesce(
      (select jsonb_agg(jsonb_build_object('day', day, 'questionId', question_id, 'chapter', chapter, 'tapped', tapped, 'dismissed', dismissed) order by day desc) from offers),
      '[]'::jsonb
    )
  ) end;
$$;

comment on function public.v_my_comeback_facts() is
  'V comes back (0385): the caller''s Ask V questions of the last 8 days after their Clear chat cutoff (chapter, practised since) and their last 10 offers, as jsonb. Reads auth.uid() only.';

revoke all on function public.v_my_comeback_facts() from public, anon;
grant execute on function public.v_my_comeback_facts() to authenticated;

create or replace function public.v_mark_comeback(p_question_id uuid, p_action text)
returns boolean
language plpgsql
volatile
security definer
set search_path = public, pg_temp
as $$
declare
  v_uid uuid := auth.uid();
  v_day date := (now() at time zone 'Asia/Kolkata')::date;
  v_done integer;
begin
  if v_uid is null or p_question_id is null or p_action is null or p_action not in ('shown', 'tap', 'dismiss') then
    return false;
  end if;
  if not exists (
    select 1 from public.chat_interactions ci
    where ci.user_id = v_uid
      and ci.conversation_id is not null
      and ci.event_type = 'typed_question'
      and ci.asked_question_id = p_question_id
      and ci.created_at > now() - interval '8 days'
  ) then
    return false;
  end if;
  insert into public.v_comebacks (user_id, day, question_id)
  values (v_uid, v_day, p_question_id)
  on conflict (user_id, day) do nothing;
  update public.v_comebacks
     set tapped_at    = case when p_action = 'tap' then coalesce(tapped_at, now()) else tapped_at end,
         dismissed_at = case when p_action = 'dismiss' then coalesce(dismissed_at, now()) else dismissed_at end
   where user_id = v_uid and day = v_day and question_id = p_question_id;
  get diagnostics v_done = row_count;
  return v_done > 0;
end;
$$;

comment on function public.v_mark_comeback(uuid, text) is
  'V comes back (0385): records today''s offer (shown) or stamps it (tap, dismiss) for the caller; false for a question they have not asked V about in 8 days, or another question than today''s offer.';

revoke all on function public.v_mark_comeback(uuid, text) from public, anon;
grant execute on function public.v_mark_comeback(uuid, text) to authenticated;
