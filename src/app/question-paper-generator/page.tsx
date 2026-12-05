import type { Metadata } from "next";
import { ArrowRight, FileText, KeyRound, ListChecks, MessageSquareText } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import { TeacherPaperPreview } from "@/components/home/HomePreviews";
import { SITE_URL } from "@/lib/brand";
import { faqPageJsonLd } from "@/lib/blog/faq";
import { teacherSitePlan } from "@/lib/billing/plans";
import { listActivePlansCached } from "@/lib/billing/plansQuery";
import { getExamCatalogForRender } from "@/lib/exam/allExamStats";
import {
  TEACHER_LANDING_FAQ,
  TEACHER_LANDING_PATH,
  TEACHER_SITE_LINKS,
  TEACHER_SITE_LIVE,
  teacherPlanLine,
} from "@/lib/teacher/landing";

/**
 * www's page about the teacher site (TEACHER_SITE_SPEC.md Phase 4): what
 * createquestionpaper.pyqvault.com does, for a teacher who searched "question
 * paper generator". Cached a day and reads no cookies, so it is one copy for
 * everyone (CLAUDE.md, "One cookies() read in a SHARED SHELL"). Not indexed
 * until TEACHER_SITE_LIVE (lib/teacher/landing), since its buttons go to the
 * teacher host.
 */
export const revalidate = 86400;

const TITLE = "Question paper generator from real past-year questions";
const DESCRIPTION =
  "Make a question paper and its answer key from real previous year questions of JEE, NEET, NDA, CBSE, state boards and more. Pick by chapter, year and difficulty, or ask in plain words. Your first paper is free.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}${TEACHER_LANDING_PATH}` },
  ...(TEACHER_SITE_LIVE ? {} : { robots: { index: false, follow: false } }),
};

const fmt = (n: number) => n.toLocaleString("en-IN");

const STEPS = [
  {
    icon: ListChecks,
    title: "Pick the questions",
    body: "Choose the exam, chapters, years and difficulty, and tick the questions you want.",
  },
  {
    icon: MessageSquareText,
    title: "Or ask in plain words",
    body: "Type \"20 hard trigonometry questions from 2018 to 2024\" and the assistant adds them. It only picks real questions; it never writes one.",
  },
  {
    icon: KeyRound,
    title: "Check every question",
    body: "Each question shows on screen with its answer and solution before you download. Remove any, or undo the last change.",
  },
  {
    icon: FileText,
    title: "Download the paper and the key",
    body: "Two files ready to print: the question paper and a separate answer key, in Word or PDF, with your name and logo on the Teacher Plan.",
  },
];

async function loadPlanLine(): Promise<string | null> {
  try {
    // No country on a cached page: the plan sold everywhere in India.
    return teacherPlanLine(teacherSitePlan(await listActivePlansCached(), null));
  } catch (err) {
    console.error("[question-paper-generator] plan read failed", err);
    return null;
  }
}

export default async function QuestionPaperGeneratorPage() {
  const [{ catalog, countsKnown }, planLine] = await Promise.all([getExamCatalogForRender(), loadPlanLine()]);
  const exams = catalog.exams.filter((e) => e.counts.pyq > 0).sort((a, b) => b.counts.pyq - a.counts.pyq);
  const faq = faqPageJsonLd(TEACHER_LANDING_FAQ, `${SITE_URL}${TEACHER_LANDING_PATH}`);

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-5xl space-y-12 px-4 py-8 sm:px-6 sm:py-12">
        <section className="hero-soft grid items-center gap-8 rounded-2xl px-5 py-8 sm:px-8 sm:py-10 md:grid-cols-[minmax(0,1fr)_340px]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-accent">For teachers</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Question paper generator from real past-year questions
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              Make a question paper and its answer key in minutes, from questions asked in real JEE, NEET, NDA,
              board and other exams. Your first paper is free.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={TEACHER_SITE_LINKS.make}
                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Make a question paper
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href={TEACHER_SITE_LINKS.plan}
                className="inline-flex items-center rounded-md border border-input bg-background px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                See the Teacher Plan
              </a>
            </div>
            {countsKnown && (
              <p className="mt-5 text-sm text-muted-foreground">
                <span className="font-semibold text-foreground tabular-nums">{fmt(catalog.totals.pyq)}</span> previous
                year questions across <span className="font-semibold text-foreground tabular-nums">{exams.length}</span>{" "}
                exams, each with its answer.
              </p>
            )}
          </div>
          <TeacherPaperPreview />
        </section>

        <section aria-labelledby="qpg-how">
          <h2 id="qpg-how" className="section-title text-xl font-semibold tracking-tight">
            How it works
          </h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="rounded-xl border bg-card p-6">
                <div className="flex items-center gap-3">
                  <span className="icon-tile grid h-9 w-9 shrink-0 place-items-center rounded-lg">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <h3 className="text-base font-semibold">
                    <span className="sr-only">Step {i + 1}: </span>
                    {title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="qpg-price" className="rounded-xl border bg-card p-6">
          <h2 id="qpg-price" className="text-xl font-semibold tracking-tight">
            Free to start
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Your first paper and its answer key are free, as a PDF. The Teacher Plan gives unlimited papers in Word or
            PDF, without the PYQ Vault mark, with your own name and logo, and 100 assistant messages a day.
          </p>
          <p className="mt-4 text-sm">
            {planLine ? (
              <>
                Teacher Plan: <span className="font-semibold">{planLine}</span>.{" "}
              </>
            ) : (
              <>The Teacher Plan opens soon. </>
            )}
            <a href={TEACHER_SITE_LINKS.plan} className="font-medium text-brand-accent underline-offset-4 hover:underline">
              See what it includes
            </a>
          </p>
        </section>

        {exams.length > 0 && (
          <section aria-labelledby="qpg-exams">
            <h2 id="qpg-exams" className="section-title text-xl font-semibold tracking-tight">
              Exams you can make papers for
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {exams.map((e) => (
                <li key={e.slug} className="rounded-full border bg-card px-3 py-1 text-sm">
                  {e.displayName}
                  {countsKnown && (
                    <span className="ml-1.5 text-xs tabular-nums text-muted-foreground">{fmt(e.counts.pyq)}</span>
                  )}
                </li>
              ))}
            </ul>
            {countsKnown && (
              <p className="mt-3 text-xs text-muted-foreground">The number is that exam&apos;s previous year questions.</p>
            )}
          </section>
        )}

        <section aria-labelledby="qpg-faq">
          {faq && (
            <script
              type="application/ld+json"
              // Built from TEACHER_LANDING_FAQ, a constant in code, no user input.
              dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
            />
          )}
          <h2 id="qpg-faq" className="section-title text-xl font-semibold tracking-tight">
            Questions teachers ask
          </h2>
          <dl className="mt-5 space-y-5">
            {TEACHER_LANDING_FAQ.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold">{f.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="rounded-xl border border-dashed bg-muted/30 p-6 text-center">
          <h2 className="text-lg font-semibold tracking-tight">Make your first paper free</h2>
          <a
            href={TEACHER_SITE_LINKS.make}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Make a question paper
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
