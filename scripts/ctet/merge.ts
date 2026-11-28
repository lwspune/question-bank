/**
 * Step 4: merge a booklet's band files through the gates (merge-lib.ts).
 *
 *   npx tsx scripts/ctet/merge.ts <booklet-id>           # report only
 *   npx tsx scripts/ctet/merge.ts <booklet-id> --apply   # write data/<id>.merged.json (refused on any error)
 *
 * Reads data/<id>.b<N>.json (the agents' files), data/<id>.draft.json (the PDF's
 * own English, for the "moved far from the text" warning), catalog.paper<P>.json.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DATA, LANE, expectedSections, requireBooklet } from "./config";
import { keyOf, mergeBands, type BandQuestion, type Catalog, type DraftText } from "./merge-lib";

const [id, ...flags] = process.argv.slice(2);
const b = requireBooklet(id);
const apply = flags.includes("--apply");

const bandFiles = readdirSync(DATA)
  .filter((f) => new RegExp(`^${b.id}\\.b\\d+\\.json$`).test(f))
  .sort((x, y) => Number(x.match(/\.b(\d+)\./)![1]) - Number(y.match(/\.b(\d+)\./)![1]));
if (!bandFiles.length) throw new Error(`no band files for ${b.id} in ${DATA}`);
const bands: BandQuestion[][] = bandFiles.map((f) => JSON.parse(readFileSync(join(DATA, f), "utf8")).questions);
const catalog: Catalog = JSON.parse(readFileSync(join(LANE, `catalog.paper${b.paper}.json`), "utf8"));
const draftFile = join(DATA, `${b.id}.draft.json`);
const drafts = existsSync(draftFile)
  ? new Map<string, DraftText>(
      JSON.parse(readFileSync(draftFile, "utf8")).drafts.map((d: { section: string; number: number; stem: string; contextLines?: string[] }) => [
        keyOf(d),
        { stem: d.stem, contextLines: d.contextLines },
      ])
    )
  : undefined;

const { questions, errors, warnings } = mergeBands(bands, catalog, expectedSections(b.paper), drafts);
console.log(`${b.id}: ${bandFiles.length} band files, ${questions.length} questions, ${errors.length} errors, ${warnings.length} warnings`);
for (const e of errors) console.log(`  ERROR ${e}`);
for (const w of warnings) console.log(`  warn  ${w}`);
const figures = questions.filter((q) => q.figure).length;
const notes = questions.filter((q) => q.printNote).length;
console.log(`  ${figures} figure questions, ${notes} print notes`);

if (apply) {
  if (errors.length) {
    console.log("refused: fix the band files and run again");
    process.exit(1);
  }
  writeFileSync(join(DATA, `${b.id}.merged.json`), JSON.stringify({ booklet: b.id, paper: b.paper, questions }, null, 1));
  console.log(`wrote data/${b.id}.merged.json`);
}
