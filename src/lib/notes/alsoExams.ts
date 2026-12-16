/**
 * A /notes chapter that serves more than one exam (2026-12-16).
 *
 * A chapter is registered under ONE exam (`examName`), whose taxonomy its pages resolve against.
 * `alsoExams` names other exams with the SAME subject, chapter and subtopic names (CTET Paper II
 * beside Paper I: the same Child Development and Pedagogy section). Drills and checkpoints read
 * concept tags with no exam filter, so they span every exam whose questions are tagged. This module
 * is the pure part of what else has to know: tests/notes-also-exams.test.ts.
 */

/** The exams a chapter serves: the registered one first. */
export function chapterExamNames(c: { examName: string; alsoExams?: readonly string[] }): string[] {
  return [c.examName, ...(c.alsoExams ?? [])];
}

/**
 * Add another exam's per-subtopic counts (keyed by subtopic NAME) onto the registered exam's
 * counts (keyed by subtopic id). A name the chapter has no subtopic for is dropped. Pure.
 */
export function mergeCountsByName(
  countsById: ReadonlyMap<string, number>,
  idByName: ReadonlyMap<string, string>,
  extraByName: ReadonlyMap<string, number>,
): Map<string, number> {
  const out = new Map(countsById);
  for (const [name, n] of extraByName) {
    const id = idByName.get(name);
    if (id) out.set(id, (out.get(id) ?? 0) + n);
  }
  return out;
}
