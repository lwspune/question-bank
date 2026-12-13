/**
 * Check one AILET year without showing an answer.
 *
 *   npx tsx scripts/ailet/validate.ts <year>     # the paper (+ fixes) and, if present, every derivation
 *   npx tsx scripts/ailet/validate.ts all
 */
import { styleIssues } from "../ugc-net/lib";
import { textIssues } from "../cisce-pyq/lib";
import { YEARS, yearCfg } from "./config";
import { loadDerived, loadPaper } from "./io";
import { derivedIssues, paperIssues } from "./lib";

function check(year: number): number {
  const cfg = yearCfg(year);
  const paper = loadPaper(year);
  const issues = paperIssues(paper, cfg.sections, cfg.absent ?? []);
  const derived = loadDerived(year);
  if (derived.length) {
    issues.push(...derivedIssues(paper, derived));
    for (const d of derived) {
      issues.push(...textIssues(`Q${d.ref} working`, d.working), ...styleIssues(`Q${d.ref} working`, d.working ?? ""));
      if (!d.working?.trim()) issues.push(`Q${d.ref}: empty working`);
    }
  }
  for (const i of issues.slice(0, 40)) console.log(`  ! ${i}`);
  console.log(`${year}: ${paper.rows.length} questions, ${paper.passages.length} passages, ${derived.length} derived, ${issues.length ? `${issues.length} ISSUE(S)` : "OK"}`);
  return issues.length;
}

function main() {
  const arg = process.argv[2];
  if (!arg) throw new Error("usage: validate.ts <year|all>");
  const years = arg === "all" ? [...YEARS] : [Number(arg)];
  const bad = years.map(check).reduce((a, b) => a + b, 0);
  if (bad) process.exit(1);
}

main();
