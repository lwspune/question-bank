-- 0350: V reacts to "thanks" and "ok" (owner, 2026-12-12).
--
-- A typed message that is only a thank-you now gets V's 🙏 on the student's
-- own bubble, and one that is only an "ok" a 👍 (unless V had just asked
-- something). No text reply and no AI call. The rule is lib/chat/reaction.ts.
--
-- Why: in the 30 days to 2026-12-12, 33 of 3,582 typed messages were bare
-- acknowledgements and 32 of them went to the AI (~1,660 tokens each). The one
-- the owner looked at was a new student thanking V's "Your day" card, which
-- the model never sees, so its reply guessed. A reaction is what a person
-- would do.
--
-- 1. chat_interactions.v_reaction: which emoji V put on the message. A column,
--    not the emoji stored as the reply, because the reply column is drawn as
--    V's bubble everywhere (the chat window after a reload, /dashboard/chat,
--    the export) and a reaction is not a bubble. The CHECK keeps it to the two
--    kinds, on a typed message, with no reply: a row cannot be both.
-- 2. chat_conversation_page (0300) counted a conversation only by rows with a
--    reply, so a conversation that was only a thanks would never be listed on
--    /dashboard/chat. It now counts reaction rows too. Same signature, so
--    create or replace keeps its grants (service role only).

alter table public.chat_interactions
  add column v_reaction text;

alter table public.chat_interactions
  add constraint chat_interactions_v_reaction_check
    check (
      v_reaction is null
      or (
        v_reaction in ('thanks', 'like')
        and event_type = 'typed_question'
        and reply is null
        and reply_source is null
      )
    );

comment on column public.chat_interactions.v_reaction is
  'V''s emoji on a typed message instead of a reply (0350): thanks = 🙏, like = 👍. lib/chat/reaction.ts.';

create or replace function public.chat_conversation_page(p_before timestamptz default null, p_limit integer default 100)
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
    and (c.reply is not null or c.v_reaction is not null)
  group by c.conversation_id
  having p_before is null or max(c.created_at) < p_before
  order by last_at desc, c.conversation_id desc
  limit least(greatest(coalesce(p_limit, 100), 1), 500);
$$;
