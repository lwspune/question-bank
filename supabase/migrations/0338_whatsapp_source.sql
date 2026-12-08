-- 0338_whatsapp_source.sql
--
-- Where a student answered the WhatsApp ask (owner, 2026-12-08).
--
-- Until now the ask lived only on the mock result page: 136 students were ever
-- asked and 109 said yes (80%), while 1,092 had a mobile on file. The ask now
-- also follows a saved number in the mobile box (after a download or 5
-- answers) and appears once on /me. This column is the consent record's
-- "where", beside whatsapp_prompted_at, which already holds "when" (every
-- decision, yes or no, stamps it; lib/profile/whatsapp.ts
-- whatsappDecisionFields). It also tells us which ask works.
--
-- Values: mock_result · mobile_sheet · me · account. NULL for the decisions
-- made before this migration, whose place was not recorded (all on the mock
-- result card or the /account toggle; no way to tell which).
--
-- Rejected: a CHECK that a yes needs a mobile on file. Six students said yes
-- through the /account toggle without one, and such a CHECK is re-tested on
-- every later UPDATE of their row, so their next profile save would fail. A
-- yes without a number harms no one: nothing can be sent to it. The sender
-- (not built yet) reads only rows with both.
--
-- Nothing is SENT on WhatsApp yet; this is capture only.

alter table public.student_profiles
  add column whatsapp_source text
    constraint student_profiles_whatsapp_source_check
    check (whatsapp_source is null or whatsapp_source in ('mock_result', 'mobile_sheet', 'me', 'account'));

comment on column public.student_profiles.whatsapp_source is
  'Where the student last answered the WhatsApp ask (0338): mock_result, mobile_sheet, me or account. NULL for decisions before 0338. When = whatsapp_prompted_at.';
