/**
 * Apply nda-maths-row-fixes-2027-01-01.ts to the live bank.
 *
 *   npx tsx scripts/reviews/apply-nda-maths-row-fixes-2027-01-01.ts            # dry run
 *   npx tsx scripts/reviews/apply-nda-maths-row-fixes-2027-01-01.ts --apply
 *
 * One transaction over SUPABASE_DB_URL. Rows are locked, each must still have
 * the content_hash recorded in data/2027-01-01-nda-maths-row-fixes.before.json
 * (that file is also the rollback copy), and a dry run performs every write and
 * rolls it back. Row ids never change. content_hash is recomputed when the text,
 * an option or the key changes. A changed solution re-ties its stored steps and
 * its animation, which are otherwise hidden as stale.
 *
 * After --apply: add the grace reasons to flawed.json, then
 *   npx tsx scripts/reviews/regrade-attempt.ts <mock-slug> --apply --allow-lower
 *   npx tsx scripts/mocks/regrace-flawed.ts --apply
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Client } from "pg";
import { solutionHash } from "../../src/lib/chat/boardAnswer";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { contentHash } from "../../src/lib/upload/hash";
import { literalNewlineFields } from "../../src/lib/upload/textGuard";
import { sentenceStarts, solutionFingerprint, stepTexts } from "../../src/lib/visuals/visual";
import type { SolutionVisual } from "../../src/lib/visuals/types";
import { latexToPlainText } from "../grounding/lib";
import { FIXES, type RowFix } from "./nda-maths-row-fixes-2027-01-01";

const APPLY = process.argv.includes("--apply");
const SHOW = process.argv.includes("--show");
const RUN_LABEL = "nda-maths-row-fixes-2027-01-01";
const MODEL = "claude-opus-5-6";
const BEFORE = join(process.cwd(), "scripts/reviews/data/2027-01-01-nda-maths-row-fixes.before.json");

type Opt = { l: string; t: string; c: boolean };
type Before = { i: string; id: string; kind: string; y: number | null; m: string | null; n: string; text: string; ctx: string | null; sol: string; hash: string; hint: string | null; o: Opt[]; tr: { lang: string; solution: string; hint: string | null }[] | null };

function check(ok: unknown, msg: string): asserts ok {
  if (!ok) throw new Error("REFUSING: " + msg);
}

const withNote = (label: string, note: string | undefined, sol: string) => (note ? `**${label}:** ${note}\n\n${sol}` : sol);

function solutionOf(f: RowFix, old: string): string {
  if (!f.sol && !f.note) return old;
  return withNote("Note", f.note, f.sol ?? old);
}

function lint(where: string, s: string) {
  check((s.match(/\\\(/g) ?? []).length === (s.match(/\\\)/g) ?? []).length, `${where}: unbalanced \\( \\)`);
  check(!/[—–]| -- |\r|\*\*$|undefined/.test(s), `${where}: dash, CR or stray marker`);
  check(!hasMethodNote(s), `${where}: method note`);
  check(literalNewlineFields({ text: s, context: null, solution: null } as never).length === 0, `${where}: literal \\n`);
}

/** Put the Hindi solution (and only it) back into the lane's own source file. */
const hindiFiles = new Map<string, string>();
function writeHindiSource(b: Before, sol: string) {
  const file = join(process.cwd(), `scripts/nda-hindi/solutions/${b.y}-${b.m === "Apr" ? 1 : 2}-maths.txt`);
  const src = hindiFiles.get(file) ?? readFileSync(file, "utf8").replace(/\r\n/g, "\n");
  const start = src.indexOf(`\nQ ${b.n}\n`);
  check(start >= 0, `${b.i}: Q ${b.n} not in ${file}`);
  const next = src.indexOf("\nQ ", start + 3);
  const end = next < 0 ? src.length : next;
  hindiFiles.set(file, src.slice(0, start) + `\nQ ${b.n}\nsolution: ${sol}\n` + src.slice(end));
}

