/**
 * Knowledge-graph pilot smoke check, read-only (service role: Learn content is server-only).
 *
 *  1. every skill the pilot file names exists, is approved, and has the title the file says;
 *  2. the DB's cross links equal the file's (or, before 0349 is applied, says so and uses the
 *     file's links for the rest of the run);
 *  3. the combined graph (Concept Ladder's in-chapter links + cross links) has no cycle;
 *  4. every skill a run could ask about (each concept's skills + 2 levels of prerequisites)
 *     has 3+ checked questions;
 *  5. every NDA Trigonometric Identities PYQ's concept tag is in the map;
 *  6. simulated students through the real graph: one who lacks nothing must get "basics ok",
 *     one who lacks everything must get "missing"; one who lacks a single deep skill is shown.
 * Exits 1 on any failure.
 *
 *   npm run diagnose:smoke                    # production
 *   npm run diagnose:smoke -- --target=test   # the test project
 */
import { join } from "node:path";
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import {
  CROSS_PREREQS,
  crossEdges,
  directSkills,
  PILOT_BANK_CHAPTER,
  PILOT_OUTSIDE_CHAPTERS,
  PILOT_TRIG_CHAPTERS,
  refSkill,
  TRIG_IDENTITIES_SKILLS,
} from "../../src/lib/diagnose/pilot";
import { contextFrom, loadSkills } from "../../src/lib/diagnose/query";
import { ancestorsWithin, findCycle, type SkillId } from "../../src/lib/diagnose/graph";
import { candidates, nextProbe, type ProbeAnswer, type Session, type SkillContext } from "../../src/lib/diagnose/session";
import { verdictFor, type Verdict } from "../../src/lib/diagnose/verdict";

const target = process.argv.find((a) => a.startsWith("--target="))?.split("=")[1] ?? "prod";
config({ path: join(process.cwd(), target === "test" ? ".env.test.local" : ".env.local") });
const url = target === "test" ? process.env.TEST_SUPABASE_URL : process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = target === "test" ? process.env.TEST_SUPABASE_SERVICE_ROLE_KEY : process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error(`Supabase settings for ${target} are missing`);
const db = createClient(url, key, { auth: { persistSession: false } });

const MIN_ITEMS = 3;
const failures: string[] = [];
const fail = (msg: string) => failures.push(msg);

/** Answers every probe as a student who lacks exactly `lacks` would (no slips, no guesses). */
function simulate(direct: SkillId[], lacks: Set<SkillId>, ctx: SkillContext): { path: string[]; verdict: Verdict } {
  const probes: ProbeAnswer[] = [];
  const s: Session = { directSkills: direct, missed: { skills: direct, correct: false, options: 4 }, history: [], probes };
  const path: string[] = [];
  for (let p = nextProbe(s, ctx); p; p = nextProbe(s, ctx)) {
    const correct = !lacks.has(p.skill);
    probes.push({ skill: p.skill, itemId: p.itemId, correct });
    path.push(`${p.skill}:${correct ? "right" : "wrong"}`);
  }
  return { path, verdict: verdictFor(s, ctx) };
}

