-- 0347: translations in the data API (2026-12-11, Phase 6a).
--
-- The bank carries Hindi, Marathi, Telugu, Bengali and Malayalam prints of
-- English questions (0118, 0171, 0328, 0339, 0343): a presentation of the
-- English row, at most one language per question. A partner now receives the
-- languages it has bought, chosen per partner on the superadmin page; none by
-- default (owner, 2026-12-11).
--
-- 1. data_partners.languages: the languages a partner receives. English is
--    always included and is not listed.
-- 2. A translation added, edited or removed is a change to its question:
--    logged as 'translation_changed' (statement-level, like options, so one
--    write of four option translations is one change). An unchanged save, or
--    one that moves only updated_at, logs nothing (the rows are compared, not
--    the statement). A translation written in the SAME transaction as its
--    question's own log row adds nothing a partner needs, as for options.
--    Every translation change bumps the question's version for every partner
--    of the exam, including one that does not hold that language: the
--    question is then sent again unchanged, which costs a line, not a wrong
--    copy.
-- 3. data_translation_counts: per exam, the shared questions carrying each
--    language (for GET /v1/exams and the portal).
-- 4. Snapshots per language: a data_snapshots row names its language ('en'
--    for the English file, whose path is unchanged), and data_snapshot_due
--    lists (exam, language) pairs: English for every active grant, and each
--    language an active partner holding the exam receives. A language file
--    holds only the translations, so a partner downloads what it bought.
--
-- Rejected alternatives: putting the translations inside the English file
-- (every partner would download every language; a language added later would
-- change a file partners already parse) and logging translations per partner
-- (the change log is per exam; a per-partner log would multiply its rows by
-- the partners).

-- ─── 1. A partner's languages ──────────────────────────────────────────────

alter table public.data_partners
  add column languages text[] not null default '{}'
  check (languages <@ array['hi', 'mr', 'te', 'bn', 'ml']);

-- ─── 2. Translation changes in the log ─────────────────────────────────────

alter table public.data_changes drop constraint data_changes_reasons_check;
alter table public.data_changes
  add constraint data_changes_reasons_check check (
    cardinality(reasons) >= 1
    and reasons <@ array['added', 'answer_changed', 'text_changed', 'solution_changed', 'figure_changed',
                         'classification_changed', 'details_changed', 'free_mark', 'no_longer_shared',
                         'translation_changed']
  );

create function private.data_log_translated(p_question_ids uuid[]) returns void
language sql security definer set search_path = public, pg_temp as $$
  insert into public.data_changes (question_id, exam_id, action, reasons)
  select q.id, q.exam_id, 'upsert', array['translation_changed']
    from public.questions q
   where q.id = any(p_question_ids)
     and private.data_is_shared(q.question_kind, q.visibility, q.publish_blocked, q.exam_id, q.subject_id, q.pyq_year)
     and not exists (
       select 1 from public.data_changes c
        where c.exam_id = q.exam_id and c.xid = pg_current_xact_id() and c.question_id = q.id
     )
   order by q.id;
$$;

create function private.data_log_question_translation() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_ids uuid[];
begin
  if tg_op = 'INSERT' then
    select array_agg(distinct question_id) into v_ids from new_rows;
  elsif tg_op = 'DELETE' then
    select array_agg(distinct question_id) into v_ids from old_rows;
  else
    select array_agg(distinct d.question_id) into v_ids from (
      (select question_id, lang, text, context, solution from new_rows
       except select question_id, lang, text, context, solution from old_rows)
      union all
      (select question_id, lang, text, context, solution from old_rows
       except select question_id, lang, text, context, solution from new_rows)
    ) d;
  end if;
  perform private.data_log_translated(v_ids);
  return null;
end $$;

create trigger question_translations_data_log_insert
  after insert on public.question_translations referencing new table as new_rows
  for each statement execute function private.data_log_question_translation();
create trigger question_translations_data_log_delete
  after delete on public.question_translations referencing old table as old_rows
  for each statement execute function private.data_log_question_translation();
create trigger question_translations_data_log_update
  after update on public.question_translations referencing old table as old_rows new table as new_rows
  for each statement execute function private.data_log_question_translation();

