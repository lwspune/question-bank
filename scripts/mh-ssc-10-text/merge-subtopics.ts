/**
 * Merge an MH SSC 10 subject's DB subtopics into book-section pages (owner,
 * 2026-12-16: Science I's 98 subtopics, 33 of them holding 2 questions or fewer,
 * become ~43 pages before its /notes are written).
 *
 *   npx tsx scripts/mh-ssc-10-text/merge-subtopics.ts --plan=scripts/mh-ssc-10-text/data/sci1-subtopic-merge.json
 *       dry run: prints the plan, writes NOTHING
 *   ... --sql=<out.sql> --rollback=<out.json>
 *       also writes a guarded SQL file (one transaction) and a rollback record;
 *       run the SQL with psql (project rule: DB writes via psql, not REST/MCP)
 *   ... --sources
 *       rewrite the source-of-record JSONs (PYQ + textbook data) so a re-commit
 *       cannot re-create a dropped name. Local files only, no DB.
 *
 * Reads the live taxonomy with the service role (reads only). Needs
 * NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in the process env.
 *
 * WHY SAFE: subtopic_id is a plain FK and not part of content_hash, so a move
 * cannot change a row's identity, a paper, a mock or dedup. The only other FK to
 * subtopics is v_slips (ON DELETE CASCADE): the SQL refuses if any slip points at
 * a subtopic it would drop, so no student's slip can vanish with it.
 * The config.ts subtopic lists (scripts/mh-ssc-10 + scripts/mh-ssc-10-text) are
 * edited by hand to the page targets.
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { EXAM_ID, CHAPTERS } from "./config";
import { planSubtopicMerge, renamesFromPlan, rewriteSubtopicLines, type MergeSpec } from "../lib/subtopicMerge";

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);

/** The paper pipeline's data files carry a per-subject prefix. */
const PYQ_PREFIX: Record<string, string> = {
  "Science and Technology I": "sci1-",
  "Science and Technology II": "sci2-",
};

