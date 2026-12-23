-- 0371_ask_how_card.sql
--
-- "How did you get it?" on the question card (owner 2026-12-23, experiment
-- ask-how-line). V asks for a student's working before it explains a wrong
-- pick (0354, lib/chat/askFirst), but only after a wrong pick AND an Ask V
-- tap: in the 7 days to 2026-12-23 that happened 56 times, against 3,818
-- wrong answers on bank cards by 788 students. This puts the same question on
-- the card, under a wrong answer, as one of the moments of "the one line"
-- (lib/questions/teachingMoment, last in the order). Tell V how opens V's
-- existing ask-first flow; Not now folds the line away. Once per question per
-- student, ever: the shown row's dedupe key carries no day.
--
-- public.chat_settings.ask_how_card: the switch, at /dashboard/chat. Default
-- false: switched on by the owner after the push. It also needs the AI,
-- explanations and ask_first on (the practice route checks all four).
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS: readChatSettings selects
-- ask_how_card, and a failed read falls back to the defaults, which switch
-- V's AI off for everyone. Additive: the deployed app never reads the new
-- column, so applying early is safe.

alter table public.chat_settings
  add column if not exists ask_how_card boolean not null default false;

comment on column public.chat_settings.ask_how_card is
  '"How did you get it?" under a wrong answer on a bank question card (0371, lib/questions/teachingMoment). Needs ai_enabled, explain_enabled and ask_first. Off by default.';
