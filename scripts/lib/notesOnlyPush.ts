/**
 * Is a push notes data alone, so it can skip the build and only publish (ARCHITECTURE_SPEC.md 1.5)?
 *
 * The live notes pages read each chapter from the database (src/lib/notes/chapterSource.ts) and
 * no server route carries the `_data` files (scripts/notes/content-reach-baseline.json, count 0),
 * so a change to them needs `notes:publish`, not a new server. The generated sitemap dates ride
 * along with almost every notes edit; skipping the build leaves the sitemap's `lastmod` behind
 * until the next code deploy, which under-claims and is safe.
 *
 * Anything else, a renamed subtopic regenerating a nav index included, is a normal deploy, which
 * publishes the notes after it goes live. These globs are also aws-prod.yml's `paths-ignore` and
 * notes-publish.yml's `paths`; tests/notes-only-push.test.ts keeps the three equal.
 */
export const NOTES_ONLY_GLOBS = ["src/app/notes/**/_data/**", "src/lib/seo/contentDates.generated.ts"] as const;

const NOTES_DATA = /^src\/app\/notes\/(?:[^/]+\/)+_data\/.+$/;
const SITEMAP_DATES = "src/lib/seo/contentDates.generated.ts";

export function isNotesOnlyPush(changedFiles: readonly string[]): boolean {
  return changedFiles.length > 0 && changedFiles.every((f) => f === SITEMAP_DATES || NOTES_DATA.test(f));
}
