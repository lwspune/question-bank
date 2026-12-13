/**
 * Settle the ten open question reports as triaged on 2026-12-13, with the
 * owner's OK the same day.
 *
 *   npx tsx scripts/reviews/apply-open-reports-2026-12-13.ts                    # dry run
 *   npx tsx scripts/reviews/apply-open-reports-2026-12-13.ts --apply --backup=<file.json>
 *
 * Run from the MAIN checkout (it reads .env.local from the working folder),
 * after the branch carrying flawed.json, the SSC transcript and the UP Board
 * settled file is merged.
 *
 * WHAT IT WRITES
 *  - Four question fixes, each in place (row id kept):
 *      SSC CGL 18 Sep 2024 S2 Q5: key D -> C (9 triangles), labelled count + notice;
 *      UP Board 10 2026 824-GK Q9: key A -> B (basic salt), English + Hindi note
 *        (text from scripts/up-board/data/2026-824-GK.settled.json);
 *      JEE Mains 24 Jan 2025 Q51: solution rewritten (5λ(i + 4j + 7k)), animation re-tied;
 *      CTET Feb 2026 Q41: first sentence completed.
 *  - One question_reviews row per touched question (method report_triage).
 *  - Every open report closed: resolved or wont-fix, with a one-line reason.
 *
 * SAFETY. Same guards as apply-open-reports-2026-12-06.ts: live key asserted,
 * content_hash reproducible and unchanged at write time, every find occurs
 * exactly once, new solutions pass the text checks and carry no method note,
 * a backup of every touched row (and the Hindi translation) before any write.
 *
 * AFTER --apply:
 *   npx tsx scripts/mocks/regrace-flawed.ts --only=ssc-cgl-2024-09-18-s2,ssc-cgl-chapter-reasoning-17-figure-counting --apply
 *   npx tsx scripts/reviews/regrade-attempt.ts ssc-cgl-chapter-reasoning-17-figure-counting --apply
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { createClient } from "@supabase/supabase-js";
import { contentHash } from "../../src/lib/upload/hash";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { retieVisual } from "../../src/lib/visuals/retie";
import { parseSolutionVisual, stepTexts } from "../../src/lib/visuals/visual";
import { solutionProblems } from "../lib/solutionText";
import { figureAwareHash } from "../ssc-cgl/figures";

require("dotenv").config({ path: join(process.cwd(), ".env.local"), override: true });

const APPLY = process.argv.includes("--apply");
const BACKUP = process.argv.find((a) => a.startsWith("--backup="))?.slice("--backup=".length);
const RESOLVER = "28528215-c968-40bf-abac-acdc19cc306f"; // the superadmin who approved this run
const RUN = "report-triage-2026-12-13";

type Edit = { find: string; to: string };
type HindiFix = { mustContain: string; solution: string };
type Fix = {
  label: string;
  id: string;
  key?: { from: string; to: string };
  solution?: string;
  mustContain?: string;
  edits?: Edit[];
  hindi?: HindiFix;
  /** SSC figure rows fold the stem picture into content_hash (scripts/ssc-cgl/figures.ts). */
  figureHash?: boolean;
  verdict: "key_fixed" | "solution_rewritten";
  note: string;
};

// The UP Board note lives in its source record; the bank row adds the lane's closing line.
const settled = JSON.parse(
  readFileSync(join(__dirname, "..", "up-board", "data", "2026-824-GK.settled.json"), "utf8")
) as { Q9: { answer: string; en: string; hi: string } };
if (settled.Q9.answer !== "B") throw new Error("REFUSING: settled Q9 is not key B; merge the branch first");
const UP_TAIL_EN = "\n\n*Solution by PYQ Vault: UP Board does not publish an answer key.*";
const UP_TAIL_HI = "\n\n*हल PYQ Vault द्वारा: यूपी बोर्ड उत्तर कुंजी प्रकाशित नहीं करता।*";

const SSC_Q5_SOLUTION = `**Note:** A careful count gives 9 triangles, option C. SSC's answer key gave option D (8).

Label the figure. On the left is a four-sided shape L (left corner), A (top), R (right corner), F (bottom). On the right is a pentagon M, B, C, D, E: M is its left corner, B its top, C its right corner, D and E its bottom corners (D on the right). A runs straight down to M, and M is joined to R; B is joined to R as well. AR crosses MB at X. A long line runs from L to D: it crosses ME at Z and RF at Y, and ME crosses RF at W.

Triangles: AXM, AMR, MXR, XBR, MBR, MWR, ZWY, LYF, ZED. That is 9, option C.`;

