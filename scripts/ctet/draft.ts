/**
 * Step 1 of the CTET lane: extract a booklet, read its English questions and
 * its key, and report coverage. Writes the DRAFT the transcription agents check.
 *
 *   npx tsx scripts/ctet/draft.ts <booklet-id|all>
 *
 * Reads  SOURCE_ROOT/papers/<pdf>, SOURCE_ROOT/keys/<key>
 * Writes out/<id>/lines.json + pNN.png   (extract.py)
 *        data/<id>.draft.json            English drafts by section, with the key's answer
 *        data/<id>.key.json              this booklet's set, all parts
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { BOOKLETS, DATA, OUT, SOURCE_ROOT, expectedSections, requireBooklet, type Booklet } from "./config";
import { parseKey, splitBooklet, type KeyAnswer, type KeyPart, type Line, type Section } from "./lib";

/** Which key part grades a section. */
function keyPartFor(paper: 1 | 2, section: Section): KeyPart {
  if (section.startsWith("english")) return "english";
  if (section.startsWith("hindi")) return "hindi";
  if (paper === 1) return "main";
  return section === "social" ? "social" : "math-sci"; // P-II CDP is in both main parts; read it from math-sci
}

function run(b: Booklet) {
  const outDir = join(OUT, b.id);
  if (!existsSync(join(outDir, "lines.json"))) {
    execFileSync("python", ["-P", join(__dirname, "extract.py"), join(SOURCE_ROOT, "papers", b.pdf), outDir, b.twoColumn ? "1" : "0"], {
      stdio: "inherit",
      env: { ...process.env, PYTHONIOENCODING: "utf-8" },
    });
  }
  const lines: Line[] = JSON.parse(readFileSync(join(outDir, "lines.json"), "utf8"));
  const drafts = splitBooklet(lines, b.paper);

  const keyTxt = execFileSync("pdftotext", ["-layout", join(SOURCE_ROOT, "keys", b.key), "-"], { encoding: "utf8", maxBuffer: 64 << 20 });
  const key = parseKey(keyTxt).get(b.set);
  if (!key) throw new Error(`${b.id}: key ${b.key} has no set ${b.set}`);

  // P-II prints CDP 1-30 under BOTH main parts; they must agree.
  if (b.paper === 2) {
    for (let n = 1; n <= 30; n++) {
      const a = JSON.stringify(key.get("math-sci")?.get(n));
      const c = JSON.stringify(key.get("social")?.get(n));
      if (a !== c) throw new Error(`${b.id}: CDP Q${n} differs between the two main key parts (${a} vs ${c})`);
    }
  }

  const answerOf = (s: Section, n: number): KeyAnswer | undefined => key.get(keyPartFor(b.paper, s))?.get(n);
  const report: string[] = [];
  const expected = expectedSections(b.paper);
  for (const [section, [lo, hi]] of Object.entries(expected)) {
    const got = new Set(drafts.filter((d) => d.section === section).map((d) => d.number));
    const missing = [];
    for (let n = lo; n <= hi; n++) if (!got.has(n)) missing.push(n);
    const keyed = [];
    for (let n = lo; n <= hi; n++) if (answerOf(section as Section, n)) keyed.push(n);
    const note = section.startsWith("hindi") ? "(Hindi-only: from the page images)" : missing.length ? `MISSING ${missing.join(",")}` : "ok";
    report.push(`  ${section.padEnd(11)} ${String(got.size).padStart(3)}/${hi - lo + 1} drafted, ${keyed.length} keyed  ${note}`);
  }
  const issues = drafts.filter((d) => d.issues.length);
  const dupes = drafts.filter((d, i) => drafts.findIndex((e) => e.section === d.section && e.number === d.number) !== i);

  mkdirSync(DATA, { recursive: true });
  writeFileSync(
    join(DATA, `${b.id}.draft.json`),
    JSON.stringify({ booklet: b.id, drafts: drafts.map((d) => ({ ...d, key: answerOf(d.section, d.number) ?? null })) }, null, 1)
  );
  writeFileSync(
    join(DATA, `${b.id}.key.json`),
    JSON.stringify({ booklet: b.id, set: b.set, source: b.key, parts: Object.fromEntries([...key].map(([p, m]) => [p, Object.fromEntries(m)])) })
  );
  console.log(`${b.id}  set ${b.set}  ${drafts.length} drafts, ${issues.length} with issues, ${dupes.length} duplicate numbers`);
  console.log(report.join("\n"));
  if (issues.length) console.log(`  issues: ${issues.map((d) => `${d.section}:${d.number}`).slice(0, 12).join(" ")}${issues.length > 12 ? " ..." : ""}`);
  if (dupes.length) console.log(`  dupes: ${dupes.map((d) => `${d.section}:${d.number}`).join(" ")}`);
}

const arg = process.argv[2];
for (const b of arg === "all" ? BOOKLETS : [requireBooklet(arg)]) run(b);
