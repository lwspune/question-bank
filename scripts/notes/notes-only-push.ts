/**
 * Prints whether a push is notes data alone (scripts/lib/notesOnlyPush.ts), for notes-publish.yml:
 *
 *   npx tsx scripts/notes/notes-only-push.ts <before sha> <after sha>
 *
 * Writes `notes_only=true|false` to $GITHUB_OUTPUT when set. A push with no usable "before"
 * (a new branch, a force push) is never notes-only: the normal deploy handles it.
 */
import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { isNotesOnlyPush } from "../lib/notesOnlyPush";

const [before, after] = process.argv.slice(2);
let notesOnly = false;
let files: string[] = [];
if (before && after && !/^0+$/.test(before)) {
  try {
    files = execFileSync("git", ["diff", "--name-only", before, after], { encoding: "utf8" }).split("\n").filter(Boolean);
    notesOnly = isNotesOnlyPush(files);
  } catch (e) {
    console.error(`git diff ${before}..${after} failed: ${e instanceof Error ? e.message : String(e)}`);
  }
}
console.log(`${files.length} changed file(s); notes only: ${notesOnly}`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `notes_only=${notesOnly}\n`);