async function run(db: Client) {
  await db.query("SET LOCAL lock_timeout = '5s'");
  const before = JSON.parse(readFileSync(BEFORE, "utf8")) as Before[];
  let n = 0;
  for (const f of FIXES) {
    const b = before.find((x) => x.i === f.i);
    check(b, `${f.i} not in the before file`);
    const live = (await db.query("SELECT text, context, solution, content_hash, plain_text, solution_visual, org_id, exam_id FROM questions WHERE id = $1 FOR UPDATE", [b.id])).rows[0];
    check(live && live.content_hash === b.hash && live.solution === b.sol && live.text === b.text, `${f.i} changed since it was read`);
    const key = b.o.filter((o) => o.c).map((o) => o.l).join("");
    check(key.length === 1, `${f.i} has key [${key}]`);

    const text = f.text ?? b.text;
    const opts = b.o.map((o) => ({ ...o, t: f.opts?.[o.l] ?? o.t }));
    const newKey = f.key ? f.key[1] : key;
    if (f.key) check(f.key[0] === key, `${f.i} key is ${key}, expected ${f.key[0]}`);
    const sol = solutionOf(f, b.sol);
    if (text !== b.text) lint(`${f.i} text`, text);
    if (sol !== b.sol) lint(`${f.i} solution`, sol);
    for (const t of Object.values(f.opts ?? {})) lint(`${f.i} option`, t);
    // The option a solution names must be the key.
    const named = sol.match(/(?:Hence \(|option \(?|Matches option )([A-D])\)?[.:, ]?(?![\s\S]*(?:Hence \([A-D]|Matches option [A-D]))/);
    if (sol !== b.sol && named) check(named[1] === newKey, `${f.i} solution ends on ${named[1]}, key is ${newKey}`);

    let hash = b.hash;
    if (text !== b.text || f.opts || f.key) {
      const h = (t: string, o: Opt[], k: string) => contentHash(t, o.map((x) => x.t), k);
      check(h(b.text, b.o, key) === b.hash, `${f.i} content_hash is not reproducible`);
      hash = h(text, opts, newKey);
      const clash = await db.query("SELECT id FROM questions WHERE content_hash = $1 AND org_id = $2 AND exam_id = $3 AND id <> $4", [hash, live.org_id, live.exam_id, b.id]);
      check(!clash.rows.length, `${f.i} new hash belongs to ${clash.rows[0]?.id}`);
    }
    const plain = live.plain_text && text !== b.text ? latexToPlainText([b.ctx, text].filter(Boolean).join("\n")) : live.plain_text;

    let visual: SolutionVisual | null = live.solution_visual;
    if (visual && sol !== b.sol) {
      check(f.visual, `${f.i} has an animation; say where its steps go`);
      const old = visual;
      const starts = sentenceStarts(sol);
      const from = f.visual.length ? f.visual : old.steps.map((_, k) => k);
      check(from.length === old.steps.length, `${f.i} animation has ${old.steps.length} steps`);
      visual = { ...old, steps: old.steps.map((s, k) => ({ ...s, from: from[k] })), fingerprint: solutionFingerprint(sol) };
      const cut = stepTexts(visual, sol);
      check(cut, `${f.i} animation steps do not cut the new text (${starts.length} sentences)`);
      if (SHOW) console.log(f.i, "ANIMATION", old.steps.map((s, k) => ({ beats: s.beats, text: cut[k] })));
    }

    // Writes.
    if (sol !== b.sol || text !== b.text || hash !== b.hash || f.hint) {
      await db.query("UPDATE questions SET text = $2, solution = $3, content_hash = $4, plain_text = $5, hint = $6, last_edited_at = now() WHERE id = $1", [b.id, text, sol, hash, plain, f.hint ?? b.hint]);
      n++;
    }
    if (visual && sol !== b.sol) await db.query("UPDATE questions SET solution_visual = $2 WHERE id = $1", [b.id, JSON.stringify(visual)]);
    for (const [l, t] of Object.entries(f.opts ?? {})) {
      const u = await db.query("UPDATE options SET text = $3 WHERE question_id = $1 AND label::text = $2", [b.id, l, t]);
      check(u.rowCount === 1, `${f.i} option ${l} not found`);
    }
    if (f.key) {
      const u = await db.query("UPDATE options SET is_correct = (label::text = $2) WHERE question_id = $1 AND is_correct <> (label::text = $2)", [b.id, newKey]);
      check(u.rowCount === 2, `${f.i} key flip touched ${u.rowCount} options`);
    }

    // Stored step-by-step set.
    const st = (await db.query("SELECT steps::text AS steps, solution_hash FROM question_steps WHERE question_id = $1", [b.id])).rows[0];
    if (st && sol !== b.sol) {
      check(f.steps, `${f.i} has a step set; say whether it still holds`);
      check(st.solution_hash === solutionHash(b.sol), `${f.i} step set was already stale`);
      let steps: string = st.steps;
      for (const [a, z] of f.steps) {
        check(steps.split(a).length === 2, `${f.i} steps: "${a}" is not there exactly once`);
        steps = steps.replace(a, () => z);
      }
      await db.query("UPDATE question_steps SET steps = $2::jsonb, solution_hash = $3, updated_at = now() WHERE question_id = $1", [b.id, steps, solutionHash(sol)]);
    }

    // Hindi. A row whose English text changes must have none, or it would differ.
    const hi = b.tr?.find((t) => t.lang === "hi");
    if (hi && (text !== b.text || f.opts)) check(false, `${f.i} has a Hindi text to change too`);
    if (hi && f.note) check(f.hi?.note, `${f.i} needs its Hindi notice`);
    if (hi && f.hi) {
      const s = withNote("टिप्पणी", f.hi.note, f.hi.sol ?? hi.solution);
      lint(`${f.i} hindi`, s);
      check(s.trimEnd().endsWith(`सही विकल्प: ${newKey}।`), `${f.i} Hindi solution does not end on ${newKey}`);
      await db.query("UPDATE question_translations SET solution = $2, hint = $3, updated_at = now() WHERE question_id = $1 AND lang = 'hi'", [b.id, s, f.hi.hint ?? hi.hint]);
      writeHindiSource(b, s);
    }

    const verdict = f.verdict ?? (f.key ? "key_fixed" : text !== b.text || f.opts ? "stem_fixed" : sol !== b.sol ? "solution_rewritten" : "defect_preserved");
    await db.query(
      "INSERT INTO question_reviews (question_id, run_label, derived_model, reviewed_content_hash, method, verdict, source, note) VALUES ($1,$2,$3,$4,'solution_audit',$5,'live',$6)",
      [b.id, RUN_LABEL, MODEL, hash, verdict, f.why]
    );
    const read = (await db.query("SELECT string_agg(label::text,'') AS k FROM options WHERE question_id = $1 AND is_correct", [b.id])).rows[0].k;
    check(read === newKey, `${f.i} reads back key ${read}`);
    console.log(`${f.i}  ${verdict}${f.key ? ` ${key}->${newKey}` : ""}${f.note ? " +notice" : ""}${f.grace ? " +grace" : ""}${f.hi ? " +hindi" : ""}`);
  }
  console.log(`\n${n} questions changed, ${FIXES.length} reviews.`);
}

async function main() {
  const url = process.env.SUPABASE_DB_URL;
  check(url, "SUPABASE_DB_URL is not set");
  const db = new Client({ connectionString: url });
  await db.connect();
  try {
    await db.query("BEGIN");
    await run(db);
    await db.query(APPLY ? "COMMIT" : "ROLLBACK");
    if (APPLY) for (const [file, s] of hindiFiles) writeFileSync(file, s);
    console.log(APPLY ? "COMMITTED." : "DRY RUN: every write ran and was rolled back.");
  } catch (e) {
    await db.query("ROLLBACK").catch(() => {});
    throw e;
  } finally {
    await db.end();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
