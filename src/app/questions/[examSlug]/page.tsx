/**
 * The PYQs exam page (/questions/<exam>, owner 2026-12-04): every chapter of
 * one exam, a tab per subject, in order of what each is worth in a real paper.
 * The PYQs tab opens here when the student has no chapter to go back to.
 *
 * Cached for everyone (no cookies, no session): the student's own parts, the
 * "For you" cards, each chapter's chip and "Your exams" first in the Exams
 * menu, are client islands that fill in after load (2026-12-04). Small chapters (under the landing floor) are listed too and open
 * in the question tool, so the page is the whole exam, not just the big ones.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import GuideShell from "@/app/guide/_components/GuideShell";
import { getExamBySlug, resolveBankHref, type ExamSlug } from "@/lib/exam/examContext";
import { examHomeHref } from "@/lib/exam/examHome";
import { listExamChapters, listExamsWithChapters, MIN_QUESTIONS_FOR_LANDING } from "@/lib/questions/landing";
import { loadChapterWeights } from "@/lib/me/startNextServer";
import { loadExamPaperFactsOnly } from "@/lib/mocks/paperFactsServer";
import { mockTypeHref } from "@/lib/mocks/catalogue";
import { buildExamSubjects, chapterWeightLines, paperStrip, toExamChapterInputs } from "@/lib/pyqs/examChapters";
import { pyqsExamHref } from "@/lib/pyqs/tabHref";
import { pyqsSideNav } from "@/lib/pyqs/pyqsNav";
import type { ForYouChapter } from "@/lib/pyqs/forYou";
import { canonicalFor } from "@/lib/sites/intl";
import { examRobots } from "@/lib/seo/examRobots";
import { getExamIdMap } from "@/lib/exam/examIdMap";
import ExamChapterTabs, { type TabSubject } from "../_components/ExamChapterTabs";
import PyqsForYou from "../_components/PyqsForYou";

/** Rebuilt daily, with the chapter list it reads. */
export const revalidate = 86400;

export async function generateStaticParams() {
  try {
    return (await listExamsWithChapters()).map((examSlug) => ({ examSlug }));
  } catch {
    // A database blip must not fail the deploy: the pages then render on first visit.
    return [];
  }
}

type Params = { params: Promise<{ examSlug: string }> };

function yearsOf(rows: { minYear: number | null; maxYear: number | null }[]): string | null {
  const lo = Math.min(...rows.map((r) => r.minYear ?? Infinity));
  const hi = Math.max(...rows.map((r) => r.maxYear ?? -Infinity));
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) return null;
  return lo === hi ? String(lo) : `${lo} to ${hi}`;
}

export async function generateMetadata(props: Params): Promise<Metadata> {
  const { examSlug } = await props.params;
  const exam = getExamBySlug(examSlug);
  if (!exam) return { title: "Questions not found" };
  const rows = await listExamChapters(examSlug);
  if (rows.length === 0) return { title: "Questions not found" };
  const practice = exam.practiceOnly === true;
  const total = rows.reduce((n, r) => n + r.questionCount, 0);
  const years = practice ? null : yearsOf(rows);
  const title = practice ? `${exam.displayName} Questions by Chapter` : `${exam.displayName} PYQs Chapter-wise`;
  const description = practice
    ? `${total.toLocaleString("en-IN")} ${exam.displayName} questions in ${rows.length} chapters, with answers and worked solutions. Free to practise.`
    : `${total.toLocaleString("en-IN")} ${exam.displayName} previous year questions${years ? ` (${years})` : ""} in ${rows.length} chapters, ordered by marks a paper, with answers and worked solutions. Free to practise.`;
  const robots = examRobots(examSlug);
  return {
    title,
    description,
    alternates: { canonical: canonicalFor(pyqsExamHref(examSlug)) },
    openGraph: { title, description, type: "website" },
    ...(robots ? { robots } : {}),
  };
}

