-- V+ teaches one idea in short steps, each with a quick question (owner,
-- 2027-01-01; src/lib/plus/teach). Every tap is kept like the others, so a
-- closed tab carries on at its step and we learn which step loses students.
--
-- A new kind, 'teach': ref is the lesson itself (an idea is no row of its own
-- and a lesson teaches one), step is its place, label the option tapped. These
-- taps are never read as proof that the idea is known: it was said a moment ago.

alter table public.v_plus_events add column step smallint check (step is null or step between 0 and 9);
alter table public.v_plus_events drop constraint v_plus_events_kind_check;
alter table public.v_plus_events add constraint v_plus_events_kind_check check (kind in ('pick', 'how', 'check', 'teach'));
alter table public.v_plus_events drop constraint v_plus_events_shape;
alter table public.v_plus_events add constraint v_plus_events_shape check (
  (kind = 'teach') = (step is not null)
  and case kind
    when 'pick' then label is not null and correct is not null and reason is null and note is null
    when 'teach' then label in ('A', 'B', 'C') and label is not null and correct is not null and reason is null and note is null and ref = lesson_id
    when 'how' then reason is not null and label is null and correct is null
    else label is null and reason is null and note is null
  end
);
drop index public.v_plus_events_once;
create unique index v_plus_events_once on public.v_plus_events (lesson_id, kind, ref) where kind in ('how', 'check');
create unique index v_plus_events_teach on public.v_plus_events (lesson_id, step, label) where kind = 'teach';
