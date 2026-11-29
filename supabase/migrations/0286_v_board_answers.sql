-- 0286_v_board_answers.sql
--
-- "Write it for the board" (owner, 2026-11-24). Under V's explanation of a
-- written board question, a button gives the answer a student should write in
-- the exam, sized to the question's printed marks. On 2026-11-24 a Maharashtra
-- HSC student asked V "How to wrote answer for board" and then "Give the
-- topper answer" before V wrote one; others asked for answers "on the CBSE
-- marking scheme". V's explanation is about half the solution's length by
-- design (it teaches), and our solutions carry teaching lines nobody writes in
-- an exam, so neither is the exam answer.
--
-- 1. question_board_answers: ONE stored answer per question, written by the
--    model from our solution the first time a student asks, then served as it
--    is to every later student with no AI call (owner: "store this soln so it
--    can be retrieved as it is").
--      solution_hash  sha256 of the solution it was written from. Once the
--                     solution is edited the hash no longer matches and the
--                     next ask writes it again, so a corrected solution never
--                     sits under an old answer. Kept as a hash, not a copy:
--                     the comparison is all it is for.
--      marks          what it was sized to (the newest printed paper giving
--                     the question its own marks, board_paper_items).
--      model, tokens  what it cost, once. The chat rows that serve it carry
--                     no tokens (point 2), so this is the only cost record.
--    No review before storing (owner, 2026-11-24): a student's thumbs down
--    files a question report, and deleting the row is the fix.
--    RLS on with NO policies: only the server (service role) reads or writes
--    it. Its text derives from PUBLIC solutions, but nothing outside V needs
--    it, and a policy is easier to add than to take back.
--    answer <= 3800: chat_interactions.reply holds 4000, and every serve is
--    recorded there.
--
-- 2. chat_interactions: each board answer a student sees is an ordinary
--    typed_question row with a new reply_source 'board'. Not a new event
--    type, so it sits in the conversation like any reply: V remembers it,
--    /dashboard/chat shows it, Reply works on it. 'board' takes the thumbs
--    (until now 'ai' only) and carries no token counts.
--
-- Additive: one table, two constraints widened. No existing row changes shape.

create table public.question_board_answers (
  question_id   uuid primary key references public.questions(id) on delete cascade,
  answer        text not null check (length(btrim(answer)) between 20 and 3800),
  marks         smallint not null check (marks between 1 and 20),
  solution_hash text not null check (solution_hash ~ '^[0-9a-f]{64}$'),
  model         text not null check (length(model) between 1 and 64),
  tokens_in     integer check (tokens_in is null or tokens_in >= 0),
  tokens_out    integer check (tokens_out is null or tokens_out >= 0),
  created_at    timestamptz not null default now()
);

alter table public.question_board_answers enable row level security;

comment on table public.question_board_answers is
  'V''s board answer per question (0286): written once from the solution whose hash it keeps, served as stored. Service role only.';

alter table public.chat_interactions
  drop constraint chat_interactions_reply_source_check,
  add constraint chat_interactions_reply_source_check
    check (reply_source is null or reply_source in ('ai', 'ai_failed', 'fallback', 'template', 'followup', 'board'));

alter table public.chat_interactions
  drop constraint chat_interactions_reply_shape,
  add constraint chat_interactions_reply_shape check (
    (
      (reply is null and reply_source is null and tokens_in is null and tokens_out is null and reply_links is null)
      or (
        event_type = 'typed_question'
        and reply is not null
        and reply_source is not null
        and reply_source in ('ai', 'ai_failed', 'fallback', 'board')
        and (reply_source in ('ai', 'ai_failed') or (tokens_in is null and tokens_out is null))
      )
      or (
        event_type = 'faq_click'
        and reply is not null
        and reply_source is not null
        and reply_source = 'template'
        and tokens_in is null
        and tokens_out is null
      )
      or (
        event_type = 'v_followup'
        and reply is not null
        and reply_source is not null
        and reply_source = 'followup'
        and tokens_in is null
        and tokens_out is null
      )
    )
    and (feedback is null or reply_source in ('ai', 'board'))
    and ((feedback is null) = (feedback_at is null))
  );
