/**
 * The one-command handoff from Concept Ladder to the Learn tab (2026-12-14). Run from the bank's
 * MAIN folder (it needs .env.local):
 *
 *   npm run learn:sync                 # dry run: export, check, say what would go live
 *   npm run learn:sync -- --apply      # export, then test site, then live site
 *   options: --force (import a commit already imported) · --cl=<path> (default ../ConceptLadder)
 *
 * It exports Concept Ladder's `main` branch from a temporary copy (git worktree), so whatever is
 * open in the Concept Ladder folder is never exported or disturbed. Its exporter runs the
 * structure and sympy checks. Then, stopping at the first failure:
 *   1. learn:links  (writes src/lib/learn/bankLinks.generated.ts; refuses an unmatched chapter)
 *   2. learn:import to the TEST project, then learn:smoke there
 *   3. learn:import to PRODUCTION, then learn:smoke there
 *   4. names lessons with no topic row (the review itself stays manual: TOPICS_BRIEF.md)
 * On a failure the links file is put back. The steps are the existing scripts, unchanged, so each
 * still runs on its own. Pure core: scripts/lib/learnSync.ts.
 */
import { spawnSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { LESSON_TOPIC_FILES } from "../../src/lib/learn/lessonTopics";
import type { Outline } from "../../src/lib/learn/lessonState";
import { LEARN_LESSON_TOPICS } from "../../src/lib/learn/vLinks";
import { isNothingNew, lessonTopicGaps, listedLessons, parseSyncArgs, removeLink, runSteps } from "../lib/learnSync";

const BANK = process.cwd();
const LINKS_FILE = join(BANK, "src/lib/learn/bankLinks.generated.ts");
const WORK = join(tmpdir(), "learn-sync");
const COPY = join(WORK, "concept-ladder");
const BUNDLE = join(WORK, "bundle");
/** What Concept Ladder's bundle is built from: a change outside these is not new lessons. */
const LESSON_PATHS = "src/content scripts/export-pyqvault.ts";

let args: ReturnType<typeof parseSyncArgs>;
try {
  args = parseSyncArgs(process.argv.slice(2));
} catch (e) {
  console.error((e as Error).message);
  process.exit(1);
}
const CL = resolve(args.cl ?? join(BANK, "..", "ConceptLadder"));

if (!existsSync(join(BANK, ".env.local"))) {
  console.error("No .env.local here. Run this from the bank's main folder.");
  process.exit(1);
}
config({ path: join(BANK, ".env.local"), override: true });
const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY;
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (!URL_ || !SERVICE || !ANON) {
  console.error("Supabase settings are missing from .env.local.");
  process.exit(1);
}

const git = (cwd: string, cmd: string) => spawnSync(`git ${cmd}`, { cwd, shell: true, encoding: "utf8" });
/** Runs a command with its output shown; true when it succeeded. */
const sh = (cwd: string, cmd: string) => spawnSync(cmd, { cwd, shell: true, stdio: "inherit" }).status === 0;
const say = (line = "") => console.log(line);

/** Removes the temporary Concept Ladder copy: the node_modules LINK first, never through it. */
function removeCopy() {
  const link = join(COPY, "node_modules");
  if (isLink(link)) removeLink(link);
  if (existsSync(COPY)) git(CL, `worktree remove --force "${COPY}"`);
  git(CL, "worktree prune");
  if (existsSync(join(CL, "node_modules")) === false) console.error(`WARNING: ${CL}\\node_modules is missing.`);
}
function isLink(p: string) {
  try {
    return lstatSync(p).isSymbolicLink();
  } catch {
    return false;
  }
}

async function main() {
  // ── Concept Ladder ──
  if (git(CL, "rev-parse --verify main").status !== 0) {
    console.error(`No Concept Ladder repo with a main branch at ${CL} (use --cl=<path>).`);
    process.exit(1);
  }
  const branch = git(CL, "branch --show-current").stdout.trim();
  const ahead = git(CL, "rev-list --count main..HEAD").stdout.trim();
  const dirty = git(CL, "status --porcelain").stdout.trim() !== "";
  if (branch !== "main" && ahead !== "0") say(`Note: Concept Ladder's branch "${branch}" has ${ahead} commit(s) not in main. Only main is exported.`);
  if (dirty) say("Note: the Concept Ladder folder has unsaved changes. Only committed work on main is exported.");

  // ── Anything new since the last import? (before the slow export) ──
  const prod = createClient(URL_!, SERVICE!, { auth: { persistSession: false } });
  const last = await prod.from("learn_imports").select("source_commit, imported_at").order("imported_at", { ascending: false }).limit(1).maybeSingle();
  if (last.error) throw new Error(`reading the last import: ${last.error.message}`);
  const lastCommit = last.data?.source_commit ?? null;
  const known = lastCommit !== null && git(CL, `cat-file -t ${lastCommit}`).stdout.trim() === "commit";
  const contentChanged = !known || git(CL, `diff --quiet ${lastCommit} main -- ${LESSON_PATHS}`).status !== 0;
  if (isNothingNew(lastCommit, contentChanged, args.force)) {
    say(`\nNothing new: no lesson has changed in Concept Ladder since the last import (${lastCommit!.slice(0, 7)}, ${last.data!.imported_at.slice(0, 10)}). Use --force to import again.`);
    return;
  }

  removeCopy(); // a copy left by a run that crashed
  rmSync(BUNDLE, { recursive: true, force: true });
  mkdirSync(WORK, { recursive: true });

  say(`\n1. Exporting Concept Ladder main (${git(CL, "rev-parse --short main").stdout.trim()}) with its checks...`);
  if (git(CL, `worktree add --detach "${COPY}" main`).status !== 0) throw new Error("could not make a temporary copy of Concept Ladder");
  symlinkSync(join(CL, "node_modules"), join(COPY, "node_modules"), "junction");
  if (!sh(COPY, `node scripts/export-pyqvault.ts "${BUNDLE}"`)) {
    say("\nSTOPPED: Concept Ladder's checks failed (above). Nothing was changed. Fix it in Concept Ladder, merge to main, run again.");
    process.exitCode = 1;
    return;
  }
  const manifest = JSON.parse(readFileSync(join(BUNDLE, "manifest.json"), "utf8")) as { commit: string };

  const from = `--from="${BUNDLE}"`;
  if (!args.apply) {
    say("\n2. Bank chapter links:");
    sh(BANK, `npm run --silent learn:links -- ${from} --check`);
    say("\n3. What would be imported:");
    sh(BANK, `npm run --silent learn:import -- ${from}`);
    say("\nDry run: nothing changed. Run `npm run learn:sync -- --apply` to put it live (test site first).");
    return;
  }

  // ── Apply ──
  const linksBefore = readFileSync(LINKS_FILE, "utf8");
  const STEPS: Record<string, string> = {
    "2. Bank chapter links": `npm run --silent learn:links -- ${from}`,
    "3. Import to the TEST site": `npm run --silent learn:import -- ${from} --target=test --apply`,
    "4. Check lessons on the TEST site": "npm run --silent learn:smoke -- --target=test",
    "5. Import to the LIVE site": `npm run --silent learn:import -- ${from} --apply`,
    "6. Check lessons on the LIVE site": "npm run --silent learn:smoke",
  };
  const result = runSteps(Object.keys(STEPS), (step) => {
    say(`\n${step}...`);
    return sh(BANK, STEPS[step]);
  });
  if (!result.ok) {
    const liveTouched = result.failed!.includes("LIVE");
    if (!liveTouched) writeFileSync(LINKS_FILE, linksBefore);
    const live = liveTouched ? "The live site may be partly updated: fix it and run again." : "The live site was NOT touched.";
    say(`\nSTOPPED at "${result.failed}" (see above). ${live}`);
    process.exitCode = 1;
    return;
  }

  // ── Topic rows ──
  say("\n7. Lessons that need topics...");
  const anon = createClient(URL_!, ANON!, { auth: { persistSession: false } });
  const courses = await anon.rpc("learn_course_list");
  if (courses.error) throw new Error(`learn_course_list: ${courses.error.message}`);
  const need: string[] = [];
  for (const { slug } of courses.data as { slug: string }[]) {
    const o = await anon.rpc("learn_course_outline", { p_course: slug });
    if (o.error) throw new Error(`learn_course_outline ${slug}: ${o.error.message}`);
    const gaps = lessonTopicGaps(o.data as Outline, (ch) => listedLessons(slug, ch, LEARN_LESSON_TOPICS, LESSON_TOPIC_FILES));
    if (gaps.missing.length || gaps.stale.length) need.push(`${slug}: ${gaps.missing.length} new lesson(s) with no topics, ${gaps.stale.length} old row(s)`);
  }

  // ── Summary ──
  say(`\nDONE. Concept Ladder ${manifest.commit.slice(0, 7)} is on the live site. Students see it within a day, or straight after the next push.`);
  if (readFileSync(LINKS_FILE, "utf8") !== linksBefore) say("One bank file changed: src/lib/learn/bankLinks.generated.ts. Commit it.");
  if (need.length) {
    say("Topic review needed (scripts/learn/TOPICS_BRIEF.md), the bundle is kept for it:");
    for (const n of need) say(`  ${n}`);
    say(`  e.g. npx tsx scripts/learn/topics-draft.ts --from="${BUNDLE}" --course=<slug>`);
  } else {
    say("Every lesson has its topics.");
  }
}

main()
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => {
    try {
      removeCopy();
    } catch (e) {
      console.error(`Could not remove the temporary copy at ${COPY}: ${(e as Error).message}. Remove its node_modules link first, then the folder.`);
    }
  });
