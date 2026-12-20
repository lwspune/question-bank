/**
 * Questions that share a context (passage, case study, table, direction) in one
 * paper and chapter but carry no set_id, so the site shows the text above every
 * one of them (README.md). Read-only by default: prints the groups per exam.
 *
 *   npm run sets:shared-context                 # report, per exam
 *   npm run sets:shared-context -- --list       # every planned set (exam, chapter, ids, context)
 *   npm run sets:shared-context -- --sql=<dir>  # also write apply.sql + revert.sql (run with psql)
 *
 * Run after any ingest (PYQ_TOUCHPOINTS.md): a new paper whose passages came in
 * without a set label shows up here.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { planSharedContextSets, type ContextRow } from "./lib";

const local = path.join(process.cwd(), ".env.local");
if (fs.existsSync(local)) require("dotenv").config({ path: local, override: true });

type Raw = {
  id: string;
  exam_id: string;
  chapter_id: string | null;
  context: string | null;
  source_file: string | null;
  pyq_year: number | null;
  pyq_note: string | null;
  question_number: string | null;
  set_id: string | null;
  visibility: string;
};

const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);

async function main() {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const rows: Raw[] = [];
  let after = "00000000-0000-0000-0000-000000000000";
  for (;;) {
    const { data, error } = await db
      .from("questions")
      .select("id, exam_id, chapter_id, context, source_file, pyq_year, pyq_note, question_number, set_id, visibility")
      .not("context", "is", null)
      .neq("context", "")
      .gt("id", after)
      .order("id")
      .limit(1000);
    if (error) throw new Error(error.message);
    if (!data?.length) break;
    rows.push(...(data as Raw[]));
    after = data[data.length - 1].id as string;
  }
  const { data: exams, error: eErr } = await db.from("exams").select("id, name");
  if (eErr) throw new Error(eErr.message);
  const examName = new Map((exams ?? []).map((e) => [e.id as string, e.name as string]));
  const byId = new Map(rows.map((r) => [r.id, r]));

  const plan = planSharedContextSets(
    rows.map<ContextRow>((r) => ({
      id: r.id,
      examId: r.exam_id,
      chapterId: r.chapter_id,
      context: r.context,
      sourceFile: r.source_file,
      pyqYear: r.pyq_year,
      pyqNote: r.pyq_note,
      questionNumber: r.question_number,
      setId: r.set_id,
    }))
  );

  const perExam = new Map<string, { sets: number; rows: number; pub: number; held: number }>();
  const tally = (examId: string) => {
    const k = examName.get(examId) ?? examId;
    const t = perExam.get(k) ?? { sets: 0, rows: 0, pub: 0, held: 0 };
    perExam.set(k, t);
    return t;
  };
  for (const s of plan.sets) {
    const t = tally(byId.get(s.ids[0])!.exam_id);
    t.sets++;
    t.rows += s.ids.length;
    t.pub += s.ids.filter((id) => byId.get(id)!.visibility === "PUBLIC").length;
  }
  for (const h of plan.held) tally(byId.get(h.ids[0])!.exam_id).held++;

  console.log(`read ${rows.length} rows with a context`);
  console.log(`exam | sets | rows (public) | held`);
  for (const [exam, t] of [...perExam].sort((a, b) => b[1].rows - a[1].rows)) {
    console.log(`${exam} | ${t.sets} | ${t.rows} (${t.pub}) | ${t.held}`);
  }
  const total = plan.sets.reduce((a, s) => a + s.ids.length, 0);
  console.log(`total: ${plan.sets.length} sets, ${total} rows; ${plan.held.length} groups held back`);
  for (const h of plan.held) {
    const r0 = byId.get(h.ids[0])!;
    console.log(`  held: ${examName.get(r0.exam_id)} | ${r0.source_file ?? "-"} ${r0.pyq_year ?? ""} ${r0.pyq_note ?? ""} | ${h.ids.length} rows | ${h.reason}`);
  }

  if (process.argv.includes("--list")) {
    for (const s of plan.sets) {
      const r0 = byId.get(s.ids[0])!;
      const nums = s.ids.map((id) => byId.get(id)!.question_number ?? "?").join(",");
      console.log(`${s.setId} | ${examName.get(r0.exam_id)} | ${r0.source_file ?? "-"} ${r0.pyq_year ?? ""} ${r0.pyq_note ?? ""} | Q${nums} | ${(r0.context ?? "").replace(/\s+/g, " ").trim().slice(0, 80)}`);
    }
  }

  const dir = arg("sql");
  if (dir) {
    fs.mkdirSync(dir, { recursive: true });
    const pairs = plan.sets.flatMap((s) => s.ids.map((id) => `('${id}'::uuid,'${s.setId}')`));
    const apply = [
      "-- shared contexts as sets: scripts/sets/shared-context.ts. Refuses if any row has gained a set id since the plan.",
      "BEGIN;",
      "SET LOCAL lock_timeout = '5s';",
      "CREATE TEMP TABLE plan(id uuid primary key, set_id text not null) ON COMMIT DROP;",
      ...chunk(pairs, 500).map((c) => `INSERT INTO plan VALUES ${c.join(",")};`),
      "DO $$ DECLARE n int; BEGIN",
      "  SELECT count(*) INTO n FROM plan p JOIN public.questions q ON q.id = p.id WHERE q.set_id IS NULL;",
      `  IF n <> ${total} THEN RAISE EXCEPTION 'expected ${total} rows with no set id, found %', n; END IF;`,
      "END $$;",
      "UPDATE public.questions q SET set_id = p.set_id FROM plan p WHERE q.id = p.id AND q.set_id IS NULL;",
      "COMMIT;",
      "",
    ].join("\n");
    const revert = [
      "-- undo apply.sql: clear the ctx: set ids it wrote (only where they are still that id).",
      "BEGIN;",
      "SET LOCAL lock_timeout = '5s';",
      "CREATE TEMP TABLE plan(id uuid primary key, set_id text not null) ON COMMIT DROP;",
      ...chunk(pairs, 500).map((c) => `INSERT INTO plan VALUES ${c.join(",")};`),
      "UPDATE public.questions q SET set_id = NULL FROM plan p WHERE q.id = p.id AND q.set_id = p.set_id;",
      "COMMIT;",
      "",
    ].join("\n");
    fs.writeFileSync(path.join(dir, "apply.sql"), apply);
    fs.writeFileSync(path.join(dir, "revert.sql"), revert);
    console.log(`wrote ${path.join(dir, "apply.sql")} and revert.sql (${total} rows)`);
  }
}

function chunk<T>(xs: readonly T[], n: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < xs.length; i += n) out.push(xs.slice(i, i + n));
  return out;
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
