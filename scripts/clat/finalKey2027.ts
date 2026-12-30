/**
 * CLAT 2027's five rows where our blind answer and the Consortium's final key
 * (18 Dec 2026) differ, as one guarded SQL transaction for psql.
 *
 *   npx tsx scripts/clat/finalKey2027.ts > <file>.sql      # writes nothing to any database
 *   psql "$SUPABASE_DB_URL" -v ON_ERROR_STOP=1 -f <file>.sql
 *   npx tsx scripts/mocks/regrace-flawed.ts --apply        # then the mock's grace
 *
 * Every row is what data/2027.adjudication.json rules, joined by assembleYear.
 * A row is touched only while it still carries the content_hash of the question
 * we solved with our own answer; anything else rolls the whole run back. Q6 and
 * Q33 change answer, so their hash changes with it (contentHash includes it).
 */
import { contentHash } from "../../src/lib/upload/hash";
import { officialKey } from "../../src/lib/scoreCalc/clat";
import { KEY_NOTICES } from "./config";
import { loadAdjudications, loadDerived, loadPaper } from "./io";
import { assembleYear, type ClatKey } from "./lib";

/** Bank row of each disputed question, by Set O number. */
export const ROW_IDS: Readonly<Record<string, string>> = {
  "6": "6ada68ce-529a-4961-8474-566489b2dd83",
  "33": "f9b04d27-31df-4e15-ba46-852d9e5c4deb",
  "37": "6820fa16-7491-4be8-a92a-5bf3e77a7067",
  "82": "5906b061-ab39-42c9-8198-4fc69750a186",
  "88": "a46f316d-2b0b-4ba1-9f2b-88fd6fb2d291",
};

const RUN = "clat-2027-final-key-2026-12-30";
const lit = (s: string) => `'${s.replace(/'/g, "''")}'`;

export function finalKeySql(): string {
  const key: ClatKey = Object.fromEntries(officialKey().map((k) => [String(k.number), k.label!]));
  const derived = loadDerived(2027);
  const adjudications = loadAdjudications(2027);
  const { rows, issues } = assembleYear({ paper: loadPaper(2027), key, derived, adjudications });
  if (issues.length) throw new Error(issues.join("\n"));

  const out = ["begin;", "set local statement_timeout = '60s';", "do $clat$", "declare n int;", "begin"];
  for (const [ref, id] of Object.entries(ROW_IDS)) {
    const row = rows.find((r) => r.ref === ref)!;
    const ours = derived.find((d) => d.ref === ref)!.label;
    const texts = row.options.map((o) => o.text);
    const before = contentHash(row.text, texts, ours);
    const after = contentHash(row.text, texts, row.answer);
    const why = adjudications.find((a) => a.ref === ref)!.why!;
    out.push(
      `  -- Q${ref}: ours ${ours}, final key ${key[ref]}, kept ${row.answer}`,
      `  update public.questions set solution = ${lit(row.solution)}, content_hash = ${lit(after)}`,
      `    where id = ${lit(id)} and content_hash = ${lit(before)}`,
      `      and exists (select 1 from public.options o where o.question_id = ${lit(id)} and o.is_correct and o.label = ${lit(ours)});`,
      `  get diagnostics n = row_count; if n <> 1 then raise exception 'Q${ref}: not the row we solved'; end if;`,
    );
    if (row.answer !== ours) {
      out.push(
        `  update public.options set is_correct = (label = ${lit(row.answer)}) where question_id = ${lit(id)};`,
        `  get diagnostics n = row_count; if n <> 4 then raise exception 'Q${ref}: % options', n; end if;`,
      );
    }
    out.push(
      `  if (select count(*) from public.options where question_id = ${lit(id)} and is_correct and label = ${lit(row.answer)}) <> 1`,
      `    or (select count(*) from public.options where question_id = ${lit(id)} and is_correct) <> 1 then raise exception 'Q${ref}: key'; end if;`,
      `  insert into public.question_reviews (question_id, reviewed_content_hash, method, verdict, run_label, source, note)`,
      `    values (${lit(id)}, ${lit(after)}, 'source_key_crosscheck', ${lit(row.answer !== ours ? "key_fixed" : "defect_preserved")}, ${lit(RUN)}, 'live', ${lit(`${why} Key: ${KEY_NOTICES[2027].source}`)});`,
    );
  }
  out.push("end $clat$;", "commit;", "");
  return out.join("\n");
}

if (require.main === module) process.stdout.write(finalKeySql());
