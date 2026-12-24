-- 0376_notes_chapters.sql -- the notes, served from the database (ARCHITECTURE_SPEC.md 1.1).
--
-- Why: the notes are about 70% of the code's lines (src/app/notes, 1.33 M lines, 1,990 chapters),
-- written as TypeScript data. Every edit to a sentence is a code change, so it waits for the
-- full typecheck, the full tests and a 46-minute deploy. Learn (0192) and the blog (0263) already
-- publish from the database with no deploy; the notes follow them. The `.ts` files stay the place
-- notes are WRITTEN (reviewed in git); `npm run notes:publish` copies each chapter here, and the
-- pages read this table instead of the content file the build writes today.
--
-- One row per chapter, holding exactly the text of its content file today
-- (generated/notes-content/<subject_route>/<chapter_slug>.json, serializeChapterContent):
--   * `json`, not `jsonb`: jsonb reorders keys and drops the text as written, json keeps it, so
--     a row is the file byte for byte and the publish check is a hash comparison.
--   * content_sha256 must be the hash of that text. The publisher compares hashes to write only
--     what changed; a CHECK makes a wrong hash impossible rather than merely unlikely.
--   * The shape CHECK is the reader's own test (parseChapterContent): chapter.chapterName is a
--     string and notes is an object. 1 MB cap: the largest chapter today is 245 KB, and Next's
--     data cache refuses entries over 2 MB.
--
-- History: notes_chapter_versions gets a row whenever a chapter's hash changes, from a trigger,
-- so no script can skip it. A no-op publish writes nothing. Rollback = publish an old version.
--
-- Access: every chapter is public (the notes pages are open to all), so anon and authenticated
-- read notes_chapters. Nobody but the service role writes (no write policies). The history is
-- server-only (RLS on, no policy).

create table public.notes_chapters (
  subject_route text not null
    constraint notes_chapters_subject_route_format check (subject_route ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  chapter_slug text not null
    constraint notes_chapters_chapter_slug_format check (chapter_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  content json not null,
  content_sha256 text not null,
  source_commit text not null constraint notes_chapters_source_commit_length check (char_length(source_commit) between 1 and 64),
  published_at timestamptz not null default now(),
  primary key (subject_route, chapter_slug),
  constraint notes_chapters_hash_matches check (content_sha256 = encode(sha256(convert_to(content::text, 'UTF8')), 'hex')),
  -- coalesce: a missing key makes json_typeof NULL, and a CHECK that is NULL passes.
  constraint notes_chapters_is_chapter check (coalesce(
    json_typeof(content) = 'object'
    and json_typeof(content -> 'chapter') = 'object'
    and json_typeof(content -> 'chapter' -> 'chapterName') = 'string'
    and json_typeof(content -> 'notes') = 'object',
    false
  )),
  constraint notes_chapters_size check (octet_length(content::text) <= 1048576)
);

comment on table public.notes_chapters is
  'One notes chapter per row, its content file byte for byte. Written only by npm run notes:publish (ARCHITECTURE_SPEC.md 1.1).';

create table public.notes_chapter_versions (
  id bigint generated always as identity primary key,
  subject_route text not null,
  chapter_slug text not null,
  content json not null,
  content_sha256 text not null,
  source_commit text not null,
  published_at timestamptz not null
);

create index notes_chapter_versions_chapter_idx on public.notes_chapter_versions (subject_route, chapter_slug, id);

comment on table public.notes_chapter_versions is
  'Every content a notes chapter has had, written by trigger on notes_chapters. Server-only.';

create function private.notes_chapters_keep_version()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if tg_op = 'INSERT' or old.content_sha256 is distinct from new.content_sha256 then
    insert into public.notes_chapter_versions (subject_route, chapter_slug, content, content_sha256, source_commit, published_at)
    values (new.subject_route, new.chapter_slug, new.content, new.content_sha256, new.source_commit, new.published_at);
  end if;
  return new;
end;
$$;

revoke all on function private.notes_chapters_keep_version() from public;

create trigger notes_chapters_keep_version
after insert or update on public.notes_chapters
for each row execute function private.notes_chapters_keep_version();

alter table public.notes_chapters enable row level security;
alter table public.notes_chapter_versions enable row level security;

create policy notes_chapters_read on public.notes_chapters
  for select to anon, authenticated
  using (true);

revoke all on public.notes_chapters from anon, authenticated;
grant select on public.notes_chapters to anon, authenticated;
revoke all on public.notes_chapter_versions from anon, authenticated;
