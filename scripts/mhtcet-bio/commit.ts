/**
 * Commit one MHT-CET PCB shift's 100 Biology questions to the bank, PRIVATE.
 *
 *   npx tsx scripts/mhtcet-bio/commit.ts <shift id>            # dry run: the plan, the issues, the key check
 *   npx tsx --env-file=.env.local ../<worktree>/scripts/mhtcet-bio/commit.ts <shift id> --apply
 *
 * Reads data/<id>.draft.json (extract.py), data/<id>.txt (authored: classification, answer,
 * solution, text fixes) and data/<id>.pdfkey.json (the PDF's third-party key, a cross-check).
 * Refuses on any issue planBioShift raises. Our answer stands where the PDF key differs; each
 * such question is listed for a person to read. A held question (a figure we cannot redraw) is
 * not committed. Creates the MHT-CET "Biology" subject on the first --apply.
 *
 * Figures: data/figures/<id>/ (figures.py, then redraw.py). One picture is the stem's figure, four
 * are options A-D (author each such option as `>A: [figure]`), five are the stem and then A-D.
 * Every picture passes the bank's watermark gate before anything is written.
 *
 * Re-runnable: an unchanged row is skipped by the upsert, then solution + difficulty are
 * re-synced. Refuses once any row of the shift is PUBLIC.
 */
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { commitStaged } from "../../src/lib/upload/commit";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { uploadImage } from "../../src/lib/storage/images";
import { checkFigureFile, figureWatermarkIssue } from "../lib/figures/watermark";
import { parseCommitRows, type CommitRow } from "../ssc-cgl/rows";
import { CREATED_BY, DATA, EXAM_NAME, ORG_ID, SUBJECT } from "./config";
import { bioSitting, parseAuthored, planBioShift, type Draft } from "./lib";

async function main() {
  const id = process.argv[2];
  if (!id) throw new Error("usage: commit.ts <shift id> [--apply]");
  const apply = process.argv.includes("--apply");
  const sitting = bioSitting(id);
  const drafts: Draft[] = JSON.parse(readFileSync(join(DATA, `${id}.draft.json`), "utf8"));
  const authored = parseAuthored(readFileSync(join(DATA, `${id}.txt`), "utf8"));
  const pdfKey: Record<string, string | null> = JSON.parse(readFileSync(join(DATA, `${id}.pdfkey.json`), "utf8"));
  const plan = planBioShift(drafts, authored, pdfKey, { complete: true });
  const issues = [...plan.issues];
  for (const r of plan.rows) if (hasMethodNote(r.solution)) issues.push(`Q${r.n}: solution holds a method note (0280)`);

  // Each figure question's pictures: q007.png alone, or q007-1.png ... q007-5.png in reading order.
  const figDir = join(DATA, "figures", id);
  const pics = (n: number): string[] => {
    if (!existsSync(figDir)) return [];
    const one = `q${String(n).padStart(3, "0")}`;
    return readdirSync(figDir)
      .filter((f) => f === `${one}.png` || new RegExp(`^${one}-\\d\\.png$`).test(f))
      .sort()
      .map((f) => join(figDir, f));
  };
  const figuresFor = new Map<number, CommitRow["figures"]>();
  for (const r of plan.rows) {
    const d = drafts.find((x) => x.n === r.n)!;
    if (!d.figure) continue;
    const files = pics(r.n);
    if (files.length === 1) figuresFor.set(r.n, { stem: files[0], options: null });
    else if (files.length === 4) figuresFor.set(r.n, { stem: null, options: files });
    else if (files.length === 5) figuresFor.set(r.n, { stem: files[0], options: files.slice(1) });
    else issues.push(`Q${r.n}: has a figure but ${files.length} picture(s) in ${figDir} (run figures.py ${id}; or hold it)`);
    for (const f of files) {
      const wm = figureWatermarkIssue(`Q${r.n} ${f}`, await checkFigureFile(f));
      if (wm) issues.push(wm);
    }
  }

  const rows: CommitRow[] = plan.rows.map((r) => ({
    sourceRow: r.n,
    questionNumber: String(r.n),
    subject: SUBJECT,
    chapter: r.chapter,
    subtopic: r.subtopic,
    question: r.text,
    optionA: r.options[0].text,
    optionB: r.options[1].text,
    optionC: r.options[2].text,
    optionD: r.options[3].text,
    answer: r.answer,
    difficulty: r.difficulty,
    solution: r.solution,
    flawed: false,
    figures: figuresFor.get(r.n) ?? { stem: null, options: null },
  }));
  const { parsed, errs } = parseCommitRows(rows);
  issues.push(...errs);
  if (new Set(parsed.map((p) => p.contentHash)).size !== parsed.length) issues.push("two rows share a content_hash");

  console.log(`${sitting.sourceFile} (${sitting.pyqNote}): ${plan.rows.length} to commit, ${plan.held.length} held`);
  for (const h of plan.held) console.log(`  held Q${h.n}: ${h.reason}`);
  const levels = ["EASY", "MODERATE", "HARD"].map((l) => `${l.toLowerCase()} ${plan.rows.filter((r) => r.difficulty === l).length}`);
  console.log(`  ${levels.join(" | ")} | with a figure ${figuresFor.size}`);
  console.log(`  our answer differs from the PDF key: ${plan.differs.map((d) => `Q${d.n} (ours ${d.ours}, PDF ${d.pdf ?? "none"})`).join(", ") || "none"}`);
  if (issues.length) {
    console.error(`REFUSING: ${issues.length} issue(s):\n  ${issues.join("\n  ")}`);
    process.exit(1);
  }
  if (!apply) return console.log("\nDRY RUN: pass --apply to write.");

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) throw new Error("set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in the environment");
  const client = createClient(url, service, { auth: { persistSession: false } });
  const { data: exam } = await client.from("exams").select("id").eq("name", EXAM_NAME).single();
  if (!exam) throw new Error(`exam ${EXAM_NAME} missing`);
  const examId = exam.id as string;
  const { data: subj } = await client.from("subjects").select("id").eq("exam_id", examId).eq("name", SUBJECT).maybeSingle();
  if (!subj) {
    const { error } = await client.from("subjects").insert({ exam_id: examId, name: SUBJECT });
    if (error) throw new Error(`subject insert failed: ${error.message}`);
    console.log(`created subject ${EXAM_NAME} / ${SUBJECT}`);
  }
  const { count: live } = await client
    .from("questions")
    .select("id", { count: "exact", head: true })
    .eq("exam_id", examId)
    .eq("source_file", sitting.sourceFile)
    .eq("visibility", "PUBLIC");
  if ((live ?? 0) > 0) throw new Error(`${live} row(s) of ${sitting.sourceFile} are PUBLIC; refusing to re-commit a live shift`);

  const res = await commitStaged(client, {
    orgId: ORG_ID,
    examId,
    filename: sitting.sourceFile,
    createdBy: CREATED_BY,
    rows: parsed,
    pyqYear: sitting.year,
    pyqMonth: sitting.month,
    pyqNote: sitting.pyqNote,
    visibility: "PRIVATE",
    questionKind: "pyq",
  });
  console.log(`inserted ${res.inserted} | skipped ${res.skipped} | failed ${res.failed}`);
  for (const e of res.errors) console.log(`  row ${e.sourceRow}: ${e.message}`);
  if (res.failed) process.exit(1);

  // Re-sync solution + difficulty onto this shift's rows (a solution fix is a re-run).
  const { data, error } = await client.from("questions").select("id, content_hash").eq("exam_id", examId).eq("source_file", sitting.sourceFile);
  if (error) throw new Error(`row lookup failed: ${error.message}`);
  const byHash = new Map((data ?? []).map((q) => [q.content_hash as string, q.id as string]));
  let synced = 0;
  for (const p of parsed) {
    const qid = byHash.get(p.contentHash);
    if (!qid) {
      console.log(`  Q${p.sourceRow}: deduped into a row of another shift; left as it is`);
      continue;
    }
    const { error: uErr } = await client.from("questions").update({ solution: p.solution, difficulty: p.difficulty }).eq("id", qid);
    if (uErr) throw new Error(`Q${p.sourceRow}: sync failed: ${uErr.message}`);
    synced++;
  }
  console.log(`synced ${synced} row(s); ${(data ?? []).length} row(s) under "${sitting.sourceFile}"`);
  await attachFigures(client, examId, sitting.sourceFile, rows);
}

