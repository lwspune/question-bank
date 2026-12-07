/**
 * Database functions may not grow new "optional filter" clauses: `(p_x IS NULL OR col = p_x)`.
 *
 * WHY: a function's statements run on a cached plan made without the argument's value, so the
 * planner cannot tell which filter is set and cannot use that filter's index. On 2026-12-07 the
 * three biggest readers on the database were all this shape (db:health, /tech-debt queries):
 * question_page_pool walked all 10,502 JEE rows to return 14 (10,628 buffers; 20 with the
 * subtopic index), get_my_pyq_progress walked all 159k questions for every student (130,454
 * buffers). Together with one homework read they were 60% of everything the database read.
 *
 * Instead: give each driving filter its own statement (plpgsql IF ... RETURN QUERY), or start
 * from the small set (the student's own rows) and look the rest up by key. A clause that only
 * trims rows an index has ALREADY narrowed is fine: end its line with `-- residual: <why>`.
 *
 * BASELINE lists the functions that had the shape when this test was written. Remove a name
 * when you fix it; never add one.
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const BASELINE = new Set([
  "match_chunks",
  "get_acquisition_snapshot",
  "defence_leads_after",
  "learn_my_progress",
  "sales_by_period",
  "sales_funnel_students",
  "get_chapter_topic_page",
  "get_chapter_topic_more",
]);

const OPTIONAL_FILTER = /\(\s*p_\w+\s+is\s+null\s+or\b/i;

/** Each function's newest definition across the migrations, by name. */
function latestDefinitions(dir: string): Map<string, { file: string; body: string }> {
  const latest = new Map<string, { file: string; body: string }>();
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".sql")).sort()) {
    const sql = fs.readFileSync(path.join(dir, file), "utf8");
    const head = /create\s+(?:or\s+replace\s+)?function\s+(?:public\.)?"?(\w+)"?\s*\(/gi;
    let m: RegExpExecArray | null;
    while ((m = head.exec(sql))) {
      const rest = sql.slice(m.index);
      const quote = rest.match(/\bas\s+(\$\w*\$)/i);
      if (!quote || quote.index === undefined) continue;
      const open = rest.indexOf(quote[1], quote.index + 2);
      const close = rest.indexOf(quote[1], open + quote[1].length);
      if (open < 0 || close < 0) continue;
      latest.set(m[1].toLowerCase(), { file, body: rest.slice(0, close + quote[1].length) });
    }
  }
  return latest;
}

describe("optional-filter ratchet (database functions)", () => {
  const defs = latestDefinitions(path.join(process.cwd(), "supabase", "migrations"));
  const offenders = [...defs]
    .filter(([, d]) => d.body.split("\n").some((l) => OPTIONAL_FILTER.test(l) && !/--\s*residual:/i.test(l)))
    .map(([name, d]) => `${name} (${d.file})`);

  it("finds the function definitions at all", () => {
    expect(defs.size).toBeGreaterThan(100);
  });

  it("no function outside the baseline filters with (p_x IS NULL OR ...)", () => {
    expect(offenders.filter((o) => !BASELINE.has(o.split(" ")[0]))).toEqual([]);
  });

  it("the baseline names only functions that still have the shape (remove a name once fixed)", () => {
    const still = new Set(offenders.map((o) => o.split(" ")[0]));
    expect([...BASELINE].filter((n) => !still.has(n))).toEqual([]);
  });
});
