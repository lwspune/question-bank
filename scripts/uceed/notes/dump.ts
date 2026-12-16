/**
 * Dump one UCEED chapter for its /notes pass (the UCEED twin of
 * scripts/notes-pipeline/cds-gk/dump.ts, which knows nothing of MSQ, numeric ranges, grace or
 * figures: nearly every UCEED question is a picture).
 *
 *   npx tsx scripts/uceed/notes/dump.ts <code>
 *
 * Writes generated-papers/_cdsk_uceed<code>.json ({ questions: [...] }, the shape
 * scripts/notes-pipeline/jee/tag-chapter.ts and counts.py read) and _cdsk_uceed<code>.md, one
 * block per PUBLIC row: id, year, Q#, format, difficulty, subtopic, GRACE when the row is on
 * src/lib/mocks/flawed.json, the figure's LOCAL path (C:\Vilas\PYQVault\PYQs\UCEED\figures\<year>\Qnn.*)
 * so a reader can look at it, stem, options (key starred), numeric answer, solution.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { EXAM_NAME, figurePath } from "../config";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

type Manifest = { chapters: { code: string; subject: string; chapter: string }[] };

async function main() {
  const code = process.argv[2];
  if (!code) throw new Error("usage: dump.ts <code>");
  const manifest = JSON.parse(readFileSync(join(__dirname, "manifest.json"), "utf8")) as Manifest;
  const row = manifest.chapters.find((c) => c.code === code);
  if (!row) throw new Error(`no chapter ${code} in manifest.json`);
  const grace = new Set(
    (JSON.parse(readFileSync(join(process.cwd(), "src", "lib", "mocks", "flawed.json"), "utf8")) as { id: string }[]).map((f) => f.id)
  );
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

  const { data: chs, error: ce } = await sb.from("chapters").select("id, subjects!inner(name, exams!inner(name))").eq("name", row.chapter);
  if (ce) throw ce;
  const hit = (chs ?? []).filter((c: any) => c.subjects?.name === row.subject && c.subjects?.exams?.name === EXAM_NAME);
  if (hit.length !== 1) throw new Error(`expected 1 ${EXAM_NAME} ${row.subject} chapter "${row.chapter}", found ${hit.length}`);
  const chapterId = (hit[0] as any).id as string;

  const { data, error } = await sb
    .from("questions")
    .select(
      "id, visibility, pyq_year, question_number, source_file, difficulty, question_format, numeric_answer, numeric_answer_max, cancelled_note, image_url, text, context, solution, subtopics(name), options(label, text, is_correct, image_url)"
    )
    .eq("chapter_id", chapterId)
    .order("pyq_year")
    .order("id");
  if (error) throw error;
  const all = (data ?? []) as any[];
  if (all.length >= 1000) throw new Error("1000+ rows: page this query");
  const pub = all.filter((r) => r.visibility === "PUBLIC");

  const questions = pub.map((r) => {
    const opts = [...(r.options ?? [])].sort((a: any, b: any) => a.label.localeCompare(b.label));
    const fig = r.image_url ? figurePath(r.pyq_year, Number(r.question_number)) : null;
    return {
      id: r.id as string,
      kind: "pyq",
      sitting: `UCEED ${r.pyq_year}`,
      year: r.pyq_year,
      number: r.question_number,
      sourceFile: r.source_file,
      difficulty: r.difficulty,
      format: r.question_format as string,
      subtopic: r.subtopics?.name ?? null,
      grace: grace.has(r.id),
      cancelled: r.cancelled_note ?? null,
      image: r.image_url,
      figure: fig && existsSync(fig) ? fig : null,
      context: r.context,
      text: r.text,
      options: opts.map((o: any) => ({ label: o.label, text: o.text, correct: o.is_correct, image: o.image_url })),
      answer: opts.filter((o: any) => o.is_correct).map((o: any) => o.label).join(",") || null,
      numeric:
        r.numeric_answer == null ? null : r.numeric_answer_max == null ? String(r.numeric_answer) : `${r.numeric_answer} to ${r.numeric_answer_max}`,
      solution: r.solution,
    };
  });
  const out = join("generated-papers", `_cdsk_uceed${code}`);
  writeFileSync(`${out}.json`, JSON.stringify({ subject: row.subject, chapter: row.chapter, chapterId, questions }, null, 1));

  const md: string[] = [`# ${row.subject} / ${row.chapter}: ${pub.length} PUBLIC rows`, ""];
  for (const q of questions) {
    const flags = [q.format.toUpperCase(), q.difficulty, q.subtopic, q.grace ? "GRACE" : "", q.cancelled ? "CANCELLED" : ""].filter(Boolean);
    md.push(`### ${q.id.slice(0, 8)} | ${q.year} Q${q.number} | ${flags.join(" | ")}`);
    if (q.image) md.push(`FIG: ${q.figure ?? "(stored only: " + q.image + ")"}`);
    if (q.context) md.push(`CTX: ${q.context}`);
    md.push(`Q: ${q.text}`);
    if (q.options.length) md.push(`O: ${q.options.map((o) => `${o.label}${o.correct ? "*" : ""}) ${o.text}${o.image ? "[IMG]" : ""}`).join("  ")}`);
    if (q.numeric) md.push(`ANSWER: ${q.numeric}`);
    if (q.cancelled) md.push(`CANCELLED: ${q.cancelled}`);
    md.push(`S: ${q.solution}`, "");
  }
  writeFileSync(`${out}.md`, md.join("\n"));

  const bySub = new Map<string, number>();
  for (const q of questions) bySub.set(q.subtopic ?? "(none)", (bySub.get(q.subtopic ?? "(none)") ?? 0) + 1);
  console.log(`${row.chapter}: ${pub.length} PUBLIC${all.length > pub.length ? `, ${all.length - pub.length} not public` : ""} -> ${out}.{json,md}`);
  for (const [s, n] of [...bySub].sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(3)}  ${s}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
