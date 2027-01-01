/**
 * Apply cet-row-fixes-2027-01-01.json (216 MHT-CET rows) to the live bank.
 * Run from the main checkout, which holds .env.local:
 *
 *   npx tsx --env-file=.env.local scripts/reviews/apply-cet-row-fixes-2027-01-01.ts            # dry run
 *   npx tsx --env-file=.env.local scripts/reviews/apply-cet-row-fixes-2027-01-01.ts --apply
 *
 * One transaction over SUPABASE_DB_URL. Rows are locked and each must still read
 * as recorded in data/2027-01-01-cet-row-fixes.before.json (also the rollback
 * copy). A dry run performs every write and rolls it back. Row ids never change.
 * An edit is "replace `from` by `to`"; `from` must be there exactly once.
 *
 * A changed solution would leave its step set hidden and its animation without
 * step text, so both are re-tied to the new text: an animation step moves with
 * the sentence it started at, or to the place FROM names. STEPS, HINTS and
 * VISUALS below hold what had to be reworded, because it was wrong or quoted
 * the old text.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "pg";
import { solutionHash } from "../../src/lib/chat/boardAnswer";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { parseStoredSteps, type StoredStep } from "../../src/lib/steps/core";
import { contentHash } from "../../src/lib/upload/hash";
import { literalNewlineFields } from "../../src/lib/upload/textGuard";
import { checkVisual, parseSolutionVisual, sentenceStarts, solutionFingerprint, stepTexts } from "../../src/lib/visuals/visual";
import type { SolutionVisual } from "../../src/lib/visuals/types";
import { latexToPlainText } from "../grounding/lib";

const APPLY = process.argv.includes("--apply");
const SHOW = process.argv.includes("--show");
const RUN_LABEL = "cet-row-fixes-2027-01-01";
const MODEL = "claude-opus-5-6";
const HERE = dirname(fileURLToPath(import.meta.url));

type Edit = { field: string; from: string; to: string };
type Row = { id: string; verdict: string; print?: string; why: string; edits: Edit[] };
type Opt = { l: string; t: string; c: boolean };
type Before = { id: string; i: string; text: string; ctx: string | null; sol: string; hash: string; hint: string | null; o: Opt[]; steps: unknown; visual: SolutionVisual | null };

/** Wording changed after the proposal was written. */
const REWORD: Record<string, [string, string][]> = {
  "3bbd9263": [["The paper's key took 0", "The paper took 0"]],
  "4fdf79e9": [["The paper took (c), which its answer key reads as interference.", "The paper took (c), which it reads as interference."]],
  b27faf44: [["an –OH group", "an -OH group"]],
};

const HINTS: Record<string, string> = {
  dd47b636: "Draw the wavefront with the two rays at its edges. Its width is measured across these rays, so ask whether the rays bend towards or away from the normal, and what that does to the gap between them.",
  "3bbd9263": "Three lines can be concurrent only when the determinant of their coefficients is zero. Expand it to a polynomial in k and find the roots, then check that the lines really meet for each root before you add.",
  "21fbba84": "The argument of a quotient is the argument of the numerator minus the argument of the denominator. Find each angle from its real and imaginary parts.",
  "44285c7a": "In vacuum the pressure inside a soap bubble is only its excess pressure. At constant temperature the gas in the two bubbles all goes into the new one, so add up pressure times volume.",
};

