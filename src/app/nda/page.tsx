import type { Metadata } from "next";
import { forTeachersLink } from "@/lib/teacher/landing";
import { fitTitle } from "@/lib/seo/title";
import Link from "next/link";
import {
  ArrowRight,
  Atom,
  Timer,
  BookOpen,
  Flame,
  Compass,
  Files,
  FlaskConical,
  Globe,
  Landmark,
  Languages,
  Leaf,
  ListChecks,
  Newspaper,
  NotebookPen,
  Scale,
  TrendingUp,
} from "lucide-react";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import GuideHero from "@/app/guide/_components/GuideHero";
import GuideJsonLd from "@/app/guide/_components/GuideJsonLd";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { getExamHomeStats } from "@/lib/exam/examHomeStats";
import { resolveBankHref } from "@/lib/exam/examContext";
import { mockCatalogueHref } from "@/lib/exam/examLinks";
import { mockDownloadHref } from "@/lib/mocks/catalogue";
import { getPlanLinks } from "@/lib/homework/query";
import { examHomeworkHref } from "@/lib/homework/links";
import Breadcrumbs from "@/components/nav/Breadcrumbs";
import ResultsStrip from "@/components/results/ResultsStrip";
import { getEvergreenArticle } from "@/lib/blog/articles";
import { syllabusHref } from "@/lib/blog/paths";

export const revalidate = 86400;

const PAGE_TITLE = "NDA Preparation: Past Papers, Strategy Guides, Free Notes";
const PAGE_DESCRIPTION =
  "Everything you need to prepare for the NDA in one place. Browse 5,000+ previous year " +
  "questions, read evidence-led strategy guides for nine subjects, and study " +
  "free chapter-wise notes, each chapter also a PDF. Free, no sign-up.";

export const metadata: Metadata = {
  title: { absolute: fitTitle(PAGE_TITLE) },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/nda" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    type: "website",
  },
};

type GuidePreview = {
  href: string;
  exam: string;
  qCount: number;
  Icon: typeof BookOpen;
};

const GUIDE_PREVIEWS: GuidePreview[] = [
  { href: "/guide/nda-maths", exam: "Mathematics", qCount: 2160, Icon: BookOpen },
  { href: "/guide/nda-english", exam: "English (GAT)", qCount: 900, Icon: Languages },
  { href: "/guide/nda-physics", exam: "Physics (Part B)", qCount: 449, Icon: Atom },
  { href: "/guide/nda-geography", exam: "Geography (Part A)", qCount: 345, Icon: Globe },
  { href: "/guide/nda-chemistry", exam: "Chemistry (Part B)", qCount: 262, Icon: FlaskConical },
  { href: "/guide/nda-history", exam: "History (Part A)", qCount: 260, Icon: Landmark },
  { href: "/guide/nda-biology", exam: "Biology (Part B)", qCount: 190, Icon: Leaf },
  { href: "/guide/nda-current-affairs", exam: "Current Affairs", qCount: 180, Icon: Newspaper },
  { href: "/guide/nda-polity", exam: "Polity (Part A)", qCount: 90, Icon: Scale },
  { href: "/guide/nda-economics", exam: "Economics (Part A)", qCount: 24, Icon: TrendingUp },
];

type NotesPreview = {
  href: string;
  subject: string;
  chapter: string;
  blurb: string;
  conceptCount: number;
};

const NOTES_PREVIEWS: NotesPreview[] = [
  {
    href: "/notes/nda-maths/statistics",
    subject: "NDA Mathematics",
    chapter: "Statistics",
    blurb:
      "Mean, median, mode, dispersion, regression — taught concept-by-concept with worked PYQ examples.",
    conceptCount: 25,
  },
  {
    href: "/notes/nda-maths/vectors",
    subject: "NDA Mathematics",
    chapter: "Vectors",
    blurb:
      "Magnitude, dot/cross product, scalar triple, vector geometry — small but high-yield NDA Maths chapter.",
    conceptCount: 22,
  },
  {
    href: "/notes/nda-maths/probability",
    subject: "NDA Mathematics",
    chapter: "Probability",
    blurb:
      "Classical probability, event algebra, independence, conditional probability, Bayes — pedagogy-first ramp from defining the sample space to bounds.",
    conceptCount: 24,
  },
  {
    href: "/notes/nda-physics/sound",
    subject: "NDA Physics",
    chapter: "Sound",
    blurb:
      "Mechanical longitudinal waves, v = fλ, frequency bands, SONAR, beats, ear anatomy, echo — 34 PYQs across five subtopics, mostly EASY.",
    conceptCount: 12,
  },
];

