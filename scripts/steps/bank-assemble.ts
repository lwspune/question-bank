/**
 * Pass A: build each chapter's bank drafts and keep the checks that pass the
 * blind pass (migration 0374 step_checks). Reads only the batch folder; run
 * from the MAIN checkout:
 *
 *   npx tsx --tsconfig ../qb-steps/tsconfig.json ../qb-steps/scripts/steps/bank-assemble.ts --batch=pcm12 [--chapters=key1,key2] [--rebuild]
 *
 * In bank/<chapter key>/:
 *   drafts.json        an agent's checks for the chapter (BANK_BRIEF.md)
 *   built.json         each built with lib/steps buildBankCheck: an id, the
 *                      concept's name, the options shuffled once
 *   blind.json         one item per check, the check alone (lib.ts bankBlindItems);
 *                      a blind agent answers into blind-answers.json (BLIND_BRIEF.md)
 *   final.json         once blind-answers.json is there: the checks the blind
 *                      solver got right (copied text matching, lib.ts blindPick)
 *   for-drafters.json  final.json as Pass B's drafters read it (id, kind,
 *                      concept, question, answer)
 *   assemble.md        refusals, and the checks the blind pass dropped
 * A chapter already answered blind is not rebuilt (its ids and shuffles would
 * change) unless --rebuild, which also deletes its blind answers.
 */
import { randomUUID } from "node:crypto";
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildBankCheck, type CheckDraft, type SharedCheck } from "../../src/lib/steps/core";
import { normCheckText } from "../../src/lib/chat/checkLine";
import { solutionProblems } from "../lib/solutionText";
import { bankBlindItems, blindPick } from "./lib";

function main() {
  const get = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
  const batch = get("batch");
  if (!batch || !/^[a-z0-9-]+$/.test(batch)) throw new Error("--batch=<name> is required");
  const only = get("chapters")?.split(",").map((s) => s.trim());
  const rebuild = process.argv.includes("--rebuild");
  const root = join(process.cwd(), "generated-papers", "steps", batch, "bank");
  const keys = readdirSync(root, { withFileTypes: true })
    .filter((d) => d.isDirectory() && (!only || only.includes(d.name)))
    .map((d) => d.name)
    .filter((k) => existsSync(join(root, k, "drafts.json")));
  if (!keys.length) throw new Error(`no bank drafts under ${root}`);

  let builtAll = 0;
  let finalAll = 0;
  for (const key of keys) {
    const dir = join(root, key);
    const answersPath = join(dir, "blind-answers.json");
    const lines: string[] = [];
    if (rebuild || !existsSync(join(dir, "built.json"))) {
      rmSync(answersPath, { force: true });
      const input = JSON.parse(readFileSync(join(dir, "input.json"), "utf8")) as { concepts: { key: string; name: string }[] };
      const concepts = new Map(input.concepts.map((c) => [c.key, c.name]));
      const drafts = JSON.parse(readFileSync(join(dir, "drafts.json"), "utf8")) as CheckDraft[];
      const built: SharedCheck[] = [];
      const seen = new Set<string>();
      for (const [i, d] of drafts.entries()) {
        const r = buildBankCheck(randomUUID(), d, concepts);
        if (!r.ok) {
          lines.push(`| ${i + 1} | refused: ${r.error} | ${String(d.question ?? "").slice(0, 120).replace(/\|/g, "/")} |`);
          continue;
        }
        const problems = [r.check.question, ...r.check.options.flatMap((o) => [o.text, o.why ?? ""])].filter(Boolean).flatMap(solutionProblems);
        if (problems.length) {
          lines.push(`| ${i + 1} | refused: ${[...new Set(problems)].join("; ")} | ${r.check.question.slice(0, 120).replace(/\|/g, "/")} |`);
          continue;
        }
        const k = normCheckText(r.check.question);
        if (seen.has(k)) {
          lines.push(`| ${i + 1} | refused: the same question twice | ${r.check.question.slice(0, 120).replace(/\|/g, "/")} |`);
          continue;
        }
        seen.add(k);
        built.push(r.check);
      }
      writeFileSync(join(dir, "built.json"), JSON.stringify(built, null, 2));
      writeFileSync(join(dir, "blind.json"), JSON.stringify(bankBlindItems(built), null, 2));
      rmSync(join(dir, "final.json"), { force: true });
      rmSync(join(dir, "for-drafters.json"), { force: true });
    }
    const built = JSON.parse(readFileSync(join(dir, "built.json"), "utf8")) as SharedCheck[];
    builtAll += built.length;
    let final: SharedCheck[] = [];
    if (existsSync(answersPath)) {
      const answers = JSON.parse(readFileSync(answersPath, "utf8")) as Record<string, unknown>;
      for (const c of built) {
        const a = blindPick(answers[c.id], c.options.map((o) => o.text));
        if (a === c.right) final.push(c);
        else lines.push(`| - | dropped by the blind pass (${a === undefined ? "no matching answer" : a === -1 ? "cannot tell" : "picked another"}) | ${c.question.slice(0, 120).replace(/\|/g, "/")} |`);
      }
      writeFileSync(join(dir, "final.json"), JSON.stringify(final, null, 2));
      writeFileSync(
        join(dir, "for-drafters.json"),
        JSON.stringify(final.map((c) => ({ id: c.id, kind: c.kind, concept: c.concept, question: c.question, answer: c.options[c.right].text })), null, 2)
      );
      finalAll += final.length;
    } else final = [];
    const head = `${key}: ${built.length} built, ${existsSync(answersPath) ? `${final.length} kept after the blind pass` : "waiting for the blind pass"}`;
    writeFileSync(join(dir, "assemble.md"), `# Bank: ${key}\n\n${head}\n\n| # | what | question |\n|---|---|---|\n${lines.join("\n")}\n`);
    console.log(head);
  }
  console.log(`${keys.length} chapter(s): ${builtAll} built, ${finalAll} kept`);
}

main();
