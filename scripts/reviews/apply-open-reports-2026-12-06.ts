/**
 * Settle every open question report and concept report (34 in all) as triaged
 * on 2026-12-06, with the owner's OK the same day.
 *
 *   npx tsx scripts/reviews/apply-open-reports-2026-12-06.ts                    # dry run
 *   npx tsx scripts/reviews/apply-open-reports-2026-12-06.ts --apply --backup=<file.json>
 *
 * Run from the MAIN checkout (it reads .env.local from the working folder).
 *
 * WHAT IT WRITES
 *  - Eight question fixes, each in place (row id kept):
 *      two NDA wrong keys (C -> A, solution rewritten, content_hash recomputed),
 *      four solutions corrected, one note added, one bracket removed.
 *    A row with an animated solution is re-tied in the SAME write (retieVisual),
 *    so its steps keep their text; a re-tie that cannot place a step refuses.
 *  - One question_reviews row per touched question (method report_triage).
 *  - Every open report closed: resolved or wont-fix, with a one-line reason.
 *
 * SAFETY. Every fix asserts the live key, that content_hash has not moved since
 * it was read, and the old
 * text it replaces (each find must occur exactly once) before writing. New
 * solutions pass the solutions text checks and carry no method note. A backup
 * of every touched row is written before the first write. AFTER --apply:
 *   npx tsx scripts/reviews/regrade-attempt.ts nda-2021-apr-gat --apply --allow-lower
 *   npx tsx scripts/reviews/regrade-attempt.ts nda-2023-apr-gat --apply --allow-lower
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash } from "../../src/lib/upload/hash";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { retieVisual } from "../../src/lib/visuals/retie";
import { parseSolutionVisual, stepTexts } from "../../src/lib/visuals/visual";
import { solutionProblems } from "../lib/solutionText";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const APPLY = process.argv.includes("--apply");
const BACKUP = process.argv.find((a) => a.startsWith("--backup="))?.slice("--backup=".length);
const RESOLVER = "28528215-c968-40bf-abac-acdc19cc306f"; // the superadmin who approved this run
const RUN = "report-triage-2026-12-06";

type Edit = { find: string | RegExp; to: string };
type Fix = {
  label: string;
  id: string;
  /** MCQ key change; content_hash is recomputed from text + options + new key. */
  key?: { from: string; to: string };
  /** Either a whole new solution (guarded by `mustContain` in the old one) or edits. */
  solution?: string;
  mustContain?: string;
  edits?: Edit[];
  verdict: "key_fixed" | "solution_rewritten";
  note: string;
};

