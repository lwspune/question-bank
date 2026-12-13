/**
 * Writes "Find what's missing"'s cross-chapter prerequisite links (every chapter map's `cross`, of
 * every subject in src/lib/diagnose/pilots.ts: one shared table) to learn_concept_cross_prereqs
 * (migration 0349).
 *
 * DRY RUN by default: resolves every link to its concept ids, checks each concept's live title
 * against the file (a re-numbered code fails here instead of linking the wrong concept), and
 * prints what it would add. `--apply` inserts the missing links; the DB's own trigger refuses a
 * cycle or a same-chapter link. Links in the DB but not in the file are REPORTED, never deleted.
 *
 *   npm run diagnose:seed-links                    # production, dry run
 *   npm run diagnose:seed-links -- --apply         # production, writes
 *   npm run diagnose:seed-links -- --target=test   # the test project
 */
import { join } from "node:path";
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { refSkill } from "../../src/lib/diagnose/pilot";
import { SUBJECTS } from "../../src/lib/diagnose/pilots";
import { loadSkills } from "../../src/lib/diagnose/query";

const apply = process.argv.includes("--apply");
const target = process.argv.find((a) => a.startsWith("--target="))?.split("=")[1] ?? "prod";
config({ path: join(process.cwd(), target === "test" ? ".env.test.local" : ".env.local") });
const url = target === "test" ? process.env.TEST_SUPABASE_URL : process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = target === "test" ? process.env.TEST_SUPABASE_SERVICE_ROLE_KEY : process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error(`Supabase settings for ${target} are missing`);
const db = createClient(url, key, { auth: { persistSession: false } });
const CROSS_PREREQS = SUBJECTS.flatMap((s) => s.maps.flatMap((m) => m.cross));
const LEARN_CHAPTERS = [...new Set(SUBJECTS.flatMap((s) => s.pilot.learnChapters))];

async function main() {
  const loaded = await loadSkills(db, LEARN_CHAPTERS);
  if (loaded.cross === null) throw new Error("learn_concept_cross_prereqs does not exist here: apply migration 0349 first");

  const problems: string[] = [];
  const wanted: { concept_id: string; prereq_id: string; label: string; key: string }[] = [];
  for (const { skill, needs } of CROSS_PREREQS) {
    const ends = [skill, needs].map((ref) => {
      const c = loaded.concepts.get(refSkill(ref));
      if (!c) problems.push(`${refSkill(ref)} (${ref.title}): no such concept`);
      else if (c.title !== ref.title) problems.push(`${refSkill(ref)}: file says "${ref.title}", DB says "${c.title}"`);
      return c;
    });
    if (ends[0] && ends[1]) wanted.push({ concept_id: ends[0].id, prereq_id: ends[1].id, label: `${skill.title} <- ${needs.title}`, key: `${refSkill(skill)}<-${refSkill(needs)}` });
  }
  if (problems.length) {
    console.log(`REFUSED: ${problems.length} problem(s), nothing written`);
    for (const p of problems) console.log(`  - ${p}`);
    process.exit(1);
  }

  const have = new Set(loaded.cross.map((e) => `${e.skill}<-${e.needs}`));
  const fileKeys = new Set(CROSS_PREREQS.map((e) => `${refSkill(e.skill)}<-${refSkill(e.needs)}`));
  const toAdd = wanted.filter((w) => !have.has(w.key));
  const extra = [...have].filter((k) => !fileKeys.has(k));

  console.log(`${target}: ${CROSS_PREREQS.length} links in the file, ${have.size} in the DB, ${toAdd.length} to add`);
  for (const w of toAdd) console.log(`  + ${w.label}`);
  for (const k of extra) console.log(`  ? in the DB but not in the file (left alone): ${k}`);
  if (!apply) {
    console.log("dry run: nothing written (add --apply)");
    return;
  }
  if (toAdd.length) {
    const { error } = await db
      .from("learn_concept_cross_prereqs")
      .insert(toAdd.map(({ concept_id, prereq_id }) => ({ concept_id, prereq_id })));
    if (error) throw new Error(`insert: ${error.message}`);
  }
  console.log(`wrote ${toAdd.length} link(s)`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
