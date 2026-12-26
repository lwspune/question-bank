-- 0379_notes_content_changed_at.sql -- when each notes chapter's content last changed (ARCHITECTURE_SPEC.md 1.6).
--
-- Why: the sitemap's <lastmod> for a notes page was the git date of its chapter's `_data` folder,
-- written into src/lib/seo/contentDates.generated.ts by `npm run seo:dates`. Nearly every notes
-- edit therefore rewrote that file of code. The date now lives here: `npm run notes:publish` sets it
-- whenever a chapter's content changes (a new chapter, or a new content hash), and the sitemap reads
-- it at build.
--
--   * NOT published_at: that column says when the row's content was written, and the first publish
--     (2026-12-24) wrote every chapter that day. Read as "changed", it would tell Google that all
--     1,990 chapters changed on one day, the over-claim src/lib/seo/lastmod.ts exists to prevent.
--   * Seeded once from the same git dates (scripts/notes/seed-changed-at.ts), so no page's date
--     moves on the switch. A chapter with no git date stays NULL and its pages inherit their
--     subject's date, as they do today.
--   * A summary-only change (0378) is not a content change and leaves this alone.

alter table public.notes_chapters add column content_changed_at timestamptz;

comment on column public.notes_chapters.content_changed_at is
  'When this chapter''s content last changed: set by npm run notes:publish on a new content hash; the sitemap''s lastmod for its pages.';
