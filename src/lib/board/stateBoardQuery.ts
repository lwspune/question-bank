import type { SupabaseClient } from "@supabase/supabase-js";
import { getExamBySlug, type ExamEntry } from "@/lib/exam/examContext";
import { listBoardChapters } from "./query";
import { mergeStateBoardHub, type BoardSubjectChapters, type StateHubSubject } from "./stateBoard";

/**
 * A state board's /board hub data: its past-question chapters joined to the
 * textbook board's chapters (lib/board/stateBoard.ts). Two paged reads, the
 * same ones the textbook hubs and the sitemap already make.
 */
export async function loadStateBoardHub(
  client: SupabaseClient,
  entry: ExamEntry
): Promise<{ hub: StateHubSubject[]; textbook: ExamEntry | null; pyqSubjects: BoardSubjectChapters[] }> {
  const textbook = entry.stateBoard?.textbook ? getExamBySlug(entry.stateBoard.textbook) : null;
  const [pyqs, book] = await Promise.all([
    listBoardChapters(client, entry.examName, { pyqs: true }),
    textbook ? listBoardChapters(client, textbook.examName) : Promise.resolve(null),
  ]);
  return { hub: mergeStateBoardHub(pyqs, book, entry.stateBoard?.ownBooks ?? []), textbook, pyqSubjects: pyqs };
}
