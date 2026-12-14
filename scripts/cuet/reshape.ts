/**
 * CUET UG: re-cut one chapter's subtopics into TEACHING subtopics for its /notes pass, from a
 * reviewed plan file (the CUET twin of scripts/mpsc/reshape.ts; scripts/cds-maths/reshape.ts says
 * why a notes pass re-cuts: one page per bank subtopic left most CUET pages with one question).
 *
 *   npx tsx scripts/cuet/reshape.ts scripts/cuet/notes/plans/<subject>/<slug>.ts            # dry run
 *   npx tsx scripts/cuet/reshape.ts scripts/cuet/notes/plans/<subject>/<slug>.ts --apply    # write
 *
 * THREE things move together, so a re-validate, re-seed or re-commit cannot undo the re-cut:
 *   1. the bank (new subtopics created first, rows reparented, emptied ones dropped),
 *   2. each paper's data/<paper>.questions.json row (joined by source_file + question_number = ref),
 *   3. the chapter's subtopic list in taxonomy.ts (validate.ts and seed.ts read it).
 * A row goes to its target by its CURRENT subtopic (`bySubtopic`) unless `byPrefix` names it.
 * Any unresolved row, any name or prefix matching nothing, and any count that disagrees with the
 * plan's `expected` is a REFUSAL, checked before anything is written.
 */
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { EXAM_NAME, SUBJECTS, dataDir } from "./config";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

export type ReshapePlan = {
  /** The DB subject name ("Physics"). */
  subject: string;
  chapter: string;
  /** Teaching order: the chapter's subtopics after the re-cut. */
  order: string[];
  /** Target -> the current subtopic names whose rows it takes (a target may keep its own name). */
  bySubtopic: Record<string, string[]>;
  /** Target -> id prefixes, for a row that leaves its current subtopic's target. */
  byPrefix?: Record<string, string[]>;
  /** The reviewed per-target counts (PUBLIC rows). */
  expected: Record<string, number>;
  /** PUBLIC rows in the chapter. */
  total: number;
};

const APPLY = process.argv.includes("--apply");
const TAXONOMY = join(__dirname, "taxonomy.ts");

function die(msg: string, detail: string[] = []): never {
  console.log(`\nREFUSING: ${msg}`);
  detail.slice(0, 40).forEach((d) => console.log("  " + d));
  if (detail.length > 40) console.log(`  ... and ${detail.length - 40} more`);
  process.exit(1);
}

/** "CUET UG 2026 Physics (NTA master question paper)" -> "2026-physics". */
function paperOfSource(src: string): string | null {
  const m = /^CUET UG (\d{4}) (.+) \(NTA master question paper\)$/.exec(src ?? "");
  if (!m) return null;
  const slug = Object.entries(SUBJECTS).find(([, s]) => (s as { name: string }).name === m[2])?.[0];
  return slug ? `${m[1]}-${slug}` : null;
}

/**
 * Edit one row's "subtopic" IN PLACE in the file text (re-serialising would rewrite every line).
 * The row is found by its `"ref"` key (exactly one in the file); the field is the first
 * "subtopic" after it and before the next row. The caller re-parses and compares the result.
 */
function editSubtopic(file: { path: string; text: string }, ref: string, from: string, to: string): string | null {
  const starts = [...file.text.matchAll(/"ref"\s*:\s*"([^"]*)"/g)].map((m) => ({ at: m.index!, ref: m[1] }));
  const mine = starts.filter((s) => s.ref === ref);
  if (mine.length !== 1) return `${mine.length} "ref": "${ref}" keys in ${file.path}`;
  const next = starts.find((s) => s.at > mine[0].at)?.at ?? file.text.length;
  const re = /"subtopic"\s*:\s*("(?:[^"\\]|\\.)*")/g;
  re.lastIndex = mine[0].at;
  const m = re.exec(file.text);
  if (!m || m.index > next) return `no "subtopic" for ref ${ref} in ${file.path}`;
  if (JSON.parse(m[1]) !== from) return `ref ${ref} subtopic reads ${m[1]}, expected "${from}" in ${file.path}`;
  const at = m.index + m[0].length - m[1].length;
  file.text = file.text.slice(0, at) + JSON.stringify(to) + file.text.slice(at + m[1].length);
  return null;
}

