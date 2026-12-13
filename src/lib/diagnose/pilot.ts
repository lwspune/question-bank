/**
 * The shape of "Find what's missing" data (knowledge-graph pilot, owner-approved 2026-12-12;
 * widened to all of NDA Maths the same day). One ChapterMap per bank chapter, in
 * src/lib/diagnose/nda-maths/:
 *  - skills: each /notes concept of the chapter -> the Learn skills a question tagged with it
 *    needs. Every NDA PYQ carries exactly one concept tag (question_concept_tags), so the map
 *    gives every PYQ of the chapter its skills;
 *  - cross: prerequisite links ACROSS Learn chapters (into another NDA chapter's Learn concepts,
 *    or down to Class 9 and 10), written to learn_concept_cross_prereqs (0349) by
 *    `npm run diagnose:seed-links`; links inside a chapter are Concept Ladder's.
 *
 * A skill is named by Learn chapter slug + concept code; `title` is the live title, which the
 * seed and smoke scripts compare against the DB so a renumbered code fails loudly instead of
 * pointing at the wrong concept. tests/diagnose-nda-maths-data.test.ts pins the shape.
 */
import { skillId, type SkillId } from "./graph";

export type SkillRef = { chapter: string; code: string; title: string };
/** skill <- needs. */
export type CrossLink = { skill: SkillRef; needs: SkillRef };

export type ChapterMap = {
  /** The bank taxonomy chapter whose wrong answers can start a run. */
  bankChapter: string;
  /** Its /notes chapter folder under the exam's notes route (the concept tags' source). */
  notes: string;
  skills: Record<string, SkillRef[]>;
  cross: CrossLink[];
};

/** A maker of one Learn chapter's references: `const dm = learnChapter("determinants-and-matrices")`. */
export function learnChapter(chapter: string): (code: string, title: string) => SkillRef {
  return (code, title) => ({ chapter, code, title });
}

export function refSkill(ref: SkillRef): SkillId {
  return skillId(ref.chapter, ref.code);
}

/**
 * Everything the run service needs to know about a pilot (one per subject: NDA Maths, HSC
 * Physics, ...): the Learn chapters its skills live in, the bank chapters whose wrong answers can
 * start a run, which skills a tagged question needs, the cross links to use where 0349 is not
 * applied, and the student's own Learn courses (owner, 2026-12-13: a skill's class and lesson
 * link come from these first). One object so a test can run the real service over a small
 * pilot of its own.
 */
export type PilotConfig = {
  learnChapters: readonly string[];
  bank: { exam: string; subject: string; chapters: readonly string[] };
  skillsOf: (conceptSlug: string) => SkillId[] | null;
  fallbackCross: () => { skill: SkillId; needs: SkillId }[];
  /** The student's own Learn courses, most specific first (e.g. their Class 12 course, then Class 11). */
  courses: readonly string[];
};

/** A pilot over these chapter maps: the Learn chapters are whatever the maps name. */
export function configFromMaps(
  maps: readonly ChapterMap[],
  bank: { exam: string; subject: string },
  courses: readonly string[],
): PilotConfig {
  const skills = new Map<string, SkillRef[]>();
  for (const m of maps) for (const [slug, refs] of Object.entries(m.skills)) skills.set(slug, refs);
  const cross = maps.flatMap((m) => m.cross);
  const learnChapters = new Set<string>();
  for (const r of [...[...skills.values()].flat(), ...cross.flatMap((e) => [e.skill, e.needs])]) learnChapters.add(r.chapter);
  return {
    learnChapters: [...learnChapters],
    bank: { ...bank, chapters: maps.map((m) => m.bankChapter) },
    skillsOf: (slug) => skills.get(slug)?.map(refSkill) ?? null,
    fallbackCross: () => cross.map((e) => ({ skill: refSkill(e.skill), needs: refSkill(e.needs) })),
    courses,
  };
}
