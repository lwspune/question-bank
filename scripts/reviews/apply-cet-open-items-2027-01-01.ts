/**
 * Second pass on the live MHT-CET bank, after cet-row-fixes-2027-01-01:
 * bookkeeping text taken out of solutions, two wrong answers of the papers
 * corrected (fddcd535, 63af4656), one stray picture removed, four pictures redrawn.
 *
 *   npx tsx --env-file=<main checkout>/.env.local scripts/reviews/apply-cet-open-items-2027-01-01.ts --record   # write the before file
 *   ... (no flag)   dry run: every write runs and is rolled back; no picture is uploaded
 *   ... --apply
 *
 * One transaction. Each row must still read as recorded in
 * data/2027-01-01-cet-open-items.before.json (also the rollback copy).
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { Client } from "pg";
import { solutionHash } from "../../src/lib/chat/boardAnswer";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { parseStoredSteps, type StoredStep } from "../../src/lib/steps/core";
import { uploadImage } from "../../src/lib/storage/images";
import { contentHash } from "../../src/lib/upload/hash";
import { literalNewlineFields } from "../../src/lib/upload/textGuard";
import { checkVisual, parseSolutionVisual, sentenceStarts, solutionFingerprint, stepTexts } from "../../src/lib/visuals/visual";
import type { SolutionVisual } from "../../src/lib/visuals/types";

const APPLY = process.argv.includes("--apply");
const SHOW = process.argv.includes("--show");
const RECORD = process.argv.includes("--record");
const RUN_LABEL = "cet-open-items-2027-01-01";
const MODEL = "claude-opus-5-6";
const HERE = dirname(fileURLToPath(import.meta.url));
const BEFORE = join(HERE, "data/2027-01-01-cet-open-items.before.json");
const FIGURES = join(HERE, "../mhtcet/figures");

/** Cut from here to the end of the solution: notes about how our copy was repaired. */
const TAIL: Record<string, string> = {
  e836cd3a: " (Note: original bank",
  c8dfd5a5: " (Note: original bank",
  "78bb5355": " [Key corrected",
  b8bb9e13: " [The earlier working",
  "10821b88": " [Bank stem repaired",
  "2ebb5fd9": " [The 22 April 2025",
  "5ec64bdb": " [Bank stem repaired",
  "68b7c0ea": "\n\n[Note: the key step",
  "84542570": " [Bank stem repaired",
  "88fcd5d1": " [Bank row repaired",
  "8fd7d1ea": " [Bank stem repaired",
  "9ae6a2fb": " [The 12 May 2024",
  "23968cca": " [Bank stem repaired",
  "24f93f6a": " [Bank options repaired",
  "35dd07e0": " [Bank stem repaired",
  "7eb6c323": " [Repaired 2026-09-25",
  a5c33db2: " [Bank stem repaired",
  ce0daebc: " [Repaired 2026-09-25",
  b8585ff7: " [Key corrected",
  "5cd2bd76": " (Note: original bank",
  "970354d5": " [Bank stem repaired",
  "170aba89": " (Note: original bank",
  "38b052e3": " (Note: original bank",
  "097ed633": " The 2021 answer key prints",
  ae538665: " The 2021 answer key prints",
};

/** Put above the solution, where the paper's print or answer differs. */
const NOTICE: Record<string, string> = {
  "2ebb5fd9": "**Note:** The paper leaves out the value \\(a\\) at \\(x=0\\) and prints the third piece there. The question is shown in its intended form.",
  "9ae6a2fb": "**Note:** The paper misprints the third piece as \\(\\dfrac{\\sqrt{x}}{\\sqrt{16-\\sqrt{x}-4}}\\). The question is shown in its intended form.",
  "097ed633": "**Note:** The paper's answer is (d) \\(\\frac{3\\pi}{5}\\), which is the value of \\(2k\\), not of \\(k\\). The correct answer is (b).",
  ae538665: "**Note:** The paper's answer is (b) \\(\\frac{\\mu_0 N^2 R^2}{2r}\\), which has \\(R\\) and \\(r\\) swapped. The correct answer is (d).",
};

