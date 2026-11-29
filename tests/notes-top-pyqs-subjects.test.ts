/**
 * Which /notes subjects show a chapter's Top 10 PYQs (lib/notes/topPyqsSubjects).
 *
 * 2026-11-29 (owner OK): 29 more non-board subjects, after the core-update
 * audit found the Top 10 (which questions came back, and how often) had no
 * indexed home for most exams: the Homework tab's copy is noindex, and only
 * board exams have a /board page.
 */
import { describe, expect, it } from "vitest";
import { TOP_PYQS_SUBJECTS } from "@/lib/notes/topPyqsSubjects";
import { NOTES_NAV_INDEX } from "@/lib/notes/notesNavIndex.generated";

const notesSubjects = new Set(NOTES_NAV_INDEX.map((e) => e.subjectRoute));

describe("TOP_PYQS_SUBJECTS", () => {
  it("names only real notes subjects", () => {
    for (const s of TOP_PYQS_SUBJECTS) expect(notesSubjects.has(s), s).toBe(true);
  });

  it("covers MHT-CET, NEET, CDS and SSC CGL as well as NDA and JEE", () => {
    for (const s of [
      "mht-cet-maths", "mht-cet-physics", "mht-cet-chemistry",
      "neet-physics", "neet-chemistry", "neet-botany", "neet-zoology",
      "cds-physics", "cds-chemistry", "cds-biology", "cds-english",
      "cds-geography", "cds-polity", "cds-history", "cds-economics",
      "ssc-cgl-maths", "ssc-cgl-reasoning", "ssc-cgl-english", "ssc-cgl-static-gk",
      "ssc-cgl-physics", "ssc-cgl-chemistry", "ssc-cgl-biology", "ssc-cgl-geography",
      "ssc-cgl-history", "ssc-cgl-polity", "ssc-cgl-economics",
      "ssc-cgl-tier-2-maths", "ssc-cgl-tier-2-reasoning", "ssc-cgl-tier-2-english",
    ]) {
      expect(TOP_PYQS_SUBJECTS.has(s), s).toBe(true);
    }
    expect(TOP_PYQS_SUBJECTS.size).toBe(38);
  });

  // Their /board chapter page already shows the same list, Google indexes that one.
  it("leaves out board exams", () => {
    for (const s of TOP_PYQS_SUBJECTS) expect(s).not.toMatch(/^(mh-hsc-12|cbse-1[0-2]|mh-ssc-10|mh-sb-)/);
  });
});