export default async function NdaHomePage() {
  const supabase = createSupabaseAnonClient();
  const stats = await getExamHomeStats(supabase, "NDA");
  const bankHref = resolveBankHref(stats.examId);
  // The footer banner: the bank until the teacher site is live, its www page after.
  const teacherLink = forTeachersLink({ href: bankHref, label: "Build a paper" });
  const mockHref = mockCatalogueHref("nda");
  // Daily homework, the same button every other exam home has. A failed read
  // only drops the link.
  const plans = await getPlanLinks().catch((err) => {
    console.error("nda home: homework plans unavailable", err);
    return [];
  });
  const homeworkHref = examHomeworkHref(plans, "NDA", "nda");
  // The pattern and syllabus page (migration 0263), once its article is
  // published; /exams/<slug> links it the same way. A failed read only drops the link.
  const syllabus = await getEvergreenArticle("nda").catch((err) => {
    console.error("nda home: syllabus article unavailable", err);
    return null;
  });

  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <GuideJsonLd
          type="CollectionPage"
          path="/nda"
          headline={PAGE_TITLE}
          description={PAGE_DESCRIPTION}
        />

        <Breadcrumbs items={[{ label: "NDA" }]} />

        <div className="mt-6 sm:mt-8">
          <GuideHero
            eyebrow="NDA Preparation"
            title="One home for NDA past papers, strategy, and concept notes"
            subtitle="Every NDA past paper since 2017, sorted by chapter. Free."
          />
        </div>

        <ResultsStrip examSlugs={["nda"]} className="mb-6" />

        {/* Live stats + primary CTA */}
        <section className="mb-12 rounded-xl border bg-card p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <span className="inline-flex items-center gap-1.5 rounded-full border bg-background px-2.5 py-1 font-semibold tabular-nums">
              {stats.totalPublicQuestions.toLocaleString("en-IN")} previous year questions
            </span>
            <span className="text-muted-foreground">10 subjects · 2017–2026</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            {/* The student's job leads (UX_REVIEW_TRIAGE.md A3): this page had no
                link to a mock at all, and its brand button was a teacher's. */}
            <Link
              href={mockHref}
              className="inline-flex items-center gap-2 rounded-md bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground shadow-sm transition-colors hover:bg-brand/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Timer className="h-4 w-4" aria-hidden />
              Sit a past NDA paper
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
            <Link
              href={bankHref}
              className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Compass className="h-4 w-4" aria-hidden />
              Practise in the bank
            </Link>
            <Link
              href="/guide/nda"
              className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <BookOpen className="h-4 w-4" aria-hidden />
              All ten guides
            </Link>
            <Link
              href={mockDownloadHref("nda")}
              className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Files className="h-4 w-4" aria-hidden />
              Previous year question papers
            </Link>
            {syllabus && (
              <Link
                href={syllabusHref("nda")}
                className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <ListChecks className="h-4 w-4" aria-hidden />
                Exam pattern and syllabus
              </Link>
            )}
            {homeworkHref && (
              <Link
                href={homeworkHref}
                className="inline-flex items-center gap-2 rounded-md border border-input bg-background px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Flame className="h-4 w-4" aria-hidden />
                Most asked PYQs
              </Link>
            )}
          </div>
        </section>

        {/* Strategy Guides preview */}
        <section className="mb-12">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              Strategy guides
            </h2>
            <Link
              href="/guide/nda"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              See all ten
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          <p className="mb-5 max-w-2xl font-serif text-sm leading-relaxed text-muted-foreground">
            Evidence-led, built per subject from the live question bank — chapter
            strategy, playbooks, year-on-year drift, and the distractor traps
            NDA reuses.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {GUIDE_PREVIEWS.map(({ href, exam, qCount, Icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full items-center gap-3 rounded-lg border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-accent"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg icon-tile">
                    <Icon className="h-4 w-4" aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold tracking-tight">
                      {exam}
                    </p>
                    <p className="text-xs tabular-nums text-muted-foreground">
                      {qCount.toLocaleString("en-IN")} questions
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Notes preview */}
        <section className="mb-12">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              Free chapter notes
            </h2>
            <Link
              href="/notes/nda"
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              All NDA notes
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          <p className="mb-5 max-w-2xl font-serif text-sm leading-relaxed text-muted-foreground">
            One page per subtopic: the idea, the formula, a worked past question,
            and a drill of every NDA question on that subtopic. Four to start
            with:
          </p>
          <ul className="grid gap-4 sm:grid-cols-2">
            {NOTES_PREVIEWS.map(({ href, subject, chapter, blurb, conceptCount }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full flex-col rounded-lg border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-accent"
                >
                  <div className="mb-2 flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg icon-tile">
                      <NotebookPen className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                        {subject}
                      </p>
                      <h3 className="text-base font-semibold tracking-tight">
                        {chapter}
                      </h3>
                    </div>
                  </div>
                  <p className="mt-1 font-serif text-sm leading-relaxed text-muted-foreground">
                    {blurb}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs">
                    <span className="rounded-full border bg-background px-2 py-0.5 font-medium tabular-nums">
                      {conceptCount} concepts
                    </span>
                    <span className="inline-flex items-center gap-1 text-primary opacity-0 transition-opacity group-hover:opacity-100">
                      Open
                      <ArrowRight className="h-3 w-3" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Footer banner — return to the bank */}
        <section className="rounded-xl border border-dashed bg-muted/30 p-5 sm:p-6">
          <h2 className="text-base font-semibold tracking-tight">
            For teachers: build a paper
          </h2>
          <p className="mt-2 max-w-2xl font-serif text-sm leading-relaxed text-muted-foreground">
            Filter the bank by subject, chapter, difficulty, and PYQ year — then
            download the Question Paper + Answer Key. Two clicks.
          </p>
          <Link
            href={teacherLink.href}
            className="mt-4 inline-flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm font-semibold transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Compass className="h-4 w-4" aria-hidden />
            {teacherLink.label}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
