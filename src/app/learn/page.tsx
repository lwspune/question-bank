import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ChevronRight, GraduationCap } from "lucide-react";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import ExpandableProse from "@/app/guide/_components/ExpandableProse";
import { courseLevel } from "@/lib/learn/courseName";
import { chapterCountLabel, examAnchor, groupCoursesByExam, subjectCountLabel } from "@/lib/learn/hub";
import { courseHref } from "@/lib/learn/links";
import { getAllOutlines } from "@/lib/learn/query";
import { SUBJECT_NAMES } from "@/lib/learn/subjects";
import ForYou from "./ForYou";
import LearnComingSoon from "./LearnComingSoon";
import LearnExamFold from "./LearnExamFold";

// The question-papers year folds' look, so a fold reads the same across the site.
const SUMMARY =
  "flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-2xl px-4 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden";
const CHEVRON = "h-4 w-4 shrink-0 text-brand-accent transition-transform group-open/fold:rotate-90 motion-reduce:transition-none";

/**
 * /learn: the Learn courses (an experiment from 2026-10-27, Concept Ladder's lessons copied in;
 * migration 0192), grouped by exam since 2026-11-27 (every subject Concept Ladder teaches). An
 * exam with several courses links here (lib/learn/hub). Each exam is a closed fold since 2026-12-27
 * (LearnExamFold): 38 courses had made the open list about 4,000 px on a phone. Cached and the same for everyone, refreshed
 * daily; the For you block above the list fills in per student after load (2026-12-24).
 */
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Learn: step-by-step lessons in Maths, Physics, Chemistry and Biology",
  description:
    "Learn one concept at a time for your exam: a short lesson, then questions until you have it, with the mistake behind every wrong answer explained.",
  alternates: { canonical: "/learn" },
};

export default async function LearnHub() {
  // Outlines, not the course list: a course's years come from its chapters (NDA's span Class 11 and 12).
  const groups = groupCoursesByExam(await getAllOutlines());
  return (
    <>
      <AppHeader />
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <header className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Learn</h1>
          {/* Two lines on a phone with Read more (DESIGN_SPEC rule 7); the whole text stays in the HTML. */}
          <ExpandableProse
            className="mt-1.5 text-sm text-muted-foreground"
            text="One concept at a time: a short lesson, then questions until you have it. A wrong answer tells you the mistake behind it, and a mistake you repeat sends you back to the idea it comes from."
          />
        </header>
        <LearnComingSoon />
        {/* Filled in after load for a signed-in student, or a guest with an exam chosen (growth registry learn-for-you). */}
        <ForYou groups={groups.map((g) => ({ exam: g.exam, name: g.name, courses: g.courses.map((c) => ({ slug: c.slug, subject: c.subject })) }))} />
        {/* One closed fold per exam (2026-12-27): ten rows to scan instead of 38 open cards. */}
        <div className="space-y-3">
          {groups.map((g) => (
            <LearnExamFold
              key={g.exam}
              exam={g.exam}
              id={examAnchor(g.exam)}
              summary={
                <summary className={SUMMARY}>
                  <ChevronRight className={CHEVRON} aria-hidden="true" />
                  <h2 className="text-base font-semibold text-foreground">{g.name}</h2>
                  <span className="ml-auto whitespace-nowrap text-sm text-muted-foreground">{subjectCountLabel(g.courses.length)}</span>
                </summary>
              }
            >
              <ul className="grid gap-4 px-4 pb-4 sm:grid-cols-2">
                {g.courses.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={courseHref(c.slug)}
                      aria-label={`${g.name} ${SUBJECT_NAMES[c.subject] ?? c.subject}`}
                      className="group flex h-full items-start gap-3 rounded-2xl border bg-card p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="icon-tile grid h-10 w-10 shrink-0 place-items-center rounded-xl">
                        <GraduationCap className="h-5 w-5 text-brand-accent" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-foreground">{SUBJECT_NAMES[c.subject] ?? c.subject}</span>
                        <span className="mt-1 block text-sm text-muted-foreground">
                          {/* The group heading names the exam, so the card says only the years and the size. */}
                          {[courseLevel(c.chapters.map((ch) => ch.standard)), chapterCountLabel(c.chapters.length)].filter(Boolean).join(", ")}
                        </span>
                      </span>
                      <ArrowRight className="mt-1 h-4 w-4 text-muted-foreground group-hover:text-foreground" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </LearnExamFold>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
