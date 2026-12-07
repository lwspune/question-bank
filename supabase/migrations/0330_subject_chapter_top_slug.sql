-- 0330: subject_chapter_top_slug(exam, subject, chapter): the slug of the first
-- published plan (by slug) of the subject that holds a question of the chapter,
-- else null. The /questions chapter page's "Top 10 most asked" link.
--
-- Why (db:health + /tech-debt queries, 2026-12-07): its PostgREST read
-- (lib/homework/query getSubjectChapterTopSlug, an embed of homework_plans and
-- questions on homework_plan_items, ordered by plan slug) was the database's
-- second-biggest reader: 165 MB a call, 1.9 TB in 5.5 days. Planned without
-- its values it walks all 57,045 sub-1 plan items and looks up each one's
-- question: 14,305 buffers on JEE Maths (production, force_generic_plan).
--
-- Now it starts from the chapter's questions (questions_public_chapter_idx)
-- and stops at the first plan item found per plan. That needs the question's
-- exam and subject to be the plan's, which holds by construction: on
-- 2026-12-07 no chapter's questions spanned two exams or subjects, and no plan
-- item's question was outside its plan's exam and subject.
--
-- SECURITY INVOKER, so the same RLS applies as to the read it replaces:
-- published plans only (homework_plans / homework_plan_items policies), and
-- PUBLIC questions for anon, the only caller. visibility = 'PUBLIC' is also
-- written here so the partial index applies.

create or replace function public.subject_chapter_top_slug(
  p_exam_id uuid,
  p_subject_id uuid,
  p_chapter_id uuid
)
returns text
language sql stable security invoker set search_path = public as $$
  select p.slug
    from public.homework_plans p
   where p.exam_id = p_exam_id
     and p.subject_id = p_subject_id
     and exists (
       select 1
         from public.questions q
         join public.homework_plan_items i on i.question_id = q.id and i.plan_id = p.id and i.sub = 1
        where q.exam_id = p_exam_id
          and q.subject_id = p_subject_id
          and q.chapter_id = p_chapter_id
          and q.visibility = 'PUBLIC'
     )
   order by p.slug
   limit 1;
$$;

revoke all on function public.subject_chapter_top_slug(uuid, uuid, uuid) from public;
grant execute on function public.subject_chapter_top_slug(uuid, uuid, uuid) to anon, authenticated, service_role;
