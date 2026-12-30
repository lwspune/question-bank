/**
 * Does a URL path have a page in src/app? For tests that guard links.
 *
 * Resolves like the App Router: at each segment try the exact folder, then a single `[param]`
 * folder, and keep a branch only if it ends in a page.tsx. Backtracking matters since
 * TECH_DEBT_SPEC.md 2.2: a /notes chapter folder now holds only its `_data`, so the exact folder
 * leads nowhere and the subject's `[chapterSlug]` route serves the URL. A dynamic folder alone
 * would accept any slug, so a /notes path is checked against the registries by POSITION, not by
 * folder name (ARCHITECTURE_SPEC.md 1.7 merged the subject folders into one dynamic route): the
 * first segment must be an exam hub or a subject, a second a registered chapter of that subject,
 * a third one of its subtopics. /notes/print is its own static route and is left to the folders.
 */
import { notesTranslation } from "@/lib/notes/translationIndex";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { getNotesChapterBySlug, NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { notesExamSlugs } from "@/lib/notes/notesNav";

const APP = join(process.cwd(), "src", "app");

// Folder reads are cached: the notes URL list checks 10,000+ paths through the same few folders.
const dirCache = new Map<string, { dirs: Set<string>; dynamic: string[]; hasPage: boolean }>();
function listDir(dir: string) {
  let hit = dirCache.get(dir);
  if (!hit) {
    const entries = existsSync(dir) && statSync(dir).isDirectory() ? readdirSync(dir, { withFileTypes: true }) : [];
    const dirs = new Set(entries.filter((e) => e.isDirectory()).map((e) => e.name));
    hit = {
      dirs,
      dynamic: [...dirs].filter((n) => /^\[[^.\]][^\]]*\]$/.test(n)),
      hasPage: entries.some((e) => e.isFile() && e.name === "page.tsx"),
    };
    dirCache.set(dir, hit);
  }
  return hit;
}

function candidates(dir: string, segment: string): { dir: string; dynamic: string | null }[] {
  const { dirs, dynamic } = listDir(dir);
  const out: { dir: string; dynamic: string | null }[] = [];
  if (dirs.has(segment)) out.push({ dir: join(dir, segment), dynamic: null });
  for (const name of dynamic) out.push({ dir: join(dir, name), dynamic: name });
  return out;
}

function resolve(dir: string, rest: string[], dynamics: (string | null)[]): (string | null)[] | null {
  if (rest.length === 0) return listDir(dir).hasPage ? dynamics : null;
  for (const c of candidates(dir, rest[0])) {
    const r = resolve(c.dir, rest.slice(1), [...dynamics, c.dynamic]);
    if (r) return r;
  }
  return null;
}

export function appPageExists(urlPath: string): boolean {
  const segments = urlPath.split("?")[0].split("#")[0].split("/").filter(Boolean);
  const dynamics = resolve(APP, segments, []);
  if (!dynamics) return false;
  if (segments[0] === "notes" && segments.length >= 2 && segments[1] !== "print") {
    return notesPathIsRegistered(segments.slice(1));
  }
  return true;
}

let notesTops: { exams: Set<string>; subjects: Set<string> } | null = null;

/** [top] | [subject, chapter] | [subject, chapter, subtopic], against the notes registries; the last two also with /mr after them where the chapter is written in Marathi. */
function notesPathIsRegistered(parts: string[]): boolean {
  if (parts.length > 2 && parts.at(-1) === "mr") return notesTranslation(parts[0], parts[1], "mr") !== null && notesPathIsRegistered(parts.slice(0, -1));
  const [top, chapterSlug, subtopicSlug, ...extra] = parts;
  notesTops ??= {
    exams: new Set<string>(notesExamSlugs()),
    subjects: new Set(NOTES_CHAPTERS.map((c) => c.subjectRoute)),
  };
  if (extra.length) return false;
  if (chapterSlug === undefined) return notesTops.exams.has(top) || notesTops.subjects.has(top);
  const chapter = getNotesChapterBySlug(top, chapterSlug);
  if (!chapter) return false;
  return subtopicSlug === undefined || chapter.slugs.includes(subtopicSlug);
}
