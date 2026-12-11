/**
 * Escape money / puzzle-symbol dollar signs as `\$` across the bank (2026-12-11).
 *
 * WHY. The renderer reads a bare `$` as the start of a maths zone (the BARE_DOLLAR
 * probe in scripts/lib/textProbes.ts). Where two bare dollars sit on one line,
 * the text between them is drawn as maths on the site and in Word/PDF downloads
 * (a CLAT passage, IMAT prices, SSC/MPSC "A $ B" puzzles). The bank's convention
 * since 2026-10-18 is `\$` for a dollar that is not maths; 150 rows already use it.
 * Rows listed in MATH_ROWS hold real `$..$` maths instead, and are rewritten to
 * `\(..\)`, the bank's own delimiter.
 *
 * content_hash IS NOT RECOMPUTED, on purpose. The transcriptions these rows came
 * from still hold the bare dollar, so a re-ingest of the same source hashes to
 * the stored value and dedupes onto the row. Recomputing it would make that
 * re-ingest insert a duplicate. Rendering is unchanged except where it was wrong.
 *
 * USE. Export the rows with the read-only query beside this file (PostgREST times
 * out scanning ~150k long-form rows for a `$`; psql as the owner does not):
 *   psql "$SUPABASE_DB_URL" -At -f scripts/reviews/escape-dollar-signs.export.sql > rows.json
 *   npx tsx scripts/reviews/escape-dollar-signs.ts --rows=rows.json --out=<dir>
 * Writes <dir>/plan.json (every change, old and new), <dir>/rollback.sql and
 * <dir>/apply.sql. Writes NOTHING to the database: apply.sql is run with psql
 * after a person reads the plan. Each UPDATE matches on the old value and the
 * file raises if any row has changed since the plan was made.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { dollarMathToParens, escapeBareDollars, hasBareDollar } from "../lib/textProbes";
import { questionSlug } from "../../src/lib/questionPages/slug";

/** Rows whose dollars are maths, read one by one on 2026-12-11 (an NDA practice row). */
const MATH_ROWS = new Set<string>(["b4d28c47-c1e4-44f5-9596-e1b90b104faa"]);

/**
 * Fields whose `$` is the wreck of an old Word conversion (a lost `\[`, a stray
 * delimiter), repaired by hand. Each repair names the exact text it expects, so
 * a row edited since 2026-12-11 is refused, never overwritten.
 */
const HAND_REPAIRS: Record<string, (old: string) => string> = {
  "questions:1fff5727-1f53-4132-a497-75a395995c04:solution": (o) => wrapDisplay(o, ""),
  "questions:b89c59f7-4ab5-42c9-8d58-1bb95f5dc2a6:solution": (o) => wrapDisplay(o, ""),
  "questions:4dbef39a-4251-425d-8e60-4a15df607c72:solution": (o) =>
    wrapDisplay(expectStart(o, "We have~}").replace(/^We have~\}/, "\\begin{matrix} & "), "We have\n"),
  "questions:93c0d853-220c-4291-8460-7927828428de:text": (o) =>
    must(o, "expressed as: $\\(", "\\)\\( The reaction is ______. \\)")
      .replace("expressed as: $\\(", "expressed as: \\(")
      .replace("\\)\\( The reaction is ______. \\)", "\\). The reaction is ______."),
  "questions:fe03fd57-b958-48e5-a192-09d084d53534:solution": (o) =>
    must(o, "$\\begin{matrix}", "\\end{matrix}$")
      .replace("$\\begin{matrix}", "\\[\\begin{matrix}")
      .replace("\\end{matrix}$", "\\end{matrix}\\]")
      .replace("\\left{ (1 + tanx)^{1/tanx} \\right}", "\\left\\{ (1 + tanx)^{1/tanx} \\right\\}"),
  // Also corrects a wrong middle step (it said 729 squared; (27|A|)^2 = 729|A|^2). Answer 1 stands.
  "questions:b4d28c47-c1e4-44f5-9596-e1b90b104faa:solution": (o) => {
    must(o, "729^{2}|A|^{2} \\cdot \\frac{1}{729}");
    return (
      "\\(|2B\\cdot\\mathrm{adj}(3A)| = |2B|\\cdot|\\mathrm{adj}(3A)|\\). For a \\(3\\times3\\) matrix, " +
      "\\(|kM| = k^{3}|M|\\) and \\(|\\mathrm{adj}(M)| = |M|^{2}\\). So \\(|2B| = 2^{3}|B| = 8\\cdot\\frac{1}{729}\\), " +
      "and \\(|\\mathrm{adj}(3A)| = |3A|^{2} = (3^{3}|A|)^{2} = 729|A|^{2}\\). " +
      "Multiplying: \\(8\\cdot\\frac{1}{729}\\cdot 729|A|^{2} = 8|A|^{2}\\). " +
      "With \\(|A| = \\frac{1}{2\\sqrt{2}}\\), \\(|A|^{2} = \\frac{1}{8}\\), giving \\(8\\cdot\\frac{1}{8} = 1\\)."
    );
  },
  "options:20517ac9-6fe2-4ad2-ad3d-36fa761964a4:text": (o) => exact(o, "C_{11}H_{8}$$", "\\(C_{11}H_{8}\\)"),
  "options:e2e2a1e1-c19e-4ed2-ade1-d26201d69fc2:text": (o) =>
    exact(o, "\\(\\)3A + 2B \\rightarrow C$", "\\(3A + 2B \\rightarrow C\\)"),
};

