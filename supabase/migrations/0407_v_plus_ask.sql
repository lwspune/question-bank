-- V+ Stage 5 (0407, 2027-01-01): an Ask box on every step of a lesson
-- (V_PLUS_SPEC.md section 4, src/lib/plus/point.ts and tutor.ts).
--
-- v_plus_turns took two moments. Now a student may write at any step:
--   check  a quick question        ref = the step_checks row
--   teach  a teaching step         step = its place (the number of steps = the whole idea)
--   try    a question still open   ref = the question
--   how    missed twice, showing their working (as 0403)
--   after  a question now closed   ref = the question
-- Rows of 0403 keep step null. Five replies a step, three for "how" as before.
--
-- v_plus_events 'ask': V+ helped on a question before the first answer, so a
-- right answer after it is not "right first time". An event, so that every
-- reader of a lesson sees it in order with the taps.
--
-- get_v_plus_usage also counts what they typed to V today: one daily limit for
-- lessons and chat (owner's spec: one number to explain). It reads
-- chat_interactions through chat_interactions_user_recent_idx, whose condition
-- it repeats.
--
-- Widens checks and adds one nullable column and one json key, so it is safe
-- for the deployed app.

alter table public.v_plus_turns add column step smallint check (step is null or step between 0 and 9);
alter table public.v_plus_turns drop constraint v_plus_turns_moment_check;
alter table public.v_plus_turns add constraint v_plus_turns_moment_check check (moment in ('how', 'teach', 'check', 'try', 'after'));
alter table public.v_plus_turns drop constraint v_plus_turns_n_check;
alter table public.v_plus_turns add constraint v_plus_turns_n_check check (n between 1 and 5);
alter table public.v_plus_turns drop constraint v_plus_turns_ref;
alter table public.v_plus_turns add constraint v_plus_turns_ref check ((moment = 'teach') = (ref is null) and (step is null or moment = 'teach'));
drop index public.v_plus_turns_once;
create unique index v_plus_turns_once on public.v_plus_turns (lesson_id, moment, ref, step, n) nulls not distinct where status <> 'failed';

alter table public.v_plus_events drop constraint v_plus_events_kind_check;
alter table public.v_plus_events add constraint v_plus_events_kind_check check (kind in ('pick', 'how', 'check', 'teach', 'ask'));
drop index public.v_plus_events_once;
create unique index v_plus_events_once on public.v_plus_events (lesson_id, kind, ref) where kind in ('how', 'check', 'ask');

create or replace function public.get_v_plus_usage(p_user uuid, p_day timestamptz, p_month timestamptz)
returns jsonb
language sql stable security invoker set search_path = ''
as $$
  select jsonb_build_object(
    'today', (select count(*) from public.v_plus_turns t where t.user_id = p_user and t.created_at >= p_day and t.status <> 'failed'),
    'chat', (select count(*) from public.chat_interactions c where c.user_id = p_user and c.conversation_id is not null and c.created_at >= p_day and c.event_type = 'typed_question'),
    'tokensIn', coalesce(sum(t.tokens_in), 0),
    'tokensOut', coalesce(sum(t.tokens_out), 0))
    from public.v_plus_turns t where t.created_at >= p_month
$$;
