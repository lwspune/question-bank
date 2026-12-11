/**
 * Which exam a pattern and syllabus page (/exams/<slug>/syllabus) is for.
 *
 * Two kinds: an exam the bank carries (in EXAM_REGISTRY, so the page also
 * shows live paper facts and links to past papers), and an exam on the
 * /entrance-exams-after-12th list that the bank does not carry yet (BITSAT,
 * VITEEE...), whose page is the written article alone. Both are keyed by the
 * same slug space: a catalogue key never reuses a registry slug (tested).
 */
import { getExamBySlug, type ExamEntry } from "@/lib/exam/examContext";
import { ENTRANCE_EXAMS, type EntranceExam } from "./catalog";

export type SyllabusExam = {
  slug: string;
  displayName: string;
  /** Set when the bank carries the exam. */
  registry: ExamEntry | null;
  /** The exam's first row on the entrance-exams list, when it has one. */
  catalog: EntranceExam | null;
};

/** An exam the list names but the bank does not carry. */
export function catalogOnlyExam(slug: string): EntranceExam | null {
  return ENTRANCE_EXAMS.find((e) => e.examKey === slug && !e.registrySlug) ?? null;
}

export function getSyllabusExam(slug: string): SyllabusExam | null {
  const registry = getExamBySlug(slug) ?? null;
  const catalog = ENTRANCE_EXAMS.find((e) => e.examKey === slug) ?? null;
  if (registry) return { slug: registry.slug, displayName: registry.displayName, registry, catalog };
  if (catalog && !catalog.registrySlug) return { slug, displayName: catalog.shortName, registry: null, catalog };
  return null;
}

/** May an article be written for this exam? */
export function isArticleExamSlug(slug: string): boolean {
  return getSyllabusExam(slug) !== null;
}

/** Hosts of the exam bodies' own sites, as the list records them. */
export const CATALOG_OFFICIAL_HOSTS: readonly string[] = [
  ...new Set(ENTRANCE_EXAMS.map((e) => new URL(e.officialUrl).hostname.toLowerCase().replace(/^www\./, ""))),
];