const FIXES: Fix[] = [
  {
    label: "NDA 2021-I GAT Q68 (lens / mirror formula)",
    id: "d4f3eaa4-b09f-41ad-a459-739f4ac1840c",
    key: { from: "C", to: "A" },
    mustContain: "Matches option C: It applies to spherical mirrors as well as spherical lenses.",
    solution: String.raw`Under the New Cartesian sign convention the mirror formula is \(\frac{1}{f} = \frac{1}{v} + \frac{1}{u}\), while the lens formula is \(\frac{1}{f} = \frac{1}{v} - \frac{1}{u}\). The sign of the \(\frac{1}{u}\) term differs because a mirror sends light back to the side the object is on, while a lens lets it pass through. For example, an object 30 cm in front of a convex lens of focal length 20 cm has \(u = -30\) cm and \(f = +20\) cm, so the lens formula gives \(\frac{1}{v} = \frac{1}{20} - \frac{1}{30} = \frac{1}{60}\) and \(v = +60\) cm; the plus-sign formula would give \(v = +12\) cm, which is wrong. So the formula in the question applies only to spherical mirrors. Matches option A.`,
    verdict: "key_fixed",
    note: "Key C was wrong: under the New Cartesian convention 1/f = 1/v + 1/u is the mirror formula; lenses use 1/v - 1/u. Key A, solution rewritten. Raised by a student's concept report on the NDA Physics lens-formula card (2026-11-25).",
  },
  {
    label: "NDA 2023-I GAT Q53 (floating sphere on a spaceship)",
    id: "b40b9a46-5baf-45b2-b1cb-652c1c3b4ea6",
    key: { from: "C", to: "A" },
    mustContain: String.raw`Matches option C: \(f_2 > f_1\).`,
    solution: String.raw`A floating body is in equilibrium when the buoyant force equals its weight. On Earth, \(f_1 V \rho_w g = V \rho_s g\), so \(f_1 = \frac{\rho_s}{\rho_w}\), where \(\rho_s\) and \(\rho_w\) are the densities of the sphere and of water. On the spaceship accelerating at \(a\), the water and the sphere both feel an effective gravity \(a\) in the ship's frame, so \(f_2 V \rho_w a = V \rho_s a\), which gives \(f_2 = \frac{\rho_s}{\rho_w}\). The effective gravity cancels both times, so the submerged fraction depends only on the ratio of the densities: \(f_2 = f_1\). Matches option A.`,
    verdict: "key_fixed",
    note: "Key C (f2 > f1) was wrong and the old solution contradicted its own first line: the effective gravity cancels, so f2 = f1. Key A, solution rewritten. Reported 2026-11-26.",
  },
  {
    label: "MH SB 11 Optics Solved Ex 9.11 (chromatic aberration)",
    id: "f3c166ac-0398-4a64-8965-818451c4d880",
    edits: [
      {
        find: /^\[Textbook misprint, corrected above in two places[\s\S]*?preserved as printed\.\]/,
        to: String.raw`[Textbook misprints, corrected below. The book's solution opens "For a concavo-CONCAVE lens" where the stem says concavo-convex; the working that follows is the one for a concavo-convex lens, so only the word was wrong. It writes the difference as \(f_{V} - f_{R}\) but substitutes the numbers the other way round. It also gives \(f_{R} = 25.51\) cm and an aberration of \(1.93\) cm, but \(1/0.0408 = 24.51\), so \(f_{R} = 24.51\) cm and the aberration is \(0.93\) cm. The stem asks for the LATERAL chromatic aberration, while the quantity found, a difference of two focal lengths, is the LONGITUDINAL one; the stem's word is kept as printed.]`,
      },
      { find: String.raw`\quad \therefore f_{R} = 25.51\ \text{cm} \)`, to: String.raw`\quad \therefore f_{R} = 24.51\ \text{cm} \)` },
      { find: String.raw`= f_{R} - f_{V} = 25.51 - 23.58 = 1.93\ \text{cm} \)`, to: String.raw`= f_{R} - f_{V} = 24.51 - 23.58 = 0.93\ \text{cm} \)` },
    ],
    verdict: "solution_rewritten",
    note: "1/0.0408 = 24.51, not 25.51, so the aberration is 0.93 cm; our note had wrongly called the book's 1.93 correct. Numbers and note corrected. Reported 2026-11-26.",
  },
  {
    label: "MH HSC 12 Chemistry, blast furnace zones",
    id: "d2601c49-fd7e-4bbd-b220-db862faee227",
    edits: [
      {
        find: String.raw`\(\mathrm{C + \tfrac{1}{2}O_2 \longrightarrow CO}, \quad \Delta H = -220\) kJ`,
        to: String.raw`\(\mathrm{2C + O_2 \longrightarrow 2CO}, \quad \Delta H = -220\) kJ (about \(-110\) kJ per mole of CO)`,
      },
      {
        find: String.raw`Some of the carbon monoxide dissociates to finely divided carbon:

\(\mathrm{2CO \longrightarrow 2C + O_2}\)`,
        to: String.raw`Some of the carbon monoxide breaks down to finely divided carbon and carbon dioxide:

\(\mathrm{2CO \longrightarrow C + CO_2}\)`,
      },
      {
        find: String.raw`\(\mathrm{12CaO + 2Al_2O_3 \longrightarrow 4Ca_3AlO_3 + 3O_2}\)`,
        to: String.raw`\(\mathrm{3CaO + Al_2O_3 \longrightarrow Ca_3Al_2O_6}\)`,
      },
      { find: String.raw`\(\mathrm{P_2O_5 + 5C \longrightarrow P_2 + 5CO}\)`, to: String.raw`\(\mathrm{P_2O_5 + 5C \longrightarrow 2P + 5CO}\)` },
      {
        find: /containing about 4% carbon\.$/,
        to: String.raw`containing about 4% carbon.

[Textbook misprints, corrected above. The book gives \(\Delta H = -220\) kJ against \(\mathrm{C + \tfrac{1}{2}O_2 \longrightarrow CO}\), but that value is for 2 moles of CO. It writes \(\mathrm{2CO \longrightarrow 2C + O_2}\), where carbon monoxide in fact gives carbon and carbon dioxide. Its slag equation \(\mathrm{12CaO + 2Al_2O_3 \longrightarrow 4Ca_3AlO_3 + 3O_2}\) cannot happen, since it makes oxygen from oxides; calcium aluminate forms as written above.]`,
      },
    ],
    verdict: "solution_rewritten",
    note: "Solution copied three Balbharati misprints (checked against the book page): dH -220 kJ is for 2 mol CO; 2CO -> C + CO2, not 2C + O2; the slag equation made O2 from oxides (now 3CaO + Al2O3 -> Ca3Al2O6). Also P2 -> 2P. Note added. Reported 2026-11-26.",
  },
  {
    label: "JEE Mains 2021 Conics Q74 (circle from tangent)",
    id: "6a365f02-61c7-4d33-a494-d12d33b15570",
    mustContain: "(b) = - 1",
    solution: String.raw`Let the centre be \((h, k)\). It lies on \(x - 2y = 4\), so \(k = \frac{h - 4}{2}\). The radius to the point of contact \((2, 5)\) is perpendicular to the tangent \(2x - y + 1 = 0\), whose slope is \(2\), so the line from the centre to \((2, 5)\) has slope \(-\frac{1}{2}\): \[\frac{\frac{h - 4}{2} - 5}{h - 2} = -\frac{1}{2} \Rightarrow h - 14 = -(h - 2) \Rightarrow h = 8.\] So the centre is \((8, 2)\) and the radius is \(\sqrt{(8 - 2)^{2} + (2 - 5)^{2}} = \sqrt{45} = 3\sqrt{5}\). Matches option A.`,
    verdict: "solution_rewritten",
    note: "Answer 3 root 5 stood; the slope equation was garbled (wrong numerator and a stray (b)). Rewritten. Reported by V while explaining, 2026-11-28.",
  },
  {
    label: "JEE Mains 2021 Q79 (cot squared)",
    id: "5417f996-5caf-410b-9932-4ebd8b65460a",
    edits: [
      { find: String.raw`\Rightarrow t = 1,8\]`, to: String.raw`\Rightarrow t = 1 \text{ or } 8\]` },
      { find: String.raw`2^{\cot^{2}x} = 1,8`, to: String.raw`2^{\cot^{2}x} = 1 \text{ or } 8` },
      { find: String.raw`\cot^{2}x = 0,3`, to: String.raw`\cot^{2}x = 0 \text{ or } 3` },
    ],
    verdict: "solution_rewritten",
    note: "Commas between two roots read as decimals; replaced by 'or'. Reported by V, 2026-12-01.",
  },
  {
    label: "JEE Mains 2024 Q108 (vernier zero error)",
    id: "3543e613-5ff4-4075-aca2-f80aa4b424a8",
    edits: [
      {
        find: "The correct choice is C.",
        to: String.raw`The correct choice is C. Note: strictly, when the vernier zero lies to the left and its 4th division coincides, the negative zero error is \((50 - 4) \times \text{LC} = 46\ \text{LC}\); then \(\text{LC} = \frac{0.04}{46}\ \text{mm}\) and none of the options fits. The key follows the exam's reading of the error as \(4 \times \text{LC}\).`,
      },
    ],
    verdict: "solution_rewritten",
    note: "Key 20 stands on NTA's reading; added the strict-scale note, as on JEE 26 July 2022 Q92. Reported 2026-11-26.",
  },
  {
    label: "CBSE 12 Maths 2023 Q32 (integral of x/(1 + sin x))",
    id: "1d0591b8-6ee6-44f6-ab07-207e7b8ed0cb",
    edits: [{ find: /^\[CBSE marking scheme:[\s\S]*?are correct\.\] /, to: "" }],
    verdict: "solution_rewritten",
    note: "Working was right; removed the opening bracket about a misprint in CBSE's marking scheme, which V read as an error in our solution. Reported by V, 2026-12-01.",
  },
];

