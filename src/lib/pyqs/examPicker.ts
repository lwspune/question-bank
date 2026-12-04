/**
 * Choosing an exam on the PYQs pages (2026-12-04).
 *
 *  - pickerChoices: the short list a student with no exam sees on /questions
 *    ("Which exam are you preparing for?"): 1,279 of 3,451 active students had
 *    no exam on their profile, and the full list is 50+ exams. With a stage,
 *    one list: that stage's exams by how many students AT THAT STAGE chose
 *    them. Without one, three lists (School · Class 11-12 · Graduate), each by
 *    every student's choices. An exam nobody chose still fills a short list,
 *    in the registry's order. Without a stage the picker opens on the tab
 *    most students chose. Counts: get_exam_pick_counts (migration 0312).
 *  - examMenu: the Exams side menu with the student's own exams first.
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */
import type { ExamTier } from "@/lib/exam/examContext";
import { tierOfStage, type Stage } from "@/lib/profile/onboarding";

export const PICKER_SIZE = 6;
const TIER_ORDER: ExamTier[] = ["school", "senior", "graduate"];

/** A live exam the picker may offer, in the registry's order. */
export type PickerExam = { slug: string; tier: ExamTier };

/** One row of get_exam_pick_counts. */
export type PickCount = { examSlug: string; stage: string | null; students: number };

export type PickerTab = { tier: ExamTier; slugs: string[] };

export function pickerChoices(input: {
  stage: Stage | null;
  counts: readonly PickCount[];
  exams: readonly PickerExam[];
}): { tabs: PickerTab[]; openTier: ExamTier | null } {
  const total = new Map<string, number>();
  const atStage = new Map<string, number>();
  for (const c of input.counts) {
    total.set(c.examSlug, (total.get(c.examSlug) ?? 0) + c.students);
    if (input.stage && c.stage === input.stage) atStage.set(c.examSlug, (atStage.get(c.examSlug) ?? 0) + c.students);
  }
  const place = new Map(input.exams.map((e, i) => [e.slug, i]));
  const order = (tier: ExamTier, primary: Map<string, number> | null): string[] =>
    input.exams
      .filter((e) => e.tier === tier)
      .map((e) => e.slug)
      .sort(
        (a, b) =>
          (primary ? (primary.get(b) ?? 0) - (primary.get(a) ?? 0) : 0) ||
          (total.get(b) ?? 0) - (total.get(a) ?? 0) ||
          place.get(a)! - place.get(b)!
      )
      .slice(0, PICKER_SIZE);

  const tier = tierOfStage(input.stage);
  if (tier) return { tabs: [{ tier, slugs: order(tier, atStage) }], openTier: tier };
  const tabs = TIER_ORDER.map((t) => ({ tier: t, slugs: order(t, null) })).filter((t) => t.slugs.length > 0);
  // Open on the stage most students chose (the first tab on a tie or no counts).
  const tierOf = new Map(input.exams.map((e) => [e.slug, e.tier]));
  const byTier = new Map<ExamTier, number>();
  for (const [slug, n] of total) {
    const t = tierOf.get(slug);
    if (t) byTier.set(t, (byTier.get(t) ?? 0) + n);
  }
  const openTier = tabs.reduce<ExamTier | null>((best, t) => (best === null || (byTier.get(t.tier) ?? 0) > (byTier.get(best) ?? 0) ? t.tier : best), null);
  return { tabs, openTier };
}

export { examMenu, mineFirstItems, MY_EXAMS_GROUP, OTHER_EXAMS_GROUP, type MenuGroup } from "@/lib/pyqs/examMenu";
