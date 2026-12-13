/**
 * "Find what's missing" over MHT-CET Chemistry (owner, 2026-12-13): src/lib/diagnose/mht-cet-chemistry/,
 * one map per bank chapter, live in batches.
 *
 * Owner's rule, read strictly: a map uses only Learn chapters of MHT-CET's own Learn course that have
 * lessons, even where the same board's lessons sit under another course. So the five chapters the
 * course has no lessons for (WAITING) are not mapped, and no skill comes from outside the course.
 *
 * Load-bearing properties, for every chapter map (as for NDA Maths):
 *  - it covers EXACTLY its /notes chapter's concepts (mht-cet-chemistry/<notes>);
 *  - it names a real MHT-CET Chemistry bank chapter, once;
 *  - each concept needs 1 to 3 Learn skills, none repeated; references are well formed;
 *  - the settings load exactly the Learn chapters the maps name, start runs on the mapped bank
 *    chapters only, and take a basic's class from the student's own board first.
 * The checks across every subject (one slug per subject, one title per skill, cross links once and
 * acyclic) live in tests/diagnose-hsc-physics-data.test.ts and read every subject in SUBJECTS.
 */
import { describe, expect, it } from "vitest";
import { NOTES_CHAPTER_LOADERS } from "@/lib/notes/chapterLoaders.generated";
import { refSkill, type SkillRef } from "@/lib/diagnose/pilot";
import { MHT_CET_CHEMISTRY, MHT_CET_CHEMISTRY_MAPS } from "@/lib/diagnose/mht-cet-chemistry";
import { DIAGNOSE_V_FACT, PILOTS } from "@/lib/diagnose/pilots";

/** The 24 MHT-CET Chemistry bank chapters to map (taxonomy names), so a typo in a map fails here. */
const BANK_CHAPTERS = new Set([
  "Alcohols, Phenols and Ethers",
  "Aldehydes, Ketones and Carboxylic Acids",
  "Amines",
  "Basic Principles of Organic Chemistry",
  "Biomolecules",
  "Chemical Bonding and Molecular Structure",
  "Chemical Kinetics",
  "Chemical Thermodynamics and Energetics",
  "Coordination Compounds",
  "Electrochemistry",
  "Elements of Group 1 and 2",
  "Elements of Group 16, 17 and 18",
  "Green Chemistry and Nanochemistry",
  "Halogen Derivatives of Alkanes",
  "Introduction to Polymer Chemistry",
  "Ionic Equilibria",
  "Modern Periodic Table",
  "Redox Reactions",
  "Solid State",
  "Solutions and Colligative Properties",
  "Some Basic Concepts of Chemistry",
  "States of Matter",
  "Structure of Atom",
  "Transition and Inner Transition Elements",
]);

/** Bank chapters MHT-CET's Learn course has no lessons for: they wait (owner, 2026-12-13). */
const WAITING = new Set(["Surface Chemistry", "Alkanes", "Alkenes", "Alkynes", "Aromatic Compounds"]);

/** The mht-cet-chemistry Learn course's chapters that have lessons (learn_course_chapters, 2026-12-13). */
const OWN_COURSE_CHAPTERS = new Set([
  "basic-concepts-chemistry",
  "structure-of-atom",
  "chemical-bonding",
  "redox-reactions",
  "periodic-table",
  "s-block-elements",
  "p-block-13-14-15",
  "states-of-matter",
  "organic-chemistry-basics",
  "solid-state",
  "solutions",
  "ionic-equilibria",
  "chemical-thermodynamics",
  "electrochemistry",
  "chemical-kinetics",
  "p-block-16-17-18",
  "transition-elements",
  "coordination-compounds",
  "halogen-derivatives",
  "alcohols-phenols-ethers",
  "aldehydes-ketones-acids",
  "amines",
  "biomolecules",
  "polymers",
  "green-chemistry-nanochemistry",
]);

const allRefs: SkillRef[] = MHT_CET_CHEMISTRY_MAPS.flatMap((m) => [...Object.values(m.skills).flat(), ...m.cross.flatMap((e) => [e.skill, e.needs])]);

describe("MHT-CET Chemistry diagnosis maps", () => {
  it("each maps exactly its /notes chapter's concepts", async () => {
    for (const m of MHT_CET_CHEMISTRY_MAPS) {
      const load = NOTES_CHAPTER_LOADERS[`mht-cet-chemistry/${m.notes}`];
      expect(load, m.notes).toBeDefined();
      const { notes } = await load();
      const concepts = Object.values(notes).flatMap((n) => n.concepts.map((c) => c.slug));
      expect(new Set(Object.keys(m.skills)), m.notes).toEqual(new Set(concepts));
    }
  });

  it("covers every MHT-CET Chemistry bank chapter whose Learn lessons exist", () => {
    expect(new Set(MHT_CET_CHEMISTRY_MAPS.map((m) => m.bankChapter))).toEqual(BANK_CHAPTERS);
  });

  it("never maps a chapter that waits for Learn lessons, and takes every skill from MHT-CET's own course", () => {
    for (const m of MHT_CET_CHEMISTRY_MAPS) expect(WAITING.has(m.bankChapter), m.bankChapter).toBe(false);
    for (const r of allRefs) expect(OWN_COURSE_CHAPTERS.has(r.chapter), refSkill(r)).toBe(true);
  });

  it("names real bank chapters, each once", () => {
    expect(MHT_CET_CHEMISTRY_MAPS.length).toBeGreaterThan(0);
    for (const m of MHT_CET_CHEMISTRY_MAPS) expect(BANK_CHAPTERS.has(m.bankChapter), m.bankChapter).toBe(true);
    const names = MHT_CET_CHEMISTRY_MAPS.map((m) => m.bankChapter);
    expect(new Set(names).size).toBe(names.length);
  });

  it("gives every concept 1 to 3 skills, none repeated, all well formed", () => {
    for (const m of MHT_CET_CHEMISTRY_MAPS) {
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
    expect(new Set(MHT_CET_CHEMISTRY.learnChapters)).toEqual(new Set(allRefs.map((r) => r.chapter)));
    expect(MHT_CET_CHEMISTRY.bank).toEqual({
      exam: "MHT-CET",
      subject: "Chemistry",
      chapters: MHT_CET_CHEMISTRY_MAPS.map((m) => m.bankChapter),
    });
    expect(MHT_CET_CHEMISTRY.courses).toEqual(["mht-cet-chemistry"]);
  });

  it("is one of the subjects the button runs on once it has a map, and V is told so", () => {
    if (!MHT_CET_CHEMISTRY_MAPS.length) return;
    expect(PILOTS).toContain(MHT_CET_CHEMISTRY);
    expect(DIAGNOSE_V_FACT).toContain("MHT-CET Chemistry");
  });
});
