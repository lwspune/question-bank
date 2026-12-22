-- 0367_v_noticed_card.sql
--
-- "What V noticed about you" (owner 2026-12-22, step 1 of the zero-cost
-- tutor plan): a card on Home (/me) that shows a student, in plain lines,
-- what V has kept about them and what they have fixed, each line with its
-- proof behind a Why? tap. Built by code from data we already keep; no AI
-- call. lib/me/noticed.ts is the pure core, lib/me/noticedServer.ts the reads.
--
-- 1. public.v_slips.working: the student's own working, the message V read
--    when it named the slip (0355). The Why? sheet shows it as the proof.
--    Students cannot read chat_interactions (no select policy), so the text
--    has to live on the slip row, which they can read (v_slips_select_own).
--    500 characters at most: a chat message is capped there (CHAT_MESSAGE_MAX).
--    The existing slips get theirs from chat_interactions: on 2026-12-22 all
--    14 had exactly one message on the same question logged in the same second
--    as the slip (saveSlip runs just before the interaction row is written).
--
-- 2. public.v_my_slips(): the caller's slips of the last 37 days (30 live +
--    7 shown as Fixed), each with its topic, chapter, subject, exam, the
--    question's text (PUBLIC questions only) and fixed_at: the first right
--    answer in that topic after the slip was kept, by THE SAME RULE as
--    v_live_slip (0355): a graded practice reveal (question_practiced,
--    metadata.correct = true) or a submitted mock whose pick is the key. So
--    the card and V's reminder can never disagree about whether a slip is
--    fixed; tests/me-noticed.integration.test.ts checks the two side by side.
--    The pure core decides what shows (live, Fixed for 7 days, or nothing).
--    SECURITY DEFINER because it reads the key (options.is_correct); every row
--    is filtered to auth.uid(). Not callable by anon. At most 20 rows.
--
-- 3. public.chat_settings.noticed_card: the switch, at /dashboard/chat.
--    Default false: switched on by the owner after the push. Off = no card,
--    and no read is made.
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS: readChatSettings selects
-- noticed_card, and a failed read falls back to the defaults, which switch
-- V's AI off for everyone. Every part here is additive: the deployed app
-- never reads the new column or function, so applying early is safe.

alter table public.v_slips
  add column if not exists working text check (working is null or length(working) between 1 and 500);

comment on column public.v_slips.working is
  'What V noticed (0367): the student''s own working that V read when it named this slip, shown to them as the proof under Why? on Home.';

update public.v_slips v
set working = (
  select left(ci.message, 500)
  from public.chat_interactions ci
  where ci.user_id = v.user_id
    and (ci.asked_question_id = v.question_id or ci.question_id = v.question_id::text)
    and ci.created_at >= v.created_at
    and ci.created_at < v.created_at + interval '10 minutes'
    and ci.message is not null
    and length(ci.message) > 0
  order by ci.created_at
  limit 1
)
where v.working is null;

create or replace function public.v_my_slips()
returns table (
  subtopic_id   uuid,
  subtopic_name text,
  chapter_id    uuid,
  chapter_name  text,
  subject_name  text,
  exam_name     text,
  question_id   uuid,
  question_text text,
  slip          text,
  working       text,
  created_at    timestamptz,
  fixed_at      timestamptz
)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select
    v.subtopic_id,
    st.name,
    ch.id,
    ch.name,
    sj.name,
    ex.name,
    v.question_id,
    case when q.visibility = 'PUBLIC' then q.text end,
    v.slip,
    v.working,
    v.created_at,
    -- LEAST ignores NULLs: the earlier of the two ways a slip is fixed, or NULL.
    least(
      (
        select min(a.created_at)
        from public.user_activity a
        where a.user_id = auth.uid()
          and a.kind = 'question_practiced'
          and a.created_at > v.created_at
          and (a.metadata ->> 'correct') = 'true'
          and a.ref_id in (select qq.id::text from public.questions qq where qq.subtopic_id = v.subtopic_id)
      ),
      (
        select min(ma.submitted_at)
        from public.mock_attempts ma
        join public.attempt_answers aa on aa.attempt_id = ma.id
        join public.questions qq on qq.id = aa.question_id and qq.subtopic_id = v.subtopic_id
        join public.options o on o.question_id = aa.question_id and o.is_correct and o.label::text = aa.selected_label
        where ma.user_id = auth.uid()
          and ma.status in ('submitted', 'expired')
          and ma.submitted_at > v.created_at
      )
    )
  from public.v_slips v
  join public.subtopics st on st.id = v.subtopic_id
  join public.questions q on q.id = v.question_id
  left join public.chapters ch on ch.id = st.chapter_id
  left join public.subjects sj on sj.id = ch.subject_id
  left join public.exams ex on ex.id = sj.exam_id
  where v.user_id = auth.uid()
    and v.created_at > now() - interval '37 days'
  order by v.created_at desc
  limit 20;
$$;

comment on function public.v_my_slips() is
  'What V noticed (0367): the caller''s slips of the last 37 days with topic, chapter, subject, exam, question text (PUBLIC only), working and fixed_at (first right answer in the topic since, by v_live_slip''s rule).';

revoke all on function public.v_my_slips() from public, anon;
grant execute on function public.v_my_slips() to authenticated;

alter table public.chat_settings
  add column if not exists noticed_card boolean not null default false;

comment on column public.chat_settings.noticed_card is
  'What V noticed (0367): show the "What V noticed about you" card on Home. Edited at /dashboard/chat.';
