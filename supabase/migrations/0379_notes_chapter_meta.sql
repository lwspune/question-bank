-- 0379_notes_chapter_meta.sql -- each notes chapter's summary, beside its content (ARCHITECTURE_SPEC.md 1.6).
--
-- Why: lists that need every chapter's NAMES (V's concept search: every concept card's name; V's
-- chapter overview: every chapter's name and topic order) were generated files of code, built from
-- the notes registry. Renaming one concept rewrote a 2 MB generated file, so a push carrying only a
-- notes edit still had to build. `npm run notes:publish` now writes the summary here, computed by
-- the same code (src/lib/notes/chapterMeta.ts), and those lists are read from this column.
--
--   * `meta` is `json`, not `jsonb`, for the reason 0376 gives for `content`: the text is stored as
--     written, so the publisher compares hashes and a CHECK holds the hash to the text.
--   * Both columns are NULL until a chapter is first published with its summary (every row that
--     exists today). Readers skip a chapter with no summary rather than failing the list.
--   * 256 KB cap: the largest summary today is a few KB; this is a guard, not a budget.
--   * The history trigger (0376) keeps versions of `content` only. A summary-only update changes no
--     page and writes no version.
--
-- Access is 0376's: anyone may read notes_chapters (all notes are public), only the service role
-- writes. The grant is column-wide already (grant select on the table), so nothing to add.

alter table public.notes_chapters
  add column meta json,
  add column meta_sha256 text;

alter table public.notes_chapters
  add constraint notes_chapters_meta_pair check ((meta is null) = (meta_sha256 is null)),
  add constraint notes_chapters_meta_hash_matches check (meta_sha256 is null or meta_sha256 = encode(sha256(convert_to(meta::text, 'UTF8')), 'hex')),
  -- coalesce: a missing key makes json_typeof NULL, and a CHECK that is NULL passes.
  add constraint notes_chapters_meta_is_summary check (meta is null or coalesce(
    json_typeof(meta) = 'object'
    and json_typeof(meta -> 'chapterName') = 'string'
    and json_typeof(meta -> 'slugs') = 'array'
    and json_typeof(meta -> 'subtopics') = 'array',
    false
  )),
  add constraint notes_chapters_meta_size check (meta is null or octet_length(meta::text) <= 262144);

comment on column public.notes_chapters.meta is
  'The chapter''s names and structure without its teaching text (src/lib/notes/chapterMeta.ts). Written only by npm run notes:publish.';
