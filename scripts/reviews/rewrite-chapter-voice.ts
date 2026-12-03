/**
 * Rewrite PUBLIC solutions that talk ABOUT the textbook instead of answering
 * (owner, 2026-12-03). The class: page citations "(p13)", "[Note: the chapter
 * does not mention X ...]", whole answers such as "This chapter does not
 * describe the Chipko Movement ... a short note cannot be written from this
 * lesson". The rule is `chapterVoiceHits` (src/lib/questions/methodNotes.ts).
 *
 *   npx tsx scripts/reviews/rewrite-chapter-voice.ts --dump            # rows -> generated-papers/chapter-voice/rows.json
 *   npx tsx scripts/reviews/rewrite-chapter-voice.ts --dump --private  # every visibility (migration 0308 refuses all of them)
 *   npx tsx scripts/reviews/rewrite-chapter-voice.ts --check [batch]   # validate drafts, writes nothing
 *   npx tsx scripts/reviews/rewrite-chapter-voice.ts --apply [batch]   # back up, write DB + repo files, record
 *
 * Drafts are written BY HAND, one file per chapter batch:
 * generated-papers/chapter-voice/drafts/<batch>.txt ("=== <id8>" then the text).
 * A rewrite answers the question in its own voice. It keeps a note on a misprint
 * or on a textbook key that differs (those change what a student does), and
 * drops page numbers and every remark on what the chapter does or does not say.
 *
 * What --apply does, per draft row that passes --check:
 *  1. refuses if the live solution is no longer the one dumped (someone edited it);
 *  2. writes every touched row's live solution to backups/ (gitignored) first;
 *  3. updates `solution` (no content hash takes it: src/lib/upload/hash.ts), and
 *     re-ties an animated solution to the new text in the SAME write
 *     (lib/visuals/retie); a row whose animation cannot be re-tied is refused;
 *  4. records a question_reviews row (solution_audit / solution_rewritten);
 *  5. writes the new text into every *.solutions.json in scripts/ that holds the
 *     row's id, so a lane's apply-solutions run cannot put the old text back.
 * Safe to repeat: a rewritten row no longer matches its dumped solution, so it is
 * reported as already done.
 *
 *   npx tsx scripts/reviews/rewrite-chapter-voice.ts --retie backups/<file>.json [--apply]
 * re-ties the animations of rows an earlier --apply wrote before step 3 re-tied
 * them (the backup holds the old text). Dry run unless --apply.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { chapterVoiceHits, hasMethodNote } from "../../src/lib/questions/methodNotes";
import { normalizeNewlines } from "../../src/lib/text/normalizeNewlines";
import { findLatexImbalance } from "../practice/lib";
import { retieVisual } from "../../src/lib/visuals/retie";
import { solutionFingerprint } from "../../src/lib/visuals/visual";
import type { SolutionVisual } from "../../src/lib/visuals/types";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const WORK = join(process.cwd(), "generated-papers", "chapter-voice");
const ROWS = join(WORK, "rows.json");
const DRAFTS = join(WORK, "drafts");
const RUN_LABEL = "chapter-voice-2026-12";
const PAGE = 1000;
const CHUNK = 200;

/** Postgres-side prefilter (POSIX regex); chapterVoiceHits decides. */
const PREFILTERS = [
  String.raw`\(pp?\.? ?[0-9]+`,
  String.raw`(chapter|lesson|textbook|book)('s)? (does not|doesn't|never|nowhere) (mention|state|name|describe|use|print|give|define|say|explain|cover|list|discuss)`,
  "cannot be written from",
  String.raw`(printed|on) pp?\.? ?[0-9]`,
];

type Row = {
  id: string;
  batch: string;
  exam: string;
  subject: string;
  chapter: string;
  number: string | null;
  format: string;
  text: string;
  context: string | null;
  options: { label: string; text: string; is_correct: boolean }[];
  solution: string;
  contentHash: string;
  hasVisual: boolean;
  translations: number;
  files: string[];
  hits: string[];
};
type Draft = { id: string; solution: string };

const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function client(): SupabaseClient {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });
}

