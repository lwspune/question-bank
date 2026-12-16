/**
 * Cut the UP Board "no key" method note from every solution (owner OK, 2026-12-16).
 *
 *   npx tsx scripts/up-board/cut-no-key-note.ts            # dry run: counts, samples, refusals
 *   npx tsx scripts/up-board/cut-no-key-note.ts --apply    # backup, record, cut
 *
 * Run from the MAIN checkout (it reads .env.local from the working folder).
 *
 * The lane ended every solution, in both languages, with an italic line saying
 * UP Board publishes no key. That is a method note (owner rule 2026-11-22): it
 * says how the answer was got and nothing a student can act on. The splitter is
 * src/lib/questions/methodNotes.ts (ITALIC_NOTE_OPENINGS); migration 0358 then
 * refuses the line for good.
 *
 * What --apply does, in order:
 *  1. writes every touched row's current solution (questions and translations)
 *     to backups/ (gitignored), so the run can be put back;
 *  2. records the fact in question_reviews (no student page reads it), where no
 *     review stands yet, the same record scripts/reviews/move-method-notes.ts left;
 *  3. writes each solution with the line cut, then the lane's source files
 *     (data/*.questions.json), so a re-commit cannot bring it back.
 * Every step is safe to repeat: a cut solution no longer matches.
 *
 * SAFE ON HASHES: no content hash takes `solution` (src/lib/upload/hash.ts).
 */
import { join } from "node:path";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { ITALIC_NOTE_OPENINGS, splitMethodNotes } from "../../src/lib/questions/methodNotes";
import { recordReviews } from "../../src/lib/reviews/service";
import type { ReviewInput } from "../../src/lib/reviews/record";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const APPLY = process.argv.includes("--apply");
const RUN_LABEL = "method-notes:up-board-no-key-2026-12-16";
/** The line is ~70 characters; a cut past this has matched something else. */
const MAX_CUT = 120;
const DATA_DIR = join(__dirname, "data");

type Cut = { before: string; after: string; note: string };

/** One solution's cut, or a refusal reason. */
function cut(solution: string): Cut | string {
  const { solution: after, notes } = splitMethodNotes(solution);
  if (notes.length !== 1) return `${notes.length} notes`;
  if (!ITALIC_NOTE_OPENINGS.some((o) => notes[0].startsWith(o))) return "not the italic note";
  if (after === null) return "the solution is only the note";
  if (solution.length - after.length > MAX_CUT) return `cut ${solution.length - after.length} chars`;
  return { before: solution, after, note: notes[0] };
}

async function readAll<T>(build: (from: number) => PromiseLike<{ data: unknown; error: { message: string } | null }>): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await build(from);
    if (error) throw new Error(error.message);
    const page = (data ?? []) as T[];
    out.push(...page);
    if (page.length < 1000) break;
  }
  return out;
}

