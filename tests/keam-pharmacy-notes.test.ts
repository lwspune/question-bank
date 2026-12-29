/**
 * KEAM Pharmacy asks the Physics and Chemistry of KEAM Engineering, so it shares those chapters
 * (`alsoExams`, src/lib/notes/alsoExams.ts) and has no copies of its own. Mathematics is not in the
 * Pharmacy paper, so its chapters must not be offered there.
 */
import { describe, it, expect } from "vitest";
import { NOTES_CHAPTER_INDEX } from "@/lib/notes/chapterIndex";

const KEAM = NOTES_CHAPTER_INDEX.filter((c) => c.examName === "KEAM Engineering");
const shared = (subject: string) => KEAM.filter((c) => c.subjectName === subject && c.alsoExams?.includes("KEAM Pharmacy"));

describe("KEAM Pharmacy notes", () => {
  it("shares every Physics and Chemistry chapter of KEAM Engineering", () => {
    expect(shared("Physics")).toHaveLength(27);
    expect(shared("Chemistry")).toHaveLength(19);
    expect(KEAM.filter((c) => c.subjectName !== "Mathematics")).toHaveLength(46);
  });
  it("offers no Mathematics", () => {
    expect(shared("Mathematics")).toEqual([]);
  });
});
