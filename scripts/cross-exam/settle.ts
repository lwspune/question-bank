// Settle one two-pass exam-twin run by the calibrated method (README.md, "Calibration").
//
//   npx tsx scripts/cross-exam/settle.ts <plan file> <slug>              # write the review sheet
//   npx tsx scripts/cross-exam/settle.ts <plan file> <slug> --write      # write the settled run
//   add --single for a run read by the main session alone (prep.ts --single; no agents): its
//   firm pairs are accepted and its "unsure" pairs are listed for a second look.
//
// Reads generated-papers/cross-exam/<slug>-a and -b (both passes, all slices validated,
// both prepared by prep.ts from the same evidence).
//   * firm in both passes with the same kind: accepted as is;
//   * firm in both with different kinds, or firm in one pass only: listed, numbered and
//     grouped under their exam question in generated-papers/cross-exam/<slug>-review.md,
//     with both questions printed, for a person;
//   * "unsure" only: dropped.
// The person answers in generated-papers/cross-exam/<slug>-decisions.json:
//   { "1": "numbers", "2": "reject", ... }  (exact | numbers | similar | reject; every item answered)
// and --write produces scripts/cross-exam/data/<slug>-<today>.json (-2, -3 ... for a second
// run that day) for commit.ts. The file records every question the run READ (evidence/ids.json),
// matched or not, so a later run never reads those comparisons again.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { nextRunName, type IdSets } from "@/lib/crossExam/pending";
import { sortPasses, type Pass } from "@/lib/crossExam/passes";
import { validateSettled, type SettledFile } from "@/lib/crossExam/settled";
import type { TwinKind } from "@/lib/crossExam/summary";
import { DATA_DIR, WORK_DIR, dataFileNames, planRun, readPlan, runRefs } from "./bank";

const KINDS = ["exact", "numbers", "similar", "reject"] as const;

function readPass(dir: string): Pass {
  const evidence = readdirSync(join(dir, "evidence")).filter((f) => /^board-\d+\.md$/.test(f)).length;
  const drafts = readdirSync(join(dir, "out")).filter((f) => /^board-\d+\.json$/.test(f));
  if (drafts.length !== evidence) throw new Error(`${dir}: ${drafts.length} drafts for ${evidence} slices`);
  const pass: Pass = { matches: [], unsure: [] };
  for (const f of drafts) {
    const d = JSON.parse(readFileSync(join(dir, "out", f), "utf8")) as Pass;
    pass.matches.push(...d.matches);
    pass.unsure.push(...(d.unsure ?? []));
  }
  return pass;
}

function readIds(dir: string): IdSets {
  const path = join(dir, "evidence/ids.json");
  if (!existsSync(path)) throw new Error(`${path} is missing: prepare the run with prep.ts --plan`);
  return JSON.parse(readFileSync(path, "utf8")) as IdSets;
}

const sameSet = (a: string[], b: string[]) => a.length === b.length && [...a].sort().join() === [...b].sort().join();

/** "### <id> | header\nbody" -> id -> one line of text for the review sheet. */
function questions(dir: string): Map<string, string> {
  const out = new Map<string, string>();
  for (const f of readdirSync(join(dir, "evidence")).filter((x) => x.endsWith(".md"))) {
    for (const block of readFileSync(join(dir, "evidence", f), "utf8").split(/^### /m).slice(1)) {
      const [head, ...rest] = block.split("\n");
      const body = rest.join(" ").replace(/\s+/g, " ").trim();
      out.set(head.slice(0, 36), `${head.slice(39).split(" | ").slice(0, 2).join(" | ")}: ${body.slice(0, 600)}`);
    }
  }
  return out;
}

function main() {
  const [planPath, slug] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const write = process.argv.includes("--write");
  if (!planPath || !slug) throw new Error("usage: settle.ts <plan file> <slug> [--write]");
  const plan = readPlan(planPath);
  const refs = runRefs(plan, planRun(plan, slug));

  const single = process.argv.includes("--single");
  const dirA = join(WORK_DIR, `${slug}-a`);
  const read = readIds(dirA);
  let B: Pass | null = null;
  if (!single) {
    const dirB = join(WORK_DIR, `${slug}-b`);
    const readB = readIds(dirB);
    if (!sameSet(read.targets, readB.targets) || !sameSet(read.board, readB.board))
      throw new Error(`${slug}: the two passes read different questions; prepare both with one prep.ts run`);
    B = readPass(dirB);
  }
  const { accepted, review } = sortPasses(readPass(dirA), B);

  if (!write) {
    const q = questions(dirA);
    let s = `# ${slug}: ${accepted.length} accepted (${single ? "one pass, firm" : "both passes, same kind"});${review.length} to read\n\n`;
    s += `Answer in ${WORK_DIR}/${slug}-decisions.json: { "1": "numbers", ... } with exact | numbers | similar | reject.\n`;
    let last = "";
    review.forEach((r, i) => {
      if (r.target !== last) s += `\n=== EXAM ${q.get(r.target)}\n`;
      last = r.target;
      s += `  [${i + 1}] A: ${r.a ?? "-"} · B: ${r.b ?? "-"} · ${r.why}\n      BOARD ${q.get(r.source)}\n`;
    });
    writeFileSync(join(WORK_DIR, `${slug}-review.md`), s);
    console.log(`${slug}: ${accepted.length} accepted, ${review.length} to read -> ${WORK_DIR}/${slug}-review.md`);
    return;
  }

  const decisionsPath = join(WORK_DIR, `${slug}-decisions.json`);
  const decisions = review.length ? (JSON.parse(readFileSync(decisionsPath, "utf8")) as Record<string, string>) : {};
  const pairs = [...accepted];
  review.forEach((r, i) => {
    const d = decisions[String(i + 1)];
    if (!KINDS.includes(d as (typeof KINDS)[number])) throw new Error(`decision ${i + 1} missing or not one of ${KINDS.join(", ")}`);
    if (d === "reject") return;
    pairs.push({ source: r.source, target: r.target, kind: d as TwinKind, why: r.why });
  });
  pairs.sort((x, y) => (x.source + x.target).localeCompare(y.source + y.target));
  const today = new Date().toISOString().slice(0, 10);
  const file: SettledFile = {
    run: nextRunName(slug, today, dataFileNames()),
    settledOn: today,
    targets: refs.targets,
    board: refs.board,
    reviewed: { targets: [...read.targets].sort(), board: [...read.board].sort() },
    pairs,
  };
  const errors = validateSettled(file);
  if (errors.length) throw new Error(errors.join("\n"));
  const out = join(DATA_DIR, `${file.run}.json`);
  writeFileSync(out, `${JSON.stringify(file, null, 1)}\n`);
  const kinds: Record<string, number> = {};
  pairs.forEach((p) => (kinds[p.kind] = (kinds[p.kind] ?? 0) + 1));
  console.log(`${out}: ${pairs.length} pairs ${JSON.stringify(kinds)}; read ${read.targets.length} exam x ${read.board.length} board`);
}

main();
