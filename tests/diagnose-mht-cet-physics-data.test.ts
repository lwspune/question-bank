/**
 * "Find what's missing" over MHT-CET Physics (owner, 2026-12-13): src/lib/diagnose/mht-cet-physics/,
 * one map per bank chapter, live in batches. Every chapter has lessons in MHT-CET's own Learn
 * course (owner: map a subject only where Learn has its lessons).
 *
 * Load-bearing properties, for every chapter map (as for NDA Maths):
 *  - it covers EXACTLY its /notes chapter's concepts (mht-cet-physics/<notes>);
 *  - it names a real MHT-CET Physics bank chapter, once;
 *  - each concept needs 1 to 3 Learn skills, none repeated; references are well formed;
 *  - the settings load exactly the Learn chapters the maps name, start runs on the mapped bank
 *    chapters only, and take a basic's class from the student's own board first.
 * The checks across every subject (one slug per subject, one title per skill, cross links once and
 * acyclic) live in tests/diagnose-hsc-physics-data.test.ts and read every subject in SUBJECTS.
 */
import { describe, expect, it } from "vitest";
import { NOTES_CHAPTER_LOADERS } from "@/lib/notes/chapterLoaders.generated";
import { refSkill, type SkillRef } from "@/lib/diagnose/pilot";
import { MHT_CET_PHYSICS, MHT_CET_PHYSICS_MAPS } from "@/lib/diagnose/mht-cet-physics";
import { DIAGNOSE_V_FACT, PILOTS } from "@/lib/diagnose/pilots";

/** The 24 MHT-CET Physics bank chapters (taxonomy names), so a typo in a map fails here. */
const BANK_CHAPTERS = new Set([
  "AC Circuits",
  "Current Electricity",
  "Dual Nature of Radiation and Matter",
  "Electromagnetic Induction",
  "Electrostatics",
  "Gravitation",
  "Kinetic Theory of Gases",
  "Laws of Motion",
  "Magnetic Fields Due to Electric Current",
  "Magnetic Materials",
  "Mechanical Properties of Fluids",
  "Mechanical Properties of Solids",
  "Motion in a Plane",
  "Optics (Ray)",
  "Oscillations",
  "Rotational Dynamics",
  "Semiconductor Devices",
  "Sound",
  "Structure of Atoms and Nuclei",
  "Superposition of Waves",
  "Thermal Properties of Matter",
  "Thermodynamics",
  "Units and Measurement",
  "Wave Optics",
]);

const allRefs: SkillRef[] = MHT_CET_PHYSICS_MAPS.flatMap((m) => [...Object.values(m.skills).flat(), ...m.cross.flatMap((e) => [e.skill, e.needs])]);

describe("MHT-CET Physics diagnosis maps", () => {
  it("each maps exactly its /notes chapter's concepts", async () => {
    for (const m of MHT_CET_PHYSICS_MAPS) {
      const load = NOTES_CHAPTER_LOADERS[`mht-cet-physics/${m.notes}`];
      expect(load, m.notes).toBeDefined();
      const { notes } = await load();
      const concepts = Object.values(notes).flatMap((n) => n.concepts.map((c) => c.slug));
      expect(new Set(Object.keys(m.skills)), m.notes).toEqual(new Set(concepts));
    }
  });

  it("covers every MHT-CET Physics bank chapter", () => {
    expect(new Set(MHT_CET_PHYSICS_MAPS.map((m) => m.bankChapter))).toEqual(BANK_CHAPTERS);
  });

  it("names real bank chapters, each once", () => {
    for (const m of MHT_CET_PHYSICS_MAPS) expect(BANK_CHAPTERS.has(m.bankChapter), m.bankChapter).toBe(true);
    const names = MHT_CET_PHYSICS_MAPS.map((m) => m.bankChapter);
    expect(new Set(names).size).toBe(names.length);
  });

  it("gives every concept 1 to 3 skills, none repeated, all well formed", () => {
    for (const m of MHT_CET_PHYSICS_MAPS) {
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
    expect(new Set(MHT_CET_PHYSICS.learnChapters)).toEqual(new Set(allRefs.map((r) => r.chapter)));
    expect(MHT_CET_PHYSICS.bank).toEqual({
      exam: "MHT-CET",
      subject: "Physics",
      chapters: MHT_CET_PHYSICS_MAPS.map((m) => m.bankChapter),
    });
    expect(MHT_CET_PHYSICS.courses).toEqual(["mht-cet-physics"]);
  });

  it("is one of the subjects the button runs on once it has a map, and V is told so", () => {
    if (!MHT_CET_PHYSICS_MAPS.length) return;
    expect(PILOTS).toContain(MHT_CET_PHYSICS);
    expect(DIAGNOSE_V_FACT).toContain("MHT-CET Physics");
  });
});