async function main() {
  const loaded = await loadSkills(db, [...PILOT_TRIG_CHAPTERS, ...PILOT_OUTSIDE_CHAPTERS]);
  console.log(`${target}: ${loaded.concepts.size} Learn concepts, ${loaded.inChapter.length} in-chapter links`);

  // 1. References resolve, approved, titles match.
  const refs = [...Object.values(TRIG_IDENTITIES_SKILLS).flat(), ...CROSS_PREREQS.flatMap((e) => [e.skill, e.needs])];
  for (const ref of refs) {
    const c = loaded.concepts.get(refSkill(ref));
    if (!c) fail(`${refSkill(ref)} (${ref.title}): no such concept`);
    else if (c.title !== ref.title) fail(`${refSkill(ref)}: file says "${ref.title}", DB says "${c.title}"`);
    else if (c.status !== "approved") fail(`${refSkill(ref)}: status ${c.status}, not approved`);
  }

  // 2. Cross links: DB vs file.
  const fileKeys = new Set(crossEdges().map((e) => `${e.skill}<-${e.needs}`));
  if (loaded.cross === null) {
    console.log("cross links: table not applied here yet (0349); using the file's 13 links");
  } else {
    const dbKeys = new Set(loaded.cross.map((e) => `${e.skill}<-${e.needs}`));
    for (const k of fileKeys) if (!dbKeys.has(k)) fail(`cross link in the file but not the DB: ${k} (run diagnose:seed-links)`);
    for (const k of dbKeys) if (!fileKeys.has(k)) fail(`cross link in the DB but not the file: ${k}`);
    console.log(`cross links: ${dbKeys.size} in the DB, ${fileKeys.size} in the file`);
  }
  const ctx = contextFrom(loaded, crossEdges());

  // 3. No cycle.
  const cycle = findCycle(ctx.graph);
  if (cycle) fail(`cycle: ${cycle.join(" -> ")}`);

  // 4. Probe supply.
  const short = new Map<SkillId, number>();
  for (const slug of Object.keys(TRIG_IDENTITIES_SKILLS)) {
    const s: Session = { directSkills: directSkills(slug)!, missed: { skills: [], correct: false, options: 4 }, history: [], probes: [] };
    for (const skill of candidates(s, ctx).keys()) {
      const n = ctx.items.get(skill)?.length ?? 0;
      if (n < MIN_ITEMS) short.set(skill, n);
    }
  }
  for (const [skill, n] of short) fail(`${skill}: ${n} checked question(s), needs ${MIN_ITEMS}`);

  // 5. Every PYQ concept tag is mapped.
  const { data: tags, error } = await db
    .from("question_concept_tags")
    .select("concept_slug, questions!inner(chapter_id, chapters!inner(name, subjects!inner(name, exams!inner(name))))")
    .eq("questions.chapters.name", PILOT_BANK_CHAPTER.chapter)
    .eq("questions.chapters.subjects.exams.name", PILOT_BANK_CHAPTER.exam)
    .limit(1000);
  if (error) fail(`question_concept_tags: ${error.message}`);
  const tagCounts = new Map<string, number>();
  for (const t of tags ?? []) tagCounts.set(t.concept_slug as string, (tagCounts.get(t.concept_slug as string) ?? 0) + 1);
  for (const slug of tagCounts.keys()) if (!directSkills(slug)) fail(`PYQ concept tag not in the map: ${slug}`);
  console.log(`PYQ tags: ${tags?.length ?? 0} across ${tagCounts.size} concepts`);

  // 6. Simulated students.
  for (const slug of ["trig-double-angle", "trig-compound-applications", "trig-quadrant-signs-allied", "trig-asinx-bcosx-range"]) {
    const direct = directSkills(slug)!;
    const all = new Set(candidates({ directSkills: direct, missed: { skills: direct, correct: false, options: 4 }, history: [], probes: [] }, ctx).keys());
    const fine = simulate(direct, new Set(), ctx);
    const none = simulate(direct, all, ctx);
    // Lacking a skill means lacking everything built on it too.
    const deep = [...all].at(-1)!;
    const lacksDeep = new Set([...all].filter((k) => k === deep || ancestorsWithin(ctx.graph, [k], 99).has(deep)));
    const one = simulate(direct, lacksDeep, ctx);
    if (fine.verdict.kind !== "basics-ok") fail(`${slug}: a student lacking nothing got ${JSON.stringify(fine.verdict)}`);
    if (none.verdict.kind !== "missing") fail(`${slug}: a student lacking everything got ${JSON.stringify(none.verdict)}`);
    console.log(`\n${slug} (${direct.join(", ")})`);
    console.log(`  lacks nothing:  ${fine.path.join(" > ")} => ${fine.verdict.kind}`);
    console.log(`  lacks all:      ${none.path.join(" > ")} => ${JSON.stringify(none.verdict)}`);
    console.log(`  lacks ${deep}: ${one.path.join(" > ")} => ${JSON.stringify(one.verdict)}`);
  }

  console.log(failures.length ? `\nFAIL: ${failures.length}` : "\nok");
  for (const f of failures) console.log(`  - ${f}`);
  if (failures.length) process.exit(1);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