const official = (...ids: string[]) => Object.fromEntries(ids.map((i) => [i, [[", the official key.", "."]] as [string, string][]]));
const asGiven = (...ids: string[]) => Object.fromEntries(ids.map((i) => [i, [[", as the answer key gives.", "."]] as [string, string][]]));

const SWAP: Record<string, [string, string][]> = {
  ...official("73fb48a1", "4bda0e4e", "30e860c4", "4a991454", "892ce0f0", "39f9e6b6", "bfff4ba0", "60333c19", "07ff670e", "5dc43001", "c3dd7611", "12bef5c4"),
  ...asGiven("164f6ad7", "d7df627b", "944559d2", "4529c10f", "fa61feb4", "27afec8d", "d699876e"),
  "49aa5393": [["The answer shown follows the paper's key, D.", "The paper's answer is D."], [" Answer key: D. Matches", " Matches"]],
  "27360110": [["as the key assumes", "as the paper assumes"]],
  "009b24ef": [["the key, 16, also counts", "the paper's answer, 16, also counts"]],
  "678336f0": [["the paper's key, which comes", "the paper's answer, which comes"], ["\\), the paper's key.", "\\), the paper's answer."]],
  cae91631: [["the paper's key, which comes", "the paper's answer, which comes"], ["\\), the paper's key.", "\\), the paper's answer."]],
  a62592a9: [[" Answer key gives (b) \\({}^{11}C_6(0.24)^5\\).", ""]],
  "8c15af00": [["and the official key is (a)", "and the paper's answer is (a)"]],
  "6fb70707": [["The key is the distance", "That is the distance"]],
  "42c20362": [["the paper's key, as below", "the paper's answer, as below"]],
  df9f272b: [[", the paper's key.", "."]],
  "552c2240": [["No key was published", "No answer was published"], [", and no answer key was published for this 2021 sitting; the stored key (a) cannot be derived from the question as printed.", "."]],
  "9b67e26a": [["the keyed option prints", "option B prints"], ["the paper's key.", "the paper's answer."]],
  a1c23cd0: [["the paper's key, C.", "the paper's answer, C."], ["it is the keyed option;", "it is the paper's answer;"]],
  "57b5b433": [["and is the paper's key.", "and is the paper's answer."], [", and is keyed.", "."]],
  "5827a244": [["the paper's key, B.", "the paper's answer, B."], ["; (b) is keyed.", "."]],
  e9300477: [["the paper's key, Buna-S.", "the paper's answer, Buna-S."], [" — but Buna-S is also copolymer; the answer key gives D. Matches option D.", ". The paper's answer is Buna-S, option D."]],
  "7182aa85": [[" Answer key gives D: Perspex.", ""]],
  "30bf4c16": [["the paper's key.", "the paper's answer."], ["Paper error: the official key marks (c), which is kept here as the paper's answer; the chemistry points to the ester of the phenol, which is not offered.", "The paper marks (c), but the ester of the phenol is not offered."]],
  d709a35d: [["the paper's key.", "the paper's answer."], ["the source paper's key is (a) \\(2.66\\,\\text{dm}^3\\), preserved as printed (it follows only from a bar\\(\\to\\)atm unit substitution). Matches option A (official key): \\(2.66\\,\\text{dm}^3\\).", "the paper's answer is (a) \\(2.66\\,\\text{dm}^3\\)."]],
  "4a7984dc": [["The paper's key, \\(-(x+y)\\) kJ,", "The paper's answer, \\(-(x+y)\\) kJ,"], ["Note: the source paper prints inconsistent state symbols — (i) shows \\(\\text{CO}_2(s)\\) and (ii) shows \\(\\tfrac{1}{2}\\text{O}_2(s)\\) with \\(\\text{CO}_2(s)\\) — a misprint, since these species are gases here. Reading with the intended gaseous states, Hess's law", "With these equations, Hess's law"], ["option A (official key):", "option A:"]],
  e1fd3dae: [["The keyed statement is not correct as printed", "The statement in the paper's answer is not correct as printed"], ["The paper's key is option (c).", "The paper's answer is option (c)."]],
  "5c6437c8": [["its answer key gives (b) 0", "its answer is (b) 0"], ["The answer shown follows the paper's key.", "The answer shown follows the paper's answer."], ["The paper's key is option B, 0.", "The paper's answer is option B, 0."]],
  cb40e760: [[" Answer key: B. Matches", " Matches"]],
  "9e824724": [["Note: source paper has a formatting issue ('.772') — the answer key solution confirms \\(k=2.772\\times10^{-3}\\). Matches", "Matches"]],
};