/** Upload each figure row's pictures onto the row this shift inserted (a row already carrying one is left). */
async function attachFigures(client: SupabaseClient<any, any, any>, examId: string, sourceFile: string, rows: CommitRow[]) {
  const withFigures = rows.filter((r) => r.figures.stem || r.figures.options);
  if (!withFigures.length) return;
  const { data, error } = await client
    .from("questions")
    .select("id, question_number, image_url, options(id, label, image_url)")
    .eq("exam_id", examId)
    .eq("source_file", sourceFile);
  if (error) throw new Error(`figure lookup failed: ${error.message}`);
  const byNumber = new Map((data ?? []).map((q) => [String(q.question_number), q]));
  const put = async (file: string) => uploadImage(client, ORG_ID, readFileSync(file), "image/png");
  let uploaded = 0;
  for (const r of withFigures) {
    const q = byNumber.get(String(r.questionNumber));
    if (!q) continue;
    if (r.figures.stem && !q.image_url) {
      const { error: e } = await client.from("questions").update({ image_url: await put(r.figures.stem) }).eq("id", q.id);
      if (e) throw new Error(`Q${r.questionNumber} image_url: ${e.message}`);
      uploaded++;
    }
    for (const [i, file] of (r.figures.options ?? []).entries()) {
      const label = "ABCD"[i];
      const opt = (q.options as { id: string; label: string; image_url: string | null }[]).find((o) => o.label === label);
      if (!opt) throw new Error(`Q${r.questionNumber} has no option ${label}`);
      if (opt.image_url) continue;
      const { error: e } = await client.from("options").update({ image_url: await put(file) }).eq("id", opt.id);
      if (e) throw new Error(`Q${r.questionNumber} option ${label} image_url: ${e.message}`);
      uploaded++;
    }
  }
  console.log(`figures: ${uploaded} picture(s) uploaded for ${withFigures.length} figure row(s)`);
}

main().catch((e) => {
  console.error(e.message ?? e);
  process.exit(1);
});