/** Live hashes, filled at start-up from the database and printed, then asserted unchanged at write time. */
const HASHES: Record<string, string> = {};

type Close = { report: string; status: "resolved" | "wont-fix"; note: string };
const KEPT_PRIVATE =
  "This question is PRIVATE with no key: the chapterwise compilation it came from prints it this way, so the board paper's own wording is lost. It comes back only once the original board paper is found.";
const ALREADY = "The solution already says this question is defective as printed and explains which options hold; the textbook's printed question is kept as it is.";

const CLOSES: Close[] = [
  { report: "191ba688-feac-472b-9a09-b88137d9f0b2", status: "resolved", note: "Key changed C to A (f2 = f1: the effective gravity cancels); solution rewritten; mock nda-2023-apr-gat re-scored." },
  { report: "ba2c1452-b547-4e6e-8cc0-3c260d1f57ca", status: "wont-fix", note: "The solution already says option (a) is the same expression and equally correct; each MCQ keeps one key." },
  { report: "93c12ffd-dae8-42a3-b0c2-2e560f95e6bf", status: "resolved", note: "Added the note on the strict scale reading (46 LC, no option fits), as on JEE 26 July 2022 Q92; key 20 stands." },
  { report: "30ccdf63-18d8-45e3-b5a0-5b4e8b924d1f", status: "resolved", note: "Corrected f_R to 24.51 cm and the aberration to 0.93 cm; the note now says the book's 1.93 cm is wrong." },
  { report: "7cad1b59-224e-463c-9c5d-4c59920f556a", status: "resolved", note: "Corrected the slag reaction, the dH basis and 2CO -> C + CO2 (all three misprinted in the book), plus P2 -> 2P; a note names the book's misprints." },
  { report: "855dcc09-900a-4fe4-b3ae-5137e72d50a6", status: "wont-fix", note: KEPT_PRIVATE },
  { report: "1731cf24-e9b6-42e5-815c-de7f3bc6efb6", status: "wont-fix", note: "The source prints the option without (II); key D is unaffected." },
  { report: "dcaf997f-b196-4da3-bb54-fc8d108b1dfc", status: "wont-fix", note: "Kept as transcribed; the state symbol does not change the answer, which treats bromide as in solution." },
  { report: "ccac0cdd-973b-4f0e-af06-f7900487cde8", status: "wont-fix", note: KEPT_PRIVATE },
  { report: "5afe2d04-beed-42a5-acab-e6a97b868fd6", status: "wont-fix", note: KEPT_PRIVATE },
  { report: "51c18ebd-b805-4d17-aafb-8a9b288b777e", status: "wont-fix", note: KEPT_PRIVATE },
  { report: "59b41101-e853-430a-b10b-4ac10bba9246", status: "wont-fix", note: "The solution already explains 36 (eukaryote, after the shuttle cost) against the 38 of the balance sheet." },
  { report: "dae4ee73-29ff-44fe-b0ad-6eae840e623f", status: "wont-fix", note: "The book's misprint is kept as printed; the solution names the correct terms, porphyrin and phytol." },
  { report: "1cbdeab6-0792-4680-8412-9cc80bf3f48a", status: "wont-fix", note: "The textbook's own wording is kept; the solution already explains the fleshy scale leaves." },
  { report: "2d215287-dae0-412c-9c27-53bb33f65b9d", status: "wont-fix", note: "The book's misprint is kept as printed; the solution names sphincter and supinator." },
  { report: "e11dff5a-57aa-4364-a2b1-77586a6de3d4", status: "wont-fix", note: "The textbook's printed question and key are kept; the solution explains that FeS comes after PC." },
  { report: "23809e92-336a-44b8-9f07-3df62208bbbb", status: "wont-fix", note: ALREADY },
  { report: "5bebcfb8-b30c-4c04-9d32-430c73f3e32b", status: "wont-fix", note: ALREADY },
  { report: "98f260c1-8807-40eb-aaa3-74617721cb59", status: "wont-fix", note: "Key D stands; the solution already notes that the PCT also secretes." },
  { report: "9426dedb-00ab-4fa7-bc08-41f3f365514c", status: "wont-fix", note: "Key B stands: AIDS is the disease the board means by spread through unsterilized needles; malaria is spread by mosquitoes." },
  { report: "76025590-9dd4-4ed1-862a-40f2741fa387", status: "wont-fix", note: "The textbook's printed options are kept; key D (enclosed seed) is unaffected." },
  { report: "3562345c-d72e-4efd-848d-3c14db0e8298", status: "wont-fix", note: ALREADY },
  { report: "94123bf3-7fdc-4812-a692-589c6c511de2", status: "wont-fix", note: ALREADY },
  { report: "e740c8fb-c7a4-4d83-94b4-9842ed85e636", status: "wont-fix", note: "The textbook's printed options are kept; key C (epigynous) is unaffected." },
  { report: "96da595f-37ae-4a79-b872-b529282b58eb", status: "wont-fix", note: "The solution is consistent: the nose tip is hyaline cartilage, and its note marks the textbook's listing as the book's error." },
  { report: "d804ab3f-4027-43ed-96cc-78671f6be75e", status: "wont-fix", note: ALREADY },
  { report: "e62ffbb6-91e1-4bfc-9115-e87d40c7781c", status: "wont-fix", note: "Key A stands; the solution already explains why alcoholic beverages are not the food meant." },
  { report: "bdb92f27-dc5e-4246-9bfd-4010f9e54505", status: "resolved", note: "Rewrote the slope equation ((h - 4)/2 - 5)/(h - 2) = -1/2, giving h = 8; answer 3 root 5 stands." },
  { report: "35cc7dfc-254d-4689-aacb-f294334ec1e1", status: "resolved", note: "Commas between the two roots replaced by 'or'." },
  { report: "191c90e0-645b-4358-a16a-ce830f62f85b", status: "resolved", note: "Removed the opening bracket about the marking scheme's misprint; the working was already correct." },
  { report: "538fe5ad-9e5b-43c1-8b4c-f0f806cb17b6", status: "wont-fix", note: "Key A (I only) is correct: gypsum gives calcium sulphate hemihydrate, and anhydrous copper sulphate turns blue as the pentahydrate." },
  { report: "58e157ac-de9e-40db-ba93-74514a09b7bf", status: "wont-fix", note: "Preparing sulphur dioxide from sulphur belongs to Compounds of Sulfur in Elements of Groups 16, 17 and 18; the chapter is right." },
  { report: "f7e961d8-c08a-4b92-949a-a4aa0dc1b080", status: "wont-fix", note: "CBSE's official answer key for this paper gives C, a discussion based on the textbook picture." },
];
const CONCEPT_CLOSE = {
  report: "0f05b9bd-f349-4f75-9abc-7e24e7722ad8",
  note: "Thank you: the NDA 2021 question on this card had the wrong key. 1/f = 1/v + 1/u applies to mirrors only, so the key is now A, its solution is rewritten and the card's definition is corrected.",
};

