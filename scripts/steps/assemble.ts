/**
 * Build step-set drafts and write the blind items (migration 0374). Reads only
 * the batch folder; run from the MAIN checkout:
 *
 *   npx tsx --tsconfig ../qb-steps/tsconfig.json ../qb-steps/scripts/steps/assemble.ts --batch=wave1 [--only=001,002]
 *
 * For each drafts-NNN.json (BRIEF.md) beside its questions-NNN.json:
 *   built-NNN.json  id -> { set, hash }: the set as the card will show it
 *                   (lib/steps buildStepSet: options shuffled, rules checked)
 *   blind-NNN.json  one item per check, as the card shows it at that moment
 *                   (lib.ts blindItems). A second agent answers these without
 *                   the key (BLIND_BRIEF.md) into blind-answers-NNN.json.
 *   assemble.md     every refusal with its reason, every skip with the drafter's
 * A slice already answered blind is kept as it is; --rebuild redoes it (new
 * shuffles) and deletes its blind answers, so its blind pass runs again.
 *
 * Shared checks (migration 0374): a step may name a check from its chapter's
 * bank ({"use": id}, bank/<chapter key>/final.json, bank-assemble.ts). Its blind
 * item asks whether the check fits the step; assemble.md lists the refs whose
 * answer is not worded in the step, a warning to read, never a refusal.
 */
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { hasMethodNote } from "../../src/lib/questions/methodNotes";
import { buildStepSet, isSharedRef, type SharedCheck, type StepDraft, type StoredStepSet } from "../../src/lib/steps/core";
import { solutionProblems } from "../lib/solutionText";
import { blindItems, capProblem, chapterKey, plain, thinProblem, type BlindItem } from "./lib";

type ExportQ = {
  id: string;
  exam: string;
  subject: string | null;
  chapter: string | null;
  format: "mcq" | "numeric" | "subjective";
  context: string | null;
  text: string;
  options: { label: string; text: string; correct: boolean }[];
  numericAnswer?: number | null;
  numericAnswerMax?: number | null;
  solution: string;
  solutionHash: string;
  image: string | null;
  concepts: { key: string; name: string }[];
};
type DraftEntry = (Omit<StepDraft, "id"> & { imageSeen?: boolean }) | { skip: string };

/** Text problems on everything the student will read, or [] when clean. */
function textProblems(set: StoredStepSet): string[] {
  const out: string[] = [];
  set.steps.forEach((s, i) => {
    const pieces = [s.text, ...(s.check && !isSharedRef(s.check) ? [s.check.question, ...s.check.options.flatMap((o) => [o.text, o.why ?? ""])] : [])];
    for (const p of pieces.filter(Boolean)) for (const why of solutionProblems(p)) out.push(`step ${i + 1}: ${why}`);
    if (hasMethodNote(s.text)) out.push(`step ${i + 1}: a method note`);
  });
  return [...new Set(out)];
}

