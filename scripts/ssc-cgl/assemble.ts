/**
 * Turn one exam day's geometry (extract.py) into questions, one file per shift.
 *
 *   python scripts/ssc-cgl/extract.py <dayId> "<pdf>"          # a day file (2025)
 *   python scripts/ssc-cgl/extract.py <dayId>-s<n> "<pdf>"     # each shift file of a per-shift day (2026, Prepp)
 *   npx tsx scripts/ssc-cgl/assemble.ts <dayId>
 *
 * Writes out/<shiftId>/questions.json: per question its part, the images of its stem
 * and of each option (paths into the img/ folder they were extracted to), and SSC's key.
 * assembleQuestions refuses anything that does not read as one stem + four options + one key
 * colour, so a run that finishes is a run where every question of every shift resolved.
 *
 * The key is written here and read ONLY by build.ts, which compares it with the
 * transcript's own answers. The reading sheets (sheets.py) never show it.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DAYS, OUT, SHIFTS, renderFiles, shiftsOf } from "./config";
import { assembleQuestions, type Geometry } from "./lib";

function main() {
  const day = process.argv[2];
  if (!day || !DAYS[day]) throw new Error(`usage: assemble.ts <dayId>. Known: ${Object.keys(DAYS).join(", ")}`);
  if (DAYS[day].format === "tcs") throw new Error(`${day} is a TCS response-sheet file: use assemble-tcs.ts`);
  for (const [s, nums] of Object.entries(DAYS[day].missing ?? {})) {
    console.log(`declared missing from the source, shift ${s}: Q${nums[0]}-Q${nums[nums.length - 1]} (${nums.length})`);
  }

  const read: { shift: number; imgDir: string; questions: ReturnType<typeof assembleQuestions> }[] = [];
  for (const f of renderFiles(day)) {
    const path = join(OUT, f.dir, "geometry.json");
    if (!existsSync(path)) throw new Error(`${path} not found: run extract.py ${f.dir} "${f.file}" first`);
    const geometry: Geometry = JSON.parse(readFileSync(path, "utf8"));
    const questions = assembleQuestions(geometry, {
      missing: DAYS[day].missing,
      onRepair: (m) => console.log(`repaired: ${m}`),
    });
    const imgDir = join(OUT, f.dir, "img");
    for (const s of new Set(questions.map((q) => q.shift))) {
      if (f.shift !== undefined && s !== f.shift) throw new Error(`${f.file} is registered as Shift ${f.shift} but prints Shift ${s}`);
      read.push({ shift: s, imgDir, questions: questions.filter((q) => q.shift === s) });
    }
  }

  const shifts = read.map((r) => r.shift).sort();
  const want = shiftsOf(DAYS[day]);
  if (shifts.join() !== want.join()) {
    throw new Error(`${day}: DAYS says shift(s) ${want.join(", ")}, the file(s) hold ${shifts.join(", ")}`);
  }
  for (const { shift: s, imgDir, questions: qs } of read) {
    const id = `${day}-s${s}`;
    if (!SHIFTS[id]) throw new Error(`no SHIFTS entry for ${id}`);
    const dir = join(OUT, id);
    mkdirSync(dir, { recursive: true });
    writeFileSync(
      join(dir, "questions.json"),
      JSON.stringify(
        {
          shift: id,
          imgDir,
          questions: qs.map((q) => ({ number: q.number, part: q.part, pages: q.pages, stemImages: q.stemImages, options: q.options, key: q.key })),
        },
        null,
        1
      ),
      "utf8"
    );
    const keys = Object.fromEntries(["A", "B", "C", "D"].map((k) => [k, qs.filter((q) => q.key === k).length]));
    const parts = Object.fromEntries(["A", "B", "C", "D"].map((p) => [p, qs.filter((q) => q.part === p).length]));
    console.log(`${id}: ${qs.length} questions, parts ${JSON.stringify(parts)}, key spread ${JSON.stringify(keys)}`);
  }
}

main();
