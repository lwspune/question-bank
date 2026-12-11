/**
 * An exam's pattern, syllabus and marks page (/exams/<exam>/syllabus), shared
 * by the public route and the owner's preview at /dashboard/blog/<slug>.
 *
 * Two kinds of content, kept apart on purpose:
 *   * LIVE, from our own data: the paper facts (questions, marks, time, the
 *     marking scheme) read from the mock blueprints, and the most-asked
 *     chapters averaged over every published past paper. These are the same
 *     cards as the past-papers page, so the two pages cannot disagree, and they
 *     move on their own when a paper is added.
 *   * WRITTEN, from the official notice: the syllabus, what changed, what the
 *     marks rules mean. That is the evergreen article (migration 0263, kind
 *     'evergreen'), written by the /blog skill and published by the owner.
 *
 * An exam on /entrance-exams-after-12th that the bank does not carry yet
 * (BITSAT, VITEEE...) gets the same page with the written part alone: no live
 * cards, and the back link goes to the list. Any exam on that list also shows
 * this year's dates from it, below the article, so the page and the list
 * cannot disagree.
 */
import Link from "next/link";
import { ArrowRight, CalendarDays, ExternalLink } from "lucide-react";
import ArticleBody, { ArticleSources } from "@/app/blog/_components/ArticleBody";
import PostFrame from "@/app/blog/_components/PostFrame";
import PaperFactsList from "@/app/mock/_components/PaperFactsList";
import PaperTrendCards, { trendsTitle } from "@/app/mock/_components/PaperTrendCards";
import { loadExamPaperFacts } from "@/lib/mocks/paperFactsServer";
import { mockDownloadHref } from "@/lib/mocks/catalogue";
import { examHomeHref } from "@/lib/exam/examHome";
import { ENTRANCE_EXAMS } from "@/lib/entranceExams/catalog";
import { ENTRANCE_EXAMS_PATH, registrationLine, todayIst } from "@/lib/entranceExams/select";
import type { SyllabusExam } from "@/lib/entranceExams/syllabusExam";
import type { DbPost } from "@/lib/blog/catalog";

const H2 = "mt-14 text-2xl font-bold tracking-tight sm:text-3xl";
const NOTE = "mt-3 font-serif text-base leading-relaxed text-muted-foreground";
const ACTION =
  "inline-flex items-center gap-1.5 rounded-sm font-medium text-brand-accent underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default async function SyllabusView({ exam: target, article }: { exam: SyllabusExam; article: DbPost }) {
  const exam = target.registry;
  let live: Awaited<ReturnType<typeof loadExamPaperFacts>> | null = null;
  if (exam) {
    try {
      live = await loadExamPaperFacts(exam.slug, exam.examName);
    } catch (e) {
      // The written part still stands on its own; the live cards come back on the next render.
      console.error("syllabus page: paper facts failed", e instanceof Error ? e.message : e);
    }
  }
  const hasPapers = !!exam && !!live && live.papers.length > 0;
  const dates = ENTRANCE_EXAMS.filter((e) => e.examKey === target.slug);
  const today = todayIst();
  const back = exam
    ? { href: examHomeHref(exam.slug), label: `${exam.displayName} on PYQ Vault` }
    : { href: ENTRANCE_EXAMS_PATH, label: "Entrance exams after Class 12" };

  return (
    <PostFrame post={article} back={back}>
      {exam && live && live.facts.length > 0 && (
        <section aria-labelledby="paper-facts">
          <h2 id="paper-facts" className="text-2xl font-bold tracking-tight sm:text-3xl">
            The {exam.examName} {live.facts.length === 1 ? "paper" : "papers"} at a glance
          </h2>
          <p className={NOTE}>From the newest {exam.examName} paper, as it was set.</p>
          <PaperFactsList facts={live.facts} />
        </section>
      )}

      <ArticleBody body={article.body} />

      {dates.length > 0 && (
        <section aria-labelledby="exam-dates" className="mt-14 rounded-lg border bg-card p-4 sm:p-6">
          <h2 id="exam-dates" className="text-lg font-semibold tracking-tight">
            Dates this year
          </h2>
          <ul className="mt-3 space-y-4 text-sm">
            {dates.map((d) => (
              <li key={d.id}>
                {dates.length > 1 && <p className="font-medium">{d.name}</p>}
                <p className="flex items-center gap-1.5 font-medium text-brand-accent">
                  <CalendarDays className="h-3.5 w-3.5" aria-hidden />
                  {registrationLine(d.registration, today)}
                </p>
                <p className="mt-1 leading-relaxed text-muted-foreground">{d.registration.text}</p>
                <p className="mt-1 leading-relaxed">
                  <span className="text-muted-foreground">Exam: </span>
                  {d.examDate.text}
                </p>
              </li>
            ))}
          </ul>
          <a
            href={dates[0].officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Official site for ${target.displayName} (opens in a new tab)`}
            className={`mt-4 ${ACTION}`}
          >
            Official site
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        </section>
      )}

      {exam && live && live.trends.length > 0 && (
        <section aria-labelledby="paper-trends">
          <h2 id="paper-trends" className={H2}>
            {trendsTitle(exam.examName, live.trends)}
          </h2>
          <p className={NOTE}>
            Average questions a paper from each chapter, counted from every published {exam.examName} past paper.
          </p>
          <PaperTrendCards trends={live.trends} />
        </section>
      )}

      {exam && hasPapers && (
        <section aria-labelledby="practise" className="mt-14 rounded-lg border bg-card p-6">
          <h2 id="practise" className="text-xl font-semibold tracking-tight">
            Practise on the real papers
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href={mockDownloadHref(exam.slug)} prefetch={false} className={ACTION}>
                Every {exam.examName} previous year paper, free to read
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </li>
            <li>
              <Link href={`/mock/exam/${exam.slug}`} prefetch={false} className={ACTION}>
                Sit a past paper as a timed mock
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </li>
          </ul>
        </section>
      )}

      <ArticleSources sources={article.sources} />
    </PostFrame>
  );
}
