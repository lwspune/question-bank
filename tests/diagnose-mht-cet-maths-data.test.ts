/**
 * "Find what's missing" over MHT-CET Maths (owner, 2026-12-13): src/lib/diagnose/mht-cet-maths/,
 * one map per bank chapter, live in batches.
 *
 * Owner's rule, read strictly: a map uses only Learn chapters of MHT-CET's own Learn course, even
 * where the same board's lessons sit under another course. Probability Distribution and Measures of
 * Dispersion have lessons only under the HSC course (probability-distributions,
 * measures-of-dispersion), so they wait (WAITING); no skill comes from outside the course.
 *
 * Load-bearing properties, for every chapter map (as for NDA Maths):
 *  - it covers EXACTLY its /notes chapter's concepts (mht-cet-maths/<notes>);
 *  - it names a real MHT-CET Maths bank chapter, once;
 *  - each concept needs 1 to 3 Learn skills, none repeated; references are well formed;
 *  - the settings load exactly the Learn chapters the maps name, start runs on the mapped bank
 *    chapters only, and take a basic's class from the student's own board first.
 * The checks across every subject (one slug per subject, one title per skill, cross links once and
 * acyclic) live in tests/diagnose-hsc-physics-data.test.ts and read every subject in SUBJECTS.
 */
import { describe, expect, it } from "vitest";
import { NOTES_CHAPTER_LOADERS } from "@/lib/notes/chapterLoaders.generated";
import { refSkill, type SkillRef } from "@/lib/diagnose/pilot";
import { MHT_CET_MATHS, MHT_CET_MATHS_MAPS } from "@/lib/diagnose/mht-cet-maths";
import { DIAGNOSE_V_FACT, PILOTS } from "@/lib/diagnose/pilots";

/** The 22 MHT-CET Maths bank chapters to map (taxonomy names), so a typo in a map fails here. */
const BANK_CHAPTERS = new Set([
  "Applications of Definite Integral",
  "Applications of Derivative",
  "Binomial Distribution",
  "Circle",
  "Complex Numbers",
  "Conic Sections",
  "Definite Integration",
  "Determinants and Matrices",
  "Differential Equations",
  "Differentiation",
  "Indefinite Integration",
  "Limits",
  "Line and Plane",
  "Linear Programming",
  "Mathematical Logic",
  "Pair of Straight Lines",
  "Permutations and Combinations",
  "Sets, Relations and Functions",
  "Straight Line",
  "Trigonometric Functions",
  "Trigonometry - II",
  "Vectors",
]);

/** Bank chapters with no lessons in MHT-CET's own Learn course: they wait (owner, 2026-12-13). */
const WAITING = new Set(["Probability Distribution", "Measures of Dispersion"]);

/** The mht-cet-maths Learn course's chapters, all with lessons (learn_course_chapters, 2026-12-13). */
const OWN_COURSE_CHAPTERS = new Set([
  "compound-and-multiple-angles",
  "straight-line",
  "circle",
  "conic-sections",
  "complex-numbers",
  "permutations-and-combinations",
  "sets-and-relations",
  "limits",
  "mathematical-logic",
  "determinants-and-matrices",
  "trigonometric-functions-12",
  "pair-of-straight-lines",
  "vectors",
  "line-and-plane",
  "linear-programming",
  "differentiation",
  "application-of-derivatives",
  "indefinite-integration",
  "definite-integration",
  "application-of-definite-integration",
  "differential-equations",
  "probability",
  "binomial-distribution",
]);

const allRefs: SkillRef[] = MHT_CET_MATHS_MAPS.flatMap((m) => [...Object.values(m.skills).flat(), ...m.cross.flatMap((e) => [e.skill, e.needs])]);

describe("MHT-CET Maths diagnosis maps", () => {
  it("each maps exactly its /notes chapter's concepts", async () => {
    for (const m of MHT_CET_MATHS_MAPS) {
      const load = NOTES_CHAPTER_LOADERS[`mht-cet-maths/${m.notes}`];
      expect(load, m.notes).toBeDefined();
      const { notes } = await load();
      const concepts = Object.values(notes).flatMap((n) => n.concepts.map((c) => c.slug));
      expect(new Set(Object.keys(m.skills)), m.notes).toEqual(new Set(concepts));
    }
  });

  it("covers every MHT-CET Maths bank chapter whose Learn lessons exist", () => {
    expect(new Set(MHT_CET_MATHS_MAPS.map((m) => m.bankChapter))).toEqual(BANK_CHAPTERS);
  });

  it("never maps a chapter that waits for Learn lessons, and takes every skill from MHT-CET's own course", () => {
    for (const m of MHT_CET_MATHS_MAPS) expect(WAITING.has(m.bankChapter), m.bankChapter).toBe(false);
    for (const r of allRefs) expect(OWN_COURSE_CHAPTERS.has(r.chapter), refSkill(r)).toBe(true);
  });

  it("names real bank chapters, each once", () => {
    expect(MHT_CET_MATHS_MAPS.length).toBeGreaterThan(0);
    for (const m of MHT_CET_MATHS_MAPS) expect(BANK_CHAPTERS.has(m.bankChapter), m.bankChapter).toBe(true);
    const names = MHT_CET_MATHS_MAPS.map((m) => m.bankChapter);
    expect(new Set(names).size).toBe(names.length);
  });

  it("gives every concept 1 to 3 skills, none repeated, all well formed", () => {
    for (const m of MHT_CET_MATHS_MAPS) {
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
    expect(new Set(MHT_CET_MATHS.learnChapters)).toEqual(new Set(allRefs.map((r) => r.chapter)));
    expect(MHT_CET_MATHS.bank).toEqual({
      exam: "MHT-CET",
      subject: "Maths",
      chapters: MHT_CET_MATHS_MAPS.map((m) => m.bankChapter),
    });
    expect(MHT_CET_MATHS.courses).toEqual(["mht-cet-maths"]);
  });

  it("is one of the subjects the button runs on once it has a map, and V is told so", () => {
    if (!MHT_CET_MATHS_MAPS.length) return;
    expect(PILOTS).toContain(MHT_CET_MATHS);
    expect(DIAGNOSE_V_FACT).toContain("MHT-CET Maths");
  });
});