/** Every *.solutions.json under scripts/, by the question ids it holds. */
function solutionFilesById(): Map<string, string[]> {
  const out = new Map<string, string[]>();
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      if (name === "node_modules") continue;
      const p = join(dir, name);
      if (statSync(p).isDirectory()) walk(p);
      else if (name.endsWith(".solutions.json")) {
        let data: unknown;
        try {
          data = JSON.parse(readFileSync(p, "utf8"));
        } catch {
          continue;
        }
        if (!Array.isArray(data)) continue;
        for (const r of data) {
          if (r && typeof r === "object" && typeof (r as { id?: unknown }).id === "string" && "solution" in r) {
            const id = (r as { id: string }).id;
            out.set(id, [...(out.get(id) ?? []), p.replace(process.cwd() + "\\", "").replace(/\\/g, "/")]);
          }
        }
      }
    }
  };
  walk(join(process.cwd(), "scripts"));
  return out;
}

async function names(db: SupabaseClient, table: string, ids: string[]): Promise<Map<string, string>> {
  const out = new Map<string, string>();
  for (let i = 0; i < ids.length; i += CHUNK) {
    const { data, error } = await db.from(table).select("id,name").in("id", ids.slice(i, i + CHUNK));
    if (error) throw new Error(error.message);
    for (const r of data ?? []) out.set(r.id as string, r.name as string);
  }
  return out;
}

/** --private: every visibility (a CHECK needs every row clean), not just PUBLIC. */
async function dump(allVisibilities = false) {
  const db = client();
  const raw = new Map<string, Record<string, unknown>>();
  for (const re of PREFILTERS) {
    for (let from = 0; ; from += PAGE) {
      let q = db
        .from("questions")
        .select("id,question_number,question_format,text,context,solution,content_hash,solution_visual,exam_id,subject_id,chapter_id,options(label,text,is_correct)");
      if (!allVisibilities) q = q.eq("visibility", "PUBLIC");
      const { data, error } = await q
        .filter("solution", "imatch", re)
        .order("id")
        .range(from, from + PAGE - 1);
      if (error) throw new Error(error.message);
      for (const r of data ?? []) raw.set(r.id as string, r);
      if (!data || data.length < PAGE) break;
    }
  }
  const kept = [...raw.values()].filter((r) => chapterVoiceHits(r.solution as string).length > 0);
  const exams = await names(db, "exams", [...new Set(kept.map((r) => r.exam_id as string))]);
  const subjects = await names(db, "subjects", [...new Set(kept.map((r) => r.subject_id as string))]);
  const chapters = await names(db, "chapters", [...new Set(kept.map((r) => r.chapter_id as string))]);
  const trans = new Map<string, number>();
  const ids = kept.map((r) => r.id as string);
  for (let i = 0; i < ids.length; i += CHUNK) {
    const { data, error } = await db.from("question_translations").select("question_id").in("question_id", ids.slice(i, i + CHUNK));
    if (error) throw new Error(error.message);
    for (const t of data ?? []) trans.set(t.question_id as string, (trans.get(t.question_id as string) ?? 0) + 1);
  }
  const files = solutionFilesById();
  const rows: Row[] = kept.map((r) => {
    const exam = exams.get(r.exam_id as string) ?? "?";
    const chapter = chapters.get(r.chapter_id as string) ?? "?";
    return {
      id: r.id as string,
      batch: `${slug(exam)}--${slug(chapter)}`,
      exam,
      subject: subjects.get(r.subject_id as string) ?? "?",
      chapter,
      number: (r.question_number as string | null) ?? null,
      format: r.question_format as string,
      text: r.text as string,
      context: (r.context as string | null) ?? null,
      options: ((r.options as Row["options"]) ?? []).sort((a, b) => a.label.localeCompare(b.label)),
      solution: r.solution as string,
      contentHash: r.content_hash as string,
      hasVisual: r.solution_visual != null,
      translations: trans.get(r.id as string) ?? 0,
      files: files.get(r.id as string) ?? [],
      hits: chapterVoiceHits(r.solution as string),
    };
  });
  rows.sort((a, b) => a.batch.localeCompare(b.batch) || (a.number ?? "").localeCompare(b.number ?? "", undefined, { numeric: true }));
  mkdirSync(DRAFTS, { recursive: true });
  writeFileSync(ROWS, JSON.stringify(rows, null, 2) + "\n");
  const byBatch = new Map<string, number>();
  for (const r of rows) byBatch.set(r.batch, (byBatch.get(r.batch) ?? 0) + 1);
  for (const [b, n] of byBatch) console.log(`${String(n).padStart(3)}  ${b}`);
  console.log(`${rows.length} rows in ${byBatch.size} batches; ${rows.filter((r) => r.hasVisual).length} with an animated solution, ${rows.filter((r) => r.translations).length} with a translation, ${rows.filter((r) => r.files.length === 0).length} in no solutions file`);
}