function main() {
  const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const batch = get("batch");
  if (!batch || !/^[a-z0-9-]+$/.test(batch)) throw new Error("--batch=<name> is required");
  const only = get("only")?.split(",").map((s) => s.trim().padStart(3, "0"));
  const dir = join(process.cwd(), "generated-papers", "steps", batch);
  const files = readdirSync(dir)
    .filter((f) => /^drafts-\d{3}\.json$/.test(f))
    .filter((f) => !only || only.includes(f.slice(7, 10)));
  if (!files.length) throw new Error(`no drafts in ${dir}`);

  const refused: string[] = [];
  const skips: string[] = [];
  const missing: string[] = [];
  const unworded: string[] = [];
  const banks = new Map<string, Map<string, SharedCheck>>();
  /** A chapter's verified bank, or an empty one when it has none yet. */
  const bankOf = (q: ExportQ) => {
    const key = chapterKey(q.exam, q.subject ?? "", q.chapter ?? "");
    let b = banks.get(key);
    if (!b) {
      const f = join(dir, "bank", key, "final.json");
      const list = existsSync(f) ? (JSON.parse(readFileSync(f, "utf8")) as SharedCheck[]) : [];
      banks.set(key, (b = new Map(list.map((c) => [c.id, c]))));
    }
    return b;
  };
  let built = 0;
  let refs = 0;
  let checks = 0;
  for (const f of files) {
    const slice = f.slice(7, 10);
    // Blind answers name option positions: a rebuild reshuffles them, so a
    // slice that has been answered is not rebuilt unless asked to.
    if (existsSync(join(dir, `blind-answers-${slice}.json`)) && !process.argv.includes("--rebuild")) {
      console.log(`slice ${slice}: already answered blind, kept (pass --rebuild to redo it and its blind pass)`);
      continue;
    }
    const drafts = JSON.parse(readFileSync(join(dir, f), "utf8")) as Record<string, DraftEntry>;
    const qs = JSON.parse(readFileSync(join(dir, `questions-${slice}.json`), "utf8")) as ExportQ[];
    const out: Record<string, { set: StoredStepSet; hash: string }> = {};
    const blind: BlindItem[] = [];
    for (const q of qs) {
      const d = drafts[q.id];
      if (!d) {
        missing.push(`${slice}:${q.id}`);
        continue;
      }
      if ("skip" in d) {
        skips.push(`| ${slice} | ${q.id} | ${String(d.skip).replace(/\|/g, "/")} |`);
        continue;
      }
      if (q.image && q.image !== "unavailable" && d.imageSeen !== true) {
        refused.push(`| ${slice} | ${q.id} | figure not opened (imageSeen missing) |`);
        continue;
      }
      const key = q.format === "mcq" ? q.options.find((o) => o.correct) ?? null : null;
      const r = buildStepSet(
        { id: q.id, steps: d.steps },
        {
          stem: q.text,
          context: q.context,
          correctLabel: key?.label ?? null,
          correctOptionText: key?.text ?? null,
          numericAnswer: q.format === "numeric" ? (q.numericAnswer ?? null) : null,
          numericAnswerMax: q.format === "numeric" ? (q.numericAnswerMax ?? null) : null,
          concepts: new Map(q.concepts.map((c) => [c.key, c.name])),
          bank: bankOf(q),
        }
      );
      if (!r.ok) {
        refused.push(`| ${slice} | ${q.id} | ${r.error.replace(/\|/g, "/")} |`);
        continue;
      }
      const over = capProblem(r.set);
      const thin = thinProblem(r.set, q.solution);
      const problems = [...(over ? [over] : []), ...(thin ? [thin] : []), ...textProblems(r.set)];
      if (problems.length) {
        refused.push(`| ${slice} | ${q.id} | ${problems.join("; ").replace(/\|/g, "/")} |`);
        continue;
      }
      out[q.id] = { set: r.set, hash: q.solutionHash };
      const bank = bankOf(q);
      blind.push(...blindItems(q.id, { text: q.text, context: q.context, options: q.options }, r.set, bank));
      r.set.steps.forEach((s, i) => {
        if (!isSharedRef(s.check)) return;
        refs++;
        const c = bank.get(s.check.use)!;
        const answer = c.options[c.right].text;
        if (!plain(s.text).includes(plain(answer))) {
          unworded.push(`| ${slice} | ${q.id} | ${i + 1} | ${answer.slice(0, 80).replace(/\|/g, "/")} |`);
        }
      });
      built++;
      checks += r.checks;
    }
    writeFileSync(join(dir, `built-${slice}.json`), JSON.stringify(out, null, 2));
    writeFileSync(join(dir, `blind-${slice}.json`), JSON.stringify(blind, null, 2));
    rmSync(join(dir, `blind-answers-${slice}.json`), { force: true });
  }
  const head = `${built} built (${checks} checks, ${refs} shared) · ${refused.length} refused · ${skips.length} skipped · ${missing.length} missing`;
  writeFileSync(
    join(dir, only ? `assemble-${only.join("-")}.md` : "assemble.md"),
    `# Step drafts assembled: ${batch}\n\n${head}\n\n## Refused\n\n| slice | id | why |\n|---|---|---|\n${refused.join("\n")}\n\n` +
      `## Skipped by the drafter\n\n| slice | id | why |\n|---|---|---|\n${skips.join("\n")}\n\n## Missing\n\n${missing.join("\n")}\n\n` +
      `## Shared checks whose answer is not worded in the step (read; the blind fit item decides)\n\n| slice | id | step | answer |\n|---|---|---|---|\n${unworded.join("\n")}\n`
  );
  console.log(head);
}

main();
