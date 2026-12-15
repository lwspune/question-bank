-- 0354_v_ask_first.sql
--
-- "How did you get it?" (owner 2026-12-15, step 2 of making V a human-like
-- tutor, V_LEARNING_LOOP.md step 6). An Ask V tap on a bank question the
-- student got WRONG asks for their working before any explanation, with
-- I guessed and Just explain one tap away. V then names the first step where
-- the working parts from the solution and explains from there, the way a
-- tutor finds the slip instead of re-teaching the whole question.
--
-- The question is the chat window's own (lib/chat/askFirst.ts): no request,
-- so it uses none of the student's hourly messages. Mock reviews included
-- (owner, 2026-12-15).
--
-- chat_settings.ask_first: the switch, at /dashboard/chat, apart from
-- try_first (0353) so each can be read and turned off on its own. Default
-- false: switched on by the owner after the push. GET /api/chat/features
-- reports it on only while the AI and explanations are on too.
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS: readChatSettings selects
-- ask_first, and a failed read falls back to the defaults, which switch V's
-- AI off for everyone.

alter table public.chat_settings
  add column if not exists ask_first boolean not null default false;

comment on column public.chat_settings.ask_first is
  'How did you get it? (0354): an Ask V tap on a bank question answered wrong asks for the working first, with I guessed / Just explain. Edited at /dashboard/chat.';
