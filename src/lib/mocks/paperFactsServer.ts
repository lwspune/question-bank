/**
 * An exam's past papers, their facts and their chapter trends, loaded once for
 * any page that states the exam's pattern: the past-papers page
 * (/mock/exam/<exam>/download) and the syllabus page (/exams/<exam>/syllabus).
 * Server only (anon client: published mocks only, so one cached copy serves all).
 */
import { cache } from "react";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { getPublishedMocks, getPublishedMocksOfExam } from "./query";
import { mocksOfType } from "./catalogue";
import { getBlueprint } from "./blueprints";
import { paperFacts, paperTrends, type PaperFact, type TrendCard } from "./pastPapersPage";
import { getExamIdMap } from "@/lib/exam/examIdMap";
import { loadChapterWeights } from "@/lib/me/startNextServer";
import { landingHref, listChapterLandings } from "@/lib/questions/landing";
import type { ExamSlug } from "@/lib/exam/examContext";

/** One read per request, shared by a page's metadata and its body. */
export const pastPapersOf = cache(async (examName: string) => {
  const all = await getPublishedMocks(createSupabaseAnonClient());
  return mocksOfType(
    all.filter((m) => m.examName === examName),
    "past-papers"
  );
});

/** subject + chapter -> its /questions landing, for the chapters this exam's papers ask most. */
export async function chapterHrefs(examName: string): Promise<(subject: string, chapter: string) => string | undefined> {
  try {
    const landings = (await listChapterLandings()).filter((l) => l.examName === examName);
    const map = new Map(landings.map((l) => [`${l.subjectName}\u0000${l.chapterName}`, landingHref(l)]));
    return (subject, chapter) => map.get(`${subject}\u0000${chapter}`);
  } catch (e) {
    console.error("past papers: chapter landings failed", e instanceof Error ? e.message : e);
    return () => undefined;
  }
}

export type ExamPaperFacts = {
  papers: Awaited<ReturnType<typeof pastPapersOf>>;
  facts: PaperFact[];
  trends: TrendCard[];
};

export async function loadExamPaperFacts(examSlug: ExamSlug, examName: string): Promise<ExamPaperFacts> {
  const papers = await pastPapersOf(examName);
  const facts = paperFacts(papers, (code) => getBlueprint(examSlug, code));
  const examId = papers.length > 0 ? (await getExamIdMap())[examSlug] : null;
  const trends = examId ? paperTrends(await loadChapterWeights(examId), facts, await chapterHrefs(examName)) : [];
  return { papers, facts, trends };
}

/**
 * Only the paper facts (no papers kept, no trend cards), read by exam id, for
 * the PYQs exam page's "papers" line per subject (2026-12-04). loadExamPaperFacts
 * reads every published mock in the bank (~720 KB) and works out trend cards
 * that page never shows; this reads one exam's papers.
 */
export async function loadExamPaperFactsOnly(
  examSlug: ExamSlug,
  examId: string
): Promise<{ facts: PaperFact[]; paperCount: number }> {
  const papers = mocksOfType(await getPublishedMocksOfExam(createSupabaseAnonClient(), examId), "past-papers");
  return { facts: paperFacts(papers, (code) => getBlueprint(examSlug, code)), paperCount: papers.length };
}
