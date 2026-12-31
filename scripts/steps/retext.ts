/**
 * Reword stored step sets that are too thin (2026-12-31, retext-lib.ts, RETEXT_BRIEF.md).
 *
 *   npx tsx --env-file=../Question_Bank/.env.local scripts/steps/retext.ts export --batch=jee-rt --exam="JEE Mains"
 *   npx tsx scripts/steps/retext.ts check --batch=jee-rt [--only=001,002]     reads files only (agents may run it)
 *   npx tsx --env-file=... scripts/steps/retext.ts apply --batch=jee-rt [--only=...] [--apply]   dry run without --apply
 *
 * export  slices of 25: questions-NNN.json (what a drafter reads) and meta-NNN.json (the stored set, for undo).
 *         A set is picked when a step says nothing and has no check, or the steps keep under 40% of the solution.
 *         --ends: sets thin only in their last step ("The answer is (C)."), slices of 75, one string each (RETEXT_ENDS_BRIEF.md).
 *         --all: every other thin set, also where the empty step has a check (whole rewrite, slices of 25).
 *         --unsaid: sets where a step never says the answer of the check the student has just done (whole rewrite);
 *         --asks: sets with a check that speaks of something unnamed ("Its molar mass is"), slices of 40; the worker writes
 *         asks-NNN.json {id: {"2": "The molar mass of glucose is"}} and, if a step must change, fixes-NNN.json (RETEXT_ASKS_BRIEF.md);
 *         --skip=a,b leaves out the sets those batches already rewrote.
 * check   every rule on drafts-NNN.json, and numbers that came from nowhere (read those).
 * apply   writes the clean drafts in one transaction, only over the very set each was made from.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { Client } from "pg";
import { isSharedRef, type SharedCheck, type StoredStepSet } from "../../src/lib/steps/core";
import { thinProblem } from "./lib";
import { draftTexts, fixedTexts, lateAnswers, newNumbers, retextProblems, retextSet, retextSql, unsaidAnswers, unseenChecks, type Asks, type RetextContext } from "./retext-lib";

const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const batch = get("batch");
if (!batch || !/^[a-z0-9-]+$/.test(batch)) throw new Error("--batch=<name> is required");
const dir = join(process.cwd(), "generated-papers", "steps", batch);
const read = <T>(f: string) => JSON.parse(readFileSync(join(dir, f), "utf8")) as T;

type Meta = { id: string; chapter: string; set: StoredStepSet; hash: string; md5: string; ctx: Omit<RetextContext, "bank"> & { options: string[] } };
type MetaFile = { rows: Meta[]; bank: SharedCheck[] };
type Drafts = Record<string, string[] | string | { flag: string }>;

async function open(): Promise<Client> {
  const db = new Client({ connectionString: process.env.SUPABASE_DB_URL, ssl: { rejectUnauthorized: false } });
  await db.connect();
  return db;
}

async function exportSets() {
  const exam = get("exam");
  if (!exam) throw new Error("--exam is required");
  const ends = process.argv.includes("--ends");
  const all = process.argv.includes("--all");
  const unsaid = process.argv.includes("--unsaid");
  const asks = process.argv.includes("--asks");
  const done = new Set((get("skip")?.split(",") ?? []).flatMap((b) => {
    const from = join(dir, "..", b);
    return readdirSync(from).filter((x) => /^meta-\d{3}\.json$/.test(x)).flatMap((x) => (JSON.parse(readFileSync(join(from, x), "utf8")) as MetaFile).rows.map((m) => m.id));
  }));
  const size = ends ? 75 : asks ? 40 : 25;
  if (existsSync(dir)) throw new Error(`${dir} exists: pick a new --batch`);
  const db = await open();
  const { rows } = await db.query(
    `with s as (
       select q.id, s2.name subject, c.name chapter, q.text, q.context, q.solution, q.question_format format, q.numeric_answer, q.numeric_answer_max,
              qs.steps, qs.solution_hash hash, md5(qs.steps::text) md5,
              (select json_agg(json_build_object('label', upper(o.label::text), 'text', o.text, 'correct', o.is_correct) order by o.label) from public.options o where o.question_id = q.id) options
         from public.question_steps qs join public.questions q on q.id = qs.question_id
         join public.exams e on e.id = q.exam_id join public.chapters c on c.id = q.chapter_id join public.subjects s2 on s2.id = q.subject_id
        where e.name = $1 and q.visibility = 'PUBLIC')
     select * from s where $2
       or (select sum(length(x ->> 'text')) from jsonb_array_elements(steps -> 'steps') x) < 0.4 * length(solution)
       or exists (select 1 from jsonb_array_elements(steps -> 'steps') with ordinality x(v, o)
                   where o < jsonb_array_length(steps -> 'steps') and length(v ->> 'text') < 30 and coalesce(v -> 'check', 'null'::jsonb) = 'null'::jsonb)
     order by subject, chapter, id`,
    [exam, ends || all || unsaid || asks]
  );
  // With a full last step in place, is anything else wrong? Then it needs the whole rewrite, not only an ending.
  const onlyEnd = (set: StoredStepSet, solution: string) =>
    thinProblem({ steps: set.steps.map((s, i) => (i === set.steps.length - 1 ? { ...s, text: "x".repeat(60) } : s)) }, solution) === null;
  const thin = (r: { steps: StoredStepSet; solution: string }) => thinProblem(r.steps, r.solution) && !(ends && !onlyEnd(r.steps, r.solution)) && !(all && onlyEnd(r.steps, r.solution));
  const bankRows = (await db.query(`select id, kind, concept, concept_name, question, options, right_option from public.step_checks`)).rows;
  await db.end();
  const bank = new Map<string, SharedCheck>(
    bankRows.map((b) => [b.id, { id: b.id, kind: b.kind, concept: b.concept, conceptName: b.concept_name, question: b.question, options: b.options, right: b.right_option }])
  );
  const picked = rows.filter((r) => !done.has(r.id) && (asks ? unseenChecks(r.steps, bank, `${r.text} ${r.context ?? ""} ${(r.options ?? []).map((o: { text: string }) => o.text).join(" ")}`).length > 0 : unsaid ? unsaidAnswers(r.steps, (r.steps as StoredStepSet).steps.map((s) => s.text), bank).length > 0 : thin(r)));
  mkdirSync(dir, { recursive: true });
  let n = 0;
  for (let i = 0; i < picked.length; i += size) {
    const part = picked.slice(i, i + size);
    const nnn = String(++n).padStart(3, "0");
    const metas: Meta[] = [];
    const forDrafter = part.map((r) => {
      const key = r.format === "mcq" ? (r.options ?? []).find((o: { correct: boolean }) => o.correct) : null;
      const num = r.format === "numeric" ? r.numeric_answer : null;
      metas.push({
        id: r.id, chapter: r.chapter, set: r.steps, hash: r.hash, md5: r.md5,
        ctx: {
          stem: r.text, context: r.context, correctLabel: key?.label ?? null, correctOptionText: key?.text ?? null,
          numericAnswer: num === null ? null : Number(num), numericAnswerMax: num === null || r.numeric_answer_max === null ? null : Number(r.numeric_answer_max),
          solution: r.solution, options: (r.options ?? []).map((o: { text: string }) => o.text),
        },
      });
      return {
        id: r.id, chapter: r.chapter, ...(asks ? { look: unseenChecks(r.steps, bank, `${r.text} ${r.context ?? ""} ${(r.options ?? []).map((o: { text: string }) => o.text).join(" ")}`) } : {}), context: r.context ?? undefined, text: r.text,
        options: key ? r.options.map((o: { label: string; text: string }) => `(${o.label}) ${o.text}`) : undefined,
        answer: key ? `(${key.label}) ${key.text}` : num !== null ? `${num}` : undefined,
        solution: ends ? undefined : r.solution,
        steps: (r.steps as StoredStepSet).steps.map((s) => {
          const c = isSharedRef(s.check) ? bank.get(s.check.use) : s.check;
          return { old: s.text, ...(c ? { askedBefore: c.question, itsAnswer: c.options[c.right].text, ...(asks ? { otherOptions: c.options.filter((_, k) => k !== c.right).map((o) => o.text), ...(isSharedRef(s.check) ? { shared: true } : {}) } : {}) } : {}) };
        }),
      };
    });
    const ids = new Set(metas.flatMap((m) => m.set.steps.flatMap((s) => (isSharedRef(s.check) ? [s.check.use] : []))));
    writeFileSync(join(dir, `questions-${nnn}.json`), JSON.stringify(forDrafter, null, 1));
    writeFileSync(join(dir, `meta-${nnn}.json`), JSON.stringify({ rows: metas, bank: [...bank.values()].filter((b) => ids.has(b.id)) } satisfies MetaFile));
  }
  console.log(`${rows.length} by length, ${picked.length} picked -> ${n} slices in ${dir}`);
}

/** The clean rewrites of the chosen slices, printing what is wrong with the rest. */
function checked() {
  const only = get("only")?.split(",").map((s) => s.padStart(3, "0"));
  const quiet = process.argv.includes("--quiet");
  const good: (Meta & { next: StoredStepSet })[] = [];
  // By question, not by slice: with look-NNN.json the numbers do not match.
  const asks: Record<string, Asks> = Object.assign({}, ...readdirSync(dir).filter((x) => /^asks-\d{3}\.json$/.test(x)).sort().map((x) => read<Record<string, Asks>>(x)));
  let bad = 0, flagged = 0, missing = 0, odd = 0, lateSets = 0;
  for (const f of readdirSync(dir).filter((x) => /^meta-\d{3}\.json$/.test(x)).sort()) {
    const nnn = f.slice(5, 8);
    if (only && !only.includes(nnn)) continue;
    const { rows, bank } = read<MetaFile>(f);
    if (!existsSync(join(dir, `drafts-${nnn}.json`)) && !rows.some((m) => asks[m.id])) continue;
    const maybe = <T,>(name: string) => (existsSync(join(dir, name)) ? read<Record<string, T>>(name) : {});
    const drafts: Drafts = maybe(`drafts-${nnn}.json`);
    const fixes = maybe<Record<string, string>>(`fixes-${nnn}.json`);
    const banks = new Map(bank.map((b) => [b.id, b]));
    for (const m of rows) {
      // A set only its checks or single steps were repaired in keeps its other words.
      const d = drafts[m.id] ?? (asks[m.id] || fixes[m.id] ? m.set.steps.map((s) => s.text) : undefined);
      if (!d) { missing++; console.log(`${nnn} ${m.id.slice(0, 8)} MISSING`); continue; }
      if (!Array.isArray(d) && typeof d !== "string") { flagged++; console.log(`${nnn} ${m.id.slice(0, 8)} FLAG ${d.flag}`); continue; }
      const texts = fixedTexts(draftTexts(m.set, d), fixes[m.id]);
      const why = retextProblems(m.set, texts, { ...m.ctx, bank: banks }, asks[m.id]);
      if (why.length) { bad++; console.log(`${nnn} ${m.id.slice(0, 8)} REFUSED ${why.join("; ")}`); continue; }
      const late = lateAnswers(m.set, texts, banks);
      if (late.length) { lateSets++; console.log(`${nnn} ${m.id.slice(0, 8)} ANSWER LATE? step ${late.join(", ")}`); }
      const silent = unsaidAnswers(m.set, texts, banks).filter((k) => !late.includes(k));
      if (silent.length && !quiet) console.log(`${nnn} ${m.id.slice(0, 8)} ANSWER NOT SAID? step ${silent.join(", ")}`);
      const next = retextSet(m.set, texts, asks[m.id])!;
      const unseen = unseenChecks(next, banks, [m.ctx.stem, m.ctx.context ?? "", ...m.ctx.options].join(" "));
      if (unseen.length && !quiet) console.log(`${nnn} ${m.id.slice(0, 8)} CHECK POINTS BACK? step ${unseen.join(", ")}`);
      const checkText = m.set.steps.flatMap((s) => { const c = isSharedRef(s.check) ? banks.get(s.check.use) : s.check; return c ? [c.question, ...c.options.map((o) => o.text)] : []; });
      const fresh = newNumbers(texts, [m.ctx.stem, m.ctx.context ?? "", m.ctx.solution, ...m.ctx.options, ...m.set.steps.map((s) => s.text), ...checkText]);
      if (fresh.length) { odd++; if (!quiet) console.log(`${nnn} ${m.id.slice(0, 8)} NEW NUMBERS ${fresh.join(", ")}`); }
      good.push({ ...m, next });
    }
  }
  console.log(`${good.length} clean (${odd} with new numbers, ${lateSets} maybe answered late) · ${bad} refused · ${flagged} flagged · ${missing} missing`);
  return good;
}

