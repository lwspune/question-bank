/**
 * Turn a hand-written assignment file into a tag-chapter.ts spec (read-only, no DB).
 *   npx tsx scripts/notes-pipeline/untagged-spec.ts <subjectRoute/chapterSlug> [exam]
 *
 * Reads generated-papers/untagged-backfill/<route>.assign.txt, one line per concept:
 *   <subtopicSlug> <conceptSlug> <8hex> <8hex> ...
 * (a line starting `skip` lists questions left untagged on purpose: no concept fits).
 * Checks every concept belongs to its subtopic in the notes registry, and every id in
 * <route>.dump.json (untagged-prep.ts) is assigned exactly once or skipped. Writes
 * <route>.spec.json for `npx tsx scripts/notes-pipeline/jee/tag-chapter.ts <spec> [--dry]`.
 * The spec is also the batch's undo record: its ids are the rows it added.
 */
import * as fs from "node:fs";
import * as path from "node:path";
import { NOTES_CHAPTER_LOADERS } from "../../src/lib/notes/chapterLoaders.generated";

const [route, exam] = process.argv.slice(2);
const dir = path.join("generated-papers", "untagged-backfill");
const base = route.replace("/", "__");

async function main() {
  const { notes } = await NOTES_CHAPTER_LOADERS[route]();
  const dump: { questions: { id: string }[] } = JSON.parse(fs.readFileSync(path.join(dir, `${base}.dump.json`), "utf8"));
  const want = new Set(dump.questions.map((q) => q.id.slice(0, 8)));
  const seen = new Map<string, string>();
  const concepts: [string, string, string][] = [];
  const subtopics: Record<string, string> = {};
  const problems: string[] = [];
  let skipped = 0;
  for (const raw of fs.readFileSync(path.join(dir, `${base}.assign.txt`), "utf8").split("\n")) {
    const parts = raw.trim().split(/\s+/).filter(Boolean);
    if (!parts.length) continue;
    const [sub, concept, ...ids] = parts[0] === "skip" ? ["skip", "skip", ...parts.slice(1)] : parts;
    for (const id of ids) {
      if (!want.has(id)) problems.push(`not an untagged id of this chapter: ${id}`);
      if (seen.has(id)) problems.push(`assigned twice: ${id} (${seen.get(id)} and ${concept})`);
      seen.set(id, concept);
    }
    if (sub === "skip") {
      skipped += ids.length;
      continue;
    }
    const note = notes[sub];
    if (!note) problems.push(`no notes subtopic ${sub}`);
    else if (!note.concepts.some((c) => c.slug === concept)) problems.push(`${concept} is not a concept of ${sub}`);
    else subtopics[sub] = note.subtopicName;
    concepts.push([sub, concept, ids.join(" ")]);
  }
  for (const id of want) if (!seen.has(id)) problems.push(`unassigned: ${id}`);
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exit(1);
  }
  const expect = concepts.reduce((n, [, , ids]) => n + ids.split(" ").length, 0);
  const prefix = concepts[0]?.[0] ?? "";
  const spec = { dump: `untagged-backfill/${base}.dump.json`, prefix, expect, ...(exam ? { exam } : {}), subtopics, concepts };
  fs.writeFileSync(path.join(dir, `${base}.spec.json`), JSON.stringify(spec, null, 1));
  console.log(`${route}: ${expect} to tag, ${skipped} skipped -> ${path.join(dir, `${base}.spec.json`)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
