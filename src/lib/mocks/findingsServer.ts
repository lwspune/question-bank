/**
 * One mock attempt's findings, as the result page shows them (2026-12-26):
 * the findings card (buildMockReport) and "How to raise your score"
 * (buildScorePlan). Moved out of the result page so V's mock_detail tool
 * (lib/chat/mockDetail.ts) reads the same way and can never disagree with it.
 *
 * `payload` comes from get_own_performance, the student's own login. Peer rates
 * are the one service-role read: question_item_stats is staff-read by RLS, and
 * the read is scoped to THIS attempt's question ids and says something about a
 * QUESTION, never a person (ENGAGEMENT_SPEC.md C4). The exam's chapter weights
 * are public and cached a day per exam. A failed peer or plan read leaves that
 * part out; a failure building the report throws, for the caller to handle.
 */
import { buildMockReport, type MockReport } from "@/lib/email/mockReport";
import { readPeerAccuracy } from "@/lib/email/mockReportService";
import { loadChapterWeights } from "@/lib/me/startNextServer";
import { buildScorePlan, type ScorePlan } from "@/lib/mocks/scorePlan";
import type { StudentPerformancePayload } from "@/lib/performance/types";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function loadReportAndPlan(
  payload: StudentPerformancePayload,
  attemptId: string,
  mockSlug: string,
  now: Date = new Date()
): Promise<{ report: MockReport | null; plan: ScorePlan | null }> {
  const mine = payload.facts.filter((f) => f.a === attemptId).map((f) => f.q);
  const admin = createSupabaseAdminClient();
  const peer = await readPeerAccuracy(admin, mine).catch(() => new Map());
  const report = buildMockReport(payload, attemptId, peer, now);
  // "How to raise your score" (2026-11-10): the exam's chapter weights, read once a day per exam.
  // Best-effort: a failed read means no plan, and the page shows the findings card as before.
  let plan: ScorePlan | null = null;
  try {
    const { data } = await admin.from("mock_tests").select("exam_id").eq("slug", mockSlug).maybeSingle();
    const weights = data?.exam_id ? await loadChapterWeights(data.exam_id as string) : [];
    plan = buildScorePlan({ payload, attemptId, peer, weights });
  } catch (e) {
    console.error("mock result score plan failed", e);
  }
  return { report, plan };
}