const FIXES: Fix[] = [
  {
    label: "SSC CGL 18 Sep 2024 S2 Q5 (triangles)",
    id: "3d373b75-9e67-4be9-912b-4dbfb9ef8796",
    key: { from: "D", to: "C" },
    figureHash: true,
    mustContain: "SSC's key gives option D as the total.",
    solution: SSC_Q5_SOLUTION,
    verdict: "key_fixed",
    note: "Re-counted line by line after a student report: 9 triangles (option C), as the blind pass had it; SSC's key gave 8. Key C, labelled count, notice; grace in mocks (flawed.json).",
  },
  {
    label: "UP Board 10 Science 2026 824-GK Q9 (NaHCO3)",
    id: "40174892-8bda-4ca2-8e85-aef566ec314e",
    key: { from: "A", to: "B" },
    mustContain: "so the answer is the choice Acidic salt.",
    solution: settled.Q9.en + UP_TAIL_EN,
    hindi: { mustContain: "अतः उत्तर विकल्प अम्लीय लवण है।", solution: settled.Q9.hi + UP_TAIL_HI },
    verdict: "key_fixed",
    note: "Student report: NCERT Class 10 Ch. 2 calls baking soda 'a mild non-corrosive basic salt', and UP Board teaches from NCERT. Key A (acid salt by composition) -> B; note keeps the composition reading; grace kept.",
  },
  {
    label: "JEE Mains 24 Jan 2025 Q51 (coplanar vector c)",
    id: "fda06dbe-5f1c-43fd-993c-ce0f20167b40",
    mustContain: String.raw`5\lambda(5i + 4j + 7k)`,
    solution: String.raw`Since \(\vec{c}\) is coplanar with \(\vec{a}\) and \(\vec{b}\) and perpendicular to \(\vec{b}\), it lies along \(\vec{b} \times (\vec{a} \times \vec{b})\). So \(\vec{c} = \lambda\,(\vec{b} \times (\vec{a} \times \vec{b})) = \lambda\,((\vec{b} \cdot \vec{b})\vec{a} - (\vec{a} \cdot \vec{b})\vec{b})\).

Here \(\vec{b} \cdot \vec{b} = 9 + 1 + 1 = 11\) and \(\vec{a} \cdot \vec{b} = 3 + 2 - 3 = 2\), so \(\vec{c} = \lambda(11\vec{a} - 2\vec{b}) = \lambda\big((11\hat{i} + 22\hat{j} + 33\hat{k}) - (6\hat{i} + 2\hat{j} - 2\hat{k})\big) = \lambda(5\hat{i} + 20\hat{j} + 35\hat{k}) = 5\lambda(\hat{i} + 4\hat{j} + 7\hat{k})\).

Given \(\vec{a} \cdot \vec{c} = 5\): \(5\lambda(1 + 8 + 21) = 5\), so \(150\lambda = 5\) and \(\lambda = \frac{1}{30}\). Then \(\vec{c} = \frac{1}{6}(\hat{i} + 4\hat{j} + 7\hat{k})\).

\(|\vec{c}| = \frac{\sqrt{1 + 16 + 49}}{6} = \frac{\sqrt{66}}{6} = \sqrt{\frac{11}{6}}\). Matches option D: \(\sqrt{\frac{11}{6}}\).`,
    verdict: "solution_rewritten",
    note: "V report: the bracket read 5λ(5i + 4j + 7k) for 5λ(i + 4j + 7k); the line '= 5\\ = λ' was garbled and |c| was written as c. Rewritten as plain steps; key D stands.",
  },
  {
    label: "CTET Feb 2026 Paper II Q41 (3x15 divisible by 3)",
    id: "c2c45349-dadc-4c81-97fe-cdb8229a727e",
    edits: [{ find: "when its digit sum is. Here", to: "when its digit sum is a multiple of 3. Here" }],
    verdict: "solution_rewritten",
    note: "V report: the first sentence stopped at 'digit sum is.'; completed with 'a multiple of 3'. Key D stands.",
  },
];

type Close = { report: string; status: "resolved" | "wont-fix"; note: string };
const MONTH =
  "Thank you: the card showed the year (2024) but not the sitting. After the next update it shows July 2024, so the March and July papers can be told apart (all HSC Maths board papers).";
