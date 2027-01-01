import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AppHeader from "@/components/AppHeader";
import Footer from "@/components/Footer";
import { LessonPlayer } from "@/components/learn/LessonPlayer";
import { lessonHref } from "@/lib/learn/links";
import { loadLessonProps } from "@/lib/learn/lessonProps";

type Params = { chapter: string; concept: string };

/**
 * One concept's lesson: ONE address per concept (decision B, 2026-10-27), shared by every course
 * that teaches it; `?course=` only picks the way back. Cached and the same for everyone, built on
 * first visit and refreshed daily: the slides and questions (no keys) are rendered here, and the
 * student's progress loads after (LessonClient, inside LessonPlayer).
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
  const { lesson, pool, homes, video } = data;

  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6">
        {/* The breadcrumb, heading and lesson: a lesson loaded in place in full screen updates all three. */}
        <LessonPlayer
          lesson={{
            chapter: params.chapter,
            code: lesson.concept.code,
            slug: lesson.concept.slug,
            title: lesson.concept.title,
            group: lesson.concept.group,
            slides: lesson.slides,
            items: lesson.items,
            pool,
            homes,
            video,
          }}
        />
      </main>
      <Footer />
    </>
  );
}
