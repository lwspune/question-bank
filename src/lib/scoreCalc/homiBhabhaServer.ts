/**
 * The Homi Bhabha calculator's paper: the published hb-9-2026 mock's 100
 * questions in booklet order, with each one's key, grace flag and the content
 * the "what you got wrong" list shows. Server-only.
 *
 * ONE SOURCE OF THE KEY. The mock's snapshot holds the questions in paper
 * order (position N = booklet question N; slot 11 is the 2024 row MSTA asked
 * again word for word) and which are grace; the key is the bank's own
 * is_correct, read by the same loaders the mock grades and reviews with, so a
 * row fixed by scripts/homi-bhabha reaches the calculator within the hour
 * without a deploy. MSTA's two-answer questions (keySlotFor) are the one
 * difference from the mock's own marking.
 *
 * Cached for an hour: after a key-day share, hundreds of students check within
 * minutes, and they share this one read (100 questions, ~150 KB, well under
 * Next's 2 MB cache entry limit).
 */
import "server-only";
import { unstable_cache } from "next/cache";
import { singleFlight } from "@/lib/cache/singleFlight";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { getMockBySlug, loadAnswerKey, loadReviewQuestions } from "@/lib/mocks/query";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { HB_SITTING, keySlotFor, type HbLabel, type KeySlot } from "./homiBhabha";

const LABELS: readonly string[] = ["A", "B", "C", "D"];

/** One question as the wrong-answers list shows it. Public rows only. */
export type HbQuestionView = {
  /** The bank row, for "report this question". */
  id: string;
  number: number;
  text: string;
  context: string | null;
  imageUrl: string | null;
  options: { label: string; text: string; imageUrl: string | null }[];
  answer: HbLabel | null;
  solution: string | null;
  solutionImageUrl: string | null;
};

export type HbPaper = { key: KeySlot[]; questions: HbQuestionView[] };

async function readPaper(): Promise<HbPaper> {
  const db = createSupabaseAdminClient();
  const mock = await getMockBySlug(db, HB_SITTING.mockSlug);
  if (!mock) throw new Error(`mock ${HB_SITTING.mockSlug} is not published`);
  const snapshot = [...mock.questions].sort((a, b) => a.position - b.position);
  const [answerKey, content] = await Promise.all([
    loadAnswerKey(
      db,
      snapshot.map((q) => q.questionId),
    ),
    loadReviewQuestions(db, snapshot),
  ]);

  // Picture paths become full addresses here, once, so the page needs no bucket URL.
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const img = (p: string | null) => (p ? publicImageUrl(base, p) : null);
  const key: KeySlot[] = [];
  const questions: HbQuestionView[] = [];
  for (const q of snapshot) {
    const k = answerKey[q.questionId];
    const label = k?.kind === "mcq" && LABELS.includes(k.label) ? (k.label as HbLabel) : null;
    key.push(keySlotFor(q.position, label, q.grace === true));
    const c = content.get(q.questionId);
    if (!c) continue;
    questions.push({
      id: q.questionId,
      number: q.position,
      text: c.text,
      context: c.context,
      imageUrl: img(c.imageUrl),
      options: c.options.map((o) => ({ label: o.label, text: o.text, imageUrl: img(o.imageUrl) })),
      answer: label,
      solution: c.solution,
      solutionImageUrl: img(c.solutionImageUrl),
    });
  }
  return { key, questions };
}

const cachedPaper = unstable_cache(readPaper, ["score-calc", "homi-bhabha", HB_SITTING.mockSlug, "v2"], {
  revalidate: 3600,
});

export function getHomiBhabhaPaper(): Promise<HbPaper> {
  return singleFlight(`score-calc:homi-bhabha:${HB_SITTING.mockSlug}`, cachedPaper);
}
