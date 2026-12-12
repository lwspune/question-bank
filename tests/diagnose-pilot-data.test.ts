/**
 * The knowledge-graph pilot's data (src/lib/diagnose/pilot.ts), approved by the owner on
 * 2026-12-12: each NDA Trigonometric Identities concept -> the Learn skills it needs, and the
 * 13 prerequisite links across Learn's trig chapters.
 *
 * Load-bearing properties:
 *  - the map covers EXACTLY the /notes chapter's concepts: a concept added to the notes fails
 *    here until it is mapped, and a renamed one fails instead of silently orphaning its PYQs;
 *  - every reference is well formed and names a pilot chapter; one (chapter, code) is never
 *    given two titles (the title is the drift guard the seed and smoke scripts check against
 *    the live DB, so the file must agree with itself first);
 *  - every cross link joins two DIFFERENT trig chapters (an in-chapter link belongs to
 *    Concept Ladder), with no duplicates.
 * What the live DB holds is checked by `npm run diagnose:smoke`, not here.
 */
import { describe, expect, it } from "vitest";
import { TRIGONOMETRIC_IDENTITIES_NOTES } from "@/app/notes/nda-maths/trigonometric-identities/_data";
import {
  CROSS_PREREQS,
  crossEdges,
  directSkills,
  PILOT_OUTSIDE_CHAPTERS,
  PILOT_TRIG_CHAPTERS,
  TRIG_IDENTITIES_SKILLS,
  type SkillRef,
} from "@/lib/diagnose/pilot";

const notesConcepts = Object.values(TRIGONOMETRIC_IDENTITIES_NOTES).flatMap((n) => n.concepts.map((c) => c.slug));
const allRefs: SkillRef[] = [
  ...Object.values(TRIG_IDENTITIES_SKILLS).flat(),
  ...CROSS_PREREQS.flatMap((e) => [e.skill, e.needs]),
];

describe("knowledge-graph pilot data", () => {
  it("maps exactly the 21 concepts of the NDA Trigonometric Identities notes", () => {
    expect(notesConcepts).toHaveLength(21);
    expect(new Set(Object.keys(TRIG_IDENTITIES_SKILLS))).toEqual(new Set(notesConcepts));
  });

  it("gives every concept 1 to 3 skills, none repeated", () => {
    for (const [slug, refs] of Object.entries(TRIG_IDENTITIES_SKILLS)) {
      expect(refs.length, slug).toBeGreaterThanOrEqual(1);
      expect(refs.length, slug).toBeLessThanOrEqual(3);
      expect(new Set(refs.map((r) => `${r.chapter}/${r.code}`)).size, slug).toBe(refs.length);
    }
  });

  it("uses well-formed references to pilot chapters", () => {
    const chapters = new Set<string>([...PILOT_TRIG_CHAPTERS, ...PILOT_OUTSIDE_CHAPTERS]);
    for (const r of allRefs) {
      expect(chapters.has(r.chapter), r.chapter).toBe(true);
      expect(r.code).toMatch(/^C[0-9]{2,}$/);
      expect(r.title.trim().length).toBeGreaterThan(0);
    }
  });

  it("never gives one skill two titles", () => {
    const titles = new Map<string, string>();
    for (const r of allRefs) {
      const id = `${r.chapter}/${r.code}`;
      expect(titles.get(id) ?? r.title, id).toBe(r.title);
      titles.set(id, r.title);
    }
  });

  it("turns an NDA concept into skill ids, and an unknown one into null", () => {
    expect(directSkills("trig-compound-applications")).toEqual([
      "compound-and-multiple-angles/C01",
      "compound-and-multiple-angles/C02",
    ]);
    expect(directSkills("not-a-concept")).toBeNull();
    expect(crossEdges()[0]).toEqual({ skill: "trigonometry-10/C01", needs: "trigonometry-9/C04" });
  });

  it("has the 13 approved cross-chapter links, each joining two different trig chapters", () => {
    expect(CROSS_PREREQS).toHaveLength(13);
    const trig = new Set<string>(PILOT_TRIG_CHAPTERS);
    const seen = new Set<string>();
    for (const { skill, needs } of CROSS_PREREQS) {
      expect(skill.chapter).not.toBe(needs.chapter);
      expect(trig.has(skill.chapter) && trig.has(needs.chapter)).toBe(true);
      const key = `${skill.chapter}/${skill.code}<-${needs.chapter}/${needs.code}`;
      expect(seen.has(key), key).toBe(false);
      seen.add(key);
    }
  });
});
