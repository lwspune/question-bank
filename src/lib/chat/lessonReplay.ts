/**
 * V's chapter map after a reload (2026-12-24). The server copy of a chat keeps V's reply text,
 * links, figure and video, but not the chapter map card a "teach me <chapter>" reply carried, so a
 * signed-in student who reloaded lost the card while V's reply still said "tap a lesson on the card
 * above". The row's tool log keeps the chapter V opened, so the history route runs that lookup
 * again for the newest such reply (lessonReplayServer.ts): a fresh map, with today's progress.
 *
 * Pure: which reply to rebuild, and putting the map back on it. Spec: tests/chat-lesson-replay.test.ts.
 */
import type { ConversationRow, HistoryTurn } from "./conversation";
import type { VLesson } from "./lesson";

export type LessonReplay = {
  rowId: string;
  input: { chapter: string; exam?: string };
  /** The page it was asked on: V reads the exam from it when the student named none. */
  pagePath: string | null;
};

/**
 * The newest AI reply whose chapter_overview call drew the map. A call for one part by number
 * never drew it (it answers under the map an earlier reply drew), so it is skipped.
 */
export function lessonToReplay(rows: readonly ConversationRow[]): LessonReplay | null {
  let best: { row: ConversationRow; input: LessonReplay["input"] } | null = null;
  for (const r of rows) {
    if (r.replySource !== "ai") continue;
    for (const call of r.toolCalls ?? []) {
      if (call.name !== "chapter_overview") continue;
      const i = (call.input ?? {}) as { chapter?: unknown; exam?: unknown; part?: unknown };
      const chapter = typeof i.chapter === "string" ? i.chapter.trim() : "";
      if (!chapter || typeof i.part === "number") continue;
      if (best && Date.parse(best.row.createdAt) > Date.parse(r.createdAt)) continue;
      const exam = typeof i.exam === "string" && i.exam.trim() ? i.exam.trim() : undefined;
      best = { row: r, input: exam ? { chapter, exam } : { chapter } };
    }
  }
  return best ? { rowId: best.row.id, input: best.input, pagePath: best.row.pagePath } : null;
}

/**
 * The map back on reply `rowId`. Only the map: no question to try comes back with it, so a
 * reload never quietly picks a different question from the one the student saw.
 */
export function withLessonMap(turns: readonly HistoryTurn[], rowId: string, lesson: VLesson): HistoryTurn[] {
  const map: VLesson = { ...lesson, showMap: true, tryQuestionId: null, tryOwn: false, tryLearn: null };
  return turns.map((t) => (t.role === "assistant" && t.id === rowId ? { ...t, lesson: map } : t));
}
