-- 0368_v_limits_in_free_limits.sql — V's hourly limits in free_limits() (owner, 2026-12-22).
--
-- WHY: the owner asked to make V a reason to buy the Practice Pass, so since
-- 2026-12-22 any pass that lifts the online limits (Practice, paid or trial, as
-- well as Premium) may ask V up to chat_settings.premium_per_person_per_hour
-- messages an hour, and the Practice Pass card says so. A pass perk quotes a
-- live number through a placeholder (lib/billing/perkLimits), filled from
-- free_limits(), because typed numbers drift: on 2026-10-11 the answer limit
-- went 50 -> 30 while /pricing still said 50. The Premium perk had V's 50 and 5
-- typed in. Two keys now carry them:
--   vFreePerHour  chat_settings.per_person_per_hour (free accounts)
--   vPassPerHour  chat_settings.premium_per_person_per_hour (any such pass)
-- Both are null while V's AI answers are off (chat_settings.ai_enabled), and a
-- perk quoting a null limit is hidden: "ask V 50 an hour" sells nothing then.
--
-- WHERE: read from chat_settings, the one-row table /dashboard/chat edits, by
-- the same security-definer function signed-out readers already call, so the
-- /pricing cache (read signed out) and V get them with no extra grant or read.
-- No row (a fresh database before its seed) gives nulls, never an error.
--
-- REJECTED: copying the two limits into paywall_settings (two places to edit
-- one number, the drift this exists to stop); a second function (every plan
-- read would make two calls).
--
-- free_limits() is rebuilt as 0341 left it (checked against production on
-- 2026-12-22) plus two keys. CREATE OR REPLACE keeps its grants.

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
    'pyqsTabMode', s.pyqs_tab_mode,
    'vFreePerHour', (select case when c.ai_enabled then c.per_person_per_hour end from public.chat_settings c limit 1),
    'vPassPerHour', (select case when c.ai_enabled then greatest(c.premium_per_person_per_hour, c.per_person_per_hour) end from public.chat_settings c limit 1)
  )
  from public.paywall_settings s
  limit 1;
$$;
