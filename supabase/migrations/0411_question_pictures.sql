-- 0411_question_pictures.sql: a record of every question picture (2027-01-02).
--
-- WHY: 34 live questions carried another site's watermark, and nothing said
-- which of ~18,600 pictures we drew ourselves and which were cut from a paper
-- or a book. The owner wants them redrawn in batches, with a record, and wants
-- NO picture deleted: a hard one is redrawn again when the drawing gets better.
--
-- ONE ROW PER STORED FILE, not per question: a case study's four parts often
-- share one. `replaces` is the version before this one, so following it walks
-- back to the original.
--
-- WRITTEN BY TRIGGERS, like the partners' change log (0344): pictures are
-- changed by about 60 scripts and the admin editor, and a record each of them
-- had to remember to write would be wrong within a week. The trigger knows
-- THAT a picture changed; origin stays 'unknown' until a script or person
-- says what it is.
--
-- A row that a newer version points at cannot be deleted (the foreign key).
-- The files themselves are kept by the code: no script or editor removes a
-- replaced picture any more.
--
-- Service role only. Students see nothing of this.

create table public.question_pictures (
  path         text primary key check (path <> '' and path !~ '^https?://'),
  -- ours: drawn by us. copied: cut from a paper or book. cleaned: cut, then a mark taken off.
  origin       text not null default 'unknown' check (origin in ('unknown', 'ours', 'copied', 'cleaned')),
  -- what it shows: geometry, circuit, graph, molecule, mechanics, reasoning, biology, apparatus, map, photo ...
  kind         text check (kind is null or length(kind) between 1 and 40),
  -- hard to draw well: look at it again when the drawing gets better
  complicated  boolean not null default false,
  -- looked at, and to stay as it is (a real photograph)
  keep_as_is   boolean not null default false,
  source       text check (source is null or length(source) <= 300),
  replaces     text references public.question_pictures(path),
  -- the program or model that drew it, and the file in the repo that redraws it
  drawn_with   text check (drawn_with is null or length(drawn_with) <= 120),
  recipe       text check (recipe is null or length(recipe) <= 300),
  checked_by   text check (checked_by is null or length(checked_by) <= 80),
  checked_at   timestamptz,
  note         text check (note is null or length(note) <= 500),
  created_at   timestamptz not null default now(),
  check (replaces is distinct from path),
  check ((checked_by is null) = (checked_at is null))
);
create index question_pictures_replaces on public.question_pictures (replaces) where replaces is not null;
create index question_pictures_origin on public.question_pictures (origin, kind);

alter table public.question_pictures enable row level security;
revoke all on public.question_pictures from anon, authenticated;

-- Some rows store the bucket path, some the full address of the same file.
create function private.picture_path(p_value text) returns text
language sql immutable set search_path = '' as $$
  select nullif(regexp_replace(p_value, '^https?://[^/]+/storage/v1/object/public/question-images/', ''), '');
$$;

create function private.record_picture(p_new text, p_old text, p_source text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_new text := private.picture_path(p_new);
  v_old text := private.picture_path(p_old);
begin
  if v_new is null or v_new ~ '^https?://' or v_new is not distinct from v_old then return; end if;
  if v_old is not null and v_old !~ '^https?://' then
    insert into public.question_pictures (path, source) values (v_old, left(p_source, 300)) on conflict (path) do nothing;
  else
    v_old := null;
  end if;
  -- A path already known (a picture put back, or a case study's next part) keeps its row.
  insert into public.question_pictures (path, source, replaces) values (v_new, left(p_source, 300), v_old) on conflict (path) do nothing;
end;
$$;

create function private.record_question_pictures() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform private.record_picture(new.image_url, case when tg_op = 'UPDATE' then old.image_url end, new.source_file);
  perform private.record_picture(new.solution_image_url, case when tg_op = 'UPDATE' then old.solution_image_url end, new.source_file);
  return null;
end;
$$;

create function private.record_option_picture() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform private.record_picture(new.image_url, case when tg_op = 'UPDATE' then old.image_url end,
    (select q.source_file from public.questions q where q.id = new.question_id));
  return null;
end;
$$;

revoke all on function private.picture_path(text) from public, anon, authenticated;
revoke all on function private.record_picture(text, text, text) from public, anon, authenticated;
revoke all on function private.record_question_pictures() from public, anon, authenticated;
revoke all on function private.record_option_picture() from public, anon, authenticated;

create trigger questions_record_pictures_insert after insert on public.questions
  for each row when (new.image_url is not null or new.solution_image_url is not null)
  execute function private.record_question_pictures();
create trigger questions_record_pictures_update after update of image_url, solution_image_url on public.questions
  for each row when ((old.image_url, old.solution_image_url) is distinct from (new.image_url, new.solution_image_url))
  execute function private.record_question_pictures();
create trigger options_record_picture_insert after insert on public.options
  for each row when (new.image_url is not null)
  execute function private.record_option_picture();
create trigger options_record_picture_update after update of image_url on public.options
  for each row when (old.image_url is distinct from new.image_url)
  execute function private.record_option_picture();

-- Every picture in use today, its maker still unknown.
insert into public.question_pictures (path, source)
select distinct on (p.path) p.path, left(p.source, 300)
from (
  select private.picture_path(image_url) path, source_file source from public.questions where image_url is not null
  union all
  select private.picture_path(solution_image_url), source_file from public.questions where solution_image_url is not null
  union all
  select private.picture_path(o.image_url), q.source_file from public.options o join public.questions q on q.id = o.question_id where o.image_url is not null
) p
where p.path is not null and p.path !~ '^https?://'
order by p.path, p.source;
