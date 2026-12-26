import "server-only";
import { createSupabaseAnonClient, createSupabaseServerClient } from "@/lib/supabase/server";
import { forSite } from "@/lib/sites/siteScope";
import { chapterOverviewTool } from "./chapterOverview";
import { buildChapterMissDeps } from "./chapterMissesServer";
import { conceptSources } from "./conceptSearchServer";
import type { VLesson } from "./lesson";
import type { LessonReplay } from "./lessonReplay";
import { learnLoader } from "./learnServer";
import { pageContext } from "./pageContext";
import { listChapterSearchRows } from "./subtopicIndex";

/**
 * Where chapter_overview reads a chapter from: the notes, the student's waiting mistakes and
 * Learn's lessons with their progress, through the student's own login. V's typed route and the
 * history route's map rebuild (replayLessonMap) both build them here, so the two cannot drift.
 */
export function chapterLessonSources(userId: string | null, intl: boolean) {
  const anon = createSupabaseAnonClient();
  return {
    concepts: conceptSources(anon),
    chapterMisses: userId ? buildChapterMissDeps(createSupabaseServerClient(), anon, userId, intl) : null,
    loadLearn: learnLoader(userId ? createSupabaseServerClient() : null),
  };
}

/**
 * Runs the newest "teach me <chapter>" lookup again for this student (lib/chat/lessonReplay.ts):
 * the same tool with the same input and page, so it opens the same chapter, with today's
 * progress. Null when it no longer finds the chapter or draws no lesson. Reads only.
 */
export async function replayLessonMap(replay: LessonReplay, userId: string, intl: boolean): Promise<VLesson | null> {
  const chapters = forSite(await listChapterSearchRows(), (r) => r.examName, intl);
  const page = replay.pagePath ? pageContext(replay.pagePath, chapters) : null;
  const sources = chapterLessonSources(userId, intl);
  let lesson: VLesson | null = null;
  const tool = chapterOverviewTool({
    loadChapters: async () => chapters,
    loadNotesChapters: sources.concepts.loadNotesChapters,
    loadNotesChapter: sources.concepts.loadNotesChapter,
    page: page ? { examName: page.examName, subjectName: page.subjectName } : null,
    onPaths: () => {},
    loadMisses: sources.chapterMisses?.loadMisses ?? null,
    loadOwnTry: sources.chapterMisses?.loadOwnTry ?? null,
    loadTryId: sources.chapterMisses?.loadTryId ?? null,
    onLesson: (l) => (lesson = l),
    loadLearn: sources.loadLearn,
  });
  await tool.run(replay.input);
  return lesson;
}
