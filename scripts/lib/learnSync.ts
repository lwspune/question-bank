/**
 * The pure core of `npm run learn:sync` (scripts/learn/sync.ts, 2026-12-14). Spec:
 * tests/learn-sync.test.ts.
 */
import { lstatSync, rmdirSync, unlinkSync } from "node:fs";
import type { Outline } from "../../src/lib/learn/lessonState";

export type SyncArgs = { apply: boolean; force: boolean; cl: string | null };

/** `--apply` writes, `--force` imports a commit that was imported before, `--cl=<path>` finds Concept Ladder. */
export function parseSyncArgs(argv: string[]): SyncArgs {
  const out: SyncArgs = { apply: false, force: false, cl: null };
  for (const a of argv) {
    if (a === "--apply") out.apply = true;
    else if (a === "--force") out.force = true;
    else if (a.startsWith("--cl=")) out.cl = a.slice("--cl=".length);
    else throw new Error(`unknown option ${a} (use --apply, --force, --cl=<path>)`);
  }
  return out;
}

/**
 * True when there is nothing to import: production has an import, and Concept Ladder's lesson
 * files have not changed between that import's commit and main (a newer commit that touched only
 * the app is not new lessons). `contentChanged` must be true when the commit is unknown to git.
 */
export function isNothingNew(lastImportCommit: string | null, contentChanged: boolean, force: boolean): boolean {
  return !force && lastImportCommit !== null && !contentChanged;
}

/** Runs the steps in order and stops at the first one that fails. */
export function runSteps(steps: string[], run: (step: string) => boolean): { ok: boolean; failed: string | null } {
  for (const step of steps) if (!run(step)) return { ok: false, failed: step };
  return { ok: true, failed: null };
}

/**
 * A course chapter's lessons that have topic rows: the Maths courses' rows in vLinks.ts first,
 * then the course's file in lessonTopics/ (the same lookup as tests/learn-v-links-live.test.ts).
 */
export function listedLessons(
  course: string,
  chapter: string,
  vLinkRows: Readonly<Record<string, Readonly<Record<string, unknown>>>>,
  topicFiles: Readonly<Record<string, Readonly<Record<string, Readonly<Record<string, unknown>>>>>>,
): string[] {
  return Object.keys(vLinkRows[`${course}/${chapter}`] ?? topicFiles[course]?.[chapter] ?? {});
}

/**
 * Lessons of a live course with no topic row (`missing`) and rows whose lesson is no longer
 * published (`stale`), each as `<chapter>/<lesson>`. Unpublished lessons need no row.
 */
export function lessonTopicGaps(outline: Outline, listed: (chapter: string) => string[]): { missing: string[]; stale: string[] } {
  const missing: string[] = [];
  const stale: string[] = [];
  for (const ch of outline.chapters) {
    const live = new Set<string>();
    for (const part of ch.parts) {
      const pool = outline.pools[part.chapter];
      for (const code of part.concepts) {
        const c = pool?.concepts.find((x) => x.code === code);
        if (c?.published) live.add(c.slug);
      }
    }
    const rows = new Set(listed(ch.slug));
    for (const slug of live) if (!rows.has(slug)) missing.push(`${ch.slug}/${slug}`);
    for (const slug of rows) if (!live.has(slug)) stale.push(`${ch.slug}/${slug}`);
  }
  return { missing, stale };
}

/**
 * Removes a link (a Windows junction or a symlink) WITHOUT touching what it points to. Refuses
 * anything that is not a link: a recursive delete follows a junction and empties its target.
 */
export function removeLink(path: string): void {
  if (!lstatSync(path).isSymbolicLink()) throw new Error(`${path} is not a link; not removing it`);
  try {
    unlinkSync(path);
  } catch {
    rmdirSync(path); // a junction on some Windows setups; never recursive
  }
}
