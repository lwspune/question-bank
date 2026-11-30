/**
 * Every notes chapter survives being written as JSON and read back, EXACTLY.
 * (CLOUDFLARE_MOVE_SPEC.md Phase 2: the notes move out of the code into one data file per
 * chapter, read at request time.)
 *
 * The live site will render a chapter from its data file, while authoring, notes:lint, the
 * scripts and local development keep reading the `.ts` source. That is safe only while the two
 * are the same value. JSON loses anything that is not plain data: a key set to `undefined`
 * disappears, NaN and Infinity become null, a Date becomes a string, a function, a Map or a
 * class instance does not survive. The comparison is strict (node:util isDeepStrictEqual), so
 * any of those in a chapter fails here, with the path to it.
 */
import { describe, it, expect } from "vitest";
import { isDeepStrictEqual } from "node:util";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";

/** The first path at which `a` and `b` differ, for the failure message. */
function firstDifference(a: unknown, b: unknown, at = ""): string | null {
  if (typeof a !== typeof b) return `${at || "(root)"}: ${typeof a} became ${typeof b}`;
  if (a && b && typeof a === "object") {
    if (Array.isArray(a) !== Array.isArray(b)) return `${at}: array became object`;
    const ao = a as Record<string, unknown>;
    const bo = b as Record<string, unknown>;
    for (const k of new Set([...Object.keys(ao), ...Object.keys(bo)])) {
      if (!(k in bo)) return `${at}.${k}: dropped (it was ${String(ao[k])})`;
      if (!(k in ao)) return `${at}.${k}: added`;
      const d = firstDifference(ao[k], bo[k], `${at}.${k}`);
      if (d) return d;
    }
    if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return `${at || "(root)"}: not a plain object or array`;
    return null;
  }
  return Object.is(a, b) ? null : `${at || "(root)"}: ${String(a)} became ${String(b)}`;
}

describe("notes content as data files", () => {
  it(
    "every chapter reads back from JSON exactly as its .ts source exports it",
    () => {
      expect(NOTES_CHAPTERS.length).toBeGreaterThan(700);
      const differing: string[] = [];
      for (const c of NOTES_CHAPTERS) {
        const content = { chapter: c.chapter, notes: c.notes };
        const back = JSON.parse(JSON.stringify(content));
        if (!isDeepStrictEqual(back, content)) {
          differing.push(`${c.subjectRoute}/${c.chapterSlug} ${firstDifference(content, back)}`);
        }
      }
      expect(differing).toEqual([]);
    },
    60_000,
  );
});
