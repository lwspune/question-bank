-- 0355_v_remember_slip.sql
--
-- V remembers the slip (owner 2026-12-15, step 4 of making V a human-like
-- tutor, V_LEARNING_LOOP.md). After "How did you get it?" (0354) V names the
-- step a student's working went wrong at and ends that answer with a hidden
-- "Slip: you ..." line. The server keeps it here, against the question's
-- topic. On a later wrong pick in the same topic, an Ask V tap opens with a
-- line the window builds from it ("Last week, in Conical Pendulum, you used
-- ... Is it the same thing here?"), with Yes, same / No, something else /
-- Just explain and a Forget this link (lib/chat/rememberSlip.ts).
--
-- public.v_slips: ONE slip per student per topic (the primary key), the
-- newest replacing the older. 160 characters at most, checked here so a long
-- one is refused, not cut. The student reads and deletes their own (Forget
-- this); only the server writes (no insert or update policy). Deleted with
-- the account, the question or the topic.
--
-- public.v_live_slip(question): the one read a tap makes. The caller's slip
-- for the question's topic, unless it is older than 30 days or the caller has
-- since answered a question in that topic RIGHT: a graded practice reveal
-- (user_activity question_practiced, metadata.correct = true: /browse,
-- /questions, /board, the daily card, V's cards), or a submitted mock whose
-- picked label is the key (owner, 2026-12-15: mocks count too). Decided at
-- read time, so no write path has to remember to retire a slip.
-- SECURITY DEFINER because it reads the key (options.is_correct) beside the
-- caller's own rows; every row it reads is filtered to auth.uid(), so it can
-- only ever return the caller's own slip. Not callable by anon.
--
-- chat_settings.remember_slip: the switch, at /dashboard/chat, apart from
-- ask_first so each can be turned off on its own. Default false: switched on
-- by the owner after the push. GET /api/chat/features reports it on only
-- while the AI, explanations and ask_first are on too (slips come from the
-- answer to the working).
--
-- APPLY BEFORE THE CODE THAT READS IT DEPLOYS: readChatSettings selects
-- remember_slip, and a failed read falls back to the defaults, which switch
-- V's AI off for everyone.

create table if not exists public.v_slips (
  user_id     uuid        not null references auth.users(id) on delete cascade,
  subtopic_id uuid        not null references public.subtopics(id) on delete cascade,
  question_id uuid        not null references public.questions(id) on delete cascade,
  slip        text        not null check (length(slip) between 5 and 160),
  created_at  timestamptz not null default now(),
  primary key (user_id, subtopic_id)
);

comment on table public.v_slips is
  'V remembers the slip (0355): the step a student''s working went wrong at, one per student per topic, newest kept. Written by the server after "How did you get it?"; read through v_live_slip; deleted by the student with Forget this.';

alter table public.v_slips enable row level security;

drop policy if exists v_slips_select_own on public.v_slips;
create policy v_slips_select_own on public.v_slips
  for select to authenticated
  using (user_id = auth.uid());

drop policy if exists v_slips_delete_own on public.v_slips;
create policy v_slips_delete_own on public.v_slips
  for delete to authenticated
  using (user_id = auth.uid());

revoke all on public.v_slips from anon;
revoke insert, update on public.v_slips from authenticated;

create or replace function public.v_live_slip(p_question_id uuid)
returns table (slip text, subtopic_name text, created_at timestamptz)
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  with s as (
    select v.slip, v.subtopic_id, v.created_at
    from public.v_slips v
    join public.questions q on q.id = p_question_id and q.subtopic_id = v.subtopic_id
    where v.user_id = auth.uid()
      and v.created_at > now() - interval '30 days'
  )
  select s.slip, st.name, s.created_at
  from s
  join public.subtopics st on st.id = s.subtopic_id
  where not exists (
      select 1
      from public.user_activity a
      where a.user_id = auth.uid()
        and a.kind = 'question_practiced'
        and a.created_at > s.created_at
        and (a.metadata ->> 'correct') = 'true'
        and a.ref_id in (select qq.id::text from public.questions qq where qq.subtopic_id = s.subtopic_id)
    )
    and not exists (
      select 1
      from public.mock_attempts ma
      join public.attempt_answers aa on aa.attempt_id = ma.id
      join public.questions qq on qq.id = aa.question_id and qq.subtopic_id = s.subtopic_id
      join public.options o on o.question_id = aa.question_id and o.is_correct and o.label::text = aa.selected_label
      where ma.user_id = auth.uid()
        and ma.status in ('submitted', 'expired')
        and ma.submitted_at > s.created_at
    );
$$;

comment on function public.v_live_slip(uuid) is
  'V remembers the slip (0355): the caller''s saved slip for this question''s topic, unless older than 30 days or since answered right in that topic (practice or a submitted mock).';

revoke all on function public.v_live_slip(uuid) from public, anon;
grant execute on function public.v_live_slip(uuid) to authenticated;

alter table public.chat_settings
  add column if not exists remember_slip boolean not null default false;

comment on column public.chat_settings.remember_slip is
  'V remembers the slip (0355): keep the step a student''s working went wrong at, and remind them of it on a later wrong pick in the same topic. Needs ask_first. Edited at /dashboard/chat.';