export default async function PyqsExamPage(props: Params) {
  const { examSlug } = await props.params;
  const exam = getExamBySlug(examSlug);
  if (!exam) notFound();
  const rows = await listExamChapters(examSlug);
  if (rows.length === 0) {
    // A chosen exam with no public chapters yet (the PYQs tab points here for
    // every exam): its filtered bank, which says what it holds, not a 404.
    const id = (await getExamIdMap())[exam.slug];
    if (id) redirect(resolveBankHref(id));
    notFound();
  }

  const practice = exam.practiceOnly === true;
  const examId = rows[0].examId;
  const [weights, paperFacts, examsWithChapters] = await Promise.all([
    practice ? Promise.resolve([]) : loadChapterWeights(examId),
    practice
      ? Promise.resolve(null)
      : loadExamPaperFactsOnly(exam.slug as ExamSlug, examId).catch((e) => {
          console.error("pyqs exam page: paper facts failed", e instanceof Error ? e.message : e);
          return null;
        }),
    listExamsWithChapters(),
  ]);

  const subjects = buildExamSubjects(toExamChapterInputs(rows, MIN_QUESTIONS_FOR_LANDING), weights);
  const slugOf = new Map(rows.map((r) => [r.subjectName, r.subjectSlug]));
  const tabSubjects: TabSubject[] = subjects.map((s) => {
    const top = Math.max(0, ...s.chapters.map((c) => c.weight?.marksPerPaper ?? 0));
    return {
      key: slugOf.get(s.subjectName) ?? s.subjectName,
      name: s.subjectName,
      strip: paperStrip(s.paper, paperFacts?.facts ?? []),
      chapters: s.chapters.map((c) => {
        const lines = chapterWeightLines(c.weight);
        return {
          chapterId: c.chapterId,
          name: c.name,
          count: c.count,
          href: c.href,
          marks: lines?.marks ?? null,
          questions: lines?.questions ?? null,
          pct: c.weight && top > 0 ? Math.max(3, Math.round((c.weight.marksPerPaper / top) * 100)) : null,
        };
      }),
    };
  });

  const forYouChapters: ForYouChapter[] = subjects.flatMap((s) =>
    s.chapters.map((c) => ({
      chapterId: c.chapterId,
      name: c.name,
      subjectName: s.subjectName,
      href: c.href,
      count: c.count,
      weight: c.weight ?? null,
    }))
  );

  const total = rows.reduce((n, r) => n + r.questionCount, 0);
  const years = practice ? null : yearsOf(rows);
  const byMarks = subjects.some((s) => s.orderedBy === "marks");
  const hasPapers = (paperFacts?.paperCount ?? 0) > 0;

  return (
    <GuideShell
      guideTitle={practice ? "Questions" : "PYQs"}
      sideNavLabel="Exams"
      sideNav={pyqsSideNav(examsWithChapters, examSlug)}
      mineFirst
      wide
      breadcrumbs={[
        { href: examHomeHref(examSlug), label: exam.displayName },
        { label: practice ? "Questions" : "PYQs" },
      ]}
    >
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {practice ? `${exam.displayName} questions by chapter` : `${exam.displayName} PYQs, chapter-wise`}
      </h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {total.toLocaleString("en-IN")} {practice ? "questions" : "previous year questions"}
        {years ? ` from ${years}` : ""} in {rows.length} chapters, with answers and worked solutions.{" "}
        {byMarks
          ? "Chapters are in order of the marks they carry in a real paper, so the top of each list is where your time pays most."
          : "Chapters are in order of how many questions each has."}
      </p>

      <div className="mt-6">
        <PyqsForYou examSlug={examSlug} examId={examId} kind={practice ? "practice" : "pyq"} chapters={forYouChapters} />
        <ExamChapterTabs
          examSlug={examSlug}
          examId={examId}
          kind={practice ? "practice" : "pyq"}
          noun={practice ? "questions" : "PYQs"}
          pastPapersHref={hasPapers ? mockTypeHref(examSlug, "past-papers") : null}
          notesHref={exam.notesPath}
          subjects={tabSubjects}
        />
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Want to pick by year, difficulty or topic?{" "}
        <Link
          href={resolveBankHref(examId)}
          prefetch={false}
          className="inline-flex items-center gap-1 font-medium text-brand-accent hover:underline"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden />
          Filter all {exam.displayName} questions
        </Link>
      </p>
    </GuideShell>
  );
}
