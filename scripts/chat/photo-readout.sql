-- Growth experiment "v-photo" (2026-12-21): a signed-in student sends V a
-- photo of a question; Haiku reads it, V looks for it in the bank, and with
-- no match explains the concept and offers one of ours (lib/chat/photo.ts,
-- migration 0364). Run read-only against production on the check date (28
-- days after the owner switched chat_settings.photo_enabled on). Set the
-- dates below. Staff are left out. No names, emails or photo text.
--
-- Keep rule (lib/growth/registry.ts): 80%+ of photos sent are read into a
-- question; of photos matched to a bank question, at most 30% get "No, it is
-- another one"; and the read costs under $0.001 a photo on average.

with params as (
  select timestamptz '2026-12-22 00:00+05:30' as live_from,   -- SET: when the switch went on
         timestamptz '2027-01-19 00:00+05:30' as live_to
),
staff as (select user_id from public.org_members),
photos as (
  select ph.*,
         jsonb_array_length(coalesce(ph.read->'questions', '[]'::jsonb)) > 0 as has_question
  from public.v_photos ph, params p
  where ph.created_at >= p.live_from and ph.created_at < p.live_to
    and ph.user_id not in (select user_id from staff)
)
select
  count(*)                                                        as photos,
  count(distinct user_id)                                         as students,
  round(100.0 * count(*) filter (where has_question) / nullif(count(*), 0), 1) as read_pct,
  count(*) filter (where matched_question_id is not null)          as matched,
  round(100.0 * count(*) filter (where rejected_question_id is not null)
        / nullif(count(*) filter (where matched_question_id is not null or rejected_question_id is not null), 0), 1) as not_mine_pct,
  count(*) filter (where has_question and matched_question_id is null and rejected_question_id is null) as not_in_bank,
  count(*) filter (where similar_question_id is not null)          as offered_one_to_try,
  round(avg(tokens_in * 0.10 / 1e6 + tokens_out * 0.50 / 1e6)::numeric, 5) as avg_read_usd
from photos;
