/**
 * "Find what's missing" over Maharashtra HSC Class 12 Physics (owner, 2026-12-13):
 * src/lib/diagnose/hsc-physics/, one map per bank chapter, live in batches.
 *
 * Load-bearing properties, for every chapter map (as for NDA Maths):
 *  - it covers EXACTLY its /notes chapter's concepts (mh-hsc-12-physics/<notes>);
 *  - it names a real HSC Physics bank chapter, once, and every one of the 16 has a map;
 *  - each concept needs 1 to 3 Learn skills, none repeated; references are well formed;
 *  - the settings load exactly the Learn chapters the maps name, start runs on the mapped bank
 *    chapters only, and take a basic's class from the student's own board first.
 * Across EVERY subject (cross links share one DB table, learn_concept_cross_prereqs):
 *  - a concept slug belongs to one subject, one (chapter, code) has one title, every cross link
 *    joins two different Learn chapters, appears once, and all of them together have no cycle.
 */
import { describe, expect, it } from "vitest";
import { NOTES_CHAPTER_LOADERS } from "@/lib/notes/chapterLoaders.generated";
import { buildGraph, findCycle } from "@/lib/diagnose/graph";
import { refSkill, type SkillRef } from "@/lib/diagnose/pilot";
import { HSC_PHYSICS, HSC_PHYSICS_MAPS } from "@/lib/diagnose/hsc-physics";
import { DIAGNOSE_V_FACT, PILOTS, SUBJECTS } from "@/lib/diagnose/pilots";

/** The 16 HSC Physics bank chapters (taxonomy names), so a typo in a map fails here. */
const BANK_CHAPTERS = new Set([
  "AC Circuits",
  "Current Electricity",
  "Dual Nature of Radiation and Matter",
  "Electromagnetic Induction",
  "Electrostatics",
  "Kinetic Theory of Gases and Radiation",
  "Magnetic Fields due to Electric Current",
  "Magnetic Materials",
  "Mechanical Properties of Fluids",
  "Oscillations",
  "Rotational Dynamics",
  "Semiconductor Devices",
  "Structure of Atoms and Nuclei",
  "Superposition of Waves",
  "Thermodynamics",
  "Wave Optics",
]);

const allRefs: SkillRef[] = HSC_PHYSICS_MAPS.flatMap((m) => [...Object.values(m.skills).flat(), ...m.cross.flatMap((e) => [e.skill, e.needs])]);

describe("HSC Physics diagnosis maps", () => {
  it("each maps exactly its /notes chapter's concepts", async () => {
    for (const m of HSC_PHYSICS_MAPS) {
      const load = NOTES_CHAPTER_LOADERS[`mh-hsc-12-physics/${m.notes}`];
      expect(load, m.notes).toBeDefined();
      const { notes } = await load();
      const concepts = Object.values(notes).flatMap((n) => n.concepts.map((c) => c.slug));
      expect(new Set(Object.keys(m.skills)), m.notes).toEqual(new Set(concepts));
    }
  });

  it("covers every HSC Physics bank chapter", () => {
    expect(new Set(HSC_PHYSICS_MAPS.map((m) => m.bankChapter))).toEqual(BANK_CHAPTERS);
  });

  it("names real bank chapters, each once", () => {
    for (const m of HSC_PHYSICS_MAPS) expect(BANK_CHAPTERS.has(m.bankChapter), m.bankChapter).toBe(true);
    const names = HSC_PHYSICS_MAPS.map((m) => m.bankChapter);
    expect(new Set(names).size).toBe(names.length);
  });

  it("gives every concept 1 to 3 skills, none repeated, all well formed", () => {
    for (const m of HSC_PHYSICS_MAPS) {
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
    expect(new Set(HSC_PHYSICS.learnChapters)).toEqual(new Set(allRefs.map((r) => r.chapter)));
    expect(HSC_PHYSICS.bank).toEqual({
      exam: "Maharashtra HSC Class 12",
      subject: "Physics",
      chapters: HSC_PHYSICS_MAPS.map((m) => m.bankChapter),
    });
    expect(HSC_PHYSICS.courses).toEqual(["mh-hsc-12-physics", "mh-sb-11-physics"]);
  });

  it("is one of the subjects the button runs on once it has a map, and V is told so", () => {
    if (!HSC_PHYSICS_MAPS.length) return;
    expect(PILOTS).toContain(HSC_PHYSICS);
    expect(DIAGNOSE_V_FACT).toContain("Maharashtra HSC Class 12 Physics");
  });
});

describe("Every subject's maps together", () => {
  const maps = SUBJECTS.flatMap((s) => s.maps);

  it("puts each concept slug in one map only", () => {
    const seen = new Map<string, string>();
    for (const m of maps) {
      for (const slug of Object.keys(m.skills)) {
        expect(seen.get(slug) ?? m.bankChapter, slug).toBe(m.bankChapter);
        seen.set(slug, m.bankChapter);
      }
    }
  });

  it("never gives one skill two titles", () => {
    const titles = new Map<string, string>();
    for (const m of maps) {
      for (const r of [...Object.values(m.skills).flat(), ...m.cross.flatMap((e) => [e.skill, e.needs])]) {
        const id = refSkill(r);
        expect(titles.get(id) ?? r.title, id).toBe(r.title);
        titles.set(id, r.title);
      }
    }
  });

  it("links only across Learn chapters, each link once, with no cycle among them", () => {
    const seen = new Set<string>();
    const edges: { skill: string; needs: string }[] = [];
    for (const m of maps) {
      for (const { skill, needs } of m.cross) {
        expect(skill.chapter, `${refSkill(skill)} <- ${refSkill(needs)}`).not.toBe(needs.chapter);
        const key = `${refSkill(skill)}<-${refSkill(needs)}`;
        expect(seen.has(key), key).toBe(false);
        seen.add(key);
        edges.push({ skill: refSkill(skill), needs: refSkill(needs) });
      }
    }
    expect(findCycle(buildGraph(edges))).toBeNull();
  });
});
