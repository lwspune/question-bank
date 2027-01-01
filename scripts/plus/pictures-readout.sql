-- V+'s pictures (lib/plus/picture.ts): do they help? Read-only.
-- 1. What was sent, and what our code refused and why.
select coalesce(reply #>> '{picture,dropped}', case when reply #> '{picture,figure}' is not null then 'shown' else 'words only' end) as picture, moment, count(*)
from public.v_plus_turns where status = 'ok' group by 1, 2 order by 3 desc;

-- 2. The next answer at the same step after a reply, with a picture and without.
--    A reply with no later answer there is left out. Under about 30 replies on
--    each side this says nothing. Pictures go to ideas where they should help, so
--    read it idea by idea before turning any mark to never in pictureMarks.ts.
with replies as (
  select t.*, (t.reply #> '{picture,figure}') is not null as pictured
  from public.v_plus_turns t where t.status = 'ok' and t.moment in ('check', 'teach', 'try')
), after as (
  select r.lesson_id, r.moment, r.pictured, coalesce(l.gap, l.idea) as lesson_idea, n.correct
  from replies r
  join public.v_plus_lessons l on l.id = r.lesson_id
  cross join lateral (
    select e.correct from public.v_plus_events e
    where e.lesson_id = r.lesson_id and e.created_at > r.created_at and e.correct is not null
      and ((r.moment = 'teach' and e.kind = 'teach' and e.step = r.step) or (r.moment <> 'teach' and e.ref = r.ref and e.kind in ('pick', 'check')))
    order by e.id limit 1
  ) n
)
select moment, pictured, count(*) as answers, round(100.0 * avg(correct::int), 1) as right_pct from after group by 1, 2 order by 1, 2;
