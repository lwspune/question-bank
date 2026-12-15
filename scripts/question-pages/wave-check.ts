/**
 * Read a wave's question pages before it is released (QUESTION_PAGES_SPEC.md
 * section 9). For each exam the wave adds, it samples questions from the same
 * pool the pages use (question_page_pool) and flags what would make a page
 * look broken: a formula KaTeX cannot draw, an MCQ without exactly one right
 * option, a numeric question with no answer, a stem that points at a figure it
 * does not carry, a stem that asks about a passage with no passage, and the
 * text defects audit:text knows. Then it prints a few stems and solution
 * openings per exam to read by eye. A flag is a question to look at, never a
 * verdict. Read-only, exits 0.
 *
 *   npm run qpages:wave-check -- --wave=2 [--per-exam=10] [--show=2] [--seed=0.42] [--exam=nda]
 *
 * Reads PUBLIC rows only, so the public anon key is all it needs
 * (NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY, from .env.local or
 * the environment).
 */
import { join } from "node:path";
import { config } from "dotenv";
import katex from "katex";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { entriesForWave, MIN_SOLUTION_CHARS, type PilotEntry } from "../../src/lib/questionPages/pilot";
import { readAllPages } from "../../src/lib/supabase/readAllPages";
import { parseLatex } from "../../src/components/math/parseLatex";
import { displayStem } from "../../src/lib/questionPages/slug";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { referencesFigure, describesFigureInText } from "../lib/figureRefs";
import { hasDroppedSymbol, hasBareDollar, isDashedTable, isFlattenedTable } from "../lib/textProbes";

config({ path: join(process.cwd(), ".env.local") });

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const WAVE = Number(arg("wave") ?? NaN);
const PER_EXAM = Number(arg("per-exam") ?? 10);
const SHOW = Number(arg("show") ?? 2);
const ONLY = arg("exam");
let seed = Math.floor(Number(arg("seed") ?? 0.42) * 233280);
const rand = () => {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
};

type Row = {
  id: string;
  text: string | null;
  context: string | null;
  solution: string | null;
  question_format: string | null;
  numeric_answer: number | null;
  image_url: string | null;
  question_number: string | null;
  pyq_year: number | null;
};
type Opt = { question_id: string; text: string | null; is_correct: boolean | null; image_url: string | null };

const PASSAGE_ASK = /\b(?:the (?:above |given |following )?passage|read the (?:following|passage)|according to the (?:passage|author))\b/i;

function katexBroken(text: string | null): string | null {
  for (const seg of parseLatex(text ?? "")) {
    if (seg.type === "text") continue;
    try {
      katex.renderToString(seg.content, { throwOnError: true, strict: false });
    } catch (e) {
      return `${seg.content.slice(0, 40)} :: ${String((e as Error).message).slice(0, 50)}`;
    }
  }
  return null;
}

/** What a page for this question would show wrongly. Empty = looks fine. */
function flags(r: Row, opts: Opt[]): string[] {
  const out: string[] = [];
  const fields: [string, string | null][] = [["stem", r.text], ["passage", r.context], ["solution", r.solution], ...opts.map((o, i) => [`option ${i + 1}`, o.text] as [string, string | null])];
  for (const [name, v] of fields) {
    const bad = katexBroken(v);
    if (bad) out.push(`MATH in ${name}: ${bad}`);
    if (v && normalizeNewlines(v) !== v) out.push(`LITERAL \\n in ${name}`);
  }
  const fmt = r.question_format ?? "mcq";
  if (fmt === "mcq") {
    const right = opts.filter((o) => o.is_correct).length;
    if (opts.length === 0) out.push("MCQ with no options");
    else if (right !== 1) out.push(`MCQ with ${right} right options`);
  }
  if (fmt === "numeric" && r.numeric_answer === null) out.push("numeric with no answer");
  const hasImage = !!r.image_url || opts.some((o) => o.image_url);
  if (!hasImage && referencesFigure(r.text, r.context) && !describesFigureInText(r.text, r.context)) out.push("FIGURE? the stem points at a figure, none attached");
  if (!r.context && PASSAGE_ASK.test(r.text ?? "")) out.push("PASSAGE? the stem asks about a passage, none attached");
  for (const [name, v] of [["stem", r.text], ["solution", r.solution]] as const) {
    if (!v) continue;
    if (hasDroppedSymbol(v)) out.push(`DROPPED SYMBOL in ${name}`);
    if (hasBareDollar(v)) out.push(`BARE $ in ${name}`);
    if (isDashedTable(v) || isFlattenedTable(v)) out.push(`BROKEN TABLE in ${name}`);
  }
  return out;
}

