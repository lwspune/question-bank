/**
 * Generate real per-chapter content dates for the sitemap's <lastmod>.
 *
 * `/guide` pages are CODE, not DB rows: their content lives in `_data`
 * TypeScript modules. So the honest "when did this page last change" is the git
 * commit date of that guide's `_data` directory, which is what this script
 * captures. NOTES pages left this file on 2026-12-26 (ARCHITECTURE_SPEC.md 1.6):
 * their date is notes_chapters.content_changed_at (migration 0380), set by
 * `npm run notes:publish`, so a notes edit no longer rewrites a file of code.
 *
 *   npm run seo:dates          # rewrite src/lib/seo/contentDates.generated.ts
 *   npm run seo:dates -- --check   # exit 1 if the file is out of date (CI-safe)
 *
 * WHY GENERATED-AND-COMMITTED rather than computed at build time: Vercel builds
 * from a shallow clone, so `git log` there can collapse every path to the single
 * available commit — which would silently regress every date back to "build
 * time", the exact defect this replaces. Committing the manifest makes the dates
 * deterministic, reviewable in the diff, and independent of the build host.
 *
 * STALENESS IS SAFE BY CONSTRUCTION. Forgetting to re-run this yields dates that
 * are OLDER than reality. Under-claiming a change costs a slower recrawl of one
 * page; over-claiming (the old behaviour) teaches Google to ignore the signal for
 * the whole site. Re-run it whenever a guide ships.
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { REPO_ROOT, dirsIn, lastCommitDate } from "./gitDates";

const OUT_PATH = join(REPO_ROOT, "src", "lib", "seo", "contentDates.generated.ts");

/**
 * Collect route → date for every guide subject.
 *
 * A guide's date comes from its `_data` directory rather than the whole folder,
 * because `page.tsx` files get touched by unrelated refactors while `_data`
 * changes only when the CONTENT changes, which is what a crawler cares about.
 */
function collect(): Record<string, string> {
  const dates: Record<string, string> = {};

  // /guide/<subjectRoute>
  for (const subjectRoute of dirsIn("src/app/guide")) {
    const dataDir = `src/app/guide/${subjectRoute}/_data`;
    if (!existsSync(join(REPO_ROOT, dataDir))) continue;
    const iso = lastCommitDate(dataDir);
    if (iso) dates[`/guide/${subjectRoute}`] = iso;
  }

  return dates;
}

function render(dates: Record<string, string>): string {
  const entries = Object.keys(dates)
    .sort()
    .map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(dates[k])},`)
    .join("\n");

  return `/**
 * GENERATED FILE — do not edit by hand. Run \`npm run seo:dates\`.
 *
 * Guide route → git commit date of that guide's \`_data\` directory, used as the
 * sitemap's <lastmod>. Notes pages' dates are in notes_chapters (migration 0380).
 * See scripts/seo/content-dates.ts for why this is committed rather than computed at build time, and src/lib/seo/lastmod.ts for
 * how a route with no entry here inherits from its nearest recorded ancestor.
 *
 * Entries: ${Object.keys(dates).length}
 */
import type { ContentDateMap } from "@/lib/seo/lastmod";

export const CONTENT_DATES: ContentDateMap = {
${entries}
};
`;
}

function main() {
  const check = process.argv.includes("--check");
  const next = render(collect());

  if (check) {
    const current = existsSync(OUT_PATH) ? readFileSync(OUT_PATH, "utf8") : "";
    if (current !== next) {
      console.error(
        "content dates are stale — run `npm run seo:dates` and commit the result"
      );
      process.exit(1);
    }
    console.log("content dates up to date");
    return;
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, next, "utf8");
  const count = Object.keys(collect()).length;
  console.log(`wrote ${count} content dates -> ${OUT_PATH}`);
}

main();
