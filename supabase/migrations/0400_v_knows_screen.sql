-- 0400_v_knows_screen.sql
--
-- V knows what is on the student's screen (owner, 2026-12-31, src/lib/chat/onScreen.ts).
-- V was told the page's address and never the question on it, so "Why did I get
-- it wrong?" typed right after an answer had no question to go with. The tab now remembers the question last answered; V offers
-- it, and reads it into a message only when the message is about it.
--
-- chat_settings.knows_screen: the switch, at /dashboard/chat. Off until the owner
-- turns it on. Needs ai_enabled and explain_enabled.
--
-- No table: the last answer stays in the student's own tab (sessionStorage), and
-- the "different question" list reads user_activity with their login, as V's
-- recent_questions tool does.
--
-- APPLY BEFORE THE DEPLOY that reads it: readChatSettings selects knows_screen,
-- and a failed read falls back to the defaults, which switch V's AI off for
-- everyone. Additive: the deployed app never reads the new column.

set local lock_timeout = '3s';

alter table public.chat_settings
  add column if not exists knows_screen boolean not null default false;

comment on column public.chat_settings.knows_screen is
  'V knows the question just answered and the notes topic on the page (0400, src/lib/chat/onScreen). Needs ai_enabled and explain_enabled.';