/** A whole new step set, or text swaps in the stored one. */
const STEPS: Record<string, { set: StoredStep[] } | { swap: [string, string][] }> = {
  dd47b636: {
    set: [
      { text: "The width of a wavefront is measured at right angles to the rays, between the two rays at its edges.", check: null },
      { text: "Let both edge rays meet the surface a distance \\(d\\) apart. Before refraction the width is \\(W_1 = d\\cos i\\), and after refraction it is \\(W_2 = d\\cos r\\).", check: null },
      {
        text: "Going from a denser to a rarer medium the light speeds up and the rays bend away from the normal, so \\(r > i\\).",
        check: {
          kind: "property",
          right: 1,
          concept: "cetp-wavefronts/cetp-huygens",
          conceptName: "Wavefronts and the Wave Theory",
          question: "A ray goes from a denser to a rarer medium at a slant. Which way does it bend?",
          options: [
            { text: "Towards the normal", why: "That happens on entering a denser medium, where light slows down." },
            { text: "Away from the normal", why: null },
            { text: "It does not bend", why: "Only a ray along the normal goes straight on." },
          ],
        },
      },
      { text: "A larger angle has a smaller cosine, so \\(\\cos r < \\cos i\\) and \\(W_2 < W_1\\). The width decreases. The answer is (C) decreases.", check: null },
    ],
  },
  "3bbd9263": {
    swap: [
      ["The sum is \\(2 + 3 - 5 = 0\\). The answer is (A) 0.", "So only \\(k = 3\\) and \\(k = -5\\) make the lines meet at one point, and the sum is \\(3 - 5 = -2\\). The answer is (B) \\(-2\\)."],
      ["so \\(k \\in \\{2, 3, -5\\}\\).", "so \\(k\\) can be \\(2\\), \\(3\\) or \\(-5\\). At \\(k = 2\\) the lines are \\(2x+2y+2=0\\), \\(2x+2y+3=0\\) and \\(3x+3y+2=0\\). These are parallel and never meet, so \\(k = 2\\) is left out."],
    ],
  },
  "21fbba84": {
    set: [
      { text: "The argument of a quotient is the argument of the numerator minus the argument of the denominator.", check: { use: "e08697f5-8ccc-43f3-b0e0-962d265a3432" } },
      { text: "For \\(1+i\\sqrt3\\), \\(\\tan\\theta = \\sqrt3\\) in the first quadrant, so its argument is \\(\\dfrac{\\pi}{3}\\).", check: null },
      { text: "For \\(\\sqrt3+i\\), \\(\\tan\\theta = \\dfrac{1}{\\sqrt3}\\) in the first quadrant, so its argument is \\(\\dfrac{\\pi}{6}\\).", check: null },
      { text: "So the argument of the quotient is \\(\\dfrac{\\pi}{3}-\\dfrac{\\pi}{6}=\\dfrac{\\pi}{6}\\). The answer is (C).", check: null },
    ],
  },
  "44285c7a": {
    set: [
      { text: "The bubbles are in a vacuum, so the pressure inside each one is only the excess pressure of a soap bubble, \\(P = \\dfrac{4T}{r}\\).", check: { use: "1e27ee4d-e440-41de-ad04-d6426aa5adb1" } },
      { text: "The gas of both bubbles goes into the new one and the temperature stays the same, so the products \\(PV\\) add up: \\(P_1V_1 + P_2V_2 = PV\\).", check: null },
      { text: "Put in \\(P = \\dfrac{4T}{r}\\) and \\(V = \\dfrac{4}{3}\\pi r^3\\). Each product is a constant times \\(r^2\\), so \\(a^2 + b^2 = R^2\\).", check: null },
      { text: "So \\(R=\\sqrt{a^2+b^2}\\). The answer is (C) \\(\\sqrt{a^2+b^2}\\).", check: null },
    ],
  },
  "98bb87a4": { swap: [["\\(f_n = \\dfrac{n}{2L\\pi r}\\sqrt{\\dfrac{T}{\\rho}}\\)", "\\(f_n = \\dfrac{n}{2Lr}\\sqrt{\\dfrac{T}{\\pi\\rho}}\\)"]] },
  a6946252: {
    swap: [
      [
        "\\(\\mu = \\dfrac{0.6}{500} = 1.2\\times10^{-3}\\) N/m\\(^2\\). The answer is (B) \\(1.2\\times10^{-3}\\) N/m\\(^2\\).",
        "\\(\\mu = \\dfrac{0.6}{500} = 1.2\\times10^{-3}\\) Wb A\\(^{-1}\\) m\\(^{-1}\\). The answer is (B), though the unit printed in the options, N/m\\(^2\\), is wrong.",
      ],
    ],
  },
  f3063142: { swap: [["\\(\\beta\\)-Phellandrene has three double bonds.", "\\(\\beta\\)-Phellandrene has two double bonds, but it also has a ring. An alkadiene is an open chain, so it does not count."]] },
  b7a5f2b2: {
    swap: [
      ["Sodium ethoxide is a strong, bulky base.", "Sodium ethoxide is a strong base."],
      ["when a strong, bulky base meets", "when a strong base such as sodium ethoxide meets"],
      ["A bulky base finds it hard to reach the crowded carbon, so it takes a hydrogen instead.", "The carbon is crowded, so the strong base takes a hydrogen instead of attacking it."],
    ],
  },
  cf1e9da8: { swap: [["Scandium is also mainly \\(+3\\), though a rare \\(+2\\) state is known. The paper's key takes zinc, so the answer is (D) Zn.", "Scandium shows \\(+2\\) and \\(+3\\), mainly \\(+3\\). So zinc shows the fewest. The answer is (D) Zn."]] },
  "81535d42": { swap: [["The paper's key fits 68 L", "The answer fits 68 L"]] },
  d4091e2d: { swap: [["The paper's key takes", "The paper takes"]] },
  acaf4a2a: { swap: [["the paper's key takes the average power", "the paper takes the average power"]] },
  "7722ac35": {
    swap: [
      ["The water should appear half the container's height, which is \\(15\\) cm.", "The paper takes \"half filled\" to mean that the water looks half the container's height deep, which is \\(15\\) cm."],
      ["Then \\(d = 15 \\times \\dfrac{4}{3} = 20\\) cm. The answer is (C) 20 cm.", "Then \\(d = 15 \\times \\dfrac{4}{3} = 20\\) cm, option (C). To really look half filled, the water must look as deep as the empty part above it: \\(\\dfrac{3d}{4} = 30 - d\\), which gives about 17.1 cm. That is not an option."],
    ],
  },
  "56955ed3": { swap: [["This equals \\(\\dfrac{S l_1(100 - l_2)}{100 l_2 - l_1\\cdot 100}\\). The answer is (A).", "The answer is (A)."]] },
};

