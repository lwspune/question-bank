-- What students get wrong on a topic, in every exam (CLASS_SLIDES.md section 2). Read-only; run it in the SQL editor or MCP.
-- Counts each student's first answer in the bank and in mocks, plus class tests from the tracker on the question as it stands now.
-- Put the topic's chapter names in the pattern below. n = students, pct = share who chose the most popular wrong option.
with topic as (select '(trigonometric (ratio|identit))'::text as chapters),
qs as materialized (
  select q.id, e.name exam, c.name chapter, q.text, q.content_hash
  from questions q
  join chapters c on c.id = q.chapter_id
  join subjects s on s.id = c.subject_id
  join exams e on e.id = s.exam_id, topic
  where q.visibility = 'PUBLIC' and q.question_format = 'mcq' and c.name ~* topic.chapters
),
bank as (
  select distinct on (a.user_id, a.ref_id) qs.id, a.metadata->>'chose' label
  from user_activity a join qs on qs.id::text = a.ref_id
  where a.kind = 'question_practiced' and a.metadata ? 'chose'
  order by a.user_id, a.ref_id, a.created_at
),
mock as (
  select a.question_id id, a.selected_label label
  from attempt_answers a
  join mock_attempts m on m.id = a.attempt_id and m.submitted_at is not null
  join qs on qs.id = a.question_id
  where a.selected_label is not null
),
class as (
  select i.question_id id, k.key label, sum(k.value::int) n
  from question_item_stats i
  join qs on qs.id = i.question_id and i.measured_content_hash = qs.content_hash, jsonb_each_text(i.choice_counts) k
  where i.source = 'tracker' group by 1, 2
),
votes as (
  select id, label, sum(n) n from (
    select id, label, count(*) n from (select * from bank union all select * from mock) x group by 1, 2
    union all select * from class
  ) y group by 1, 2
),
picked as (
  select v.id, sum(v.n) n, max(v.n) filter (where not o.is_correct) top,
         (array_agg(o.text order by v.n desc) filter (where not o.is_correct))[1] wrong
  from votes v join options o on o.question_id = v.id and o.label::text = v.label group by 1
)
select qs.exam, qs.chapter, p.n, round(100 * p.top / p.n) pct, qs.text, p.wrong,
       (select o.text from options o where o.question_id = p.id and o.is_correct limit 1) "right", p.id
from picked p join qs on qs.id = p.id
where p.n >= 20 and p.top >= 0.3 * p.n
order by p.top / p.n desc;
