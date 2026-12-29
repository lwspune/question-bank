/**
 * The PYQs index (/questions): pick your exam, then its chapters.
 *
 * Since 2026-12-04 it opens with an exam picker for a student with no exam
 * (PyqsExamPicker, after load) and one card per exam, the student's own exams
 * first (ExamFeedList), each with its size, the chapter to start with and,
 * from this browser, the chapter they were last on.
 *
 * It is also the crawl hub. Without a single page that links to every chapter
 * page, those are orphans that depend on the sitemap for discovery, and
 * internal links are what share ranking signal between them. So the full
 * list, exam by exam, stays in the HTML, folded under the cards.
 */
import { SITE_URL } from "@/lib/brand";
import Link from "next/link";
import type { Metadata } from "next";
import AppHeader from "@/components/AppHeader";
import KnowMore from "@/components/KnowMore";
import Footer from "@/components/Footer";
import ExamFeedList, { type FeedListItem } from "@/components/exam/ExamFeedList";
import {
  listAllChapterRows,
  listChapterLandings,
  landingHref,
  type ChapterLanding,
} from "@/lib/questions/landing";
import { examHomeHref } from "@/lib/exam/examHome";
import { getExamBySlug, type ExamSlug } from "@/lib/exam/examContext";
import { examIndexCards, startWith } from "@/lib/pyqs/examIndex";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";
import { loadPickCounts } from "@/lib/pyqs/pickCountsServer";
import { loadChapterWeights } from "@/lib/me/startNextServer";
import PyqsExamPicker, { type PickerExamCard } from "./_components/PyqsExamPicker";
import PyqsContinueLine from "./_components/PyqsContinueLine";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Question bank by chapter",
  description:
    "Every chapter in the PYQ Vault question bank (NDA, NEET, JEE Mains, MHT-CET, CDS and board exams) with previous year questions (PYQs), answers and worked solutions. Free to browse.",
  alternates: { canonical: `${SITE_URL}/questions` },
};

/** exam → subject → chapters, preserving the registry's exam ordering. */
function groupLandings(landings: ChapterLanding[]) {
  const byExam = new Map<
    string,
    { examName: string; subjects: Map<string, ChapterLanding[]> }
  >();
  for (const l of landings) {
    let exam = byExam.get(l.examSlug);
    if (!exam) {
      exam = { examName: l.examName, subjects: new Map() };
      byExam.set(l.examSlug, exam);
    }
    const list = exam.subjects.get(l.subjectName) ?? [];
    list.push(l);
    exam.subjects.set(l.subjectName, list);
  }
  return byExam;
}

export default async function QuestionsIndexPage() {
  const [landings, allRows, counts] = await Promise.all([
    listChapterLandings(),
    listAllChapterRows().catch(() => []),
    loadPickCounts(),
  ]);
  const grouped = groupLandings(landings);
  const totalQuestions = landings.reduce((n, l) => n + l.questionCount, 0);

  // One card per www exam (an intl exam's pages live on intl.pyqvault.com).
  const cards = examIndexCards(allRows).filter((c) => getExamBySlug(c.slug) && getExamBySlug(c.slug)?.site !== "intl");
  const examIdOf = new Map(allRows.map((r) => [r.examSlug, r.examId]));
  const starts = await Promise.all(
    cards.map(async (c) => {
      const exam = getExamBySlug(c.slug);
      const examId = examIdOf.get(c.slug);
      const weights = exam?.hasMocks && examId ? await loadChapterWeights(examId) : [];
      const chapters = landings
        .filter((l) => l.examSlug === c.slug)
        .map((l) => ({ chapterId: l.chapterId, name: l.chapterName, href: landingHref(l), count: l.questionCount }));
      return startWith(chapters, weights);
    })
  );
  const pickerExams: PickerExamCard[] = cards.map((c) => {
    const exam = getExamBySlug(c.slug)!;
    return { slug: exam.slug, name: exam.displayName, tier: exam.tier };
  });

  const items: FeedListItem[] = cards.map((c, i) => {
    const start = starts[i];
    return {
      key: c.slug,
      slugs: [c.slug as ExamSlug],
      node: (
        <div className="flex h-full flex-col rounded-lg border bg-card p-4">
          <Link
            href={pyqsExamHref(c.slug)}
            className="font-semibold tracking-tight hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {getExamBySlug(c.slug)?.displayName ?? c.name}
          </Link>
          <p className="mt-1 text-sm text-muted-foreground">
            {c.questions.toLocaleString("en-IN")} {c.practiceOnly ? "questions" : "PYQs"} ·{" "}
            {c.chapters.toLocaleString("en-IN")} {c.chapters === 1 ? "chapter" : "chapters"}
          </p>
          {start && (
            <p className="mt-2 text-sm">
              <span className="text-muted-foreground">{start.byMarks ? "Most marks a paper:" : "Biggest chapter:"}</span>{" "}
              <Link
                href={start.href}
                className="font-medium text-brand-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {start.name}
              </Link>
            </p>
          )}
          <PyqsContinueLine examSlug={c.slug} />
        </div>
      ),
    };
  });

  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-8">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Question bank by chapter
        </h1>
        <KnowMore className="mt-2 max-w-2xl">
          <p>
            {totalQuestions.toLocaleString("en-IN")} questions across{" "}
            {landings.length.toLocaleString("en-IN")} chapters, with answers and worked solutions. Pick your
            exam to see its past questions chapter by chapter, or{" "}
            <Link href="/browse" className="text-brand-accent hover:underline">
              filter the whole bank
            </Link>
            .
          </p>
        </KnowMore>

        <PyqsExamPicker exams={pickerExams} counts={counts} />

        {cards.length > 0 && (
          <section aria-labelledby="pyqs-exams" className="mt-8">
            <h2 id="pyqs-exams" className="sr-only">
              Exams
            </h2>
            <ExamFeedList items={items} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" />
          </section>
        )}

        {landings.length === 0 && (
          <p className="mt-8 rounded-md border p-6 text-muted-foreground">
            No chapters published yet.
          </p>
        )}

        {landings.length > 0 && (
          <details className="group mt-10 rounded-lg border p-4">
            <summary className="cursor-pointer select-none text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              Every chapter, exam by exam ({landings.length.toLocaleString("en-IN")})
            </summary>
            {Array.from(grouped.entries()).map(([examSlug, exam]) => (
              // The id lets a link open one exam's section (/questions#nda).
              <section key={examSlug} id={examSlug} className="mt-8 scroll-mt-20">
                <h2 className="text-xl font-semibold tracking-tight">
                  <Link
                    href={examHomeHref(examSlug)}
                    className="hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {exam.examName}
                  </Link>
                </h2>
                {Array.from(exam.subjects.entries()).map(([subjectName, rows]) => (
                  <div key={subjectName} className="mt-5">
                    <h3 className="text-sm font-medium text-muted-foreground">
                      {subjectName}
                    </h3>
                    <ul className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {rows.map((l) => (
                        <li key={l.chapterId}>
                          <Link
                            href={landingHref(l)}
                            className="flex items-center justify-between gap-2 rounded-md border p-3 text-sm hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <span className="min-w-0 truncate">{l.chapterName}</span>
                            <span className="shrink-0 text-xs text-muted-foreground">
                              {l.questionCount}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>
            ))}
          </details>
        )}
      </main>
      <Footer />
    </>
  );
}