/** Where animation steps start when the sentence they began at was rewritten. */
const FROM: Record<string, number[]> = {
  "3fd2ed5f": [0, 3, 4],
  "3abbaf8f": [0, 2],
  "3bbd9263": [0, 5],
  "6194eab2": [0, 3],
  f13ca7f0: [0, 2],
  d1fd5c79: [0, 4],
  "21f15bb5": [0, 2],
  "7722ac35": [0, 3],
  fa674505: [0, 3],
};

type Line = Record<string, unknown> & { tex: string; note?: string };
type Anim = { params: { lines: Line[]; vars?: Record<string, unknown>; answer: string }; steps: SolutionVisual["steps"]; answer: { label: string; value: number } };
/** Edits to an animation that showed the old or the wrong working. */
const VISUALS: Record<string, ((v: Anim) => void) | undefined> = {
  "3bbd9263": (v) => {
    Object.assign(v.params.lines[3], { f: "3-5", tex: "\\sum k_i=3-5=-2", value: "-2", note: "k = 2 gives parallel lines" });
    v.params.answer = "-2";
    v.answer = { label: "−2", value: -2 };
  },
  "21fbba84": (v) => {
    v.params.lines = [
      { tex: "\\arg z=\\arg(1+i\\sqrt3)-\\arg(\\sqrt3+i)", kind: "note", step: "s1" },
      { f: "atan(sqrt(3))-atan(1/sqrt(3))", tex: "=\\dfrac\\pi3-\\dfrac\\pi6=\\dfrac\\pi6", kind: "calc", step: "s2", value: "pi/6" },
    ];
    v.params.answer = "pi/6";
    v.steps = [{ from: 0, beats: ["s1", "s2"] }];
    v.answer = { label: "π/6", value: Math.PI / 6 };
  },
  "44285c7a": (v) => {
    v.params = {
      vars: { T: 0.07, a: 3, b: 4, R: "sqrt(a^2+b^2)" },
      lines: [
        { tex: "P = \\dfrac{4T}{r}", kind: "note", note: "vacuum outside", step: "s1" },
        {
          f: "(4*T/a)*4/3*pi*a^3+(4*T/b)*4/3*pi*b^3",
          tex: "\\dfrac{4T}{a}\\cdot\\tfrac43\\pi a^3 + \\dfrac{4T}{b}\\cdot\\tfrac43\\pi b^3 = \\dfrac{4T}{R}\\cdot\\tfrac43\\pi R^3",
          kind: "calc",
          note: "PV adds up at constant temperature",
          step: "s2",
          value: "(4*T/R)*4/3*pi*R^3",
        },
        { f: "sqrt(a^2+b^2)", tex: "R = \\sqrt{a^2 + b^2}", kind: "calc", note: "from a² + b² = R²", step: "s3", value: "R" },
      ],
      answer: "sqrt(a^2+b^2)",
    };
    v.steps = [
      { from: 0, beats: ["s1"] },
      { from: 1, beats: ["s2"] },
      { from: 3, beats: ["s3"] },
    ];
  },
  "98bb87a4": (v) => {
    v.params.lines[0].tex = "f = \\dfrac{n}{2Lr}\\sqrt{\\dfrac{T}{\\pi\\rho}}";
    v.params.lines[1].tex = "f_1 = \\dfrac{2}{2L_1(2r)}\\sqrt{\\dfrac{T}{\\pi\\rho}}";
    v.params.lines[2].tex = "f_2 = \\dfrac{3}{2L_2r}\\sqrt{\\dfrac{T}{\\pi\\rho}}";
  },
  a6946252: (v) => {
    v.answer.label = "1.2 × 10⁻³ Wb/(A m)";
  },
  a861acca: (v) => {
    v.params.lines[0].tex = "\\Delta P = \\dfrac{2T}{R}";
    Object.assign(v.params.lines[2], { f: "2*T/r", tex: "\\Delta P_{small} = \\dfrac{2T}{r} = \\dfrac{4T}{R}", value: "4*T/R" });
    Object.assign(v.params.lines[3], { f: "2*T/R", value: "1/2*(2*T/r)" });
    v.params.answer = "(2*T/R)/(2*T/r)";
  },
  "664695a8": (v) => {
    v.params.lines[0].note = "B on A, towards B";
    v.params.lines[1].note = "C on A, away from C";
  },
  "7f6e3300": (v) => {
    v.params.lines[0].tex = "\\text{CO is isoelectronic with } \\mathrm{N_2}\\ (14\\ \\text{electrons})";
  },
  e938688d: (v) => {
    v.params.lines[1].note = "N₂ needed for 30 dm³ of H₂";
  },
  d34a45d0: (v) => {
    v.params.lines[3].tex = "n^2+3n-10=0:\\ n=2,\\ -5";
  },
};

