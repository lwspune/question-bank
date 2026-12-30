/**
 * Write drafted Marathi solutions onto the Marathi copies of MPSC questions
 * (scripts/mpsc/MR_SOLUTIONS.md).
 *
 *   cd <main checkout> && npx tsx <this file>                  # dry run, every drafts-*.json
 *   ... --only=01,02                                           # only those slices
 *   ... --sample=10                                            # also print 10 drafts beside their English
 *   ... --apply                                                # back up first: npm run db:backup
 *
 * Reads generated-papers/solutions/mpsc-mr/drafts-NN.json ({ id: solution }),
 * re-reads every row and hands each draft to `judgeMarathi`. Only the Marathi
 * copy's solution is written (question_translations, lang 'mr'), and only while
 * it is still empty: the English row, its content_hash and its key are never
 * touched. The update repeats the empty filter and selects the row back, since an
 * update that matches no row returns no error. Written ids go to written-*.json,
 * so a run can be undone (set those solutions back to null) without a restore.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { batchFolder, judgeMarathi, type MrRow, type MrVerdict } from "./mrSolutions";

type Raw = Omit<MrRow, "mr"> & {
  question_translations: { lang: string; text: string; solution: string | null }[];
};

const SELECT =
  "id, visibility, publish_blocked, cancelled_note, solution, question_translations(lang, text, solution), options(label, is_correct)";

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const apply = process.argv.includes("--apply");
  const sample = Number(get("sample") ?? 0);
  const only = get("only")?.split(",").map((s) => s.padStart(2, "0"));
  const dir = join(process.cwd(), "generated-papers", "solutions", batchFolder(get("folder")));
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  const files = readdirSync(dir).filter((f) => {
    const m = f.match(/^drafts-(\d+)\.json$/);
    return m && (!only || only.includes(m[1]));
  });
  if (!files.length) throw new Error(`no matching drafts-NN.json in ${dir}`);
  const drafts = new Map<string, string>();
  for (const f of files) {
    for (const [id, s] of Object.entries(JSON.parse(readFileSync(join(dir, f), "utf8")) as Record<string, string>)) {
      if (drafts.has(id)) throw new Error(`${id} is drafted twice (${f})`);
      drafts.set(id, s);
    }
  }
  // Exported in these slices but never drafted.
  const exported = files.flatMap((f) =>
    (JSON.parse(readFileSync(join(dir, f.replace("drafts-", "questions-")), "utf8")) as { id: string }[]).map((q) => q.id)
  );
  const undrafted = exported.filter((id) => !drafts.has(id));
  const strays = [...drafts.keys()].filter((id) => !exported.includes(id));
  if (strays.length) throw new Error(`drafted but not in the slice's questions file: ${strays.join(", ")}`);

  const ids = [...drafts.keys()];
  const rows = new Map<string, MrRow>();
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await db.from("questions").select(SELECT).in("id", ids.slice(i, i + 200));
    if (error) throw new Error(error.message);
    for (const r of (data ?? []) as unknown as Raw[]) {
      const mr = r.question_translations.find((t) => t.lang === "mr");
      rows.set(r.id, { ...r, mr: mr ? { text: mr.text, solution: mr.solution } : null });
    }
  }

  const verdicts = new Map<string, MrVerdict>();
  for (const id of ids) {
    const row = rows.get(id);
    verdicts.set(id, row ? judgeMarathi(drafts.get(id), row) : { kind: "skip", reason: "no such question" });
  }
  const of = <K extends MrVerdict["kind"]>(k: K) =>
    ids.filter((id) => verdicts.get(id)!.kind === k) as string[];
  const toWrite = of("write");
  console.log(`drafts ${ids.length} · to write ${toWrite.length} · rejected ${of("reject").length} · skipped ${of("skip").length}`);
  if (undrafted.length) console.log(`  exported but never drafted: ${undrafted.length}`);
  for (const id of of("reject")) console.log(`  REJECT ${id}: ${(verdicts.get(id) as { problems: string[] }).problems.join("; ")}`);
  for (const id of of("skip")) console.log(`  skip ${id}: ${(verdicts.get(id) as { reason: string }).reason}`);
  for (const id of toWrite) {
    const w = (verdicts.get(id) as { warnings: string[] }).warnings;
    if (w.length) console.log(`  warn ${id.slice(0, 8)}: ${w.join("; ")}`);
  }

  if (sample) {
    for (const id of [...toWrite].sort(() => Math.random() - 0.5).slice(0, sample)) {
      console.log(`\n=== ${id}\n--- English\n${rows.get(id)!.solution}\n--- मराठी\n${drafts.get(id)}`);
    }
  }
  if (!apply) return console.log("\n[dry run] pass --apply to write.");

  const done: string[] = [];
  const lost: string[] = [];
  for (const id of toWrite) {
    const { data, error } = await db
      .from("question_translations")
      .update({ solution: (verdicts.get(id) as { solution: string }).solution, updated_at: new Date().toISOString() })
      .eq("question_id", id)
      .eq("lang", "mr")
      .or("solution.is.null,solution.eq.")
      .select("question_id");
    if (error) throw new Error(`${id}: ${error.message}`);
    if (data?.length === 1) done.push(id);
    else lost.push(id);
  }
  writeFileSync(join(dir, `written-${new Date().toISOString().replace(/[:.]/g, "-")}.json`), JSON.stringify(done, null, 1));
  console.log(`wrote ${done.length} of ${toWrite.length}`);
  if (lost.length) console.log(`not written (the row changed since the dry run): ${lost.join(", ")}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
