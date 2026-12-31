import type { SupabaseClient } from "@supabase/supabase-js";
import { queryQuestionsByIds } from "@/lib/questions/query";
import { fromQuestionRow } from "@/lib/present/viewModel";
import type { LessonQuestion } from "@/components/lessons/LessonSlide";
import { askedLine, type AskedGroup } from "./asked";
import { bankQuestionIds } from "./session";
import type { LessonSession } from "./types";

/** The session's bank questions as the deck shows them. A hidden one is simply absent (`withQuestions`). */
export async function loadLessonQuestions(client: SupabaseClient, session: LessonSession): Promise<LessonQuestion[]> {
  const ids = bankQuestionIds(session);
  const [rows, groups] = await Promise.all([
    queryQuestionsByIds(client, ids),
    client.from("homework_plan_group_questions").select("question_id, homework_plan_groups(tier, sittings)").in("question_id", ids).returns<{ question_id: string; homework_plan_groups: AskedGroup }[]>(),
  ]);
  // Only a line above the question: the class goes on without it.
  if (groups.error) console.error("class slides: how often asked", groups.error);
  const asked = new Map<string, AskedGroup[]>();
  for (const g of groups.data ?? []) {
    asked.set(g.question_id, [...(asked.get(g.question_id) ?? []), g.homework_plan_groups]);
  }
  return rows.map((r) => ({
    ...fromQuestionRow(r),
    asked: askedLine(asked.get(r.id) ?? []),
    past: r.questionKind === "pyq" && r.pyqYear ? `${session.exam} ${r.pyqYear}` : null,
  }));
}
