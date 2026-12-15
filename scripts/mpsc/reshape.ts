/**
 * MPSC (Group B & C / State Services Prelims): re-cut one chapter's subtopics into TEACHING
 * subtopics for its /notes pass, from a reviewed plan file (the MPSC twin of
 * scripts/milschool/reshape.ts; read scripts/cds-maths/reshape.ts for why a notes pass re-cuts).
 *
 *   npx tsx scripts/mpsc/reshape.ts scripts/mpsc/notes/plans/<exam>/<slug>.ts            # dry run
 *   npx tsx scripts/mpsc/reshape.ts scripts/mpsc/notes/plans/<exam>/<slug>.ts --apply    # write
 *
 * THREE things move together: the bank, and the lane's transcript files (data/<id>.tNN.json) and
 * merged file (data/<id>.merged.json), the source of record, so a re-merge or re-commit cannot undo
 * the re-cut. A bank row joins its transcript item by source_file (the paper, config ALL_PAPERS)
 * + question_number (`n`). A plan may also MERGE source chapters into the plan's chapter
 * (`absorb`): their rows move to the plan's chapter and the emptied chapter is dropped. And it
 * may RENAME the plan's chapter (`renameTo`), in the bank and in the files; a re-run after the
 * rename resolves the chapter by its new name.
 * Any unresolved row, any prefix matching nothing, and any count that disagrees with the plan's
 * `expected` is a REFUSAL, checked before anything is written.
 */
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { ALL_PAPERS, EXAMS, type ExamKey } from "./config";

const DATA = join(process.cwd(), "scripts", "mpsc", "data");
const dataPath = (id: string, kind: string) => join(DATA, `${id}.${kind}.json`);

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

export type ReshapePlan = {
  /** The exam key in config EXAMS (gbc, ssp). */
  exam: ExamKey;
  subject: string;
  chapter: string;
  /** Other chapters of the same subject whose rows join this one (near-duplicate names). */
  absorb?: string[];
  /** The chapter's new name, written to the bank and the files after the re-cut. */
  renameTo?: string;
  /** Teaching order. */
  order: string[];
  /** Target -> id prefixes. Every bank row of the chapter (and of `absorb`) must be named. */
  byPrefix: Record<string, string[]>;
  /** The reviewed per-target counts (PUBLIC rows). */
  expected: Record<string, number>;
  /** PUBLIC rows in the chapter, `absorb` included. */
  total: number;
};

const APPLY = process.argv.includes("--apply");

function die(msg: string, detail: string[] = []): never {
  console.log(`\nREFUSING: ${msg}`);
  detail.slice(0, 40).forEach((d) => console.log("  " + d));
  if (detail.length > 40) console.log(`  ... and ${detail.length - 40} more`);
  process.exit(1);
}

async function chapterCount(db: SupabaseClient, examName: string, subject: string, chapter: string): Promise<number> {
  const { data, error } = await db.from("chapters").select("id, subjects!inner(name, exams!inner(name))").eq("name", chapter);
  if (error) throw error;
  return (data ?? []).filter((c: any) => c.subjects?.exams?.name === examName && c.subjects?.name === subject).length;
}

async function resolveChapter(db: SupabaseClient, examName: string, subject: string, chapter: string): Promise<{ id: string; subjectId: string }> {
  const { data, error } = await db.from("chapters").select("id, subject_id, subjects!inner(name, exams!inner(name))").eq("name", chapter);
  if (error) throw error;
  const hits = (data ?? []).filter((c: any) => c.subjects?.exams?.name === examName && c.subjects?.name === subject);
  if (hits.length !== 1) die(`expected exactly 1 ${examName} ${subject} "${chapter}" chapter, found ${hits.length}`);
  return { id: (hits[0] as any).id, subjectId: (hits[0] as any).subject_id };
}

type Item = { n: string | number; chapter?: string; subtopic?: string };
type SrcFile = { path: string; text: string; doc: Item[] | { questions: Item[] } };
const itemsOf = (f: SrcFile): Item[] => (Array.isArray(f.doc) ? f.doc : f.doc.questions);
const readSrc = (path: string): SrcFile => {
  const text = readFileSync(path, "utf8");
  return { path, text, doc: JSON.parse(text) };
};