function check(ok: unknown, msg: string): asserts ok {
  if (!ok) throw new Error("REFUSING: " + msg);
}

function lint(where: string, was: string, s: string) {
  const open = (x: string) => (x.match(/\\\(/g) ?? []).length - (x.match(/\\\)/g) ?? []).length;
  check(open(s) === 0, `${where}: unbalanced \\( \\)`);
  const marks = (x: string) => (x.match(/[—–]| -- /g) ?? []).length;
  check(where.includes("option") || marks(s) <= marks(was), `${where}: a dash was added`);
  check(!/\r|\*\*$|undefined/.test(s) && s === s.trim(), `${where}: CR, stray marker or outer space`);
  check(!hasMethodNote(s), `${where}: method note`);
  check(!/answer key|official key|paper's key|stored (key|option)|bank stem|source paper|Option texts? repaired/i.test(s), `${where}: talks about a key`);
  check(literalNewlineFields({ text: s, context: null, solution: null } as never).length === 0, `${where}: literal \\n`);
}

/** Apply one edit, and move marks (positions in the old text) with it: null = the mark was inside. */
function swap(where: string, s: string, from: string, to: string, marks: (number | null)[] = []): string {
  check(from && s.split(from).length === 2, `${where}: "${from.slice(0, 60)}" is not there exactly once`);
  const a = s.indexOf(from);
  for (const [k, p] of marks.entries()) if (p !== null && p > a) marks[k] = p >= a + from.length ? p + to.length - from.length : null;
  return s.slice(0, a) + to + s.slice(a + from.length);
}

async function run(db: Client) {
  await db.query("SET LOCAL lock_timeout = '5s'");
  const before = new Map((JSON.parse(readFileSync(join(HERE, "data/2027-01-01-cet-row-fixes.before.json"), "utf8")) as Before[]).map((b) => [b.i, b]));
  const rows = (JSON.parse(readFileSync(join(HERE, "cet-row-fixes-2027-01-01.json"), "utf8")) as Row[]).filter((r) => r.edits.length);
  check(rows.length === 216 && before.size === 216, `${rows.length} proposals, ${before.size} recorded rows`);
  const used = new Set<string>();
  const tally: Record<string, number> = {};
  // Bulk reads (locked), so a run is mostly its writes.
  const ids = [...before.values()].map((b) => b.id);
  const by = async (q: string) => Map.groupBy((await db.query(q, [ids])).rows as any[], (x): string => x.qid);
  const liveRows = await by("SELECT id AS qid, text, context, solution, content_hash, plain_text, hint, solution_visual, org_id, exam_id FROM questions WHERE id = ANY($1::uuid[]) FOR UPDATE");
  const liveOptions = await by("SELECT question_id AS qid, label::text AS l, text AS t, is_correct AS c FROM options WHERE question_id = ANY($1::uuid[]) ORDER BY label");
  const liveSteps = await by("SELECT question_id AS qid, steps::text AS steps, solution_hash FROM question_steps WHERE question_id = ANY($1::uuid[])");
  const problems: string[] = [];
  const one = async (r: Row) => {
    const i = r.id.slice(0, 8);
    const b = before.get(i);
    check(b, `${i} not in the before file`);
    const live = liveRows.get(b.id)?.[0];
    const liveOpts = (liveOptions.get(b.id) ?? []).map(({ l, t, c }) => ({ l, t, c })) as Opt[];
    check(live && live.content_hash === b.hash && live.solution === b.sol && live.text === b.text && live.context === b.ctx && live.hint === b.hint, `${i} changed since it was read`);
    check(JSON.stringify(liveOpts) === JSON.stringify([...b.o].sort((x, y) => x.l.localeCompare(y.l)).map(({ l, t, c }) => ({ l, t, c }))), `${i} options changed since they were read`);
    const key = liveOpts.filter((o) => o.c).map((o) => o.l).join("");
    check(key.length === 1, `${i} has key [${key}]`);

    let text = b.text;
    let ctx = b.ctx;
    let sol = b.sol;
    let newKey = key;
    const opts = liveOpts.map((o) => ({ ...o }));
    const starts0 = sentenceStarts(b.sol);
    const marks: (number | null)[] = (b.visual?.steps ?? []).map((s) => starts0[s.from] ?? null);
    for (const e of r.edits) {
      const where = `${i} ${e.field}`;
      let to = e.to;
      for (const [x, z] of REWORD[i] ?? []) if (to.includes(x)) { to = to.replace(x, () => z); used.add(`REWORD ${i}`); }
      if (e.field === "text") text = swap(where, text, e.from, to);
      else if (e.field === "context") ctx = swap(where, ctx ?? "", e.from, to).trim() || null;
      else if (e.field === "solution") sol = swap(where, sol, e.from, to, marks);
      else if (e.field === "key") {
        check(e.from === key, `${i} key is ${key}, expected ${e.from}`);
        newKey = to;
      } else {
        const o = opts.find((x) => `option${x.l}` === e.field);
        check(o, `${i}: unknown field ${e.field}`);
        o.t = swap(where, o.t, e.from, to);
      }
    }
    // Older notices on these rows say "the paper's key"; a student reads "answer".
    while (sol !== b.sol && sol.includes("paper's key")) sol = swap(`${i} solution`, sol, "paper's key", "paper's answer", marks);
    const cut = sol.length - sol.trimStart().length;
    sol = sol.trim();
    const textEdited = text !== b.text || ctx !== b.ctx;
    const optEdited = opts.some((o, k) => o.t !== liveOpts[k].t);
    if (text !== b.text) lint(`${i} text`, b.text, text);
    if (sol !== b.sol) lint(`${i} solution`, b.sol, sol);
    opts.forEach((o, k) => o.t !== liveOpts[k].t && lint(`${i} option ${o.l}`, liveOpts[k].t, o.t));
    // Some papers print the same wrong option twice; only an edited row must not.
    if (optEdited) check(new Set(opts.map((o) => o.t.replace(/\s/g, ""))).size === opts.length, `${i} has two options that read the same`);
    const named = [...sol.matchAll(/(?:answer is|[Oo]ption|Hence) \(?([A-Da-d])\)?(?![\w'])/g)].pop();
    if (sol !== b.sol && named && !sol.startsWith("**Note:**")) check(named[1].toUpperCase() === newKey, `${i} solution ends on ${named[1]}, key is ${newKey}`);

    let hash = b.hash;
    if (text !== b.text || optEdited || newKey !== key) {
      const h = (t: string, o: Opt[], k: string) => contentHash(t, o.map((x) => x.t), k);
      if (h(b.text, liveOpts, key) !== b.hash) console.log(`${i}  (stored hash was not reproducible from the row; a fresh one is written)`);
      hash = h(text, opts, newKey);
      const clash = await db.query("SELECT id FROM questions WHERE content_hash = $1 AND org_id = $2 AND exam_id = $3 AND id <> $4", [hash, live.org_id, live.exam_id, b.id]);
      check(!clash.rows.length, `${i} new hash belongs to ${clash.rows[0]?.id}`);
    }
    const plain = live.plain_text && textEdited ? latexToPlainText([ctx, text].filter(Boolean).join("\n")) : live.plain_text;
    const hint = HINTS[i] ?? b.hint;
    if (HINTS[i]) used.add(`HINTS ${i}`);

    let visual = live.solution_visual as SolutionVisual | null;
    if (visual && (sol !== b.sol || VISUALS[i])) {
      const v = structuredClone(visual) as SolutionVisual;
      const ns = sentenceStarts(sol);
      const from = FROM[i] ?? marks.map((p, k) => (k === 0 ? 0 : p === null ? -1 : ns.indexOf(p - cut)));
      if (FROM[i]) used.add(`FROM ${i}`);
      const own = VISUALS[i];
      if (own) used.add(`VISUALS ${i}`);
      const stepsBefore = v.steps;
      own?.(v as unknown as Anim);
      if (v.steps === stepsBefore) {
        check(!from.includes(-1), `${i} animation: say where its steps go [${from}] of ${ns.length}`);
        v.steps = v.steps.map((s, k) => ({ ...s, from: from[k] }));
      }
      v.fingerprint = solutionFingerprint(sol);
      const p = parseSolutionVisual(v);
      check(p.ok, `${i} animation: ${p.ok ? "" : p.error}`);
      check(checkVisual(p.visual).ok, `${i} animation: its own working does not give its answer`);
      const t = stepTexts(v, sol);
      check(t, `${i} animation steps do not cut the new text`);
      if (SHOW) console.log(i, "ANIMATION", t);
      visual = v;
    }

    await db.query(
      "UPDATE questions SET text = $2, context = $3, solution = $4, content_hash = $5, plain_text = $6, hint = $7, solution_visual = $8, last_edited_at = now() WHERE id = $1",
      [b.id, text, ctx, sol, hash, plain, hint, visual ? JSON.stringify(visual) : null]
    );
    for (const [k, o] of opts.entries()) {
      if (o.t === liveOpts[k].t) continue;
      const u = await db.query("UPDATE options SET text = $3 WHERE question_id = $1 AND label::text = $2", [b.id, o.l, o.t]);
      check(u.rowCount === 1, `${i} option ${o.l} not found`);
    }
    if (newKey !== key) {
      const u = await db.query("UPDATE options SET is_correct = (label::text = $2) WHERE question_id = $1 AND is_correct <> (label::text = $2)", [b.id, newKey]);
      check(u.rowCount === 2, `${i} key flip touched ${u.rowCount} options`);
    }

    const st = liveSteps.get(b.id)?.[0];
    const own = STEPS[i];
    if (own) check(st, `${i} has no step set to change`);
    if (st && (sol !== b.sol || own)) {
      check(st.solution_hash === solutionHash(b.sol), `${i} step set was already stale`);
      const set = JSON.parse(st.steps) as { steps: StoredStep[] };
      if (own) {
        used.add(`STEPS ${i}`);
        if ("set" in own) set.steps = own.set;
        else
          for (const [a, z] of own.swap) {
            let hits = 0;
            const put = (s: string | null) => (s && s.includes(a) ? (hits++, s.replace(a, () => z)) : s);
            for (const s of set.steps) {
              s.text = put(s.text) as string;
              if (s.check && "question" in s.check) {
                s.check.question = put(s.check.question) as string;
                for (const o of s.check.options) o.why = put(o.why);
              }
            }
            check(hits === 1, `${i} steps: "${a.slice(0, 50)}" found ${hits} times`);
          }
      }
      check(parseStoredSteps(set), `${i} step set does not parse`);
      const all = set.steps.map((s) => s.text).join(" ");
      check(!/answer key|paper's key|official key/i.test(all), `${i} steps talk about a key`);
      const end = [...all.matchAll(/answer is \(?([A-D])\)?/g)].pop();
      if (end) check(end[1] === newKey, `${i} steps end on ${end[1]}, key is ${newKey}`);
      await db.query("UPDATE question_steps SET steps = $2::jsonb, solution_hash = $3, updated_at = now() WHERE question_id = $1", [b.id, JSON.stringify(set), solutionHash(sol)]);
    }

    const noted = sol.startsWith("**Note:**") && !b.sol.startsWith("**Note:**");
    const verdict = newKey !== key ? "key_fixed" : textEdited || optEdited ? "stem_fixed" : noted ? "defect_preserved" : "solution_rewritten";
    tally[verdict] = (tally[verdict] ?? 0) + 1;
    await db.query(
      "INSERT INTO question_reviews (question_id, run_label, derived_model, reviewed_content_hash, method, verdict, source, note) VALUES ($1,$2,$3,$4,'solution_audit',$5,'live',$6)",
      [b.id, RUN_LABEL, MODEL, hash, verdict, [r.why, r.print && `Print: ${r.print}`].filter(Boolean).join("\n").slice(0, 2000)]
    );
    const read = (await db.query("SELECT string_agg(label::text,'') AS k FROM options WHERE question_id = $1 AND is_correct", [b.id])).rows[0].k;
    check(read === newKey, `${i} reads back key ${read}`);
    if (newKey !== key) console.log(`${i}  key ${key} -> ${newKey}`);
  };
  for (const r of rows) {
    try {
      await one(r);
    } catch (e) {
      if (!(e instanceof Error) || !e.message.startsWith("REFUSING")) throw e;
      problems.push(e.message);
    }
  }
  check(!problems.length, `${problems.length} rows\n${problems.join("\n")}`);
  for (const [name, t] of Object.entries({ REWORD, HINTS, STEPS, FROM, VISUALS })) for (const i of Object.keys(t)) check(used.has(`${name} ${i}`), `${name} ${i} was never used`);
  console.log(rows.length, "questions", tally);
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