function readRows(): Map<string, Row> {
  if (!existsSync(ROWS)) throw new Error("run --dump first");
  return new Map((JSON.parse(readFileSync(ROWS, "utf8")) as Row[]).map((r) => [r.id, r]));
}

/** A page citation with the space before it: " (p13)", " (printed p41)", " (p37–38)", " (pp 36–46)". */
const CITE_RE = / ?\((?:printed )?pp?\.? ?\d+(?:\s?[-–,]\s?p?\d+)*\)/g;

/**
 * Edit mode: the old solution with every page citation cut, then each
 * "<<<" fragment (which must occur exactly once) replaced by its ">>>" text.
 * Returns the new text, or an error.
 */
/** "The definition, on printed p140, is short" -> "The definition is short"; "states on printed p141:" -> "states:". */
const PAGE_REF = String.raw`(?:printed )?pp?\.? ?\d+(?:\s?[-–]\s?\d+)?`;
const INLINE_CITES: [RegExp, string][] = [
  [new RegExp(String.raw`, on ${PAGE_REF},`, "g"), ""],
  [new RegExp(String.raw` (?:on|at) ${PAGE_REF}\b`, "g"), ""],
];

function applyEdits(old: string, body: string): { solution: string } | { error: string } {
  let s = old.replace(CITE_RE, "");
  for (const [re, to] of INLINE_CITES) s = s.replace(re, to);
  const ops = body.split(/^<<<\n/m).slice(1);
  for (const op of ops) {
    const [from, to = ""] = op.split(/^>>>\n?/m);
    const a = from.replace(/\n$/, "");
    const b = to.replace(/\n$/, "");
    if (!a) return { error: "an empty <<< fragment" };
    const n = s.split(a).length - 1;
    if (n !== 1) return { error: `fragment found ${n} times: ${a.slice(0, 60)}` };
    s = s.replace(a, () => b);
  }
  return { solution: s.replace(/\n{3,}/g, "\n\n").trim() };
}

/**
 * A draft file is plain text, so LaTeX needs no JSON escaping:
 *   === <id or its first 8 characters>
 *   <the new solution, any number of lines>
 * or, to keep the old text and change parts of it (page citations go by themselves):
 *   === <id8>
 *   <<<
 *   old fragment
 *   >>>
 *   new fragment (empty = delete)
 * A body of just "<<<" with nothing after it would be an error; a body "=cites"
 * means: only cut the page citations.
 */
function readDrafts(only?: string, rows?: Map<string, Row>): { batch: string; drafts: Draft[]; errors: string[] }[] {
  if (!existsSync(DRAFTS)) return [];
  const all = rows ?? readRows();
  const ids = [...all.keys()];
  return readdirSync(DRAFTS)
    .filter((f) => f.endsWith(".txt") && (!only || f.startsWith(only)))
    .map((f) => {
      const text = readFileSync(join(DRAFTS, f), "utf8").replace(/\r\n/g, "\n");
      const errors: string[] = [];
      const drafts = text
        .split(/^=== /m)
        .slice(1)
        .map((part) => {
          const nl = part.indexOf("\n");
          const key = part.slice(0, nl).trim();
          const full = ids.filter((id) => id.startsWith(key));
          const id = full.length === 1 ? full[0] : key;
          const body = part.slice(nl + 1).replace(/\s+$/, "") + "\n";
          const row = all.get(id);
          if (row && (body.startsWith("<<<\n") || body.trim() === "=cites")) {
            const r = applyEdits(row.solution, body.trim() === "=cites" ? "" : body);
            if ("error" in r) {
              errors.push(`${id.slice(0, 8)}: ${r.error}`);
              return { id, solution: "" };
            }
            return { id, solution: r.solution };
          }
          return { id, solution: body.trim() };
        });
      return { batch: f.slice(0, -4), drafts, errors };
    });
}

const KEY_RE = /\boption \(?([A-D])\)?/gi;

