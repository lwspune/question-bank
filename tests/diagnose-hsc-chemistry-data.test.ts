/**
 * "Find what's missing" over Maharashtra HSC Class 12 Chemistry (owner, 2026-12-13):
 * src/lib/diagnose/hsc-chemistry/, one map per bank chapter, live in batches.
 *
 * Load-bearing properties, for every chapter map (as for NDA Maths):
 *  - it covers EXACTLY its /notes chapter's concepts (mh-hsc-12-chemistry/<notes>);
 *  - it names a real HSC Chemistry bank chapter, once, and every one of the 16 has a map;
 *  - each concept needs 1 to 3 Learn skills, none repeated; references are well formed;
 *  - the settings load exactly the Learn chapters the maps name, start runs on the mapped bank
 *    chapters only, and take a basic's class from the student's own board first.
 * The checks across every subject (one slug per subject, one title per skill, cross links once and
 * acyclic) live in tests/diagnose-hsc-physics-data.test.ts and read every subject in SUBJECTS.
 */
import { describe, expect, it } from "vitest";
import { NOTES_CHAPTER_LOADERS } from "@/lib/notes/chapterLoaders.generated";
import { refSkill, type SkillRef } from "@/lib/diagnose/pilot";
import { HSC_CHEMISTRY, HSC_CHEMISTRY_MAPS } from "@/lib/diagnose/hsc-chemistry";
import { DIAGNOSE_V_FACT, PILOTS } from "@/lib/diagnose/pilots";

/** The 16 HSC Chemistry bank chapters (taxonomy names), so a typo in a map fails here. */
const BANK_CHAPTERS = new Set([
  "Alcohols, Phenols and Ethers",
  "Aldehydes, Ketones and Carboxylic Acids",
  "Amines",
  "Biomolecules",
  "Chemical Kinetics",
  "Chemical Thermodynamics",
  "Coordination Compounds",
  "Electrochemistry",
  "Elements of Groups 16, 17 and 18",
  "Green Chemistry and Nanochemistry",
  "Halogen Derivatives",
  "Introduction to Polymer Chemistry",
  "Ionic Equilibria",
  "Solid State",
  "Solutions",
  "Transition and Inner Transition Elements",
]);

const allRefs: SkillRef[] = HSC_CHEMISTRY_MAPS.flatMap((m) => [...Object.values(m.skills).flat(), ...m.cross.flatMap((e) => [e.skill, e.needs])]);

describe("HSC Chemistry diagnosis maps", () => {
  it("each maps exactly its /notes chapter's concepts", async () => {
    for (const m of HSC_CHEMISTRY_MAPS) {
      const load = NOTES_CHAPTER_LOADERS[`mh-hsc-12-chemistry/${m.notes}`];
      expect(load, m.notes).toBeDefined();
      const { notes } = await load();
      const concepts = Object.values(notes).flatMap((n) => n.concepts.map((c) => c.slug));
      expect(new Set(Object.keys(m.skills)), m.notes).toEqual(new Set(concepts));
    }
  });

  it("covers every HSC Chemistry bank chapter", () => {
    expect(new Set(HSC_CHEMISTRY_MAPS.map((m) => m.bankChapter))).toEqual(BANK_CHAPTERS);
  });

  it("names real bank chapters, each once", () => {
    for (const m of HSC_CHEMISTRY_MAPS) expect(BANK_CHAPTERS.has(m.bankChapter), m.bankChapter).toBe(true);
    const names = HSC_CHEMISTRY_MAPS.map((m) => m.bankChapter);
    expect(new Set(names).size).toBe(names.length);
  });

  it("gives every concept 1 to 3 skills, none repeated, all well formed", () => {
    for (const m of HSC_CHEMISTRY_MAPS) {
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
    expect(new Set(HSC_CHEMISTRY.learnChapters)).toEqual(new Set(allRefs.map((r) => r.chapter)));
    expect(HSC_CHEMISTRY.bank).toEqual({
      exam: "Maharashtra HSC Class 12",
      subject: "Chemistry",
      chapters: HSC_CHEMISTRY_MAPS.map((m) => m.bankChapter),
    });
    expect(HSC_CHEMISTRY.courses).toEqual(["mh-hsc-12-chemistry", "mh-sb-11-chemistry"]);
  });

  it("is one of the subjects the button runs on once it has a map, and V is told so", () => {
    if (!HSC_CHEMISTRY_MAPS.length) return;
    expect(PILOTS).toContain(HSC_CHEMISTRY);
    expect(DIAGNOSE_V_FACT).toContain("Maharashtra HSC Class 12 Chemistry");
  });
});