/**
 * Edit one item's field IN PLACE in the file text: the lane's files are hand-formatted (some one
 * item per line), so re-serialising would rewrite every line. The item is found by its `"n"` key
 * (exactly one match in the file), the field is the first one after it and before the next item.
 * The caller re-parses the whole result and compares it with the expected document.
 */
function editField(f: SrcFile, n: number, field: string, from: string, to: string): string | null {
  const nRe = /"n"\s*:\s*"?(\d+)"?\s*[,}]/g;
  const starts = [...f.text.matchAll(nRe)].map((m) => ({ at: m.index!, n: Number(m[1]) }));
  const mine = starts.filter((s) => s.n === n);
  if (mine.length !== 1) return `${mine.length} "n": ${n} keys in ${f.path}`;
  const next = starts.find((s) => s.at > mine[0].at)?.at ?? f.text.length;
  const fRe = new RegExp(`"${field}"\\s*:\\s*("(?:[^"\\\\]|\\\\.)*")`, "g");
  fRe.lastIndex = mine[0].at;
  const m = fRe.exec(f.text);
  if (!m || m.index > next) return `no "${field}" for n=${n} in ${f.path}`;
  if (JSON.parse(m[1]) !== from) return `n=${n} ${field} reads ${m[1]}, expected "${from}" in ${f.path}`;
  const valAt = m.index + m[0].length - m[1].length;
  f.text = f.text.slice(0, valAt) + JSON.stringify(to) + f.text.slice(valAt + m[1].length);
  return null;
}