/**
 * Left as they are: a pandoc grid table whose maths delimiters are scrambled
 * across cells. It needs rebuilding from the paper (DASHED_TABLE, scripts/table-fix/),
 * and escaping its one dollar would not make it readable.
 */
const LEAVE = new Set<string>(["questions:ddd2930c-8910-4f15-989c-863875fa6c1f:text"]);

/** An OCR misreading of "higher" (five copies of one passage). */
const TYPOS: [string, string][] = [["hi$her", "higher"]];

function must(o: string, ...parts: string[]): string {
  for (const p of parts) if (!o.includes(p)) throw new Error(`hand repair: expected "${p}" in: ${o.slice(0, 80)}`);
  return o;
}
function exact(o: string, expected: string, next: string): string {
  if (o !== expected) throw new Error(`hand repair: expected exactly "${expected}", found "${o}"`);
  return next;
}
function expectStart(o: string, start: string): string {
  if (!o.startsWith(start)) throw new Error(`hand repair: expected "${start}" at the start of: ${o.slice(0, 80)}`);
  return o;
}
/** A lone `\begin{matrix}...\end{matrix}$` solution: lost its opening `\[`, closes on a `$`. */
function wrapDisplay(o: string, lead: string): string {
  const body = must(o, "\\begin{matrix}").replace(/\\text\{~+ ?\}/g, "");
  if (!body.endsWith("\\end{matrix}$")) throw new Error(`hand repair: no closing $ in: ${o.slice(-60)}`);
  return `${lead}\\[${body.slice(0, -1)}\\]`;
}

/** `keys` = the table's primary key; the first is also the question/option id MATH_ROWS names. */
type Target = { table: string; keys: string[]; fields: string[] };
const TARGETS: Target[] = [
  { table: "questions", keys: ["id"], fields: ["text", "context", "solution"] },
  { table: "options", keys: ["id"], fields: ["text"] },
  { table: "question_translations", keys: ["question_id", "lang"], fields: ["text", "context", "solution"] },
  { table: "option_translations", keys: ["option_id", "lang"], fields: ["text"] },
];

type Change = {
  table: string;
  key: Record<string, string>;
  field: string;
  mathRow: boolean;
  old: string;
  new: string;
};

/** A SQL string literal (standard_conforming_strings is on: only quotes double). */
const lit = (s: string) => `'${s.replace(/'/g, "''")}'`;

