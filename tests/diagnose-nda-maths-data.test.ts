/**
 * "Find what's missing" over NDA Maths (owner, 2026-12-12: the whole subject, chapter by
 * chapter, live in batches): src/lib/diagnose/nda-maths/, one map per bank chapter.
 *
 * Load-bearing properties, for every chapter map:
 *  - it covers EXACTLY its /notes chapter's concepts: a concept added to the notes fails here
 *    until it is mapped, and a renamed one fails instead of silently orphaning its PYQs;
 *  - a concept slug is in one map only (concept tags key on the slug alone, CLAUDE.md);
 *  - each concept needs 1 to 3 Learn skills, none repeated; every reference is well formed,
 *    and one (chapter, code) never has two titles across ALL maps (the title is the drift guard
 *    the seed and smoke scripts check against the live DB, so the files must agree first);
 *  - every cross link joins two DIFFERENT Learn chapters (in-chapter links are Concept
 *    Ladder's), appears once across all maps, and the cross links alone have no cycle;
 *  - the settings load exactly the Learn chapters the maps name, and start runs only on the
 *    mapped bank chapters; V's sentence names each of them.
 * What the live DB holds (titles, items, the combined graph) is `npm run diagnose:smoke`.
 */
import { describe, expect, it } from "vitest";
import { NOTES_CHAPTER_LOADERS } from "@/lib/notes/chapterLoaders.generated";
import { buildGraph, findCycle } from "@/lib/diagnose/graph";
import { refSkill, type SkillRef } from "@/lib/diagnose/pilot";
import { NDA_MATHS, NDA_MATHS_MAPS } from "@/lib/diagnose/nda-maths";
import { DIAGNOSE_V_FACT, PILOTS } from "@/lib/diagnose/pilots";
import { TRIGONOMETRIC_IDENTITIES } from "@/lib/diagnose/nda-maths/trigonometric-identities";

/** The 31 NDA Maths bank chapters (taxonomy names), so a typo in a map fails here. */
const BANK_CHAPTERS = new Set([
  "3D Geometry",
  "Application of Derivatives",
  "Applications of Integration",
  "Binary Numbers",
  "Binomial Distribution",
  "Binomial Theorem",
  "Circles",
  "Complex Numbers",
  "Conics",
  "Definite Integration",
  "Differential Equations",
  "Differentiation",
  "Functions",
  "Height & Distance",
  "Indefinite Integration",
  "Inverse Trigonometry",
  "Limits & Continuity",
  "Linear Inequalities",
  "Lines",
  "Logarithms",
  "Matrices & Determinants",
  "Permutation & Combination",
  "Probability",
  "Properties of Triangle",
  "Quadratic Equations",
  "Sequence & Series",
  "Sets & Relations",
  "Statistics",
  "Trigonometric Equations",
  "Trigonometric Identities",
  "Vectors",
]);

const allRefs: SkillRef[] = NDA_MATHS_MAPS.flatMap((m) => [
  ...Object.values(m.skills).flat(),
  ...m.cross.flatMap((e) => [e.skill, e.needs]),
]);

describe("NDA Maths diagnosis maps", () => {
  it("each maps exactly its /notes chapter's concepts", async () => {
    for (const m of NDA_MATHS_MAPS) {
      const load = NOTES_CHAPTER_LOADERS[`nda-maths/${m.notes}`];
      expect(load, m.notes).toBeDefined();
      const { notes } = await load();
      const concepts = Object.values(notes).flatMap((n) => n.concepts.map((c) => c.slug));
      expect(new Set(Object.keys(m.skills)), m.notes).toEqual(new Set(concepts));
    }
  });

  it("names real bank chapters, each once, and puts each concept in one map", () => {
    const seen = new Map<string, string>();
    for (const m of NDA_MATHS_MAPS) {
      expect(BANK_CHAPTERS.has(m.bankChapter), m.bankChapter).toBe(true);
      for (const slug of Object.keys(m.skills)) {
        expect(seen.get(slug) ?? m.bankChapter, slug).toBe(m.bankChapter);
        seen.set(slug, m.bankChapter);
      }
    }
    const names = NDA_MATHS_MAPS.map((m) => m.bankChapter);
    expect(new Set(names).size).toBe(names.length);
  });

  it("gives every concept 1 to 3 skills, none repeated", () => {
    for (const m of NDA_MATHS_MAPS) {
      for (const [slug, refs] of Object.entries(m.skills)) {
        expect(refs.length, slug).toBeGreaterThanOrEqual(1);
        expect(refs.length, slug).toBeLessThanOrEqual(3);
        expect(new Set(refs.map(refSkill)).size, slug).toBe(refs.length);
      }
    }
  });

  it("uses well-formed references, and never gives one skill two titles", () => {
    const titles = new Map<string, string>();
    for (const r of allRefs) {
      expect(r.chapter).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(r.code).toMatch(/^C[0-9]{2,}$/);
      expect(r.title.trim().length).toBeGreaterThan(0);
      const id = refSkill(r);
      expect(titles.get(id) ?? r.title, id).toBe(r.title);
      titles.set(id, r.title);
    }
  });

  it("links only across Learn chapters, each link once, with no cycle among them", () => {
    const seen = new Set<string>();
    const edges: { skill: string; needs: string }[] = [];
    for (const m of NDA_MATHS_MAPS) {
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

  it("loads exactly the Learn chapters the maps name, and starts runs on the mapped chapters", () => {
    expect(new Set(NDA_MATHS.learnChapters)).toEqual(new Set(allRefs.map((r) => r.chapter)));
    expect(NDA_MATHS.bank).toEqual({
      exam: "NDA",
      subject: "Mathematics",
      chapters: NDA_MATHS_MAPS.map((m) => m.bankChapter),
    });
    expect(NDA_MATHS.courses).toEqual(["nda-maths"]);
    expect(NDA_MATHS.skillsOf("trig-compound-applications")).toEqual([
      "compound-and-multiple-angles/C01",
      "compound-and-multiple-angles/C02",
    ]);
    expect(NDA_MATHS.skillsOf("not-a-concept")).toBeNull();
    expect(NDA_MATHS.fallbackCross()).toHaveLength(NDA_MATHS_MAPS.reduce((n, m) => n + m.cross.length, 0));
  });

  it("is one of the subjects the button runs on, and V is told so", () => {
    expect(PILOTS).toContain(NDA_MATHS);
    expect(DIAGNOSE_V_FACT).toContain("NDA Maths");
    expect(DIAGNOSE_V_FACT).toMatch(/^Find what's missing: /);
  });
});

describe("Trigonometric Identities (the pilot, owner-approved 2026-12-12)", () => {
  it("keeps its 21 concepts and 13 approved links", () => {
    expect(Object.keys(TRIGONOMETRIC_IDENTITIES.skills)).toHaveLength(21);
    expect(TRIGONOMETRIC_IDENTITIES.cross).toHaveLength(13);
    expect({ skill: refSkill(TRIGONOMETRIC_IDENTITIES.cross[0].skill), needs: refSkill(TRIGONOMETRIC_IDENTITIES.cross[0].needs) }).toEqual({
      skill: "trigonometry-10/C01",
      needs: "trigonometry-9/C04",
    });
  });
});
