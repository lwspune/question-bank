-- V+ Stage 4 (0406, 2027-01-01): V+ inside V. For a student who has V+, V's
-- chat knows the plan and the lessons, carries the V+ name, and can open a
-- lesson on the idea behind the question just explained (src/lib/plus/ask.ts).
--
-- in_v: the switch, one student at a time, off until set. WHY here and not on
-- chat_settings: V reads every column of that row, so a column missing in
-- production turns V off for everyone.
--
-- paused_at: a lesson set aside for one they asked for, and brought back when
-- that one ends. WHY a column and not a second open lesson: everything reads
-- "the open lesson" as one row, and the index below keeps it one.
--
-- asked: they chose this lesson (Teach me this now), V+ did not.
--
-- New columns, and an index that allows more than the one it replaces, so the
-- deployed app is not affected.

alter table public.v_plus_members add column in_v boolean not null default false;
alter table public.v_plus_lessons
  add column paused_at timestamptz,
  add column asked boolean not null default false,
  add constraint v_plus_lessons_paused check (paused_at is null or finished_at is null);

drop index public.v_plus_lessons_one_open;
create unique index v_plus_lessons_one_open on public.v_plus_lessons (user_id)
  where finished_at is null and dropped_at is null and paused_at is null;

comment on column public.v_plus_members.in_v is 'V''s chat is V+ for them: name, plan, Teach me this now (0406).';
comment on column public.v_plus_lessons.paused_at is 'Set aside for a lesson they asked for; null again once it is back (0406).';
comment on column public.v_plus_lessons.asked is 'Opened by Teach me this now under V''s answer (0406).';