function updateSql(c: Change, from: string, to: string): string {
  const where = Object.entries(c.key).map(([k, v]) => `${k} = ${lit(v)}`).join(" and ");
  const label = Object.values(c.key).join("/");
  return [
    `update public.${c.table} set ${c.field} = ${lit(to)}`,
    `  where ${where} and ${c.field} = ${lit(from)};`,
    `get diagnostics n = row_count;`,
    `if n <> 1 then raise exception '${c.table} ${label} ${c.field}: expected 1 row, got %', n; end if;`,
  ].join("\n");
}

function wrap(body: string[]): string {
  return [
    "begin;",
    "set local lock_timeout = '5s';",
    "do $do$",
    "declare n int;",
    "begin",
    ...body,
    "end",
    "$do$;",
    "commit;",
    "",
  ].join("\n");
}

function main() {
  const arg = (name: string) => {
    const a = process.argv.find((x) => x.startsWith(`--${name}=`));
    if (!a) throw new Error(`--${name}=<path> is required`);
    return a.slice(name.length + 3);
  };
  const outDir = arg("out");
  const exported = JSON.parse(readFileSync(arg("rows"), "utf8")) as Record<string, Record<string, unknown>[]>;

  const changes: Change[] = [];
  const insideMath: string[] = [];
  for (const t of TARGETS) {
    const rows = exported[t.table];
    if (!Array.isArray(rows)) throw new Error(`export has no ${t.table}`);
    for (const r of rows) {
      const key = Object.fromEntries(t.keys.map((k) => [k, String(r[k])]));
      const id = key[t.keys[0]];
      for (const f of t.fields) {
        const old = r[f];
        if (typeof old !== "string" || !old.includes("$")) continue;
        const where = `${t.table}:${id}:${f}`;
        if (LEAVE.has(where)) continue;
        const mathRow = MATH_ROWS.has(id);
        const hand = HAND_REPAIRS[where];
        const untypo = TYPOS.reduce((acc, [a, b]) => acc.split(a).join(b), old);
        const next = hand ? hand(old) : mathRow ? dollarMathToParens(untypo) : escapeBareDollars(untypo);
        if (next !== old) changes.push({ table: t.table, key, field: f, mathRow, old, new: next });
        // A bare dollar INSIDE \(..\) survives both helpers: report it for a person.
        if (!mathRow && /(?<!\\)\$/.test(next) && !hasBareDollar(next)) insideMath.push(`${t.table} ${Object.values(key).join("/")} ${f}`);
      }
    }
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "plan.json"), JSON.stringify(changes, null, 2));
  writeFileSync(join(outDir, "apply.sql"), wrap(changes.map((c) => updateSql(c, c.old, c.new))));
  writeFileSync(join(outDir, "rollback.sql"), wrap(changes.map((c) => updateSql(c, c.new, c.old))));

  const byTable = new Map<string, number>();
  for (const c of changes) byTable.set(c.table, (byTable.get(c.table) ?? 0) + 1);
  console.log(`changes: ${changes.length} (${[...byTable].map(([k, v]) => `${k} ${v}`).join(", ")})`);
  // A question page's URL carries words of the stem. A changed slug still works
  // (the old URL 308s to the new one), but none is expected here: count them.
  const slugMoves = changes.filter(
    (c) => c.table === "questions" && c.field === "text" && questionSlug(c.old) !== questionSlug(c.new)
  );
  console.log(`question-page URLs whose words change: ${slugMoves.length}`);
  for (const c of slugMoves) console.log(`  ${c.key.id}: ${questionSlug(c.old)} -> ${questionSlug(c.new)}`);
  console.log(`maths rows rewritten: ${changes.filter((c) => c.mathRow).length}`);
  const used = new Set(changes.map((c) => `${c.table}:${Object.values(c.key)[0]}:${c.field}`));
  const unused = Object.keys(HAND_REPAIRS).filter((k) => !used.has(k));
  if (unused.length) throw new Error(`hand repairs that found no row: ${unused.join(", ")}`);
  console.log(`bare dollar inside \\(..\\), left for a person: ${insideMath.length}`);
  for (const s of insideMath) console.log(`  ${s}`);
  console.log(`wrote ${join(outDir, "plan.json")}, apply.sql, rollback.sql`);
}

main();
