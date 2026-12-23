/**
 * Judge hint drafts and (with --apply) write them (migration 0370). Run from
 * the MAIN checkout (it reads .env.local there):
 *
 *   npx tsx ../qb-hints/scripts/hints/apply.ts --batch=wave1                 # dry run: every draft judged
 *   ... --only=001,060                                                     # just these slices
 *   ... --sample=20                                                        # print 20 random writes to read
 *   ... --apply                                                            # write the passing hints (psql)
 *
 * Each draft is judged against the row RE-READ now (lib.ts judgeHint): a key
 * changed since the export is what the hint is checked against. A draft on a
 * vocabulary question becomes a skip (lib.ts vocabularySkip, wave 2). A row that
 * already has a hint is never overwritten (`hint IS NULL` in the UPDATE).
 *
 * Writes generated-papers/hints/<batch>/report.md: every refusal with its
 * reasons, every skip with the drafter's reason (key doubts go to
 * scripts/visuals/NEEDS_OWNER.md by hand). The write itself is one psql
 * transaction (.claude/NOTES.md: DB writes through psql); take a
 * `npm run db:backup` first.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import type { HintQuestion } from "../../src/lib/questions/hintCheck";
import { hintSql, judgeHint, vocabularySkip, type HintDraft } from "./lib";

type Row = {
  id: string;
  question_format: "mcq" | "numeric" | "subjective";
  text: string;
  context: string | null;
  numeric_answer: number | null;
  hint: string | null;
  image_url: string | null;
  options: { label: string; text: string; is_correct: boolean }[];
};

function args() {
  const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const batch = get("batch");
  if (!batch || !/^[a-z0-9-]+$/.test(batch)) throw new Error("--batch=<name> is required");
  const only = get("only")?.split(",").map((s) => s.trim().padStart(3, "0"));
  return { batch, only, sample: Number(get("sample") ?? 0), apply: process.argv.includes("--apply") };
}

async function main() {
  require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });
  const { batch, only, sample, apply } = args();
  const dir = join(process.cwd(), "generated-papers", "hints", batch);
  const files = readdirSync(dir)
    .filter((f) => /^drafts-\d{3}\.json$/.test(f))
    .filter((f) => !only || only.includes(f.slice(7, 10)));
  if (!files.length) throw new Error(`no drafts in ${dir}`);

  type QMeta = { id: string; subject: string | null; chapter: string | null; text: string; context: string | null };
  const drafts = new Map<string, { draft: HintDraft; slice: string; meta: QMeta }>();
  const missing: string[] = [];
  for (const f of files) {
    const slice = f.slice(7, 10);
    const d = JSON.parse(readFileSync(join(dir, f), "utf8")) as Record<string, HintDraft>;
    const qs = JSON.parse(readFileSync(join(dir, `questions-${slice}.json`), "utf8")) as QMeta[];
    for (const q of qs) {
      if (d[q.id]) drafts.set(q.id, { draft: d[q.id], slice, meta: q });
      else missing.push(`${slice}:${q.id}`);
    }
  }

  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
  const ids = [...drafts.keys()];
  const rows = new Map<string, Row>();
  // .in() puts the ids in the URL: chunk at 200 (CLAUDE.md, recurring pitfalls).
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await db
      .from("questions")
      .select("id, question_format, text, context, numeric_answer, hint, image_url, options(label, text, is_correct)")
      .in("id", ids.slice(i, i + 200));
    if (error) throw new Error(error.message);
    for (const r of (data ?? []) as Row[]) rows.set(r.id, r);
  }

  const writes: { id: string; hint: string; slice: string; text: string }[] = [];
  const refused: string[] = [];
  const skips: string[] = [];
  let already = 0;
  for (const [id, { draft, slice, meta }] of drafts) {
    const r = rows.get(id);
    if (!r) {
      refused.push(`| ${slice} | ${id} | row not found |`);
      continue;
    }
    if (r.hint) {
      already++;
      continue;
    }
    const q: HintQuestion = {
      format: r.question_format,
      text: r.text,
      context: r.context,
      numericAnswer: r.numeric_answer,
      options: r.options.map((o) => ({ label: o.label.toUpperCase(), text: o.text, isCorrect: o.is_correct })),
    };
    // A vocabulary question gets no hint, whatever the drafter wrote (lib.ts vocabularySkip).
    const vocab = draft.hint ? vocabularySkip(meta) : null;
    const v = vocab ? ({ kind: "skip", reason: vocab } as const) : judgeHint(draft, q, { hasImage: Boolean(r.image_url) });
    if (v.kind === "write") writes.push({ id, hint: v.hint, slice, text: r.text });
    else if (v.kind === "skip") skips.push(`| ${slice} | ${id} | ${v.reason.replace(/\|/g, "/")} |`);
    else refused.push(`| ${slice} | ${id} | ${v.problems.join("; ")} | ${(draft.hint ?? "").replace(/\|/g, "/").slice(0, 160)} |`);
  }

  const report =
    `# Hint drafts: ${batch}${only ? ` (slices ${only.join(", ")})` : ""}\n\n` +
    `${drafts.size} drafts · ${writes.length} pass · ${refused.length} refused · ${skips.length} skipped · ${already} already hinted · ${missing.length} missing from a drafts file\n\n` +
    `## Refused\n\n| slice | id | why | hint |\n|---|---|---|---|\n${refused.join("\n")}\n\n` +
    `## Skipped by the drafter\n\n| slice | id | why |\n|---|---|---|\n${skips.join("\n")}\n\n` +
    `## Missing\n\n${missing.join("\n")}\n`;
  writeFileSync(join(dir, only ? `report-${only.join("-")}.md` : "report.md"), report);
  console.log(report.split("\n")[2]);

  for (const w of [...writes].sort(() => Math.random() - 0.5).slice(0, sample)) {
    console.log(`\n[${w.slice}] ${w.id}\n  Q: ${w.text.replace(/\s+/g, " ").slice(0, 220)}\n  H: ${w.hint}`);
  }

  if (!apply) return;
  if (!writes.length) return console.log("nothing to write");
  const tag = `h${Date.now().toString(36)}`;
  const sqlPath = join(tmpdir(), `hints-${batch}-${tag}.sql`);
  writeFileSync(sqlPath, `\\set ON_ERROR_STOP on\nBEGIN;\n${hintSql(writes, tag)}\nCOMMIT;\n`);
  const psql = ["C:/Program Files/PostgreSQL/17/bin/psql.exe", "psql"].find((p) => p === "psql" || existsSync(p))!;
  execFileSync(psql, [process.env.SUPABASE_DB_URL!, "-q", "-f", sqlPath], { stdio: ["ignore", "ignore", "inherit"] });
  console.log(`wrote ${writes.length} hints (one transaction)`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