/** Whole new solutions. */
const WHOLE: Record<string, string> = {
  "8dd97083":
    "A vector in the plane of the two given vectors is \\(\\vec{v} = s(\\hat{i}+\\hat{j}+\\hat{k}) + t(2\\hat{i}+\\hat{j}+\\hat{k}) = (s+2t)\\hat{i} + (s+t)\\hat{j} + (s+t)\\hat{k}\\). It is perpendicular to \\(\\hat{i}+\\hat{j}-\\hat{k}\\), so \\((s+2t)+(s+t)-(s+t) = 0\\), which gives \\(s = -2t\\). Then \\(\\vec{v} = t(-\\hat{j}-\\hat{k})\\), and its length is \\(\\sqrt{2}\\,|t|\\). The unit vector is \\(\\pm\\frac{1}{\\sqrt{2}}(-\\hat{j}-\\hat{k})\\), option A.",
  fddcd535:
    "**Note:** The paper's answer is (a), which takes the whole wire as moving at the bob's speed. The wire turns about its fixed end, so the e.m.f. is half of that, option (b).\n\n" +
    "At the extreme, the bob is at height \\(h = L(1-\\cos\\theta) = 2L\\sin^2\\left(\\frac{\\theta}{2}\\right)\\). At the lowest point, energy conservation gives \\(\\frac{1}{2}mv^2 = mgh\\), so the bob's speed is \\(v = 2\\sqrt{gL}\\,\\sin\\left(\\frac{\\theta}{2}\\right)\\). " +
    "The wire turns about its fixed end with \\(\\omega = \\frac{v}{L}\\), and a point at distance \\(x\\) from that end moves at \\(\\omega x\\). So the induced e.m.f. is \\(\\int_0^L B\\omega x\\,dx = \\frac{1}{2}B\\omega L^2 = \\frac{1}{2}BLv\\). " +
    "Its maximum is \\(\\frac{1}{2}BL\\cdot 2\\sqrt{gL}\\,\\sin\\left(\\frac{\\theta}{2}\\right) = BL\\sqrt{gL}\\,\\sin\\left(\\frac{\\theta}{2}\\right)\\), option (b).",
  "63af4656":
    "**Note:** The paper's answer is (a), but that names an open chain of four carbons, and the drawing shows a ring. The correct answer is (d).\n\n" +
    "The drawing is a four-membered ring, so the parent is cyclobutane. One ring carbon carries \\(-\\mathrm{OCH_3}\\), and the carbon next to it carries two methyl groups. " +
    "Numbering from the carbon with two methyl groups gives the locants 1, 1, 2; numbering from the methoxy carbon gives 1, 2, 2. The lower set is 1, 1, 2. " +
    "So the name is 2-methoxy-1,1-dimethylcyclobutane, option (d).",
};

const KEY: Record<string, [string, string]> = { fddcd535: ["A", "B"], "63af4656": ["A", "D"] };

const HINT: Record<string, string> = {
  fddcd535:
    "The e.m.f. is greatest at the lowest point, where the bob is fastest. Get the bob's speed there by energy conservation. The wire turns about its fixed end, so its points do not all move at that speed: use \\(e = \\frac{1}{2}B\\omega L^2\\) with \\(\\omega = \\frac{v}{L}\\).",
};

const STEPS: Record<string, (s: StoredStep[]) => StoredStep[]> = {
  fddcd535: (s) => [
    s[0],
    s[1],
    {
      text: "The wire turns about its fixed end with \\(\\omega = \\dfrac{v}{L}\\), so a point at distance \\(x\\) from that end moves at \\(\\omega x\\), not at \\(v\\). The e.m.f. is \\(\\displaystyle\\int_0^L B\\omega x\\,dx = \\dfrac{1}{2}B\\omega L^2 = \\dfrac{1}{2}BLv\\).",
      check: null,
    },
    {
      text: "It is largest at the lowest point: \\(\\varepsilon_{max} = \\dfrac{1}{2}BL\\cdot 2\\sqrt{gL}\\,\\sin\\dfrac{\\theta}{2} = BL\\sqrt{gL}\\,\\sin\\dfrac{\\theta}{2}\\). The answer is (B). The paper marks (A), which takes the whole wire as moving at the bob's speed.",
      check: null,
    },
  ],
};