async function main() {
  const client = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  // Read whole before writing, so paging is never disturbed by the rows this run changes.
  const qRows = await readAll<{ id: string; solution: string; content_hash: string }>((from) =>
    client
      .from("questions")
      .select("id, solution, content_hash")
      .like("solution", `%*${ITALIC_NOTE_OPENINGS[0]}%`)
      .order("id")
      .range(from, from + 999)
  );
  const tRows = await readAll<{ question_id: string; lang: string; solution: string }>((from) =>
    client
      .from("question_translations")
      .select("question_id, lang, solution")
      .like("solution", `%*${ITALIC_NOTE_OPENINGS[1]}%`)
      .order("question_id")
      .order("lang")
      .range(from, from + 999)
  );

  const refused: string[] = [];
  const qPlan: { id: string; hash: string; c: Cut }[] = [];
  for (const r of qRows) {
    const c = cut(r.solution);
    if (typeof c === "string") refused.push(`question ${r.id}: ${c}`);
    else qPlan.push({ id: r.id, hash: r.content_hash, c });
  }
  const tPlan: { id: string; lang: string; c: Cut }[] = [];
  for (const r of tRows) {
    const c = cut(r.solution);
    if (typeof c === "string") refused.push(`translation ${r.question_id}/${r.lang}: ${c}`);
    else tPlan.push({ id: r.question_id, lang: r.lang, c });
  }

  // The source files: every "solution" string anywhere in a paper file.
  const files: { path: string; text: string; cuts: number }[] = [];
  for (const name of readdirSync(DATA_DIR).filter((f) => f.endsWith(".questions.json")).sort()) {
    const path = join(DATA_DIR, name);
    const raw = readFileSync(path, "utf8");
    const parsed = JSON.parse(raw);
    // Rewrite only a file whose layout JSON.stringify reproduces, so the diff is the cut alone.
    if (JSON.stringify(parsed, null, 2) !== raw.replace(/\r\n/g, "\n").replace(/\n$/, "")) {
      if (raw.includes(ITALIC_NOTE_OPENINGS[0]) || raw.includes(ITALIC_NOTE_OPENINGS[1])) refused.push(`${name}: layout would change`);
      continue;
    }
    let cuts = 0;
    const walk = (v: unknown): void => {
      if (Array.isArray(v)) return v.forEach(walk);
      if (!v || typeof v !== "object") return;
      const o = v as Record<string, unknown>;
      for (const [k, val] of Object.entries(o)) {
        if (k === "solution" && typeof val === "string" && ITALIC_NOTE_OPENINGS.some((op) => val.includes(`*${op}`))) {
          const c = cut(val);
          if (typeof c === "string") refused.push(`${name}: ${c}`);
          else {
            o[k] = c.after;
            cuts++;
          }
        } else walk(val);
      }
    };
    walk(parsed);
    if (cuts) files.push({ path, text: JSON.stringify(parsed, null, 2) + (raw.endsWith("\n") ? "\n" : ""), cuts });
  }

  console.log(`questions: ${qPlan.length} to cut · translations: ${tPlan.length} to cut · files: ${files.length} (${files.reduce((n, f) => n + f.cuts, 0)} solutions) · refused ${refused.length}`);
  for (const r of refused.slice(0, 20)) console.log(`  REFUSED ${r}`);
  for (const p of [qPlan[0], tPlan[0]].filter(Boolean)) {
    console.log(`\n${p.id}\n  before: …${p.c.before.slice(-110).replace(/\s+/g, " ")}\n  after:  …${p.c.after.slice(-60).replace(/\s+/g, " ")}`);
  }
  const translated = new Set(tPlan.map((t) => t.id));
  console.log(`\nquestions whose Hindi carries no note: ${qPlan.filter((q) => !translated.has(q.id)).length}`);

  // A review where none stands yet.
  const reviewed = new Set<string>();
  const ids = qPlan.map((p) => p.id);
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await client.from("question_reviews").select("question_id").in("question_id", ids.slice(i, i + 200));
    if (error) throw new Error(`question_reviews: ${error.message}`);
    for (const r of data ?? []) reviewed.add(r.question_id as string);
  }
  const reviews: ReviewInput[] = qPlan
    .filter((p) => !reviewed.has(p.id))
    .map((p) => ({
      questionId: p.id,
      reviewedContentHash: p.hash,
      method: "blind_rederivation",
      verdict: "unverifiable",
      runLabel: RUN_LABEL,
      note:
        `Method note moved here from the solution (owner rule 2026-11-22: no such note reaches a student). ` +
        `It read: "${p.c.note}". UP Board publishes no key, so the answer is ours. NOT a confirmation.`,
    }));
  console.log(`${reviews.length} review(s) to record; ${qPlan.length - reviews.length} skipped (a review already stands).`);

  if (!APPLY) {
    console.log("\nDRY RUN: nothing written. Re-run with --apply.");
    return;
  }
  if (refused.length) throw new Error("refusing --apply while any row or file is refused; settle those first");

  const dir = join(process.cwd(), "backups");
  mkdirSync(dir, { recursive: true });
  const backup = join(dir, `up-board-no-key-note-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  writeFileSync(
    backup,
    JSON.stringify(
      {
        questions: qPlan.map((p) => ({ id: p.id, solution: p.c.before })),
        translations: tPlan.map((p) => ({ question_id: p.id, lang: p.lang, solution: p.c.before })),
      },
      null,
      1
    )
  );
  console.log(`backup: ${backup}`);

  const rec = await recordReviews(client, reviews);
  if (rec.error) throw new Error(`question_reviews: ${rec.error}`);
  console.log(`question_reviews: ${rec.written} written of ${rec.attempted}${rec.rejected.length ? `, ${rec.rejected.length} rejected` : ""}`);
  if (rec.rejected.length) throw new Error(`rejected reviews: ${JSON.stringify(rec.rejected.slice(0, 3))}`);

  let done = 0;
  const jobs: (() => PromiseLike<{ error: { message: string } | null }>)[] = [
    ...qPlan.map((p) => () => client.from("questions").update({ solution: p.c.after }).eq("id", p.id)),
    ...tPlan.map((p) => () => client.from("question_translations").update({ solution: p.c.after }).eq("question_id", p.id).eq("lang", p.lang)),
  ];
  await Promise.all(
    Array.from({ length: 6 }, async () => {
      for (let job = jobs.shift(); job; job = jobs.shift()) {
        const { error } = await job();
        if (error) throw new Error(error.message);
        if (++done % 1000 === 0) console.log(`  ${done} / ${qPlan.length + tPlan.length}`);
      }
    })
  );
  console.log(`cut ${done} solution(s).`);

  for (const f of files) writeFileSync(f.path, f.text);
  console.log(`rewrote ${files.length} source file(s).`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
