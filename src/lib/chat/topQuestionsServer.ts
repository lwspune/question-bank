/**
 * top_questions' reads (2026-12-07): a chapter's Top 10 from its subject's
 * published Most Asked plan, the same list as the chapter's Top 10 tab
 * (lib/homework/chapterTop.ts), plus each slot's group label from the plan's
 * review. Anon client: published plans and PUBLIC questions only (RLS).
 *
 * The tool reads the summary (no question text); the card's route
 * (/api/chat/top) reads the whole list. Pure text: lib/chat/topQuestions.ts.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSubjectChapterTop } from "@/lib/homework/query";
import { loadChapterTopPyqs } from "@/lib/homework/chapterTop";
import { groupPanelText } from "@/lib/homework/display";
import type { TopQuestionsSummary, VTopPayload } from "./topQuestions";

export type { VTopPayload };

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

type ChapterRefs = { examId: string; subjectId: string; chapterId: string; chapterName: string; examName: string };

export function isChapterId(v: unknown): v is string {
  return typeof v === "string" && UUID_RE.test(v);
}

async function chapterRefs(client: SupabaseClient, chapterId: string): Promise<ChapterRefs | null> {
  const { data, error } = await client
    .from("chapters")
    .select("id, name, subject_id, subject:subjects(exam_id, exam:exams(name))")
    .eq("id", chapterId)
    .maybeSingle();
  if (error) throw new Error(`v top chapter ${chapterId}: ${error.message}`);
  if (!data) return null;
  const row = data as unknown as {
    id: string;
    name: string;
    subject_id: string;
    subject: { exam_id: string; exam: { name: string } | null } | null;
  };
  if (!row.subject?.exam) return null;
  return { examId: row.subject.exam_id, subjectId: row.subject_id, chapterId: row.id, chapterName: row.name, examName: row.subject.exam.name };
}

async function groupLabels(client: SupabaseClient, planId: string, groups: readonly number[]): Promise<Record<number, string>> {
  if (groups.length === 0) return {};
  const { data, error } = await client.from("homework_plan_groups").select("n, label").eq("plan_id", planId).in("n", [...groups]);
  if (error) throw new Error(`v top labels ${planId}: ${error.message}`);
  const out: Record<number, string> = {};
  for (const r of (data ?? []) as { n: number; label: string | null }[]) if (r.label) out[r.n] = r.label;
  return out;
}

/** For the tool: is there a Top 10, how long, and what is number 1. Null when there is none. */
export async function loadTopSummary(client: SupabaseClient, chapterId: string): Promise<TopQuestionsSummary | null> {
  if (!isChapterId(chapterId)) return null;
  const refs = await chapterRefs(client, chapterId);
  if (!refs) return null;
  const top = await getSubjectChapterTop(client, refs);
  if (!top || top.items.length === 0) return null;
  // Slots are numbered 1..n by `position`; a case study's parts share one, `sub` 1 first.
  const count = new Set(top.items.map((it) => it.position)).size;
  const first = top.items.find((it) => it.position === 1 && it.sub === 1) ?? top.items[0];
  const group = first.group ?? null;
  const labels = group != null ? await groupLabels(client, top.planId, [group]) : {};
  return {
    chapterId,
    chapterName: refs.chapterName,
    examName: refs.examName,
    planTitle: top.planTitle,
    count,
    firstLabel: group != null ? (labels[group] ?? null) : null,
    firstAsked: groupPanelText(first.note)?.title ?? null,
  };
}

/** For the card: the whole list, or null when the chapter has none. */
export async function loadTopPayload(client: SupabaseClient, chapterId: string): Promise<VTopPayload | null> {
  if (!isChapterId(chapterId)) return null;
  const refs = await chapterRefs(client, chapterId);
  if (!refs) return null;
  const top = await loadChapterTopPyqs(client, refs, "v");
  if (!top || top.slots.length === 0) return null;
  const groups = [...new Set(top.slots.flatMap((s) => (s.group != null ? [s.group] : [])))];
  return {
    chapterId,
    chapterName: refs.chapterName,
    examName: refs.examName,
    planSlug: top.planSlug,
    planTitle: top.planTitle,
    slots: top.slots,
    labels: await groupLabels(client, top.planId, groups),
  };
}
