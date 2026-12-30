/**
 * The CLAT calculator's content: the published clat-2027 mock's 120 questions,
 * each under its Set O number, as the "what you got wrong" list shows them.
 * Server-only.
 *
 * THE KEY IS NOT READ HERE, unlike Homi Bhabha: a score is marked on the
 * Consortium's final key exactly as published (clat.ts officialKey), while the
 * bank keeps our own answer, with a note, on three questions where that key
 * looks wrong. So each question's `answer` here is the official one too.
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
import { getMockBySlug, loadReviewQuestions } from "@/lib/mocks/query";
import { CLAT_QUESTION_COUNT, CLAT_SITTING, officialKey, type ClatLabel } from "./clat";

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

export type ClatPaperData = { questions: ClatQuestionView[] };

async function readPaper(): Promise<ClatPaperData> {
  const db = createSupabaseAdminClient();
  const mock = await getMockBySlug(db, CLAT_SITTING.mockSlug);
  if (!mock) throw new Error(`mock ${CLAT_SITTING.mockSlug} is not published`);
  const snapshot = mock.questions;
  const ids = snapshot.map((q) => q.questionId);
  const [content, numbers] = await Promise.all([
    loadReviewQuestions(db, snapshot),
    db.from("questions").select("id, question_number").in("id", ids),
  ]);
  if (numbers.error) throw new Error(`question numbers: ${numbers.error.message}`);
  const numberOf = new Map((numbers.data ?? []).map((r) => [r.id as string, Number(r.question_number)]));

  const official = new Map(officialKey().map((k) => [k.number, k.label]));
  const questions: ClatQuestionView[] = [];
  for (const q of snapshot) {
    const n = numberOf.get(q.questionId);
    if (!n || !Number.isInteger(n) || n < 1 || n > CLAT_QUESTION_COUNT) throw new Error(`question ${q.questionId} has no Set O number`);
    const c = content.get(q.questionId);
    if (!c) continue;
    questions.push({
      id: q.questionId,
      number: n,
      text: c.text,
      context: c.context,
      options: c.options.map((o) => ({ label: o.label, text: o.text })),
      answer: official.get(n) ?? null,
      solution: c.solution,
    });
  }
  questions.sort((a, b) => a.number - b.number);
  return { questions };
}

const cachedPaper = unstable_cache(readPaper, ["score-calc", "clat", CLAT_SITTING.mockSlug, "v2"], {
  revalidate: 3600,
});

export function getClatPaper(): Promise<ClatPaperData> {
  return singleFlight(`score-calc:clat:${CLAT_SITTING.mockSlug}`, cachedPaper);
}
