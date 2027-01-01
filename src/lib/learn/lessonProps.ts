import "server-only";
import { courseName } from "./courseName";
import { homesOf, neighbours, scopeUpTo, type Outline } from "./lessonState";
import { getAllOutlines, getLesson } from "./query";
import { getLessonVideo } from "./videoServer";

/**
 * One lesson's data as its page draws it (2026-11-22): the /learn lesson page and the lesson
 * played full screen in V (GET /api/learn/lesson) read it here, so the two cannot drift.
 * Everyone's copy is the same (slides and questions, no keys); progress loads after, per viewer.
 * `video` is a first guess, as this copy is kept for up to a day: the lesson asks
 * /api/learn/video again on opening. It only saves the slides showing for a moment first.
 */
export async function loadLessonProps(chapter: string, concept: string) {
  const [lesson, outlines, video] = await Promise.all([
    getLesson(chapter, concept),
    getAllOutlines(),
    getLessonVideo(chapter, concept).catch((e) => {
      console.error("learn: reading the lesson's video failed", chapter, concept, e);
      return null;
    }),
  ]);
  const pool = outlines.find((o) => o.pools[chapter])?.pools[chapter];
  if (!lesson || !pool) return null;
  const courseOf = (slug: string) => outlines.find((o) => o.slug === slug) as Outline;
  const homes = homesOf(outlines, chapter, lesson.concept.code).map((h) => ({
    ...h,
    // The course as PYQ Vault names it, for the breadcrumb (also on a lesson loaded in place, 2026-12-24).
    courseLabel: courseName(courseOf(h.course)),
    place: neighbours(courseOf(h.course), h.chapter, chapter, lesson.concept.code),
    // Gated only on what the course teaches in this chapter or before it.
    scope: [...scopeUpTo(courseOf(h.course), h.chapter, chapter)],
  }));
  return { lesson, pool, homes, outlines, video };
}

export type LessonProps = NonNullable<Awaited<ReturnType<typeof loadLessonProps>>>;