type Anim = { params: { lines: Record<string, string>[]; answer: string }; answer: { label: string; value: number }; steps: { from: number }[] };
const VISUAL: Record<string, (v: Anim) => void> = {
  fddcd535: (v) => {
    Object.assign(v.params.lines[2], {
      f: "1/2*B*L*(2*sin(th/2)*sqrt(g*L))",
      tex: "\\varepsilon_{\\max} = \\tfrac12 B\\omega L^2 = \\tfrac12 BLv = BL\\sqrt{gL}\\sin\\dfrac\\theta2",
      value: "B*L*sqrt(g*L)*sin(th/2)",
    });
    v.params.answer = "B*L*sqrt(g*L)*sin(th/2)";
    v.answer = { label: "BL√(gL) sin(θ/2)", value: 3 * 2 * Math.sqrt(20) * 0.5 };
  },
};
/** Sentence each animation step starts at, for a rewritten solution (0 = the notice). */
const FROM: Record<string, number[]> = { fddcd535: [0, 3, 4] };

/** null = the question needs no picture. */
const IMAGE: Record<string, string | null> = {
  cfa1f49a: null,
  "09f7c65a": "corrections/2025-apr-22-s1-q82.png",
  "592bc9d5": "corrections/2023-may-9-s1-q38.png",
  "6ca8afbd": "2026/2026-apr-18-s1/q135.png",
  c80fd777: "2026/2026-apr-19-s2/q150.png",
};

const WHY: Record<string, string> = {
  fddcd535: "Paper and its worked key: (a), e.m.f. = BLv with v the bob's speed. A wire swinging about its end gives BLv/2, so (b).",
  "63af4656": "Paper's key (a) names a butane chain; its drawing is a cyclobutane ring with gem-dimethyl next to OCH3: (d).",
  cfa1f49a: "Picture of a charged cylinder removed: it belongs to Q18 (418657c8) of the same paper; the print has no picture here.",
  "09f7c65a": "Scan redrawn cleanly (it read CH with a raised 3).",
  "592bc9d5": "Scan redrawn on a straight axis with PO = OQ.",
  "6ca8afbd": "Picture redrawn: the label i was hidden behind the wire.",
  c80fd777: "Picture redrawn: the cell's long plate now sits at the + sign, as printed.",
};

const IDS = [...new Set([TAIL, NOTICE, SWAP, WHOLE, KEY, HINT, STEPS, VISUAL, IMAGE].flatMap((o) => Object.keys(o)))].sort();

function check(ok: unknown, msg: string): asserts ok {
  if (!ok) throw new Error("REFUSING: " + msg);
}

type Live = {
  id: string; i: string; text: string; solution: string; content_hash: string; hint: string | null; image_url: string | null;
  solution_visual: SolutionVisual | null; org_id: string; exam_id: string;
  options: { l: string; t: string; c: boolean }[]; steps: { steps: StoredStep[] } | null; steps_hash: string | null;
};

async function read(db: Client, lock = false): Promise<Live[]> {
  // Resolve the short ids once, then read by primary key.
  const ids = (await db.query("SELECT q.id FROM questions q JOIN exams e ON e.id = q.exam_id WHERE e.name = 'MHT-CET' AND left(q.id::text, 8) = ANY($1)", [IDS])).rows.map((r) => r.id);
  check(ids.length === IDS.length, `${IDS.length} ids asked, ${ids.length} found`);
  if (lock) await db.query("SELECT 1 FROM questions WHERE id = ANY($1::uuid[]) FOR UPDATE", [ids]);
  return (
    await db.query(
      `SELECT q.id, left(q.id::text, 8) AS i, q.text, q.solution, q.content_hash, q.hint, q.image_url, q.solution_visual, q.org_id, q.exam_id,
        (SELECT json_agg(json_build_object('l', label, 't', o.text, 'c', is_correct) ORDER BY label) FROM options o WHERE o.question_id = q.id) AS options,
        s.steps, s.solution_hash AS steps_hash
       FROM questions q LEFT JOIN question_steps s ON s.question_id = q.id WHERE q.id = ANY($1::uuid[]) ORDER BY q.id`,
      [ids]
    )
  ).rows;
}

