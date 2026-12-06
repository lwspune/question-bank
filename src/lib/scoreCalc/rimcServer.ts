/**
 * The RIMC calculator's paper, read from the bank. Server-only.
 *
 * GK: the 75 PUBLIC rows of the December 2026 GK paper in booklet order
 * (question_number = the code D number), the key from each row's is_correct via
 * the mock loaders, and grace from src/lib/mocks/flawed.json, the one grace list
 * every mock reads (Q49: two right options). So a key fix in the bank reaches
 * the calculator within the hour, without a deploy.
 *
 * Maths and English: the rows and our final answers come from the generated
 * file (rimcWritten.generated.ts); here only each row's question and worked
 * solution, for the rows a student marks Partly or Wrong.
 *
 * Cached for an hour and shared by every check (159 rows, well under Next's
 * 2 MB cache entry limit).
 */
import "server-only";
import { unstable_cache } from "next/cache";
import { singleFlight } from "@/lib/cache/singleFlight";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { loadAnswerKey, loadReviewQuestions, type MockSnapshotQuestion } from "@/lib/mocks/query";
import { FLAWED_QUESTIONS } from "@/lib/mocks/flawed";
import { publicImageUrl } from "@/lib/storage/imageUrl";
import { RIMC_PAPERS, RIMC_SITTING, type GkLabel, type RimcGkSlot, type RimcPaperDef } from "./rimc";
import { RIMC_2026_DEC_ENGLISH, RIMC_2026_DEC_MATHS } from "./rimcWritten.generated";

export const RIMC_EXAM_ID = "37ffb745-d817-4b47-b1a2-57ae2a3a0536";
const GK_SOURCE = "RIMC_December_2026_General_Knowledge.pdf";
const LABELS: readonly string[] = ["A", "B", "C", "D"];

/** One GK question as the review list shows it. */
export type RimcGkView = {
  id: string;
  number: number;
  text: string;
  context: string | null;
  imageUrl: string | null;
  options: { label: string; text: string; imageUrl: string | null }[];
  answer: GkLabel | null;
  solution: string | null;
};

/** One written row's question and worked solution. */
export type RimcWrittenView = { id: string; text: string; context: string | null; imageUrl: string | null; solution: string | null };

export type RimcServerPaper = RimcPaperDef & { gkViews: RimcGkView[]; writtenViews: Record<string, RimcWrittenView> };

async function readPaper(): Promise<RimcServerPaper> {
  const db = createSupabaseAdminClient();
  const { data, error } = await db
    .from("questions")
    .select("id, question_number")
    .eq("exam_id", RIMC_EXAM_ID)
    .eq("source_file", GK_SOURCE)
    .eq("visibility", "PUBLIC");
  if (error) throw new Error(`rimc gk rows: ${error.message}`);
  const rows = (data ?? []).map((r) => ({ id: r.id as string, number: Number(r.question_number) }));
  if (rows.length !== RIMC_PAPERS.gk.questions || rows.some((r) => !Number.isInteger(r.number))) {
    throw new Error(`rimc gk: expected ${RIMC_PAPERS.gk.questions} numbered PUBLIC rows, got ${rows.length}`);
  }
  rows.sort((a, b) => a.number - b.number);
  const grace = new Set(FLAWED_QUESTIONS.map((f) => f.id));
  const snapshot: MockSnapshotQuestion[] = rows.map((r) => ({ position: r.number, questionId: r.id, sectionKey: "gk", marks: 1, negMarks: 0 }));

  const writtenIds = [...RIMC_2026_DEC_MATHS, ...RIMC_2026_DEC_ENGLISH].map((r) => r.questionId);
  const writtenSnapshot: MockSnapshotQuestion[] = writtenIds.map((id, i) => ({ position: i + 1, questionId: id, sectionKey: "w", marks: 1, negMarks: 0 }));
  const [answerKey, content, writtenContent] = await Promise.all([
    loadAnswerKey(db, rows.map((r) => r.id)),
    loadReviewQuestions(db, snapshot),
    loadReviewQuestions(db, writtenSnapshot),
  ]);

  const base = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  const img = (p: string | null) => (p ? publicImageUrl(base, p) : null);
  const gkKey: RimcGkSlot[] = [];
  const gkViews: RimcGkView[] = [];
  for (const r of rows) {
    const k = answerKey[r.id];
    const label = k?.kind === "mcq" && LABELS.includes(k.label) ? (k.label as GkLabel) : null;
    gkKey.push({ number: r.number, label, grace: grace.has(r.id) });
    const c = content.get(r.id);
    if (!c) continue;
    gkViews.push({
      id: r.id,
      number: r.number,
      text: c.text,
      context: c.context,
      imageUrl: img(c.imageUrl),
      options: c.options.map((o) => ({ label: o.label, text: o.text, imageUrl: img(o.imageUrl) })),
      answer: label,
      solution: c.solution,
    });
  }
  const writtenViews: Record<string, RimcWrittenView> = {};
  for (const id of writtenIds) {
    const c = writtenContent.get(id);
    if (c) writtenViews[id] = { id, text: c.text, context: c.context, imageUrl: img(c.imageUrl), solution: c.solution };
  }
  return { gkKey, maths: RIMC_2026_DEC_MATHS, english: RIMC_2026_DEC_ENGLISH, gkViews, writtenViews };
}

const cachedPaper = unstable_cache(readPaper, ["score-calc", "rimc", RIMC_SITTING.sitting, "v1"], { revalidate: 3600 });

export function getRimcPaper(): Promise<RimcServerPaper> {
  return singleFlight(`score-calc:rimc:${RIMC_SITTING.sitting}`, cachedPaper);
}
