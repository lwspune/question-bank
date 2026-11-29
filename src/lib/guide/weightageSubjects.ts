/**
 * The trends reports that can make a share image (2026-11-29): the seven whose
 * grid counts questions per paper. NDA's trends pages count principles and the
 * HARD share instead, so they are not here.
 *
 * Each entry reads its subject's `_data/insights.ts`, the same object its page's
 * Key numbers box reads. Spec tests/weightage-card.test.ts.
 */
import type { InsightInput } from "@/lib/guide/trendsInsights";
import * as cdsMaths from "@/app/guide/cds-maths/_data/insights";
import * as jeeMaths from "@/app/guide/jee-mains-maths/_data/insights";
import * as jeePhysics from "@/app/guide/jee-mains-physics/_data/insights";
import * as jeeChemistry from "@/app/guide/jee-mains-chemistry/_data/insights";
import * as cetMaths from "@/app/guide/mht-cet-maths/_data/insights";
import * as cetPhysics from "@/app/guide/mht-cet-physics/_data/insights";
import * as cetChemistry from "@/app/guide/mht-cet-chemistry/_data/insights";

export type WeightageSubject = {
  /** The guide folder, e.g. "jee-mains-maths". */
  slug: string;
  insights: InsightInput;
  paperQuestions: number;
};

const entry = (slug: string, m: { INSIGHTS: InsightInput; PAPER_QUESTIONS: number }): WeightageSubject => ({
  slug,
  insights: m.INSIGHTS,
  paperQuestions: m.PAPER_QUESTIONS,
});

export const WEIGHTAGE_SUBJECTS: readonly WeightageSubject[] = [
  entry("jee-mains-maths", jeeMaths),
  entry("jee-mains-physics", jeePhysics),
  entry("jee-mains-chemistry", jeeChemistry),
  entry("mht-cet-maths", cetMaths),
  entry("mht-cet-physics", cetPhysics),
  entry("mht-cet-chemistry", cetChemistry),
  entry("cds-maths", cdsMaths),
];

export function weightageSubject(slug: string): WeightageSubject | undefined {
  return WEIGHTAGE_SUBJECTS.find((s) => s.slug === slug);
}

export const weightageImagePath = (slug: string) => `/guide/reports/weightage/${slug}.png`;
