/**
 * V files a slip it spotted in our solution as a question report (migration
 * 0183, 2026-10-23), for triage at /dashboard/reports beside the students'.
 * Category 'incorrect-solution' ('typo-or-formatting' for a question that
 * disagrees with its solution), details starting "V, while explaining:", no
 * user named, in the question's org. One open V report per question is a
 * property of the TABLE (a unique index): a second call while one is open
 * comes back "already". Never throws: a report must not break V's answer.
 *
 * Takes the service-role client (V has no account, and the insert policy
 * needs one). Spec: tests/reports-v-solution.test.ts.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import type { ReportCategory } from "./types";

export type VReportResult = "filed" | "already" | "failed";

const DETAILS_MAX = 2000;

/**
 * What V reports: a slip in our solution, or (2026-12-21) the question as shown and its
 * solution disagreeing, a fault in the question's text, so it files as typo or formatting.
 */
export type VReportKind = "solution" | "mismatch";

export async function fileVSolutionReport(
  admin: SupabaseClient,
  questionId: string,
  issue: string,
  kind: VReportKind = "solution"
): Promise<VReportResult> {
  return kind === "mismatch"
    ? fileVReport(admin, questionId, `V, while explaining: the question and its solution disagree: ${issue}`, "typo-or-formatting")
    : fileVReport(admin, questionId, `V, while explaining: ${issue}`);
}

const BOARD_EXCERPT = 1500;

/**
 * A student's thumbs down on V's stored board answer (migration 0286). The
 * answer is served to every later student as it is, so the team reads it here.
 * The fix is deleting its question_board_answers row: the next tap writes it
 * again. Same open-report rule as V's own, so a second thumbs down while one is
 * open comes back "already".
 */
export async function fileBoardAnswerReport(admin: SupabaseClient, questionId: string, answer: string): Promise<VReportResult> {
  return fileVReport(
    admin,
    questionId,
    [
      "A student marked V's board answer to this question not helpful.",
      "To have it written again, delete its row in question_board_answers.",
      `Board answer as served: ${answer.slice(0, BOARD_EXCERPT)}`,
    ].join("\n")
  );
}

async function fileVReport(
  admin: SupabaseClient,
  questionId: string,
  details: string,
  category: ReportCategory = "incorrect-solution"
): Promise<VReportResult> {
  try {
    const { data: q, error: qErr } = await admin.from("questions").select("org_id").eq("id", questionId).maybeSingle();
    if (qErr || !q) {
      if (qErr) console.error("fileVSolutionReport question:", qErr.message);
      return "failed";
    }
    const { error } = await admin.from("question_reports").insert({
      question_id: questionId,
      reported_by: null,
      org_id: q.org_id,
      category,
      details: details.slice(0, DETAILS_MAX),
      filed_by_v: true,
    });
    if (!error) return "filed";
    // 23505: the unique index one_open_v_report_per_question, a V report on it is already open.
    if (error.code === "23505") return "already";
    console.error("fileVSolutionReport:", error.message);
    return "failed";
  } catch (err) {
    console.error("fileVSolutionReport:", err);
    return "failed";
  }
}