const CLOSES: Close[] = [
  { report: "ad58988c-baa8-4249-88b0-623ec06b5ebc", status: "resolved", note: MONTH },
  { report: "583f0376-d8d0-49b4-a5e9-7ff4c589f95f", status: "resolved", note: MONTH },
  { report: "b6cc952d-f9c2-4fd8-956c-59220d855f16", status: "wont-fix", note: "This question already has an animated solution. Three vectors at 60° to each other do not make a useful flat diagram, so the working stays as algebra; the answer root 69 is correct." },
  { report: "ebc3fcad-1065-44a5-a2dc-4fb563415eb2", status: "resolved", note: "Fixed: the bracket now reads 5λ(i + 4j + 7k), and the garbled line and |c| are written out. Answer D stands." },
  { report: "00906dc7-536b-4a92-93f1-629346dd71b7", status: "resolved", note: "You are right: the figure has 9 triangles. The key is now C (9), with a labelled count and a note that SSC's key gave 8. In mocks it gives everyone full marks." },
  { report: "2abdce32-1844-45a9-9db3-bbc3a7638d53", status: "wont-fix", note: "A careful count gives 16, which is not an option, and the note above the solution says so. In mocks this question gives everyone full marks. Picking the nearest option is not how the exam is marked, so SSC's key (14) is shown." },
  { report: "df3db7e7-df14-45f0-a92c-f72e9e6f2041", status: "resolved", note: "Fixed: it now says 'when its digit sum is a multiple of 3'." },
  { report: "2c7491b5-0238-47c9-8489-fb4d2244ad28", status: "wont-fix", note: "Key A stands: at rest the magnetic force on the electron is zero, so the electric force starts it moving along the line of the electric field. NCERT Exemplar gives the same answer." },
  { report: "0ea09c1b-44f6-4af1-80b5-58fc40c839b5", status: "resolved", note: "You are right: NCERT calls baking soda a basic salt. The key is now B (Basic salt), and the note says why some books call it an acid salt. In mocks it still gives everyone full marks." },
  { report: "6ab445ab-8e37-4fae-9a26-0397eff6e590", status: "wont-fix", note: "Key A stands: NCERT corrects presbyopia with a convex lens. The note above the solution explains the bifocal case, and in mocks this question gives everyone full marks." },
];

const HASHES: Record<string, string> = {};

const fail = (msg: string): never => {
  console.error("REFUSING: " + msg);
  process.exit(1);
};

function applyEdits(text: string, edits: Edit[], label: string): string {
  let out = text;
  for (const e of edits) {
    const n = out.split(e.find).length - 1;
    if (n !== 1) fail(`${label}: "${e.find.slice(0, 50)}" occurs ${n} times, expected 1`);
    out = out.replace(e.find, () => e.to);
  }
  return out;
}

type Row = {
  id: string;
  text: string;
  context: string | null;
  solution: string | null;
  content_hash: string;
  image_url: string | null;
  solution_visual: unknown;
  options: { id: string; label: string; text: string; is_correct: boolean }[];
};

async function main() {
  if (APPLY && !BACKUP) fail("--apply needs --backup=<file.json>");
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, {
    auth: { persistSession: false },
  });

  type Plan = { fix: Fix; row: Row; solution: string; hashAfter: string; visual: unknown; hindiOld?: string };
  const plans: Plan[] = [];
  for (const fix of FIXES) {
    const { data, error } = await db
      .from("questions")
      .select("id, text, context, solution, content_hash, image_url, solution_visual, options(id, label, text, is_correct)")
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
      let figures: Buffer[] = [];
      if (fix.figureHash) {
        if (!row.image_url) fail(`${fix.label}: figureHash set but the row has no image`);
        const { data: blob, error: dErr } = await db.storage.from("question-images").download(row.image_url!);
        if (dErr || !blob) throw dErr ?? new Error("figure download failed");
        figures = [Buffer.from(await blob.arrayBuffer())];
      }
      const hashFor = (k: string) => figureAwareHash(contentHash(row.text, texts, k), figures);
      if (hashFor(fix.key.from) !== row.content_hash) fail(`${fix.label}: hash not reproducible`);
      hashAfter = hashFor(fix.key.to);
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

    let hindiOld: string | undefined;
    if (fix.hindi) {
      const { data: hi, error: hErr } = await db
        .from("question_translations")
        .select("solution")
        .eq("question_id", fix.id)
        .eq("lang", "hi")
        .single();
      if (hErr) throw hErr;
      hindiOld = (hi?.solution as string | null) ?? "";
      if (!hindiOld.includes(fix.hindi.mustContain)) fail(`${fix.label}: Hindi solution no longer contains the reviewed text`);
      if (hasMethodNote(fix.hindi.solution)) fail(`${fix.label}: new Hindi solution carries a method note`);
    }

    plans.push({ fix, row, solution, hashAfter, visual, hindiOld });
    console.log(
      `[${fix.label}] ${fix.key ? `key ${fix.key.from} -> ${fix.key.to}, ` : ""}solution ${old.length} -> ${solution.length} chars, ` +
        `${hashAfter === row.content_hash ? "hash kept" : "rehash"}, ${vNote}${fix.hindi ? ", Hindi solution replaced" : ""}`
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

  writeFileSync(BACKUP!, JSON.stringify(plans.map((p) => ({ row: p.row, hindiSolution: p.hindiOld ?? null })), null, 2));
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
    if (fix.hindi) {
      const { data: hu, error: hErr } = await db
        .from("question_translations")
        .update({ solution: fix.hindi.solution })
        .eq("question_id", fix.id)
        .eq("lang", "hi")
        .select("question_id");
      if (hErr) throw hErr;
      if ((hu ?? []).length !== 1) throw new Error(`${fix.label}: Hindi translation not updated`);
    }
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
  console.log(`closed ${CLOSES.length} question reports`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