async function main() {
  const planPath = process.argv[2];
  if (!planPath || planPath.startsWith("--")) die("usage: reshape.ts <plan-module> [--apply]");
  const plan = (await import(pathToFileURL(resolve(planPath)).href)).default as ReshapePlan;
  const { subject, chapter, order, byPrefix, expected, total } = plan;
  const absorb = plan.absorb ?? [];
  const exam = EXAMS[plan.exam];
  if (!exam) die(`unknown exam ${plan.exam}`);
  console.log(`${APPLY ? "=== APPLY ===" : "=== DRY RUN (pass --apply to write) ==="}  ${exam.name} / ${subject} / ${chapter}${absorb.length ? ` (+ ${absorb.join(", ")})` : ""}\n`);

  for (const t of [...Object.keys(byPrefix), ...Object.keys(expected)]) {
    if (!order.includes(t)) die(`target "${t}" is not in the plan's order`);
  }
  const prefixTo = new Map<string, string>();
  for (const [target, ps] of Object.entries(byPrefix)) {
    for (const p of ps) {
      if (prefixTo.has(p)) die(`prefix ${p} assigned twice`);
      prefixTo.set(p, target);
    }
  }

  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const finalName = plan.renameTo ?? chapter;
  const renamed = plan.renameTo !== undefined && plan.renameTo !== chapter;
  // A re-run after the rename finds the chapter under its new name, and has nothing left to absorb.
  const alreadyRenamed = renamed && (await chapterCount(db, exam.name, subject, chapter)) === 0;
  if (renamed && !alreadyRenamed && (await chapterCount(db, exam.name, subject, finalName)) > 0) {
    die(`cannot rename "${chapter}" to "${finalName}": that ${subject} chapter already exists`);
  }
  const main = await resolveChapter(db, exam.name, subject, alreadyRenamed ? finalName : chapter);
  const absorbed: { name: string; id: string }[] = [];
  if (!alreadyRenamed) for (const name of absorb) absorbed.push({ name, id: (await resolveChapter(db, exam.name, subject, name)).id });
  const chapterNames = new Set([chapter, ...absorb, finalName]);

  // Any visibility: a source subtopic is only safe to drop when NOTHING points at it.
  const all: any[] = [];
  for (const c of [main.id, ...absorbed.map((a) => a.id)]) {
    const { data: rows, error } = await db.from("questions").select("id, visibility, source_file, question_number, chapter_id, subtopics(name)").eq("chapter_id", c);
    if (error) throw error;
    all.push(...(rows ?? []));
  }
  const pub = all.filter((r) => r.visibility === "PUBLIC");
  console.log(`chapter rows: ${all.length} (${pub.length} PUBLIC)`);
  if (pub.length !== total) die(`expected ${total} PUBLIC rows, got ${pub.length}`);

  const fileToPaper = new Map(ALL_PAPERS.filter((p) => p.exam === plan.exam).map((p) => [p.sourceFile, p.id]));
  const problems: string[] = [];
  const counts: Record<string, number> = {};
  const usedPrefix = new Set<string>();
  const moves: { id: string; to: string; chapterMove: boolean }[] = [];
  const targetsByPaper = new Map<string, Map<number, string>>();
  for (const r of all) {
    const hits = [...prefixTo.keys()].filter((p) => (r.id as string).startsWith(p));
    if (hits.length !== 1) { problems.push(`${hits.length ? "AMBIGUOUS" : "UNASSIGNED"} ${r.id} (${r.subtopics?.name}, ${r.visibility})`); continue; }
    const to = prefixTo.get(hits[0])!;
    usedPrefix.add(hits[0]);
    if (r.visibility === "PUBLIC") counts[to] = (counts[to] ?? 0) + 1;
    const chapterMove = r.chapter_id !== main.id;
    if (r.subtopics?.name !== to || chapterMove) moves.push({ id: r.id, to, chapterMove });
    const pid = fileToPaper.get(r.source_file);
    const n = Number(String(r.question_number).replace(/^Q/i, ""));
    if (!pid || !Number.isInteger(n)) { problems.push(`NO FILE JOIN ${r.id} (${r.source_file} #${r.question_number})`); continue; }
    if (!targetsByPaper.has(pid)) targetsByPaper.set(pid, new Map());
    targetsByPaper.get(pid)!.set(n, to);
  }
  for (const p of prefixTo.keys()) if (!usedPrefix.has(p)) problems.push(`PREFIX MATCHED NOTHING: ${p}`);
  if (problems.length) die(`${problems.length} row(s) could not be resolved`, problems);

  console.log("\nTARGET TEACHING SUBTOPIC".padEnd(60) + " got   exp");
  let drift = 0;
  for (const name of order) {
    const got = counts[name] ?? 0, exp = expected[name];
    if (got !== exp) drift++;
    console.log(name.padEnd(60) + String(got).padStart(4) + String(exp).padStart(6) + (got !== exp ? "  <-- DRIFT" : ""));
  }
  if (drift) die(`${drift} target count(s) disagree with the reviewed plan`);
  console.log(`rows to move: ${moves.length} (${moves.filter((m) => m.chapterMove).length} from absorbed chapters)`);

  // Resolve every file item BEFORE writing anything: each bank row's item must be found exactly
  // once across the paper's transcript files, and once in its merged file, under this chapter.
  const fileWrites: { path: string; text: string }[] = [];
  const fileProblems: string[] = [];
  let tChanges = 0;
  for (const [pid, targets] of targetsByPaper) {
    const parts: SrcFile[] = [];
    for (let t = 1; t <= 40; t++) {
      const path = dataPath(pid, `t${String(t).padStart(2, "0")}`);
      if (existsSync(path)) parts.push(readSrc(path));
    }
    const mergedPath = dataPath(pid, "merged");
    if (!existsSync(mergedPath)) { fileProblems.push(`${pid}: no merged file`); continue; }
    const merged = readSrc(mergedPath);
    const touched = new Set<SrcFile>();
    for (const [n, to] of targets) {
      const inParts = parts.flatMap((f) => itemsOf(f).filter((q) => Number(q.n) === n).map((q) => ({ f, q })));
      const inMerged = itemsOf(merged).filter((q) => Number(q.n) === n);
      if (inParts.length !== 1 || inMerged.length !== 1) { fileProblems.push(`${pid} Q${n}: ${inParts.length} transcript item(s), ${inMerged.length} merged`); continue; }
      for (const { f, q } of [...inParts, { f: merged, q: inMerged[0] }]) {
        if (!chapterNames.has(q.chapter ?? "")) { fileProblems.push(`${pid} Q${n}: file says chapter "${q.chapter}"`); continue; }
        if (q.chapter !== finalName) {
          const e = editField(f, n, "chapter", q.chapter!, finalName);
          if (e) { fileProblems.push(e); continue; }
          q.chapter = finalName; touched.add(f);
        }
        if (q.subtopic !== to) {
          const e = editField(f, n, "subtopic", q.subtopic ?? "", to);
          if (e) { fileProblems.push(e); continue; }
          q.subtopic = to; touched.add(f); if (f !== merged) tChanges++;
        }
      }
    }
    for (const f of touched) {
      // The in-place edits must give exactly the expected document, nothing more.
      if (JSON.stringify(JSON.parse(f.text)) !== JSON.stringify(f.doc)) { fileProblems.push(`${f.path}: in-place edit does not match the expected document`); continue; }
      fileWrites.push({ path: f.path, text: f.text });
    }
  }
  if (fileProblems.length) die(`${fileProblems.length} file item(s) do not resolve`, fileProblems);

  // ---------- 1. the bank ----------
  const existing = new Map<string, string>();
  {
    const { data: subs, error: se } = await db.from("subtopics").select("id, name").eq("chapter_id", main.id);
    if (se) throw se;
    for (const s of (subs ?? []) as any[]) existing.set(s.name, s.id);
  }
  const toCreate = order.filter((n) => !existing.has(n));
  const retired = [...existing.keys()].filter((n) => !order.includes(n));
  console.log(`\n[1/2] bank: create ${toCreate.length} subtopic(s), reparent ${moves.length} row(s), drop ${retired.length} source(s), drop ${absorbed.length} absorbed chapter(s)${renamed && !alreadyRenamed ? `, rename "${chapter}" to "${finalName}"` : ""}`);
  toCreate.forEach((n) => console.log(`        + ${n}`));
  if (APPLY) {
    // Create BEFORE reparenting: subtopic_id is ON DELETE SET NULL, so dropping first would orphan rows silently.
    for (const name of toCreate) {
      const { data, error: ie } = await db.from("subtopics").insert({ chapter_id: main.id, name, order_index: order.indexOf(name) + 1 }).select("id, name").single();
      if (ie) throw ie;
      existing.set((data as any).name, (data as any).id);
    }
    for (const [i, name] of order.entries()) {
      const { error: oe } = await db.from("subtopics").update({ order_index: i + 1 }).eq("id", existing.get(name)!);
      if (oe) throw oe;
    }
    const byTarget = new Map<string, string[]>();
    for (const m of moves) byTarget.set(m.to, [...(byTarget.get(m.to) ?? []), m.id]);
    for (const [target, ids] of byTarget) {
      for (let i = 0; i < ids.length; i += 150) {
        const { error: ue } = await db.from("questions").update({ subtopic_id: existing.get(target)!, chapter_id: main.id }).in("id", ids.slice(i, i + 150));
        if (ue) throw ue;
      }
    }
    for (const name of retired) {
      const sid = existing.get(name)!;
      const { count, error: ce } = await db.from("questions").select("id", { count: "exact", head: true }).eq("subtopic_id", sid);
      if (ce) throw ce;
      if ((count ?? 0) > 0) die(`source subtopic "${name}" still has ${count} question(s) -- not dropping`);
      const { error: de } = await db.from("subtopics").delete().eq("id", sid);
      if (de) throw de;
    }
    for (const a of absorbed) {
      const { count, error: ce } = await db.from("questions").select("id", { count: "exact", head: true }).eq("chapter_id", a.id);
      if (ce) throw ce;
      if ((count ?? 0) > 0) die(`absorbed chapter "${a.name}" still has ${count} question(s) -- not dropping`);
      const { error: se2 } = await db.from("subtopics").delete().eq("chapter_id", a.id);
      if (se2) throw se2;
      const { error: de } = await db.from("chapters").delete().eq("id", a.id);
      if (de) throw de;
    }
    if (renamed && !alreadyRenamed) {
      const { error: re } = await db.from("chapters").update({ name: finalName }).eq("id", main.id);
      if (re) throw re;
    }
    console.log("        done");
  }

  // ---------- 2. transcript + merged files (resolved and checked above) ----------
  for (const f of fileWrites) if (APPLY) writeFileSync(f.path, f.text, "utf8");
  console.log(`\n[2/2] transcripts: ${tChanges} item(s) re-cut; ${fileWrites.length} file(s) incl. merged${APPLY ? " written" : ""}`);
  console.log(APPLY ? "\nDONE." : "\nDRY RUN COMPLETE. Nothing written.");
}

main().catch((e) => { console.error(e); process.exit(1); });
