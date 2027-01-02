/**
 * /dashboard/basics-gaps (owner, 2027-01-02): what Back to basics is missing. Which
 * lesson to make a video of next (by how many students missed its ideas), and the
 * ideas no Learn lesson covers. Worked out from the misses each time, nothing stored.
 *
 * Pure. Spec: tests/basics-gaps.test.ts.
 */
import type { LessonTarget } from "@/lib/learn/links";
import type { BackName } from "./back";
import { ideaLesson, lessonKey, type LiveLesson } from "./teach";

export const GAP_DAYS = 90;

export type Miss = { userId: string; concept: string };
export type GapIdea = { concept: string; name: string; chapter: string; place: string; students: number };
export type VideoGap = { key: string; target: LessonTarget; title: string; students: number; ideas: GapIdea[] };
/** nothing = no lesson and no note; no_lesson = read, none covers it; not_matched = nobody has looked yet. */
export type LessonGap = GapIdea & { why: "nothing" | "no_lesson" | "not_matched" };
export type Gaps = { videos: VideoGap[]; noLesson: LessonGap[]; /** Lessons of missed ideas that have their video. */ withVideo: number };

export function buildGaps(
  misses: readonly Miss[],
  names: ReadonlyMap<string, BackName>,
  live: ReadonlyMap<string, LiveLesson>,
  hasNote: (concept: string) => boolean
): Gaps {
  const byIdea = new Map<string, Set<string>>();
  for (const m of misses) byIdea.set(m.concept, (byIdea.get(m.concept) ?? new Set()).add(m.userId));

  const lessons = new Map<string, VideoGap & { who: Set<string> }>();
  const done = new Set<string>();
  const noLesson: LessonGap[] = [];
  for (const [concept, who] of byIdea) {
    const n = names.get(concept);
    if (!n) continue;
    const idea: GapIdea = { concept, name: n.name, chapter: n.chapter, place: n.place, students: who.size };
    const target = ideaLesson(concept);
    const key = target ? lessonKey(target) : "";
    const lesson = live.get(key);
    if (!target || !lesson) {
      noLesson.push({ ...idea, why: !hasNote(concept) ? "nothing" : target === undefined ? "not_matched" : "no_lesson" });
    } else if (lesson.seconds !== null) {
      done.add(key);
    } else {
      const have = lessons.get(key) ?? { key, target, title: lesson.title, students: 0, ideas: [], who: new Set<string>() };
      have.ideas.push(idea);
      for (const u of who) have.who.add(u);
      lessons.set(key, have);
    }
  }
  const most = (a: { students: number }, b: { students: number }) => b.students - a.students;
  return {
    videos: [...lessons.values()].map(({ who, ideas, ...v }) => ({ ...v, students: who.size, ideas: ideas.sort(most) })).sort(most),
    noLesson: noLesson.sort((a, b) => Number(b.why === "nothing") - Number(a.why === "nothing") || most(a, b)),
    withVideo: done.size,
  };
}