/** What is wrong with one rewrite (empty = fine). */
function problems(row: Row | undefined, d: Draft): string[] {
  if (!row) return ["id not in rows.json"];
  const s = d.solution;
  const out: string[] = [];
  if (!s || !s.trim()) out.push("empty");
  const hits = chapterVoiceHits(s);
  if (hits.length) out.push(`chapter voice: ${hits.join(" | ")}`);
  if (hasMethodNote(s)) out.push("method note");
  const latex = findLatexImbalance(s);
  if (latex) out.push(`latex: ${latex}`);
  // Dashes already in the old text are a separate backlog; a rewrite must not add any.
  const dashes = (t: string) => (t.match(/—|\s–\s|\s--\s/g) ?? []).length;
  if (dashes(s) > dashes(row.solution)) out.push("adds a dash");
  if (normalizeNewlines(s) !== s) out.push("literal \\n");
  if (row.format === "mcq") {
    const key = row.options.filter((o) => o.is_correct).map((o) => o.label);
    const said = [...s.matchAll(KEY_RE)].map((m) => m[1].toUpperCase());
    if (said.length && !said.includes(key[0])) out.push(`names option ${said.join(",")}, key ${key.join(",")}`);
    if (!said.length && [...row.solution.matchAll(KEY_RE)].length) out.push(`old solution named the key, new one does not (key ${key.join(",")})`);
  }
  return out;
}

function check(only?: string): { row: Row; draft: Draft }[] {
  const rows = readRows();
  const ok: { row: Row; draft: Draft }[] = [];
  let bad = 0;
  for (const { batch, drafts, errors } of readDrafts(only, rows)) {
    for (const e of errors) console.log(`  ${batch} ${e}`);
    const seen = new Set<string>();
    for (const d of drafts) {
      const row = rows.get(d.id);
      // SHOW=<id8> prints that draft's final text, to read an edited row before applying it.
      if (process.env.SHOW && d.id.startsWith(process.env.SHOW)) console.log(`----- ${d.id}\n${d.solution}\n-----`);
      const p = problems(row, d);
      if (seen.has(d.id)) p.push("twice in the batch");
      seen.add(d.id);
      if (p.length) {
        bad++;
        console.log(`  ${batch} ${d.id.slice(0, 8)}: ${p.join("; ")}`);
      } else ok.push({ row: row!, draft: d });
    }
    const missing = [...rows.values()].filter((r) => r.batch === batch && !seen.has(r.id));
    if (missing.length) console.log(`  ${batch}: ${missing.length} row(s) of this batch have no draft: ${missing.map((r) => r.id.slice(0, 8)).join(" ")}`);
  }
  console.log(`${ok.length} draft(s) pass, ${bad} refused`);
  return ok;
}

function writeSolutionFile(path: string, id: string, solution: string): boolean {
  const abs = join(process.cwd(), path);
  const raw = readFileSync(abs, "utf8");
  const data = JSON.parse(raw) as { id: string; solution: string }[];
  let changed = false;
  for (const r of data) if (r.id === id && r.solution !== solution) {
    r.solution = solution;
    changed = true;
  }
  if (!changed) return false;
  const indent = raw.match(/\n( +)\S/)?.[1].length ?? 2;
  const eol = raw.includes("\r\n") ? "\r\n" : "\n";
  let out = JSON.stringify(data, null, indent);
  if (eol === "\r\n") out = out.replace(/\n/g, "\r\n");
  if (/\r?\n$/.test(raw)) out += eol;
  writeFileSync(abs, out);
  return true;
}

