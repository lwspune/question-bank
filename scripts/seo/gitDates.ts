/**
 * Git commit dates of content folders, for the sitemap's lastmod (scripts/seo/content-dates.ts,
 * scripts/notes/seed-changed-at.ts). Build-host independent only when run on a full clone.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

export const REPO_ROOT = join(__dirname, "..", "..");

/** Last commit date touching `relPath`, ISO-8601, or null if git knows nothing. */
export function lastCommitDate(relPath: string): string | null {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", relPath], { cwd: REPO_ROOT, encoding: "utf8" }).trim();
    return out || null;
  } catch {
    return null;
  }
}

export function dirsIn(relPath: string): string[] {
  const abs = join(REPO_ROOT, relPath);
  if (!existsSync(abs)) return [];
  return readdirSync(abs, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith("_") && !e.name.startsWith("["))
    .map((e) => e.name);
}

/**
 * `/notes/<subjectRoute>/<chapterSlug>` -> the git date of that chapter's `_data` folder: what
 * contentDates.generated.ts held for notes until 2026-12-26, and what seeds
 * notes_chapters.content_changed_at (migration 0379).
 */
export function notesGitDates(): Record<string, string> {
  const dates: Record<string, string> = {};
  for (const subjectRoute of dirsIn("src/app/notes")) {
    for (const chapterSlug of dirsIn(`src/app/notes/${subjectRoute}`)) {
      const dataDir = `src/app/notes/${subjectRoute}/${chapterSlug}/_data`;
      if (!existsSync(join(REPO_ROOT, dataDir))) continue;
      const iso = lastCommitDate(dataDir);
      if (iso) dates[`/notes/${subjectRoute}/${chapterSlug}`] = iso;
    }
  }
  return dates;
}
