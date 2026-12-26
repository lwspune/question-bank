-- 0384: V remembers earlier chats (owner, 2026-12-26; V_SPEC.md section 0, step 2).
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS. The student brief (0381) calls
-- v_my_recent_chats() and "Clear chat" calls v_forget_my_chats(); both fail
-- alone (the brief loses its earlier-chat lines, Clear chat still clears the
-- screen), so a missing function breaks nothing else, but the feature is dark
-- until this is applied.
--
-- WHAT. V's student brief gains a few lines about the student's last chats
-- with V (lib/chat/chatMemory.ts), built by code from what they typed, so V
-- can pick up where they left off. No AI summary is stored: the messages are
-- already kept in chat_interactions (0127, 0159; /privacy says so), so this
-- adds a READ of the caller's own rows and a cutoff, not a new copy.
--
-- WHY A DEFINER FUNCTION. chat_interactions has row security on and no
-- policies (service role only, 0127), and the brief reads everything else
-- through the student's own login. v_my_recent_chats() takes no id and reads
-- auth.uid() alone, the v_my_slips pattern (0355, 0367), so no caller can ask
-- for another student's chats. Signed out, auth.uid() is null: no rows.
--
-- WHAT IT RETURNS. The caller's typed messages to V (event_type
-- 'typed_question') of the last 30 days, newest first, at most 80, after
-- their Clear chat cutoff: conversation, time, page, the message (first 300
-- characters; emails and phone numbers were masked before storing), whether
-- it was about a tapped question, that question's chapter (PUBLIC questions
-- only), and their "Did you understand?" answer and thumbs on V's reply.
-- `conversation_id is not null` lets it use chat_interactions_user_recent_idx;
-- rows without one predate 0159 (October), far outside 30 days.
--
-- THE CUTOFF. v_chat_forget holds one row per student who tapped Clear chat:
-- the time of the last tap. Nothing before it is returned. The messages stay
-- stored (as /privacy says); V only stops using them. Row security on with no
-- policies: only the two definer functions touch it.
--
-- REJECTED. An AI summary of each chat (more to go wrong, a model call per
-- chat, a second copy of what they said); deleting the messages on Clear chat
-- (the dashboard's conversations and the eval cases read them, and /privacy
-- already promises they are kept to improve V).

create table if not exists public.v_chat_forget (
  user_id      uuid primary key references auth.users(id) on delete cascade,
  forgotten_at timestamptz not null default now()
);

comment on table public.v_chat_forget is
  'V chat memory (0384): the last time each student tapped Clear chat in V''s window. v_my_recent_chats returns nothing from before it. Touched only by v_forget_my_chats and v_my_recent_chats.';

alter table public.v_chat_forget enable row level security;
revoke all on table public.v_chat_forget from anon, authenticated;

create or replace function public.v_my_recent_chats()
returns table (
  conversation_id uuid,
  created_at      timestamptz,
  page_path       text,
  message         text,
  asked           boolean,
  chapter_name    text,
  understood      boolean,
  feedback        smallint
)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select
    ci.conversation_id,
    ci.created_at,
    ci.page_path,
    left(ci.message, 300),
    ci.asked_question_id is not null or ci.asked_notes_item is not null,
    ch.name,
    ci.understood,
    ci.feedback
  from public.chat_interactions ci
  left join public.questions q on q.id = ci.asked_question_id and q.visibility = 'PUBLIC'
  left join public.chapters ch on ch.id = q.chapter_id
  where ci.user_id = auth.uid()
    and ci.conversation_id is not null
    and ci.event_type = 'typed_question'
    and ci.message is not null
    and ci.created_at > now() - interval '30 days'
    and ci.created_at > coalesce(
      (select f.forgotten_at from public.v_chat_forget f where f.user_id = auth.uid()),
      '-infinity'::timestamptz
    )
  order by ci.created_at desc
  limit 80;
$$;

comment on function public.v_my_recent_chats() is
  'V chat memory (0384): the caller''s own typed messages to V of the last 30 days after their Clear chat cutoff, newest first, at most 80, with page, tapped-question flag and chapter (PUBLIC only), understood and thumbs. Reads auth.uid() only.';

revoke all on function public.v_my_recent_chats() from public, anon;
grant execute on function public.v_my_recent_chats() to authenticated;

create or replace function public.v_forget_my_chats()
returns void
language sql
volatile
security definer
set search_path = public, pg_temp
as $$
  insert into public.v_chat_forget (user_id, forgotten_at)
  select auth.uid(), now()
  where auth.uid() is not null
  on conflict (user_id) do update set forgotten_at = excluded.forgotten_at;
$$;

comment on function public.v_forget_my_chats() is
  'V chat memory (0384): Clear chat in V''s window. Sets the caller''s cutoff to now, so v_my_recent_chats returns nothing from before it. Does nothing signed out.';

revoke all on function public.v_forget_my_chats() from public, anon;
grant execute on function public.v_forget_my_chats() to authenticated;