create function private.data_log_option_translation() returns trigger
language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_ids uuid[];
begin
  -- An option deleted with its translations (a cascade) is already gone here,
  -- and the options trigger logs that change itself.
  if tg_op = 'INSERT' then
    select array_agg(distinct o.question_id) into v_ids
      from public.options o where o.id in (select option_id from new_rows);
  elsif tg_op = 'DELETE' then
    select array_agg(distinct o.question_id) into v_ids
      from public.options o where o.id in (select option_id from old_rows);
  else
    select array_agg(distinct o.question_id) into v_ids
      from public.options o
     where o.id in (
       select option_id from (
         (select option_id, lang, text from new_rows except select option_id, lang, text from old_rows)
         union all
         (select option_id, lang, text from old_rows except select option_id, lang, text from new_rows)
       ) d
     );
  end if;
  perform private.data_log_translated(v_ids);
  return null;
end $$;

create trigger option_translations_data_log_insert
  after insert on public.option_translations referencing new table as new_rows
  for each statement execute function private.data_log_option_translation();
create trigger option_translations_data_log_delete
  after delete on public.option_translations referencing old table as old_rows
  for each statement execute function private.data_log_option_translation();
create trigger option_translations_data_log_update
  after update on public.option_translations referencing old table as old_rows new table as new_rows
  for each statement execute function private.data_log_option_translation();

-- ─── 3. Questions per language ─────────────────────────────────────────────

create function public.data_translation_counts(p_exam_ids uuid[], p_langs text[])
returns table (exam_id uuid, lang text, question_count integer)
language sql stable security definer set search_path = public, pg_temp as $$
  select q.exam_id, t.lang, count(*)::integer
    from public.question_translations t
    join public.questions q on q.id = t.question_id
   where q.exam_id = any(p_exam_ids)
     and t.lang = any(p_langs)
     and private.data_is_shared(q.question_kind, q.visibility, q.publish_blocked, q.exam_id, q.subject_id, q.pyq_year)
   group by q.exam_id, t.lang
   order by 1, 2
$$;

revoke all on function public.data_translation_counts(uuid[], text[]) from public, anon, authenticated;
grant execute on function public.data_translation_counts(uuid[], text[]) to service_role;

-- ─── 4. A file per language ────────────────────────────────────────────────

alter table public.data_snapshots
  add column lang text not null default 'en'
  check (lang in ('en', 'hi', 'mr', 'te', 'bn', 'ml'));

-- English keeps <exam>/<stamp>Z.jsonl.gz; a language is <exam>/<lang>/<stamp>Z.jsonl.gz.
alter table public.data_snapshots drop constraint data_snapshots_path_check;
alter table public.data_snapshots
  add constraint data_snapshots_path_check check (
    case when lang = 'en'
         then path ~ '^[0-9a-f-]{36}/[0-9]{8}T[0-9]{6}Z\.jsonl\.gz$'
         else path ~ ('^[0-9a-f-]{36}/' || lang || '/[0-9]{8}T[0-9]{6}Z\.jsonl\.gz$')
    end
  );

drop index public.data_snapshots_exam_built;
create index data_snapshots_exam_built on public.data_snapshots (exam_id, lang, built_at desc, id desc);

-- The return type changes (a uuid to an exam and a language), so it is recreated.
drop function public.data_snapshot_due(timestamptz);
create function public.data_snapshot_due(p_now timestamptz default null)
returns table (exam_id uuid, lang text)
language sql stable security definer set search_path = public, pg_temp as $$
  with t as (
    select (coalesce(p_now, now()) at time zone 'Asia/Kolkata')::date as today
  ),
  wanted as (
    select distinct g.exam_id as w_exam, l.code as w_lang
      from public.data_partner_grants g
      join public.data_partners p on p.id = g.partner_id
      cross join t
      cross join lateral unnest(array['en'] || p.languages) as l(code)
     where p.status = 'active'
       and (p.licence_ends_on is null or p.licence_ends_on >= t.today)
       and t.today between g.starts_on and g.ends_on
  )
  select w.w_exam, w.w_lang
    from wanted w
    cross join t
   where not exists (
     select 1 from public.data_snapshots s
      where s.exam_id = w.w_exam
        and s.lang = w.w_lang
        and s.built_at >= (t.today::timestamp at time zone 'Asia/Kolkata')
   )
   order by w.w_exam, (w.w_lang <> 'en'), w.w_lang
$$;

revoke all on function public.data_snapshot_due(timestamptz) from public, anon, authenticated;
grant execute on function public.data_snapshot_due(timestamptz) to service_role;
