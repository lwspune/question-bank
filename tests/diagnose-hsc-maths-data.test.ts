/**
 * "Find what's missing" over Maharashtra HSC Class 12 Mathematics (owner, 2026-12-13):
 * src/lib/diagnose/hsc-maths/, one map per bank chapter, live in batches.
 *
 * Load-bearing properties, for every chapter map (as for NDA Maths):
 *  - it covers EXACTLY its /notes chapter's concepts (mh-hsc-12-maths/<notes>);
 *  - it names a real HSC Mathematics bank chapter, once;
 *  - each concept needs 1 to 3 Learn skills, none repeated; references are well formed;
 *  - the settings load exactly the Learn chapters the maps name, start runs on the mapped bank
 *    chapters only, and take a basic's class from the student's own board first.
 * The checks across every subject (one slug per subject, one title per skill, cross links once and
 * acyclic) live in tests/diagnose-hsc-physics-data.test.ts and read every subject in SUBJECTS.
 */
import { describe, expect, it } from "vitest";
import { NOTES_CHAPTER_LOADERS } from "@/lib/notes/chapterLoaders.generated";
import { refSkill, type SkillRef } from "@/lib/diagnose/pilot";
import { HSC_MATHS, HSC_MATHS_MAPS } from "@/lib/diagnose/hsc-maths";
import { DIAGNOSE_V_FACT, PILOTS } from "@/lib/diagnose/pilots";

/** The 15 HSC Mathematics bank chapters (taxonomy names), so a typo in a map fails here. */
const BANK_CHAPTERS = new Set([
  "Application of Definite Integration",
  "Application of Derivatives",
  "Binomial Distribution",
  "Definite Integration",
  "Differential Equations",
  "Differentiation",
  "Indefinite Integration",
  "Line and Planes",
  "Linear Programming",
  "Mathematical Logic",
  "Matrices",
  "Pair of Straight Lines",
  "Probability Distributions",
  "Trigonometric Functions",
  "Vectors",
]);

const allRefs: SkillRef[] = HSC_MATHS_MAPS.flatMap((m) => [...Object.values(m.skills).flat(), ...m.cross.flatMap((e) => [e.skill, e.needs])]);

describe("HSC Mathematics diagnosis maps", () => {
  it("each maps exactly its /notes chapter's concepts", async () => {
    for (const m of HSC_MATHS_MAPS) {
      const load = NOTES_CHAPTER_LOADERS[`mh-hsc-12-maths/${m.notes}`];
      expect(load, m.notes).toBeDefined();
      const { notes } = await load();
      const concepts = Object.values(notes).flatMap((n) => n.concepts.map((c) => c.slug));
      expect(new Set(Object.keys(m.skills)), m.notes).toEqual(new Set(concepts));
    }
  });

  it("covers every HSC Mathematics bank chapter", () => {
    expect(new Set(HSC_MATHS_MAPS.map((m) => m.bankChapter))).toEqual(BANK_CHAPTERS);
  });

  it("names real bank chapters, each once", () => {
    for (const m of HSC_MATHS_MAPS) expect(BANK_CHAPTERS.has(m.bankChapter), m.bankChapter).toBe(true);
    const names = HSC_MATHS_MAPS.map((m) => m.bankChapter);
    expect(new Set(names).size).toBe(names.length);
  });

  it("gives every concept 1 to 3 skills, none repeated, all well formed", () => {
    for (const m of HSC_MATHS_MAPS) {
      for (const [slug, refs] of Object.entries(m.skills)) {
        expect(refs.length, slug).toBeGreaterThanOrEqual(1);
        expect(refs.length, slug).toBeLessThanOrEqual(3);
        expect(new Set(refs.map(refSkill)).size, slug).toBe(refs.length);
      }
    }
    for (const r of allRefs) {
      expect(r.chapter).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(r.code).toMatch(/^C[0-9]{2,}$/);
      expect(r.title.trim().length).toBeGreaterThan(0);
    }
  });

  it("loads exactly the Learn chapters the maps name, starts runs on the mapped chapters, and puts the student's own board first", () => {
    expect(new Set(HSC_MATHS.learnChapters)).toEqual(new Set(allRefs.map((r) => r.chapter)));
    expect(HSC_MATHS.bank).toEqual({
      exam: "Maharashtra HSC Class 12",
      subject: "Mathematics",
      chapters: HSC_MATHS_MAPS.map((m) => m.bankChapter),
    });
    expect(HSC_MATHS.courses).toEqual(["mh-hsc-12-maths", "mh-sb-11-maths"]);
  });

  it("is one of the subjects the button runs on once it has a map, and V is told so", () => {
    if (!HSC_MATHS_MAPS.length) return;
    expect(PILOTS).toContain(HSC_MATHS);
    expect(DIAGNOSE_V_FACT).toContain("Maharashtra HSC Class 12 Mathematics");
  });
});