async function run(db: Client, images: Record<string, string | null>) {
  await db.query("SET LOCAL lock_timeout = '5s'");
  check(existsSync(BEFORE), "run --record first");
  const before = new Map((JSON.parse(readFileSync(BEFORE, "utf8")) as Live[]).map((r) => [r.i, r]));
  const problems: string[] = [];
  const shown: string[] = [];
  const tally: Record<string, number> = {};
  for (const r of await read(db, true)) {
    try {
      const i = r.i;
      check(JSON.stringify(r) === JSON.stringify(before.get(i)), `${i} changed since it was recorded`);
      const key = r.options.filter((o) => o.c).map((o) => o.l).join("");
      const starts = sentenceStarts(r.solution);
      let marks = (r.solution_visual?.steps ?? []).map((s) => starts[s.from]);
      let sol = r.solution;
      const swap = (from: string, to: string) => {
        check(sol.split(from).length === 2, `${i}: "${from.slice(0, 50)}" is not there exactly once`);
        const a = sol.indexOf(from);
        marks = marks.map((p) => (p >= a + from.length ? p + to.length - from.length : p));
        sol = sol.slice(0, a) + to + sol.slice(a + from.length);
      };
      if (TAIL[i]) {
        check(sol.split(TAIL[i]).length === 2, `${i}: tail not found once`);
        sol = sol.slice(0, sol.indexOf(TAIL[i]));
      }
      for (const [a, z] of SWAP[i] ?? []) swap(a, z);
      if (sol !== r.solution) while (/paper's (answer )?key/.test(sol)) swap(sol.match(/paper's (answer )?key/)![0], "paper's answer");
      const follows = "The answer shown follows the paper's answer";
      if (sol !== r.solution && sol.includes(follows)) swap(follows, "The answer shown is the paper's");
      if (WHOLE[i]) sol = WHOLE[i];
      if (NOTICE[i]) {
        sol = `${NOTICE[i]}\n\n${sol}`;
        marks = marks.map((p) => p + NOTICE[i].length + 2);
      }
      const newKey = KEY[i]?.[1] ?? key;
      if (KEY[i]) check(KEY[i][0] === key, `${i} key is ${key}`);
      if (sol !== r.solution) {
        check(!/\bkey\b|keyed|official|\bbank\b|stored|source paper|repaired/i.test(sol), `${i} still talks about a key: ${sol.match(/.{30}(\bkey\b|keyed|official|\bbank\b|stored|source paper|repaired).{20}/i)?.[0]}`);
        check(sol === sol.trim() && !hasMethodNote(sol), `${i} outer space or a method note`);
        check((sol.match(/\\\(/g) ?? []).length === (sol.match(/\\\)/g) ?? []).length, `${i} unbalanced math`);
        check((sol.match(/[—–]/g) ?? []).length <= (r.solution.match(/[—–]/g) ?? []).length, `${i} a dash was added`);
        check(literalNewlineFields({ text: sol, context: null, solution: null } as never).length === 0, `${i} literal newline`);
      }

      let hash = r.content_hash;
      if (newKey !== key) {
        const h = (k: string) => contentHash(r.text, r.options.map((o) => o.t), k);
        check(h(key) === r.content_hash, `${i} stored hash is not reproducible`);
        hash = h(newKey);
        const clash = await db.query("SELECT id FROM questions WHERE content_hash = $1 AND org_id = $2 AND exam_id = $3 AND id <> $4", [hash, r.org_id, r.exam_id, r.id]);
        check(!clash.rows.length, `${i} new hash belongs to ${clash.rows[0]?.id}`);
        const u = await db.query("UPDATE options SET is_correct = (label::text = $2) WHERE question_id = $1 AND is_correct <> (label::text = $2)", [r.id, newKey]);
        check(u.rowCount === 2, `${i} key flip touched ${u.rowCount} options`);
      }

      let visual = r.solution_visual;
      if (visual && sol !== r.solution) {
        const v = structuredClone(visual);
        const ns = sentenceStarts(sol);
        const from = FROM[i] ?? marks.map((p, k) => (k === 0 ? 0 : ns.indexOf(p)));
        check(!from.includes(-1), `${i} animation: say where its steps go [${from}] of ${ns.length}`);
        VISUAL[i]?.(v as unknown as Anim);
        v.steps = v.steps.map((s, k) => ({ ...s, from: from[k] }));
        v.fingerprint = solutionFingerprint(sol);
        const p = parseSolutionVisual(v);
        check(p.ok, `${i} animation: ${p.ok ? "" : p.error}`);
        check(checkVisual(p.visual).ok, `${i} animation: its own working does not give its answer`);
        const t = stepTexts(v, sol);
        check(t, `${i} animation steps do not cut the new text`);
        if (VISUAL[i]) console.log(i, "animation", t);
        visual = v;
      }

      if (r.steps && sol !== r.solution) {
        check(r.steps_hash === solutionHash(r.solution), `${i} step set was already stale`);
        const set = { ...r.steps, steps: STEPS[i]?.(r.steps.steps) ?? r.steps.steps };
        check(parseStoredSteps(set), `${i} step set does not parse`);
        const end = [...set.steps.map((s) => s.text).join(" ").matchAll(/answer is \(?([A-D])\)?/g)].pop();
        if (end) check(end[1] === newKey, `${i} steps end on ${end[1]}, key is ${newKey}`);
        await db.query("UPDATE question_steps SET steps = $2::jsonb, solution_hash = $3, updated_at = now() WHERE question_id = $1", [r.id, JSON.stringify(set), solutionHash(sol)]);
      }

      if (sol !== r.solution) shown.push(`## ${i} ${newKey}\n${sol}`);
      const image = i in images ? images[i] : r.image_url;
      await db.query("UPDATE questions SET solution = $2, content_hash = $3, hint = $4, solution_visual = $5, image_url = $6, last_edited_at = now() WHERE id = $1", [
        r.id, sol, hash, HINT[i] ?? r.hint, visual ? JSON.stringify(visual) : null, image,
      ]);
      const verdict = newKey !== key ? "key_fixed" : i in IMAGE ? "stem_fixed" : NOTICE[i] ? "defect_preserved" : "solution_rewritten";
      tally[verdict] = (tally[verdict] ?? 0) + 1;
      await db.query(
        "INSERT INTO question_reviews (question_id, run_label, derived_model, reviewed_content_hash, method, verdict, source, note) VALUES ($1,$2,$3,$4,'solution_audit',$5,'live',$6)",
        [r.id, RUN_LABEL, MODEL, hash, verdict, WHY[i] ?? "Notes about our own copy and its answer record taken out of the solution; the answer is unchanged."]
      );
    } catch (e) {
      if (!(e instanceof Error) || !e.message.startsWith("REFUSING")) throw e;
      problems.push(e.message);
    }
  }
  if (SHOW) console.log(shown.join("\n"));
  check(!problems.length, `${problems.length} rows\n${problems.join("\n")}`);
  console.log(IDS.length, "questions", tally);
}

async function main() {
  const url = process.env.SUPABASE_DB_URL;
  check(url, "SUPABASE_DB_URL is not set");
  const db = new Client({ connectionString: url });
  await db.connect();
  try {
    if (RECORD) {
      check(!existsSync(BEFORE), "the before file exists");
      writeFileSync(BEFORE, JSON.stringify(await read(db), null, 1) + "\n");
      console.log("recorded", IDS.length);
      return;
    }
    const images: Record<string, string | null> = {};
    const org = (JSON.parse(readFileSync(BEFORE, "utf8")) as Live[])[0].org_id;
    const storage = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });
    for (const [i, f] of Object.entries(IMAGE)) {
      const bytes = f && readFileSync(join(FIGURES, f));
      images[i] = bytes ? (APPLY ? await uploadImage(storage, org, bytes, "image/png") : "dry-run.png") : null;
    }
    await db.query("BEGIN");
    await run(db, images);
    await db.query(APPLY ? "COMMIT" : "ROLLBACK");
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
