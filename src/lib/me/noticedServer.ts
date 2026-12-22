/**
 * "What V noticed about you": the reads behind the card (lib/me/noticed.ts is
 * the pure core). Run with the student's own login, so RLS and auth.uid() keep
 * each student to their own rows: public.v_my_slips (0367) for the slips, and
 * the drill's question refs for the fixed mistakes.
 *
 * The drill events come in from the caller (/me already loads them for the
 * pulse), so the card costs at most two small reads: the slips, and the refs
 * of the questions fixed in the last 14 days (only when there are 2 or more).
 *
 * Spec: tests/me-noticed.integration.test.ts.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import type { DrillEvent } from "@/lib/drill/select";
import { loadQuestionRefs } from "@/lib/drill/query";
import { NOTICED_MIN_FIXES, buildNoticed, recentFixes, type NoticedFix, type NoticedLine, type NoticedSlipRow } from "./noticed";

type SlipRpcRow = {
  subtopic_id: string;
  subtopic_name: string;
  chapter_id: string | null;
  chapter_name: string | null;
  subject_name: string | null;
  exam_name: string | null;
  question_id: string;
  question_text: string | null;
  slip: string;
  working: string | null;
  created_at: string;
  fixed_at: string | null;
};

/** The signed-in student's slips of the last 37 days, newest first (public.v_my_slips). */
export async function readMySlips(client: SupabaseClient): Promise<NoticedSlipRow[]> {
  const { data, error } = await client.rpc("v_my_slips");
  if (error) throw new Error(`noticed: slips read failed: ${error.message}`);
  return ((data ?? []) as SlipRpcRow[]).map((r) => ({
    subtopicId: r.subtopic_id,
    subtopic: r.subtopic_name,
    chapterId: r.chapter_id,
    chapter: r.chapter_name,
    subject: r.subject_name,
    exam: r.exam_name,
    questionId: r.question_id,
    questionText: r.question_text,
    slip: r.slip,
    working: r.working,
    savedAt: new Date(r.created_at).toISOString(),
    fixedAt: r.fixed_at ? new Date(r.fixed_at).toISOString() : null,
  }));
}

/** The past mistakes fixed in the window, with their chapters (PUBLIC questions only, as the drill reads them). */
export async function loadRecentFixes(client: SupabaseClient, events: readonly DrillEvent[], now: Date): Promise<NoticedFix[]> {
  const fixes = recentFixes(events, now);
  // Fewer than the minimum can never make a line, whatever their chapters: no read.
  if (fixes.length < NOTICED_MIN_FIXES) return [];
  const refs = await loadQuestionRefs(client, fixes.map((f) => f.questionId));
  const out: NoticedFix[] = [];
  for (const f of fixes) {
    const r = refs.get(f.questionId);
    if (!r || !r.chapter) continue;
    out.push({ questionId: f.questionId, at: f.at, chapterId: r.chapterId ?? null, chapter: r.chapter, subtopic: r.subtopic, subject: r.subject, exam: r.exam });
  }
  return out;
}

/** The card's lines for the signed-in student. */
export async function loadNoticed(
  client: SupabaseClient,
  input: { events: readonly DrillEvent[]; focusExam: string | null; now: Date }
): Promise<NoticedLine[]> {
  const [slips, fixes] = await Promise.all([readMySlips(client), loadRecentFixes(client, input.events, input.now)]);
  return buildNoticed({ slips, fixes, now: input.now, focusExam: input.focusExam });
}
