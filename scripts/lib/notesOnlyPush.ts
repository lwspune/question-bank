/**
 * Is a push notes data alone, so it can skip the build and only publish (ARCHITECTURE_SPEC.md 1.5)?
 *
 * The live notes pages read each chapter from the database (src/lib/notes/chapterSource.ts) and
 * no server route carries the `_data` files (scripts/notes/content-reach-baseline.json, count 0),
 * so a change to them needs `notes:publish`, not a new server. (Until 2026-12-26 the generated
 * sitemap dates rode along too; notes pages' dates now live in notes_chapters.content_changed_at,
 * migration 0379, and that file holds guide dates only, which are code.)
 *
 * Anything else, a renamed subtopic regenerating a nav index included, is a normal deploy, which
 * publishes the notes after it goes live. These globs are also aws-prod.yml's `paths-ignore` and
 * notes-publish.yml's `paths`; tests/notes-only-push.test.ts keeps the three equal.
 */
export const NOTES_ONLY_GLOBS = ["src/app/notes/**/_data/**"] as const;

const NOTES_DATA = /^src\/app\/notes\/(?:[^/]+\/)+_data\/.+$/;

export function isNotesOnlyPush(changedFiles: readonly string[]): boolean {
  return changedFiles.length > 0 && changedFiles.every((f) => NOTES_DATA.test(f));
}
