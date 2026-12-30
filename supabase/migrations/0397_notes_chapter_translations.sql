-- 0397_notes_chapter_translations.sql -- a notes chapter in a second language.
--
-- Why: MPSC's readers asked for notes in Marathi (owner, 2026-12-30). Each notes page keeps its
-- English address and gains a Marathi one (/notes/<subject>/<chapter>/mr), so Google can index
-- each language on its own URL, as the board papers already do.
--
-- One row per chapter and language, holding the WHOLE translated chapter in the same shape as
-- notes_chapters.content, so one reader and one set of components serve both. It is built from the
-- `_data/<lang>/` source laid over the English chapter (src/lib/notes/translation.ts), which refuses
-- a translation that misses a topic, a concept, a table row or a practice question.
--
-- A table of its own, not a `lang` column on notes_chapters: live code reads that table by its
-- two-part key with maybeSingle(), and a second row under one key would fail every read.
-- No version history table: the source is in git, and a publish rebuilds the row from it.
--
-- Same access as notes_chapters: public to read, written by the service role alone.

create table public.notes_chapter_translations (
  subject_route text not null,
  chapter_slug text not null,
  lang text not null constraint notes_chapter_translations_lang check (lang in ('mr')),
  content json not null,
  content_sha256 text not null,
  source_commit text not null constraint notes_chapter_translations_source_commit_length check (char_length(source_commit) between 1 and 64),
  published_at timestamptz not null default now(),
  primary key (subject_route, chapter_slug, lang),
  constraint notes_chapter_translations_chapter foreign key (subject_route, chapter_slug)
    references public.notes_chapters (subject_route, chapter_slug) on delete cascade,
  constraint notes_chapter_translations_hash_matches check (content_sha256 = encode(sha256(convert_to(content::text, 'UTF8')), 'hex')),
  -- coalesce: a missing key makes json_typeof NULL, and a CHECK that is NULL passes.
  constraint notes_chapter_translations_is_chapter check (coalesce(
    json_typeof(content) = 'object'
    and json_typeof(content -> 'chapter') = 'object'
    and json_typeof(content -> 'chapter' -> 'chapterName') = 'string'
    and json_typeof(content -> 'chapter' -> 'displayName') = 'string'
    and json_typeof(content -> 'notes') = 'object',
    false
  )),
  constraint notes_chapter_translations_size check (octet_length(content::text) <= 1048576)
);

comment on table public.notes_chapter_translations is
  'A notes chapter in a second language, whole, in notes_chapters.content''s shape. Written only by npm run notes:publish.';

alter table public.notes_chapter_translations enable row level security;

create policy notes_chapter_translations_read on public.notes_chapter_translations
  for select to anon, authenticated
  using (true);

revoke all on public.notes_chapter_translations from anon, authenticated;
grant select on public.notes_chapter_translations to anon, authenticated;
