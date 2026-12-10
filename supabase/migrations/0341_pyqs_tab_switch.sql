-- 0341_pyqs_tab_switch.sql — the PYQs tab switch (owner, 2026-12-10).
--
-- WHY: the PYQs tab is in a 50/50 trial (experiment pyqs-tab-2, lib/pyqs/
-- tabSplit): half of signed-in students get the new PYQs pages, half the old
-- filtered bank (/browse). On 2026-12-10 the owner decided the new tab goes to
-- everyone on 22 Dec unless it does worse, and asked for a way back that needs
-- no deploy: the 2026-12-05 rollback of the first run took a code change and a
-- push. One column now says which tab signed-in students get:
--   split  the trial: the half comes from the account id (today's behaviour)
--   new    the new PYQs pages for everyone
--   old    /browse for everyone, the superadmin included
-- Signed-out visitors keep the new tab in every position: their browser never
-- asks the server who they are (that is what keeps anonymous pages fast), so
-- no setting can reach them without a request on every page view.
--
-- WHERE: on paywall_settings, the one-row settings table /dashboard/pricing
-- already edits (superadmin, service role), and handed out by free_limits(),
-- which signed-out readers may call. The header reads it through a 60-second
-- cache that a save clears (lib/pyqs/tabModeServer), and V reads it with the
-- limits it already reads on every message, so the switch costs no extra read.
--
-- REJECTED: a new settings table (one more grant and RLS policy for a single
-- value that sits naturally beside the other site-wide switches); an
-- environment variable (a flip would need a deploy, the thing to avoid).
--
-- free_limits() is rebuilt as 0325 left it (checked against production on
-- 2026-12-10) plus one key. CREATE OR REPLACE keeps its grants.

alter table public.paywall_settings
  add column pyqs_tab_mode text not null default 'split'
  constraint paywall_settings_pyqs_tab_mode_ck check (pyqs_tab_mode in ('split', 'new', 'old'));

comment on column public.paywall_settings.pyqs_tab_mode is
  'Which PYQs tab signed-in students get: split (the pyqs-tab-2 trial, by account id), new (PYQs pages for all) or old (/browse for all). Migration 0341.';

create or replace function public.free_limits()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'reveals', s.free_reveals_per_day,
    'intlReveals', s.intl_free_reveals_per_day,
    'drill', s.free_drill_per_day,
    'saves', s.free_save_limit,
    'mocks', s.free_mock_limit,
    'chapterTests', s.free_chapter_test_limit,
    'projectionDays', s.projection_trial_days,
    'papersPerDay', s.mock_papers_per_day,
    'practiceTestsPerDay', s.free_practice_tests_per_day,
    'answerCheckPricePaise', s.answer_check_price_paise,
    'scoreReportPricePaise', s.score_report_price_paise,
    'pyqsTabMode', s.pyqs_tab_mode
  )
  from public.paywall_settings s
  limit 1;
$$;
