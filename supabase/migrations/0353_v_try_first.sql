-- 0353_v_try_first.sql
--
-- "Try it first" (owner 2026-12-15, step 1 of making V a human-like tutor,
-- V_LEARNING_LOOP.md step 6). An Ask V tap on a bank question the student has
-- not answered gets an offer before any explanation: Give me a hint, Let me
-- try first, Just explain. 905 of 1,089 Ask V taps in the 14 days to
-- 2026-12-15 (83%) came before any attempt, and V explained every one at once.
--
-- The offer is the chat window's own (lib/chat/tryFirst.ts): no request, so
-- it uses none of the student's hourly messages. "Give me a hint" is a normal
-- message, answered with the question's first idea and no answer.
--
-- chat_settings.try_first: the switch, at /dashboard/chat. Default false:
-- switched on by the owner after the push. GET /api/chat/features reports it
-- on only while the AI and explanations are on too.
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS: readChatSettings selects
-- try_first, and a failed read falls back to the defaults, which switch V's
-- AI off for everyone.

alter table public.chat_settings
  add column if not exists try_first boolean not null default false;

comment on column public.chat_settings.try_first is
  'Try it first (0353): an Ask V tap on an unanswered bank question gets Give me a hint / Let me try first / Just explain before the explanation. Edited at /dashboard/chat.';
