import type { Metadata } from "next";
import { fitTitle } from "@/lib/seo/title";
import Link from "next/link";
import { ArrowRight, BookOpen, Shield, Compass, Sigma } from "lucide-react";
import GuideShell from "@/app/guide/_components/GuideShell";
import GuideHero from "@/app/guide/_components/GuideHero";
import GuideJsonLd from "@/app/guide/_components/GuideJsonLd";
import ExamFeedList from "@/components/exam/ExamFeedList";
import ExamGapNotice from "@/components/exam/ExamGapNotice";
import { getGuideExamGroups, buildGuideSideNav } from "@/lib/guide/guidesNav";
import { TRENDS_REPORTS } from "@/lib/guide/trendsReports";
import { createSupabaseAnonClient } from "@/lib/supabase/server";
import { getExamHomeStats } from "@/lib/exam/examHomeStats";

export const revalidate = 86400;

const PAGE_TITLE = "Strategy Guides";
const PAGE_INTRO =
  "Every weightage, difficulty split and trend on these pages was counted off the papers " +
  "themselves. Nothing here is copied from a syllabus. Pick your exam, then a subject.";

// On-page line, kept short (2026-10-04: walls of intro text were half of why
// the site felt unfinished). PAGE_INTRO stays the meta/JSON-LD description.
const PAGE_LEDE = "What each chapter is worth and how to work it, counted from the papers themselves.";

export const metadata: Metadata = {
  title: { absolute: fitTitle(`${PAGE_TITLE} — NDA, MHT-CET and CDS, built from the previous year bank`) },
  description: PAGE_INTRO,
  alternates: { canonical: "/guide" },
};

/**
 * /guide is the cross-exam entry point.
 *
 * Until 2026-08-22 this was a bare redirect to /guide/nda, with a comment
 * saying it should become a real picker "when a second exam ships". MHT-CET is
 * that second exam.
 *
 * The LIST is derived from EXAM_REGISTRY via getGuideExamGroups(), so shipping
 * a third exam's guides is a one-line registry change and this page updates
 * itself. COPY is looked up per slug below; an exam with guides but no copy
 * entry still renders, with its display name and a neutral blurb, because
 * silently omitting a shipped guide is the worse failure.
 */
type GuideCopy = {
  title: string;
  blurb: string;
  /**
   * Static half of the meta line. The NDA card's QUESTION COUNT is NOT here —
   * it is read live in the component below, because the hand-typed figure that
   * used to sit in this slot ("8,259 questions · 2017-2026") had rotted to 70%
   * understated and was mis-scoped besides: 8,259 counted PYQ **plus practice**
   * rows under a PYQ year range. The live figure is PYQ-only, which is the
   * corpus these guides are actually measured against.
   *
   * MHT-CET's count stays hand-written because it is SUBJECT-scoped (this card
   * is all three subject guides: Maths 3,388 + Physics 3,390 + Chemistry
   * 3,389 = 10,167 PYQs) and there is no subject-aware helper yet. Verified
   * against the bank 2026-11-05, after the Chemistry repair of 2026-11-04.
   */
  meta: string;
  icon: typeof BookOpen;
};

const COPY: Record<string, GuideCopy> = {
  nda: {
    title: "NDA — ten subject guides",
    blurb:
      "All ten GAT and Paper I subjects. For each one: what the chapter is worth, how to work it, how it has shifted since 2017, and the distractors NDA keeps reusing.",
    meta: "2017-2026",
    icon: Shield,
  },
  "mht-cet": {
    title: "MHT-CET — Maths, Physics and Chemistry",
    blurb:
      "There is no negative marking on either paper, so all three guides are built around order and time rather than what to skip — and Physics and Chemistry share one 90-minute paper.",
    meta: "10,167 questions · 2021-2026",
    icon: Sigma,
  },
  cds: {
    title: "CDS — Elementary Mathematics",
    blurb:
      "A wrong answer costs a third of a mark, so this guide is about what to attempt: the cheap pages of each chapter, where the HARD questions pool, and when a guess pays.",
    // Subject-scoped like MHT-CET's: CDS Maths PYQs only. Verified 2026-09-29.
    meta: "2,096 questions · 2016-2026",
    icon: Compass,
  },
};

export default async function GuideIndex() {
  const exams = getGuideExamGroups();
  // PYQ-only count for the NDA card's meta line. See the note on GuideCopy.meta
  // for why this is read rather than typed. A failure here must not take the
  // picker down, so a zero simply drops the count and leaves the year range.
  const ndaPyqCount = await getExamHomeStats(createSupabaseAnonClient(), "NDA")
    .then((s) => s.totalPublicQuestions)
    .catch(() => 0);

  return (
    <GuideShell
      wide
      guideTitle="Strategy Guides"
      sideNav={buildGuideSideNav()} mineFirst
      breadcrumbs={[{ label: "Guides" }]}
    >
      <GuideJsonLd
        type="CollectionPage"
        path="/guide"
        headline={`${PAGE_TITLE} — NDA, MHT-CET and CDS`}
        description={PAGE_INTRO}
      />

      <GuideHero
        foldSubtitle
        eyebrow="Strategy guides"
        title="Strategy guides, built by counting the papers"
        subtitle={PAGE_LEDE}
      />

      <div className="mt-8">
        <ExamGapNotice what="strategy guides" covered={exams.map((e) => e.slug)} />
      </div>

      <ExamFeedList
        className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        items={exams.map((exam) => {
          const copy = COPY[exam.slug];
          const Icon = copy?.icon ?? BookOpen;
          return {
            key: exam.slug,
            slugs: [exam.slug],
            node: (
              <Link
                href={exam.guidesPath}
                className="group flex h-full flex-col rounded-lg border bg-card p-6 transition-colors hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg icon-tile">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      {exam.displayName}
                    </p>
                    <h2 className="text-lg font-semibold leading-tight">
                      {copy?.title ?? `${exam.displayName} guides`}
                    </h2>
                  </div>
                </div>

                <p className="mt-4 flex-1 text-sm text-muted-foreground">
                  {copy?.blurb ??
                    `Strategy guides for ${exam.displayName}, built from the live previous year question bank.`}
                </p>

                {copy?.meta ? (
                  <p className="mt-4 text-xs font-medium text-muted-foreground">
                    {exam.slug === "nda" && ndaPyqCount > 0
                      ? `${ndaPyqCount.toLocaleString("en-IN")} previous year questions · ${copy.meta}`
                      : copy.meta}
                  </p>
                ) : null}

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-accent">
                  Open {exam.displayName} guides
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </Link>
            ),
          };
        })}
      />

      {/* The trends pages, as dated reports — the part of the guides other
          sites and AI search engines can cite (src/lib/guide/trendsReports.ts). */}
      <section className="mt-10 rounded-lg border border-dashed bg-muted/30 p-5 sm:p-6">
        <h2 className="text-base font-semibold tracking-tight">Trend reports</h2>
        <p className="mt-2 max-w-2xl font-serif text-sm leading-relaxed text-muted-foreground">
          Every guide carries a year-by-year analysis of the papers behind it —
          which chapters grew, which faded, and how hard each sitting was. They
          are listed together, each with the sitting its data runs through.
        </p>
        <Link
          href="/guide/reports"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-accent hover:underline"
        >
          All {TRENDS_REPORTS.length} trend reports
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </section>
    </GuideShell>
  );
}
