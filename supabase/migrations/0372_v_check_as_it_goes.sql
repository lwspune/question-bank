-- 0372_v_check_as_it_goes.sql
--
-- V checks as it goes (owner 2026-12-23, step 3 of the no-dollars tutor plan,
-- experiment v-check-as-it-goes). When V explains a question in 3 or more
-- numbered steps, it ends its one reply with hidden check lines (lib/chat/
-- checkLine.ts): the step the check comes after, a short question, the right
-- answer and two wrong ones, each with a line on why. Code takes the lines off,
-- shows the steps up to the check, asks it with three buttons and grades the tap
-- itself: no second AI call. After "Give me a hint" the hint ends with one check
-- on the next step. In the 7 days to 2026-12-23 V explained 336 questions to
-- 179 students; repeats are rare (1,830 explanations on 1,558 questions in 30
-- days), so a check is kept with its reply, not reused.
--
-- public.chat_settings.check_as_it_goes: the switch, at /dashboard/chat.
-- Default false: switched on by the owner after the push. It also needs the AI
-- and explanations on (lib/chat/checkLine checksOn).
--
-- On the reply's own row (public.chat_interactions), like understood (0182):
--   reply_check  the check as shown, options in the order shown:
--                {"after": n, "question": "...", "options": [{"text": "...",
--                "why": "..." | null}, x3], "right": i}. Signed-in AI replies only.
--   check_pick   the option tapped (0 to 2), or -1 for Skip. First tap wins.
--   check_at     when.
-- A wrong pick also writes a v_not_understood row (surface v_check) so the
-- question reaches the Review list, once per question per day, by the route.
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS: readChatSettings selects
-- check_as_it_goes, and a failed read falls back to the defaults, which switch
-- V's AI off for everyone. Additive: the deployed app never reads the new
-- columns, so applying early is safe.

alter table public.chat_settings
  add column if not exists check_as_it_goes boolean not null default false;

comment on column public.chat_settings.check_as_it_goes is
  'V checks as it goes (0372, lib/chat/checkLine): an explanation of 3+ steps pauses with one check graded by code. Needs ai_enabled and explain_enabled. Off by default.';

alter table public.chat_interactions
  add column if not exists reply_check jsonb,
  add column if not exists check_pick smallint,
  add column if not exists check_at timestamptz;

alter table public.chat_interactions
  add constraint chat_interactions_reply_check_shape check (
    reply_check is null
    or (
      event_type = 'typed_question'
      and reply_source = 'ai'
      and user_id is not null
      and jsonb_typeof(reply_check) = 'object'
      and jsonb_typeof(reply_check -> 'options') = 'array'
      and jsonb_array_length(reply_check -> 'options') = 3
      and (reply_check ->> 'right') in ('0', '1', '2')
      and octet_length(reply_check::text) <= 3000
    )
  ),
  add constraint chat_interactions_check_pick_shape check (
    (check_pick is null) = (check_at is null)
    and (check_pick is null or (reply_check is not null and check_pick between -1 and 2))
  );

comment on column public.chat_interactions.reply_check is
  'The check V paused its explanation with, options in the order shown (0372, lib/chat/checkLine). Null when the reply had none.';
comment on column public.chat_interactions.check_pick is
  'The check option the student tapped (0-2), -1 = Skip (0372). First tap wins.';
