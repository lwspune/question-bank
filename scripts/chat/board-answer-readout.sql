-- Growth experiment "v-board-answer" (2026-11-24, migration 0286): "Write it
-- for the board" under V's explanation of a written board question.
-- Run read-only against production on the check date (28 days after the
-- deploy). Set the deploy date below. Staff are left out. No names or emails.
--
-- Keep rule (lib/growth/registry.ts): 10%+ of explanations of eligible
-- questions followed by a board answer in the same chat, and no more than 20%
-- of rated board answers with a thumbs down.
-- Baseline: 4 students typed an ask for one in the 30 days before, against 323
-- explanations of written board questions (~1%).
--
-- "Eligible" here = a written past-paper question that a published paper
-- prints with its own marks, on an exam other than UP Board: the rule in
-- lib/chat/boardAnswer.ts boardAnswerEligible, by hand. If that rule changes,
-- change this.

with params as (
  select timestamptz '2026-11-24 00:00+05:30' as live_from,   -- set to the deploy day (India midnight)
         timestamptz '2026-12-22 00:00+05:30' as live_to
),
staff as (select user_id from public.org_members union select user_id from public.platform_admins),
eligible as (
  select distinct q.id
  from public.questions q
  join public.exams e on e.id = q.exam_id
  join public.board_paper_items b on b.question_id = q.id and b.marks is not null
  join public.board_papers p on p.id = b.paper_id and p.published
  where q.question_format = 'subjective' and q.question_kind = 'pyq'
    and e.name not like 'UP Board%'
),
explained as (
  select c.id, c.user_id, c.conversation_id, c.created_at, c.asked_question_id
  from public.chat_interactions c, params pr
  where c.event_type = 'typed_question' and c.reply_source = 'ai'
    and c.user_id is not null
    and c.asked_question_id in (select id from eligible)
    and c.tool_calls::text like '%explain_question%'
    and c.created_at >= pr.live_from and c.created_at < pr.live_to
    and c.user_id not in (select user_id from staff)
),
followed as (
  select x.id,
         exists (
           select 1 from public.chat_interactions b
           where b.conversation_id = x.conversation_id
             and b.asked_question_id = x.asked_question_id
             and b.reply_source = 'board'
             and b.created_at > x.created_at
         ) as got_board
  from explained x
),
served as (
  select c.*
  from public.chat_interactions c, params pr
  where c.reply_source = 'board'
    and c.created_at >= pr.live_from and c.created_at < pr.live_to
    and (c.user_id is null or c.user_id not in (select user_id from staff))
)
select 'explanations of eligible questions' as label, count(*)::text as n,
       count(*) filter (where got_board)::text as hit,
       round(100.0 * count(*) filter (where got_board) / nullif(count(*), 0), 1)::text as pct
from followed
union all
select 'board answers served (button)', count(*)::text, null, null from served where message = 'Write it for the board.'
union all
select 'board answers served (typed ask)', count(*)::text, null, null from served where message <> 'Write it for the board.'
union all
select 'rated board answers: thumbs down', count(*) filter (where feedback is not null)::text,
       count(*) filter (where feedback = -1)::text,
       round(100.0 * count(*) filter (where feedback = -1) / nullif(count(*) filter (where feedback is not null), 0), 1)::text
from served
union all
select 'answers written (questions) / cost USD', count(*)::text,
       null,
       -- Claude Opus 5.5 list price: $4 in, $20 out per million tokens (lib/chat/anthropic.ts BOARD_ANSWER_MODEL).
       round(sum(coalesce(tokens_in, 0) * 4.0 / 1e6 + coalesce(tokens_out, 0) * 20.0 / 1e6), 2)::text
from public.question_board_answers a, params pr
where a.created_at >= pr.live_from and a.created_at < pr.live_to;