async function checkExam(db: SupabaseClient, entry: PilotEntry, examId: string, onlyYearsBefore: number | null) {
  const pool = await readAllPages<{ id: string; pyq_year: number | null }>((from, to) =>
    db.rpc("question_page_pool", { p_exam_id: examId, p_year: entry.year, p_min_solution: MIN_SOLUTION_CHARS }).range(from, to)
  );
  // SSC CGL in wave 3: only the years the wave adds (2025 is already live).
  const fresh = onlyYearsBefore === null ? pool : pool.filter((p) => p.pyq_year !== onlyYearsBefore);
  const ids = fresh.map((p) => p.id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  const sample = ids.slice(0, PER_EXAM);
  if (sample.length === 0) {
    console.log(`\n== ${entry.examSlug}: 0 pages (no eligible questions)`);
    return { pages: 0, flagged: 0, sampled: 0 };
  }
  const { data: rows, error } = await db
    .from("questions")
    .select("id, text, context, solution, question_format, numeric_answer, image_url, question_number, pyq_year")
    .in("id", sample);
  if (error) throw new Error(`${entry.examSlug}: ${error.message}`);
  const { data: opts, error: oErr } = await db.from("options").select("question_id, text, is_correct, image_url").in("question_id", sample).order("label");
  if (oErr) throw new Error(`${entry.examSlug} options: ${oErr.message}`);
  const optsOf = (id: string) => ((opts ?? []) as Opt[]).filter((o) => o.question_id === id);

  console.log(`\n== ${entry.examSlug}: ${fresh.length} pages, ${sample.length} sampled`);
  let flagged = 0;
  for (const r of (rows ?? []) as Row[]) {
    const f = flags(r, optsOf(r.id));
    if (f.length === 0) continue;
    flagged++;
    console.log(`  ! ${r.id.slice(0, 8)} ${r.pyq_year ?? ""} Q${r.question_number ?? "?"}: ${f.join(" | ")}`);
  }
  for (const r of ((rows ?? []) as Row[]).slice(0, SHOW)) {
    console.log(`  stem: ${displayStem(r.text ?? "").slice(0, 160)}`);
    console.log(`  sol:  ${displayStem(r.solution ?? "").slice(0, 160)}`);
  }
  return { pages: fresh.length, flagged, sampled: sample.length };
}

async function main() {
  if (!Number.isInteger(WAVE) || WAVE < 1) {
    console.error("Usage: npm run qpages:wave-check -- --wave=<1|2|3> [--per-exam=10] [--show=2] [--exam=<slug>]");
    process.exitCode = 1;
    return;
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are needed");
  const db = createClient(url, key);

  const before = new Map(entriesForWave(WAVE - 1).map((p) => [p.examSlug, p]));
  // What the wave adds: new exams, and new years of an exam already live.
  const added = entriesForWave(WAVE).filter((p) => !before.has(p.examSlug) || before.get(p.examSlug)!.year !== p.year);
  const { data: exams, error } = await db.from("exams").select("id, name");
  if (error) throw new Error(error.message);

  console.log(`Wave ${WAVE}: ${added.length} exams. ${PER_EXAM} sampled each. A flag is a question to look at, not a verdict.`);
  let pages = 0, flagged = 0, sampled = 0;
  for (const entry of added) {
    if (ONLY && entry.examSlug !== ONLY) continue;
    const examId = exams?.find((e) => e.name === entry.examName)?.id as string | undefined;
    if (!examId) {
      console.log(`\n== ${entry.examSlug}: NO exams ROW named ${entry.examName}`);
      continue;
    }
    const prev = before.get(entry.examSlug);
    const r = await checkExam(db, entry, examId, prev?.year ?? null);
    pages += r.pages;
    flagged += r.flagged;
    sampled += r.sampled;
  }
  console.log(`\nWave ${WAVE}: ${pages} pages, ${flagged} of ${sampled} sampled questions flagged.`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exitCode = 1;
});