async function apply(only?: string) {
  const passing = check(only);
  if (passing.length === 0) return;
  const db = client();
  const live = new Map<string, string>();
  const visuals = new Map<string, SolutionVisual>();
  const ids = passing.map((p) => p.row.id);
  for (let i = 0; i < ids.length; i += CHUNK) {
    const { data, error } = await db.from("questions").select("id,solution,solution_visual").in("id", ids.slice(i, i + CHUNK));
    if (error) throw new Error(error.message);
    for (const r of data ?? []) {
      live.set(r.id as string, r.solution as string);
      if (r.solution_visual) visuals.set(r.id as string, r.solution_visual as SolutionVisual);
    }
  }
  const retied = new Map<string, SolutionVisual>();
  const todo = passing.filter(({ row, draft }) => {
    const now = live.get(row.id);
    if (now === draft.solution) return false;
    if (now !== row.solution) {
      console.log(`  SKIP ${row.id.slice(0, 8)}: live solution changed since the dump`);
      return false;
    }
    const v = visuals.get(row.id);
    if (v && v.fingerprint === solutionFingerprint(now)) {
      const r = retieVisual(v, now, draft.solution);
      if (!r.ok) {
        console.log(`  SKIP ${row.id.slice(0, 8)}: its animation cannot be re-tied (${r.reason})`);
        return false;
      }
      if (r.kept < 0.75 || r.folded) console.log(`  LOOK ${row.id.slice(0, 8)}: animation re-tied, ${Math.round(r.kept * 100)}% of sentences kept, ${r.folded} step(s) folded`);
      retied.set(row.id, r.visual);
    }
    return true;
  });
  const done = passing.length - todo.length;
  if (todo.length === 0) {
    console.log(`nothing to write (${done} already done or skipped)`);
    return;
  }
  mkdirSync(join(process.cwd(), "backups"), { recursive: true });
  const backup = join(process.cwd(), "backups", `chapter-voice-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(backup, JSON.stringify(todo.map(({ row }) => ({ id: row.id, solution: live.get(row.id) })), null, 2));
  console.log(`backup: ${backup}`);
  let files = 0;
  for (const { row, draft } of todo) {
    const visual = retied.get(row.id);
    const { error } = await db
      .from("questions")
      .update(visual ? { solution: draft.solution, solution_visual: visual } : { solution: draft.solution })
      .eq("id", row.id);
    if (error) throw new Error(`${row.id}: ${error.message}`);
    const { error: rErr } = await db.from("question_reviews").insert({
      question_id: row.id,
      reviewed_content_hash: row.contentHash,
      method: "solution_audit",
      verdict: "solution_rewritten",
      run_label: RUN_LABEL,
      derived_model: "claude-opus-5-5",
      source: "live",
      note: `Solution described the textbook instead of answering (${row.hits.join(" | ").slice(0, 300)}); rewritten as a direct answer, owner's request 2026-12-03. Old text in ${backup.replace(process.cwd() + "\\", "")}.`,
    });
    if (rErr) throw new Error(`${row.id} review: ${rErr.message}`);
    for (const f of row.files) if (writeSolutionFile(f, row.id, draft.solution)) files++;
  }
  console.log(`written: ${todo.length} solution(s), ${files} repo file record(s); ${done} already done or skipped`);
  const stale = todo.filter(({ row }) => row.hasVisual && !retied.has(row.id)).length;
  const tr = todo.filter(({ row }) => row.translations > 0).length;
  if (retied.size) console.log(`  ${retied.size} animation(s) re-tied in the same write`);
  if (stale) console.log(`  ${stale} animation(s) were already out of step with the old text: npm run visuals:coverage`);
  if (tr) console.log(`  ${tr} have a translation: its solution needs the same rewrite`);
}

/** Re-tie the animations of rows written from a backup's old text to their live text. */
async function retieFromBackup(file: string, write: boolean) {
  const old = JSON.parse(readFileSync(file, "utf8")) as { id: string; solution: string }[];
  const db = client();
  let n = 0;
  for (let i = 0; i < old.length; i += CHUNK) {
    const part = old.slice(i, i + CHUNK);
    const { data, error } = await db.from("questions").select("id,solution,solution_visual").in("id", part.map((r) => r.id));
    if (error) throw new Error(error.message);
    for (const r of data ?? []) {
      const v = r.solution_visual as SolutionVisual | null;
      const before = part.find((o) => o.id === r.id)!.solution;
      const after = r.solution as string;
      if (!v || v.fingerprint === solutionFingerprint(after)) continue;
      if (v.fingerprint !== solutionFingerprint(before)) {
        console.log(`  ${String(r.id).slice(0, 8)}: animation out of step with both texts; left as it is`);
        continue;
      }
      const t = retieVisual(v, before, after);
      if (!t.ok) {
        console.log(`  ${String(r.id).slice(0, 8)}: cannot re-tie (${t.reason})`);
        continue;
      }
      console.log(`  ${String(r.id).slice(0, 8)}: re-tied, ${Math.round(t.kept * 100)}% of sentences kept, ${t.folded} step(s) folded`);
      if (write) {
        const { error: uErr } = await db.from("questions").update({ solution_visual: t.visual }).eq("id", r.id).eq("solution", after);
        if (uErr) throw new Error(`${r.id}: ${uErr.message}`);
      }
      n++;
    }
  }
  console.log(`${write ? "re-tied" : "would re-tie"} ${n} animation(s)`);
}

async function main() {
  const args = process.argv.slice(2);
  const retieAt = args.indexOf("--retie");
  if (retieAt >= 0) return retieFromBackup(args[retieAt + 1], args.includes("--apply"));
  const only = args.find((a) => !a.startsWith("--"));
  if (args.includes("--dump")) return dump(args.includes("--private"));
  if (args.includes("--apply")) return apply(only);
  if (args.includes("--check")) return void check(only);
  throw new Error("pass --dump, --check [batch] or --apply [batch]");
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
