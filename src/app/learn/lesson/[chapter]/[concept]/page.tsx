import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import { LessonBreadcrumbs } from "@/components/learn/LessonBreadcrumbs";
import { LessonClient } from "@/components/learn/LessonClient";
import { courseName } from "@/lib/learn/courseName";
import { chapterHref, courseHref, lessonHref } from "@/lib/learn/links";
import { loadLessonProps } from "@/lib/learn/lessonProps";

type Params = { chapter: string; concept: string };

/**
 * One concept's lesson: ONE address per concept (decision B, 2026-10-27), shared by every course
 * that teaches it; `?course=` only picks the way back. Cached and the same for everyone, built on
 * first visit and refreshed daily: the slides and questions (no keys) are rendered here, and the
 * student's progress loads after (LessonClient).
 */
export const revalidate = 86400;

export function generateStaticParams(): Params[] {
  return [];
}

const load = (params: Params) => loadLessonProps(params.chapter, params.concept);

export async function generateMetadata(props: { params: Promise<Params> }): Promise<Metadata> {
  const params = await props.params;
  const data = await load(params);
  if (!data) return { title: "Learn" };
  const { lesson, homes } = data;
  // One page serves every course that teaches the concept, so the title names the chapter, not a board.
  return {
    title: `${lesson.concept.title}: ${homes[0]?.chapterTitle ?? lesson.chapter.title} lesson`,
    description: `${lesson.concept.oneLiner.replaceAll("$", "")}. A short lesson with a worked example, then questions with the mistake behind every wrong answer explained.`,
    alternates: { canonical: lessonHref(params.chapter, params.concept) },
    // One slide at a time: a crawler reads ~40 words, so the lesson stays out of
    // Google's index; its links to the course and chapter pages still count.
    robots: { index: false, follow: true },
  };
}

export default async function LearnLesson(props: { params: Promise<Params> }) {
  const params = await props.params;
  const data = await load(params);
  if (!data) notFound();
  const { lesson, pool, homes, outlines } = data;
  // Each course that teaches the concept, for the breadcrumb to follow ?course= (LessonBreadcrumbs).
  const crumbHomes = homes.flatMap((h) => {
    const course = outlines.find((o) => o.slug === h.course);
    return course
      ? [{ course: h.course, courseLabel: courseName(course), courseHref: courseHref(h.course), chapterTitle: h.chapterTitle, chapterHref: chapterHref(h.course, h.chapter) }]
      : [];
  });

  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6">
        <LessonBreadcrumbs className="mb-3" homes={crumbHomes} title={lesson.concept.title} />
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{lesson.concept.title}</h1>
          <p className="pb-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{lesson.concept.group}</p>
        </div>
        <LessonClient
          chapter={params.chapter}
          code={lesson.concept.code}
          slug={lesson.concept.slug}
          title={lesson.concept.title}
          slides={lesson.slides}
          items={lesson.items}
          pool={pool}
          homes={homes}
        />
      </main>
      <Footer />
    </>
  );
}
