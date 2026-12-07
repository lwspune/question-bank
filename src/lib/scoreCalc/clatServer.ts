/**
 * The CLAT calculator's paper: the published clat-2027 mock's 120 questions,
 * each under its Set O number, with its key, grace flag and the content the
 * "what you got wrong" list shows. Server-only.
 *
 * ONE SOURCE OF THE KEY, as for Homi Bhabha: the bank's own is_correct, read by
 * the loaders the mock grades and reviews with, and grace from the mock's
 * snapshot. So when the Consortium's key is applied to the rows in place, the
 * calculator follows within the hour without a deploy.
 *
 * Unlike Homi Bhabha, the mock's positions are NOT booklet numbers (a CLAT
 * mock runs in the blueprint's section order), so each question's Set O number
 * is read from the row's own question_number, and a row without one is an
 * error rather than a guess.
 *
 * Cached for an hour: after a share, many students check within minutes, and
 * they share this one read (120 text questions with their passages).
 */
import "server-only";
import { unstable_cache } from "next/cache";
import { singleFlight } from "@/lib/cache/singleFlight";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getMockBySlug, loadAnswerKey, loadReviewQuestions } from "@/lib/mocks/query";
import { CLAT_QUESTION_COUNT, CLAT_SITTING, type ClatLabel, type KeySlot } from "./clat";

const LABELS: readonly string[] = ["A", "B", "C", "D"];

/** One question as the wrong-answers list shows it, under its Set O number. Public rows only. */
export type ClatQuestionView = {
  /** The bank row, for "report this question". */
  id: string;
  number: number;
  text: string;
  context: string | null;
  options: { label: string; text: string }[];
  answer: ClatLabel | null;
  solution: string | null;
};

export type ClatPaperData = { key: KeySlot[]; questions: ClatQuestionView[] };

async function readPaper(): Promise<ClatPaperData> {
  const db = createSupabaseAdminClient();
  const mock = await getMockBySlug(db, CLAT_SITTING.mockSlug);
  if (!mock) throw new Error(`mock ${CLAT_SITTING.mockSlug} is not published`);
  const snapshot = mock.questions;
  const ids = snapshot.map((q) => q.questionId);
  const [answerKey, content, numbers] = await Promise.all([
    loadAnswerKey(db, ids),
    loadReviewQuestions(db, snapshot),
    db.from("questions").select("id, question_number").in("id", ids),
  ]);
  if (numbers.error) throw new Error(`question numbers: ${numbers.error.message}`);
  const numberOf = new Map((numbers.data ?? []).map((r) => [r.id as string, Number(r.question_number)]));

  const key: KeySlot[] = [];
  const questions: ClatQuestionView[] = [];
  for (const q of snapshot) {
    const n = numberOf.get(q.questionId);
    if (!n || !Number.isInteger(n) || n < 1 || n > CLAT_QUESTION_COUNT) throw new Error(`question ${q.questionId} has no Set O number`);
    const k = answerKey[q.questionId];
    const label = k?.kind === "mcq" && LABELS.includes(k.label) ? (k.label as ClatLabel) : null;
    key.push({ number: n, label, grace: q.grace === true });
    const c = content.get(q.questionId);
    if (!c) continue;
    questions.push({
      id: q.questionId,
      number: n,
      text: c.text,
      context: c.context,
      options: c.options.map((o) => ({ label: o.label, text: o.text })),
      answer: label,
      solution: c.solution,
    });
  }
  key.sort((a, b) => a.number - b.number);
  questions.sort((a, b) => a.number - b.number);
  return { key, questions };
}

const cachedPaper = unstable_cache(readPaper, ["score-calc", "clat", CLAT_SITTING.mockSlug, "v1"], {
  revalidate: 3600,
});

export function getClatPaper(): Promise<ClatPaperData> {
  return singleFlight(`score-calc:clat:${CLAT_SITTING.mockSlug}`, cachedPaper);
}
