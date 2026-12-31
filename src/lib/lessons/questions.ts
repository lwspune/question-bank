import type { SupabaseClient } from "@supabase/supabase-js";
import { queryQuestionsByIds } from "@/lib/questions/query";
import { fromQuestionRow } from "@/lib/present/viewModel";
import type { LessonQuestion } from "@/components/lessons/LessonSlide";
import { bankQuestionIds } from "./session";
import type { LessonSession } from "./types";

/** The session's bank questions as the deck shows them. A hidden one is simply absent (`withQuestions`). */
export async function loadLessonQuestions(client: SupabaseClient, session: LessonSession): Promise<LessonQuestion[]> {
  const rows = await queryQuestionsByIds(client, bankQuestionIds(session));
  return rows.map((r) => ({
    ...fromQuestionRow(r),
    past: r.questionKind === "pyq" && r.pyqYear ? `${session.exam} ${r.pyqYear}` : null,
  }));
}