const fail = (msg: string): never => {
  console.error("REFUSING: " + msg);
  process.exit(1);
};

function applyEdits(text: string, edits: Edit[], label: string): string {
  let out = text;
  for (const e of edits) {
    if (typeof e.find === "string") {
      const n = out.split(e.find).length - 1;
      if (n !== 1) fail(`${label}: "${e.find.slice(0, 50)}" occurs ${n} times, expected 1`);
      out = out.replace(e.find, () => e.to);
    } else {
      const n = (out.match(new RegExp(e.find.source, e.find.flags.includes("g") ? e.find.flags : e.find.flags + "g")) ?? []).length;
      if (n !== 1) fail(`${label}: ${e.find} matches ${n} times, expected 1`);
      out = out.replace(e.find, () => e.to);
    }
  }
  return out;
}

type Row = {
  id: string;
  text: string;
  context: string | null;
  solution: string | null;
  content_hash: string;
  solution_visual: unknown;
  options: { id: string; label: string; text: string; is_correct: boolean }[];
};

async function main() {
  if (APPLY && !BACKUP) fail("--apply needs --backup=<file.json>");
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  const plans: { fix: Fix; row: Row; solution: string; hashAfter: string; visual: unknown }[] = [];
  for (const fix of FIXES) {
    const { data, error } = await db
      .from("questions")
      .select("id, text, context, solution, content_hash, solution_visual, options(id, label, text, is_correct)")
      .eq("id", fix.id)
      .single();
    if (error) throw error;
    const row = data as Row;
    HASHES[fix.id] = row.content_hash;
    const old = row.solution ?? "";

    let solution: string;
    if (fix.solution) {
      if (!fix.mustContain || !old.includes(fix.mustContain)) fail(`${fix.label}: old solution no longer contains the reviewed text`);
      solution = fix.solution;
    } else {
      solution = applyEdits(old, fix.edits ?? [], fix.label);
    }
    const issues = solutionProblems(solution);
    if (issues.length) fail(`${fix.label}: new solution fails the text checks: ${issues.join("; ")}`);
    if (hasMethodNote(solution)) fail(`${fix.label}: new solution carries a method note`);

    let hashAfter = row.content_hash;
    if (fix.key) {
      const opts = [...row.options].sort((a, b) => a.label.localeCompare(b.label));
      const key = opts.filter((o) => o.is_correct).map((o) => o.label);
      if (key.length !== 1 || key[0] !== fix.key.from) fail(`${fix.label}: key is [${key.join(",")}], reviewed ${fix.key.from}`);
      if (row.context) fail(`${fix.label}: row has a context; the hash rule here assumes none`);
      const texts = opts.map((o) => o.text);
      if (contentHash(row.text, texts, fix.key.from) !== row.content_hash) fail(`${fix.label}: hash not reproducible`);
      hashAfter = contentHash(row.text, texts, fix.key.to);
      const { data: clash } = await db.from("questions").select("id").eq("content_hash", hashAfter).neq("id", fix.id);
      if ((clash ?? []).length) fail(`${fix.label}: new hash collides`);
    }

    let visual: unknown = row.solution_visual;
    let vNote = "no animation";
    if (row.solution_visual) {
      const parsed = parseSolutionVisual(row.solution_visual);
      if (!parsed.ok) throw new Error(`REFUSING: ${fix.label}: stored visual does not parse: ${parsed.error}`);
      const r = retieVisual(parsed.visual, old, solution);
      if (!r.ok) throw new Error(`REFUSING: ${fix.label}: re-tie refused: ${r.reason}`);
      if (!stepTexts(r.visual, solution)) fail(`${fix.label}: re-tied steps do not fit the new text`);
      visual = r.visual;
      vNote = `animation re-tied (${r.kept} kept, ${r.folded} folded)`;
    }

    plans.push({ fix, row, solution, hashAfter, visual });
    console.log(
      `[${fix.label}] ${fix.key ? `key ${fix.key.from} -> ${fix.key.to}, ` : ""}solution ${old.length} -> ${solution.length} chars, ` +
        `${hashAfter === row.content_hash ? "hash kept" : "rehash"}, ${vNote}`
    );
  }

  const { data: open, error: oErr } = await db.from("question_reports").select("id").eq("status", "open");
  if (oErr) throw oErr;
  const openIds = new Set((open ?? []).map((r) => r.id as string));
  const missing = CLOSES.filter((c) => !openIds.has(c.report));
  if (missing.length) fail(`${missing.length} report(s) are no longer open: ${missing.map((m) => m.report).join(", ")}`);
  const extra = [...openIds].filter((id) => !CLOSES.some((c) => c.report === id));
  console.log(`\nreports: ${CLOSES.length} to close (${CLOSES.filter((c) => c.status === "resolved").length} resolved), ${extra.length} newer open report(s) left alone`);

  if (!APPLY) {
    console.log("\nDRY RUN. Re-run with --apply --backup=<file.json> to write.");
    return;
  }

  writeFileSync(BACKUP!, JSON.stringify(plans.map((p) => p.row), null, 2));
  console.log(`backup written: ${BACKUP}`);

  for (const p of plans) {
    const { fix } = p;
    if (fix.key) {
      // Clear the old key first, so the row never holds two correct options.
      for (const label of [fix.key.from, fix.key.to]) {
        const { error } = await db.from("options").update({ is_correct: label === fix.key.to }).eq("question_id", fix.id).eq("label", label);
        if (error) throw error;
      }
    }
    const { data: upd, error } = await db
      .from("questions")
      .update({ solution: p.solution, content_hash: p.hashAfter, solution_visual: p.visual })
      .eq("id", fix.id)
      .eq("content_hash", HASHES[fix.id])
      .select("id");
    if (error) throw error;
    if ((upd ?? []).length !== 1) throw new Error(`${fix.label}: row changed under us, nothing updated`);
    const { error: rErr } = await db.from("question_reviews").insert({
      question_id: fix.id,
      reviewed_content_hash: p.hashAfter,
      method: "report_triage",
      verdict: fix.verdict,
      run_label: RUN,
      derived_model: "claude-opus-5-5",
      source: "live",
      note: fix.note,
    });
    if (rErr) throw rErr;
    console.log(`  written: ${fix.label}`);
  }

  const now = new Date().toISOString();
  for (const c of CLOSES) {
    const { error } = await db
      .from("question_reports")
      .update({ status: c.status, resolved_at: now, resolved_by: RESOLVER, resolution_note: c.note })
      .eq("id", c.report)
      .eq("status", "open");
    if (error) throw error;
  }
  const { error: cErr } = await db
    .from("concept_reports")
    .update({ status: "resolved", resolved_at: now, resolved_by: RESOLVER, resolution_note: CONCEPT_CLOSE.note })
    .eq("id", CONCEPT_CLOSE.report)
    .eq("status", "open");
  if (cErr) throw cErr;
  console.log(`closed ${CLOSES.length} question reports + 1 concept report`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