/** Sets whose check is answered a step late, as stored: one middle step each to repair, written to fixes-NNN.json. */
function late() {
  let n = 0;
  for (const f of readdirSync(dir).filter((x) => /^meta-\d{3}\.json$/.test(x)).sort()) {
    const nnn = f.slice(5, 8);
    const { rows, bank } = read<MetaFile>(f);
    const banks = new Map(bank.map((b) => [b.id, b]));
    const questions = new Map(read<{ id: string }[]>(`questions-${nnn}.json`).map((q) => [q.id, q]));
    const out = rows.flatMap((m) => {
      const steps = lateAnswers(m.set, m.set.steps.map((s) => s.text), banks);
      return steps.length ? [{ fixSteps: steps, ...questions.get(m.id) }] : [];
    });
    n += out.length;
    writeFileSync(join(dir, `late-${nnn}.json`), JSON.stringify(out, null, 1));
  }
  console.log(`${n} sets with a check maybe answered late`);
}

/** The drafted sets with a check that points at something unnamed: look-<name>.json, slices of 40, with the NEW steps (RETEXT_ASKS_BRIEF.md). */
function look() {
  const banks = new Map(readdirSync(dir).filter((x) => /^meta-\d{3}\.json$/.test(x)).flatMap((x) => read<MetaFile>(x).bank.map((b) => [b.id, b] as const)));
  const out = checked().flatMap((m) => {
    const steps = unseenChecks(m.next, banks, [m.ctx.stem, m.ctx.context ?? "", ...m.ctx.options].join(" "));
    if (!steps.length) return [];
    return [{
      id: m.id, look: steps, chapter: m.chapter, context: m.ctx.context ?? undefined, text: m.ctx.stem, options: m.ctx.options,
      steps: m.next.steps.map((s) => {
        const c = isSharedRef(s.check) ? banks.get(s.check.use) : s.check;
        return {
          text: s.text,
          ...(c ? { askedBefore: c.question, itsAnswer: c.options[c.right].text, otherOptions: c.options.filter((_, k) => k !== c.right).map((o) => o.text), ...(isSharedRef(s.check) ? { shared: true } : {}) } : {}),
        };
      }),
    }];
  });
  let n = 0;
  for (let i = 0; i < out.length; i += 40) writeFileSync(join(dir, `look-${String(++n).padStart(3, "0")}.json`), JSON.stringify(out.slice(i, i + 40), null, 1));
  console.log(`${out.length} sets to look at -> ${n} files`);
}

async function apply() {
  const good = checked();
  if (!process.argv.includes("--apply")) return console.log("dry run: nothing written");
  const tag = `r${Date.now().toString(36)}`;
  const db = await open();
  let changed = 0;
  try {
    await db.query("begin");
    for (let i = 0; i < good.length; i += 100) {
      const res = await db.query(retextSql(good.slice(i, i + 100).map((g) => ({ id: g.id, set: g.next, hash: g.hash, oldMd5: g.md5 })), tag));
      for (const r of Array.isArray(res) ? res : [res]) changed += r.rowCount ?? 0;
    }
    await db.query("commit");
  } catch (e) {
    await db.query("rollback");
    throw e;
  } finally {
    await db.end();
  }
  console.log(`reworded ${changed} of ${good.length} (the rest changed since the export)`);
}

const mode = process.argv[2];
const run = mode === "export" ? exportSets : mode === "check" ? async () => void checked() : mode === "late" ? async () => late() : mode === "look" ? async () => look() : mode === "apply" ? apply : null;
if (!run) throw new Error("export | check | late | look | apply");
run().catch((e) => { console.error(e); process.exit(1); });