async function main() {
  const planPath = process.argv[2];
  if (!planPath || planPath.startsWith("--")) die("usage: reshape.ts <plan-module> [--apply]");
  const plan = (await import(pathToFileURL(resolve(planPath)).href)).default as ReshapePlan;
  const { subject, chapter, order, bySubtopic, expected, total } = plan;
  const byPrefix = plan.byPrefix ?? {};
  console.log(`${APPLY ? "=== APPLY ===" : "=== DRY RUN (pass --apply to write) ==="}  ${EXAM_NAME} / ${subject} / ${chapter}\n`);

  for (const t of [...Object.keys(bySubtopic), ...Object.keys(byPrefix), ...Object.keys(expected)]) {
    if (!order.includes(t)) die(`target "${t}" is not in the plan's order`);
  }
  for (const t of order) if (!(t in expected)) die(`target "${t}" has no expected count`);
  const subTo = new Map<string, string>();
  for (const [target, olds] of Object.entries(bySubtopic)) {
    for (const o of olds) {
      if (subTo.has(o)) die(`subtopic "${o}" assigned twice`);
      subTo.set(o, target);
    }
  }
  const prefixTo = new Map<string, string>();
  for (const [target, ps] of Object.entries(byPrefix)) {
    for (const p of ps) {
      if (prefixTo.has(p)) die(`prefix ${p} assigned twice`);
      prefixTo.set(p, target);
    }
  }

  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const { data: chs, error: ce } = await db.from("chapters").select("id, subjects!inner(name, exams!inner(name))").eq("name", chapter);
  if (ce) throw ce;
  const hits = (chs ?? []).filter((c: any) => c.subjects?.exams?.name === EXAM_NAME && c.subjects?.name === subject);
  if (hits.length !== 1) die(`expected exactly 1 ${EXAM_NAME} ${subject} "${chapter}" chapter, found ${hits.length}`);
  const chapterId = (hits[0] as any).id as string;

  // Any visibility: a subtopic is only safe to drop when NOTHING points at it.
  const { data: rowsData, error: re } = await db.from("questions").select("id, visibility, source_file, question_number, subtopics(name)").eq("chapter_id", chapterId);
  if (re) throw re;
  const all = (rowsData ?? []) as any[];
  const pub = all.filter((r) => r.visibility === "PUBLIC");
  console.log(`chapter rows: ${all.length} (${pub.length} PUBLIC)`);
  if (pub.length !== total) die(`expected ${total} PUBLIC rows, got ${pub.length}`);

  const problems: string[] = [];
  const counts: Record<string, number> = {};
  const usedPrefix = new Set<string>();
  const usedSub = new Set<string>();
  const moves: { id: string; to: string }[] = [];
  const byPaper = new Map<string, { ref: string; from: string; to: string }[]>();
  for (const r of all) {
    const ph = [...prefixTo.keys()].filter((p) => (r.id as string).startsWith(p));
    if (ph.length > 1) { problems.push(`AMBIGUOUS ${r.id}`); continue; }
    const cur = r.subtopics?.name as string;
    let to: string | undefined;
    if (ph.length === 1) { to = prefixTo.get(ph[0]); usedPrefix.add(ph[0]); }
    else { to = subTo.get(cur); if (to) usedSub.add(cur); }
    if (!to) { problems.push(`UNASSIGNED ${r.id} (${cur}, ${r.visibility})`); continue; }
    if (r.visibility === "PUBLIC") counts[to] = (counts[to] ?? 0) + 1;
    if (cur !== to) moves.push({ id: r.id, to });
    const pid = paperOfSource(r.source_file);
    if (!pid) { problems.push(`NO PAPER for ${r.id} (${r.source_file})`); continue; }
    if (!byPaper.has(pid)) byPaper.set(pid, []);
    byPaper.get(pid)!.push({ ref: String(r.question_number), from: cur, to });
  }
  for (const p of prefixTo.keys()) if (!usedPrefix.has(p)) problems.push(`PREFIX MATCHED NOTHING: ${p}`);
  for (const s of subTo.keys()) if (!usedSub.has(s)) problems.push(`SUBTOPIC NAME MATCHED NO ROW: ${s}`);
  if (problems.length) die(`${problems.length} problem(s)`, problems);

  console.log("\nTARGET TEACHING SUBTOPIC".padEnd(64) + " got   exp");
  let drift = 0;
  for (const name of order) {
    const got = counts[name] ?? 0, exp = expected[name];
    if (got !== exp) drift++;
    console.log(name.padEnd(64) + String(got).padStart(4) + String(exp).padStart(6) + (got !== exp ? "  <-- DRIFT" : ""));
  }
  if (drift) die(`${drift} target count(s) disagree with the reviewed plan`);
  console.log(`rows to move: ${moves.length}`);

  // ---------- resolve every file edit BEFORE writing anything ----------
  const fileWrites: { path: string; text: string }[] = [];
  const fileProblems: string[] = [];
  let rowEdits = 0;
  for (const [pid, items] of byPaper) {
    const path = join(dataDir(), `${pid}.questions.json`);
    if (!existsSync(path)) { fileProblems.push(`${pid}: no questions file`); continue; }
    const file = { path, text: readFileSync(path, "utf8") };
    const doc = JSON.parse(file.text) as { rows: { ref: string; chapter: string; subtopic: string }[] };
    let touched = false;
    for (const it of items) {
      const row = doc.rows.filter((r) => String(r.ref) === it.ref);
      if (row.length !== 1) { fileProblems.push(`${pid} ref ${it.ref}: ${row.length} rows`); continue; }
      if (row[0].chapter !== chapter) { fileProblems.push(`${pid} ref ${it.ref}: file chapter "${row[0].chapter}"`); continue; }
      if (row[0].subtopic !== it.from) { fileProblems.push(`${pid} ref ${it.ref}: file subtopic "${row[0].subtopic}", bank "${it.from}"`); continue; }
      if (it.from === it.to) continue;
      const e = editSubtopic(file, it.ref, it.from, it.to);
      if (e) { fileProblems.push(e); continue; }
      row[0].subtopic = it.to;
      touched = true;
      rowEdits++;
    }
    if (!touched) continue;
    if (JSON.stringify(JSON.parse(file.text)) !== JSON.stringify(doc)) { fileProblems.push(`${path}: in-place edit does not match the expected document`); continue; }
    fileWrites.push(file);
  }
  // taxonomy.ts: the chapter's one line, its subtopics replaced by the teaching order.
  const tax = readFileSync(TAXONOMY, "utf8");
  const lineRe = new RegExp(`^(\\s*\\{ name: ${JSON.stringify(chapter).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}, subtopics: )\\[[^\\]]*\\](.*)$`, "gm");
  const lineHits = [...tax.matchAll(lineRe)];
  if (lineHits.length !== 1) fileProblems.push(`taxonomy.ts: ${lineHits.length} lines for chapter "${chapter}"`);
  const newTax = tax.replace(lineRe, (_m, head, tail) => `${head}${JSON.stringify(order).replace(/","/g, '", "')}${tail}`);
  if (fileProblems.length) die(`${fileProblems.length} file problem(s)`, fileProblems);

  // ---------- 1. the bank ----------
  const existing = new Map<string, string>();
  {
    const { data: subs, error: se } = await db.from("subtopics").select("id, name").eq("chapter_id", chapterId);
    if (se) throw se;
    for (const s of (subs ?? []) as any[]) existing.set(s.name, s.id);
  }
  const toCreate = order.filter((n) => !existing.has(n));
  const retired = [...existing.keys()].filter((n) => !order.includes(n));
  console.log(`\n[1/3] bank: create ${toCreate.length} subtopic(s), reparent ${moves.length} row(s), drop ${retired.length} subtopic(s)`);
  toCreate.forEach((n) => console.log(`        + ${n}`));
  retired.forEach((n) => console.log(`        - ${n}`));
  if (APPLY) {
    // Create BEFORE reparenting: subtopic_id is ON DELETE SET NULL, so dropping first would orphan rows silently.
    for (const name of toCreate) {
      const { data, error: ie } = await db.from("subtopics").insert({ chapter_id: chapterId, name, order_index: order.indexOf(name) + 1 }).select("id, name").single();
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
        const { error: ue } = await db.from("questions").update({ subtopic_id: existing.get(target)! }).in("id", ids.slice(i, i + 150));
        if (ue) throw ue;
      }
    }
    for (const name of retired) {
      const sid = existing.get(name)!;
      const { count, error: cnt } = await db.from("questions").select("id", { count: "exact", head: true }).eq("subtopic_id", sid);
      if (cnt) throw cnt;
      if ((count ?? 0) > 0) die(`subtopic "${name}" still has ${count} question(s) -- not dropping`);
      const { error: de } = await db.from("subtopics").delete().eq("id", sid);
      if (de) throw de;
    }
    console.log("        done");
  }

  // ---------- 2 + 3. paper files and taxonomy (resolved and checked above) ----------
  if (APPLY) for (const f of fileWrites) writeFileSync(f.path, f.text, "utf8");
  console.log(`\n[2/3] paper files: ${rowEdits} row(s) re-cut in ${fileWrites.length} file(s)${APPLY ? " written" : ""}`);
  if (APPLY && newTax !== tax) writeFileSync(TAXONOMY, newTax, "utf8");
  console.log(`[3/3] taxonomy.ts: ${newTax !== tax ? "chapter line replaced" : "unchanged"}${APPLY ? "" : " (not written)"}`);
  console.log(APPLY ? "\nDONE." : "\nDRY RUN COMPLETE. Nothing written.");
}

main().catch((e) => { console.error(e); process.exit(1); });
