/**
 * Judge translated-hint drafts and (with --apply) write them to
 * question_translations.hint (migration 0372). Run from the MAIN checkout:
 *
 *   npx tsx ../qb-hints-tr/scripts/hints/apply-translations.ts --batch=tr1            # dry run
 *   ... --only=001,060     just these slices
 *   ... --sample=20        print 20 random writes to read
 *   ... --apply            write the passing hints (one psql transaction)
 *
 * Each draft is judged against the rows RE-READ now (lib.ts judgeTranslatedHint):
 * the English question and key, and the translation's own stem and options. A
 * translation that already has a hint is never overwritten (`hint IS NULL`), and
 * one whose English row lost its hint since the export is skipped. Writes
 * generated-papers/hints/<batch>/report.md. Take a `npm run db:backup` first.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import type { HintQuestion } from "../../src/lib/questions/hintCheck";
import { judgeTranslatedHint, translatedHintSql, type HintDraft, type HintTrLang } from "./lib";

type Row = {
  question_id: string;
  lang: HintTrLang;
  text: string;
  context: string | null;
  hint: string | null;
  questions: {
    hint: string | null;
    text: string;
    context: string | null;
    question_format: "mcq" | "numeric" | "subjective";
    numeric_answer: number | null;
    options: { label: string; text: string; is_correct: boolean; option_translations: { lang: string; text: string }[] }[];
  };
};

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const batch = get("batch");
  if (!batch || !/^[a-z0-9-]+$/.test(batch)) throw new Error("--batch=<name> is required");
  const only = get("only")?.split(",").map((s) => s.trim().padStart(3, "0"));
  const sample = Number(get("sample") ?? 0);
  const apply = process.argv.includes("--apply");
  const dir = join(process.cwd(), "generated-papers", "hints", batch);
  const files = readdirSync(dir)
    .filter((f) => /^drafts-\d{3}\.json$/.test(f))
    .filter((f) => !only || only.includes(f.slice(7, 10)));
  if (!files.length) throw new Error(`no drafts in ${dir}`);

  const drafts = new Map<string, { draft: HintDraft; slice: string; lang: string }>();
  const missing: string[] = [];
  for (const f of files) {
    const slice = f.slice(7, 10);
    const d = JSON.parse(readFileSync(join(dir, f), "utf8")) as Record<string, HintDraft>;
    const qs = JSON.parse(readFileSync(join(dir, `questions-${slice}.json`), "utf8")) as { id: string; lang: string }[];
    for (const q of qs) {
      if (d[q.id]) drafts.set(q.id, { draft: d[q.id], slice, lang: q.lang });
      else missing.push(`${slice}:${q.id}`);
    }
  }

  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const ids = [...drafts.keys()];
  const rows = new Map<string, Row>();
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await db
      .from("question_translations")
      .select(
        "question_id, lang, text, context, hint, questions!inner(hint, text, context, question_format, numeric_answer, options(label, text, is_correct, option_translations(lang, text)))"
      )
      .in("question_id", ids.slice(i, i + 200));
    if (error) throw new Error(error.message);
    for (const r of (data ?? []) as unknown as Row[]) rows.set(`${r.question_id}:${r.lang}`, r);
  }

  const writes: { id: string; lang: HintTrLang; hint: string; slice: string; en: string }[] = [];
  const refused: string[] = [];
  const skips: string[] = [];
  let already = 0;
  for (const [id, { draft, slice, lang }] of drafts) {
    const r = rows.get(`${id}:${lang}`);
    if (!r) {
      refused.push(`| ${slice} | ${id} | translation row not found |`);
      continue;
    }
    if (r.hint) {
      already++;
      continue;
    }
    if (!r.questions.hint) {
      skips.push(`| ${slice} | ${id} | English row has no hint now |`);
      continue;
    }
    const q: HintQuestion = {
      format: r.questions.question_format,
      text: r.questions.text,
      context: r.questions.context,
      numericAnswer: r.questions.numeric_answer,
      options: r.questions.options.map((o) => ({ label: o.label.toUpperCase(), text: o.text, isCorrect: o.is_correct })),
    };
    const trOptions = Object.fromEntries(
      r.questions.options.flatMap((o) => {
        const t = o.option_translations.find((x) => x.lang === r.lang);
        return t ? [[o.label.toUpperCase(), t.text]] : [];
      })
    );
    const v = judgeTranslatedHint(draft, q, { text: r.text, context: r.context, options: trOptions });
    if (v.kind === "write") writes.push({ id, lang: r.lang, hint: v.hint, slice, en: r.questions.hint });
    else if (v.kind === "skip") skips.push(`| ${slice} | ${id} | ${v.reason.replace(/\|/g, "/")} |`);
    else refused.push(`| ${slice} | ${id} | ${v.problems.join("; ")} | ${(draft.hint ?? "").replace(/\|/g, "/").slice(0, 160)} |`);
  }

  const report =
    `# Translated hint drafts: ${batch}${only ? ` (slices ${only.join(", ")})` : ""}\n\n` +
    `${drafts.size} drafts · ${writes.length} pass · ${refused.length} refused · ${skips.length} skipped · ${already} already hinted · ${missing.length} missing from a drafts file\n\n` +
    `## Refused\n\n| slice | id | why | hint |\n|---|---|---|---|\n${refused.join("\n")}\n\n` +
    `## Skipped\n\n| slice | id | why |\n|---|---|---|\n${skips.join("\n")}\n\n` +
    `## Missing\n\n${missing.join("\n")}\n`;
  writeFileSync(join(dir, only ? `report-${only.join("-")}.md` : "report.md"), report);
  console.log(report.split("\n")[2]);

  for (const w of [...writes].sort(() => Math.random() - 0.5).slice(0, sample)) {
    console.log(`\n[${w.slice}] ${w.id} (${w.lang})\n  EN: ${w.en}\n  TR: ${w.hint}`);
  }

  if (!apply) return;
  if (!writes.length) return console.log("nothing to write");
  const tag = `t${Date.now().toString(36)}`;
  const sqlPath = join(tmpdir(), `hints-tr-${batch}-${tag}.sql`);
  writeFileSync(sqlPath, `\\set ON_ERROR_STOP on\nBEGIN;\n${translatedHintSql(writes, tag)}\nCOMMIT;\n`);
  const psql = ["C:/Program Files/PostgreSQL/17/bin/psql.exe", "psql"].find((p) => p === "psql" || existsSync(p))!;
  execFileSync(psql, [process.env.SUPABASE_DB_URL!, "-q", "-f", sqlPath], { stdio: ["ignore", "ignore", "inherit"] });
  console.log(`wrote ${writes.length} translated hints (one transaction)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