async function main() {
  const planPath = arg("plan");
  if (!planPath) throw new Error("--plan=<json> is required");
  const spec = JSON.parse(readFileSync(planPath, "utf8")) as MergeSpec;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY must be in the env");
  const db = createClient(url, key, { auth: { persistSession: false } });

  const { data: subj, error: e1 } = await db
    .from("subjects").select("id").eq("exam_id", EXAM_ID).eq("name", spec.subject);
  if (e1 || subj?.length !== 1) throw new Error(`subject "${spec.subject}": ${e1?.message ?? `${subj?.length} rows`}`);
  const names = spec.chapters.map((c) => c.chapter);
  const { data: chs, error: e2 } = await db
    .from("chapters").select("id,name").eq("subject_id", subj[0].id).in("name", names);
  if (e2) throw new Error(e2.message);
  const chapterName = new Map(chs!.map((c) => [c.id, c.name]));
  const { data: subs, error: e3 } = await db
    .from("subtopics").select("id,name,chapter_id").in("chapter_id", [...chapterName.keys()]);
  if (e3) throw new Error(e3.message);

  // Row counts per subtopic, every visibility (a PRIVATE row moves too).
  const live = [];
  for (const s of subs!) {
    const { count, error } = await db
      .from("questions").select("id", { count: "exact", head: true }).eq("subtopic_id", s.id);
    if (error) throw new Error(error.message);
    live.push({ id: s.id, chapter: chapterName.get(s.chapter_id)!, name: s.name, rows: count ?? 0 });
  }

  const { pages, errors } = planSubtopicMerge(spec, live);
  for (const ch of spec.chapters) {
    console.log(`\n${ch.chapter}`);
    for (const p of pages.filter((x) => x.chapter === ch.chapter)) {
      console.log(`  ${p.orderIndex}. ${p.target}  (${p.totalRows} q)`);
      console.log(`       keep "${p.keep.name}" (${p.keep.rows})${p.rename ? "  -> renamed" : ""}`);
      for (const d of p.drop) console.log(`       + "${d.name}" (${d.rows})`);
    }
  }
  if (errors.length) {
    console.error(`\n${errors.length} error(s):\n  ` + errors.join("\n  "));
    process.exit(1);
  }
  const moving = pages.reduce((n, p) => n + p.drop.reduce((m, d) => m + d.rows, 0), 0);
  const dropping = pages.reduce((n, p) => n + p.drop.length, 0);
  console.log(`\n${live.length} live subtopics -> ${pages.length} pages; ${moving} rows move, ${dropping} subtopics dropped, ${pages.filter((p) => p.rename).length} renamed.`);

  const sqlPath = arg("sql");
  const rbPath = arg("rollback");
  if (sqlPath || rbPath) {
    if (!sqlPath || !rbPath) throw new Error("--sql and --rollback go together");
    const dropIds = pages.flatMap((p) => p.drop.map((d) => d.id));
    const moved: { question_id: string; from_subtopic_id: string }[] = [];
    for (let i = 0; i < dropIds.length; i += 100) {
      const { data, error } = await db
        .from("questions").select("id,subtopic_id").in("subtopic_id", dropIds.slice(i, i + 100));
      if (error) throw new Error(error.message);
      for (const q of data!) moved.push({ question_id: q.id, from_subtopic_id: q.subtopic_id });
    }
    if (moved.length !== moving) throw new Error(`row count drifted: ${moved.length} vs ${moving}`);
    const subRows = (subs as { id: string; name: string; chapter_id: string }[]).filter((s) =>
      pages.some((p) => p.keep.id === s.id || p.drop.some((d) => d.id === s.id)),
    );
    const { data: orders } = await db.from("subtopics").select("id,order_index").in("id", subRows.map((s) => s.id));
    const orderOf = new Map((orders ?? []).map((o) => [o.id, o.order_index]));
    writeFileSync(
      rbPath,
      JSON.stringify(
        {
          note: "Before-state of the subtopic merge: re-create dropped subtopics with these ids, restore names and order_index, then point each question back.",
          subtopics: subRows.map((s) => ({ ...s, order_index: orderOf.get(s.id) ?? null })),
          moved,
        },
        null,
        2,
      ),
    );

    const q = (s: string) => `'${s.replace(/'/g, "''")}'`;
    const lines: string[] = [
      "-- generated by scripts/mh-ssc-10-text/merge-subtopics.ts; run with psql -v ON_ERROR_STOP=1",
      "BEGIN;",
      "SET LOCAL lock_timeout = '5s';",
      `DO $$ BEGIN IF EXISTS (SELECT 1 FROM v_slips WHERE subtopic_id IN (${dropIds.map(q).join(",") || "NULL"})) THEN RAISE EXCEPTION 'v_slips point at a subtopic to drop'; END IF; END $$;`,
    ];
    for (const p of pages) {
      const guard = `(SELECT count(*) FROM questions WHERE subtopic_id IN (${[p.keep.id, ...p.drop.map((d) => d.id)].map(q).join(",")}))`;
      lines.push(`-- ${p.chapter} / ${p.target}`);
      lines.push(
        `DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM subtopics WHERE id=${q(p.keep.id)} AND name=${q(p.keep.name)}) THEN RAISE EXCEPTION 'keep subtopic changed: %', ${q(p.keep.name)}; END IF; IF ${guard} <> ${p.totalRows} THEN RAISE EXCEPTION 'row count drifted on %', ${q(p.target)}; END IF; END $$;`,
      );
      if (p.drop.length) {
        lines.push(`UPDATE questions SET subtopic_id=${q(p.keep.id)} WHERE subtopic_id IN (${p.drop.map((d) => q(d.id)).join(",")});`);
        lines.push(`DELETE FROM subtopics WHERE id IN (${p.drop.map((d) => q(d.id)).join(",")});`);
      }
      // Rename after the drops, so the target name is free even when a dropped one held it.
      lines.push(`UPDATE subtopics SET name=${q(p.target)}, order_index=${p.orderIndex} WHERE id=${q(p.keep.id)};`);
      lines.push(
        `DO $$ BEGIN IF (SELECT count(*) FROM questions WHERE subtopic_id=${q(p.keep.id)}) <> ${p.totalRows} THEN RAISE EXCEPTION 'post-move count wrong on %', ${q(p.target)}; END IF; END $$;`,
      );
    }
    lines.push("COMMIT;");
    writeFileSync(sqlPath, lines.join("\n") + "\n");
    console.log(`\nwrote ${sqlPath} (${pages.length} pages) and rollback ${rbPath} (${moved.length} rows).`);
  }

  if (process.argv.includes("--sources")) {
    const renames = renamesFromPlan(pages, spec);
    let files = 0;
    let lines = 0;
    const touch = (path: string, fixed?: string) => {
      const raw = readFileSync(path, "utf8");
      const out = rewriteSubtopicLines(raw, renames, fixed);
      if (out.count) {
        // The JSON must still parse and differ only in subtopic values.
        JSON.parse(out.text);
        writeFileSync(path, out.text, "utf8");
        files++;
        lines += out.count;
      }
    };
    const prefix = PYQ_PREFIX[spec.subject];
    if (!prefix) throw new Error(`no PYQ data prefix for ${spec.subject}`);
    const pyqDir = join(process.cwd(), "scripts", "mh-ssc-10", "data");
    for (const f of readdirSync(pyqDir)) if (f.startsWith(prefix) && f.endsWith(".json")) touch(join(pyqDir, f));
    const textDir = join(process.cwd(), "scripts", "mh-ssc-10-text", "data");
    for (const c of Object.values(CHAPTERS)) {
      if (c.subjectName !== spec.subject || !names.includes(c.chapterName)) continue;
      for (const f of readdirSync(textDir)) {
        if (f.startsWith(`${c.id}.`) && f.endsWith(".json")) touch(join(textDir, f), c.chapterName);
      }
    }
    console.log(`\nsources: rewrote ${lines} subtopic line(s) in ${files} file(s).`);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
