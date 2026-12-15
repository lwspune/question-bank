-- Growth experiment "v-ask-first" (2026-12-15): an Ask V tap on a bank question
-- the student got WRONG asks "How did you get it?" before the explanation, with
-- I guessed / Just explain (lib/chat/askFirst.ts).
-- Run read-only against production on the check date (28 days after the owner
-- switched chat_settings.ask_first on). Set the dates below. Staff are left
-- out. No names or emails.
--
-- Keep rule (lib/growth/registry.ts): 30%+ of the students asked type their
-- working, and the explanations that follow their working are marked "Yes, I
-- understood" at least as often as the explanations of a wrong pick in the 28
-- days before (Ask V tap "I picked (X). Explain this question." where X is not
-- the key).

with params as (
  select timestamptz '2026-12-15 00:00+05:30' as live_from,   -- set to the day the switch went on (India midnight)
         timestamptz '2027-01-12 00:00+05:30' as live_to
),
staff as (select user_id from public.org_members),
steps as (
  select a.user_id,
         a.metadata->>'questionId' as question_id,
         a.metadata->>'action' as action,
         a.created_at as at,
         (a.created_at at time zone 'Asia/Kolkata')::date as day
  from public.user_activity a, params p
  where a.kind = 'surface_viewed'
    and a.metadata->>'surface' = 'v_ask_first'
    and a.created_at >= p.live_from and a.created_at < p.live_to
    and a.user_id not in (select user_id from staff)
),
asked as (
  select user_id, question_id, day, min(at) filter (where action = 'shown') as shown_at,
         bool_or(action = 'typed') as typed,
         bool_or(action = 'guessed') as guessed,
         bool_or(action = 'explain') as explain
  from steps
  group by user_id, question_id, day
  having bool_or(action = 'shown')
),
-- The first AI reply after the working was typed: the explanation from the slip.
working_reply as (
  select a.user_id, a.question_id,
         (select c.understood
            from public.chat_interactions c
           where c.user_id = a.user_id
             and c.asked_question_id::text = a.question_id
             and c.created_at > a.shown_at
             and (c.created_at at time zone 'Asia/Kolkata')::date = a.day
             and c.reply_source = 'ai'
             and c.message !~ '^(I picked \([A-E]\)\. )?Explain this question\.$'
             and c.message <> 'I guessed.'
           order by c.created_at
           limit 1) as understood
  from asked a
  where a.typed
),
-- Before: Ask V taps on a wrong pick, explained straight away, in the 28 days before the switch.
before_taps as (
  select c.understood
  from public.chat_interactions c
  join public.options o
    on o.question_id = c.asked_question_id
   and o.label::text = substring(c.message from '^I picked \(([A-E])\)\. Explain this question\.$')
   and not o.is_correct
  , params p
  where c.created_at >= p.live_from - interval '28 days' and c.created_at < p.live_from
    and c.reply_source = 'ai'
    and c.user_id is not null
    and c.user_id not in (select user_id from staff)
)
select
  (select count(*) from asked) as asked,
  (select count(distinct user_id) from asked) as students_asked,
  (select count(distinct user_id) from asked where typed) as students_typed,
  round(100.0 * (select count(distinct user_id) from asked where typed)
        / nullif((select count(distinct user_id) from asked), 0)) as students_typed_pct,
  (select count(*) filter (where typed) from asked) as typed,
  (select count(*) filter (where guessed) from asked) as guessed,
  (select count(*) filter (where explain) from asked) as just_explain,
  (select count(*) filter (where not typed and not guessed and not explain) from asked) as no_answer,
  (select count(*) filter (where understood is true) from working_reply) as working_yes,
  (select count(*) filter (where understood is not null) from working_reply) as working_answered,
  round(100.0 * (select count(*) filter (where understood is true) from working_reply)
        / nullif((select count(*) filter (where understood is not null) from working_reply), 0)) as working_yes_pct,
  (select count(*) filter (where understood is true) from before_taps) as before_yes,
  (select count(*) filter (where understood is not null) from before_taps) as before_answered,
  round(100.0 * (select count(*) filter (where understood is true) from before_taps)
        / nullif((select count(*) filter (where understood is not null) from before_taps), 0)) as before_yes_pct;
