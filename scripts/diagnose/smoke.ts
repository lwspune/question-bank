/**
 * "Find what's missing" smoke check over every subject's chapter maps (src/lib/diagnose/pilots.ts),
 * read-only (service role: Learn content is server-only).
 *
 *  1. every skill a map names exists, is approved, and has the title the file says;
 *  2. the DB's cross links equal the files' (or, before 0349 is applied, says so and uses the
 *     files' links for the rest of the run);
 *  3. the combined graph (Concept Ladder's in-chapter links + cross links) has no cycle;
 *  4. every skill a run could ask about (each concept's skills + 2 levels of prerequisites)
 *     has 3+ checked questions;
 *  5. every mapped chapter's PYQ concept tags are in its map;
 *  6. for EVERY concept, simulated students through the real graph: one who lacks nothing must
 *     get "basics ok", one who lacks everything must get "missing". `--show` prints each path.
 * Also lists (without failing) the concepts whose prerequisites pass the engine's 18-skill
 * limit, where a run keeps only the nearest 18. Exits 1 on any failure.
 *
 *   npm run diagnose:smoke                    # production
 *   npm run diagnose:smoke -- --target=test   # the test project
 *   npm run diagnose:smoke -- --show          # print every simulated run
 *   npm run diagnose:smoke -- --subject=hsc-physics   # one subject
 */
import { join } from "node:path";
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { refSkill } from "../../src/lib/diagnose/pilot";
import { SUBJECTS, type Subject } from "../../src/lib/diagnose/pilots";
import { contextFrom, loadSkills } from "../../src/lib/diagnose/query";
import { ancestorsWithin, findCycle, type SkillId } from "../../src/lib/diagnose/graph";
import { MAX_NODES } from "../../src/lib/diagnose/network";
import { candidates, MAX_DEPTH, nextProbe, type ProbeAnswer, type Session, type SkillContext } from "../../src/lib/diagnose/session";
import { verdictFor, type Verdict } from "../../src/lib/diagnose/verdict";
import { readAllPages } from "../../src/lib/supabase/readAllPages";

const show = process.argv.includes("--show");
const only = process.argv.find((a) => a.startsWith("--subject="))?.split("=")[1];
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

/** Every subject's cross links: the DB table is shared, so a link "not in the files" means none of them. */
const ALL_FILE_KEYS = new Set(SUBJECTS.flatMap((s) => s.pilot.fallbackCross().map((e) => `${e.skill}<-${e.needs}`)));

async function main() {
  const subjects = SUBJECTS.filter((s) => !only || s.key === only);
  if (!subjects.length) throw new Error(`no subject "${only}" (have: ${SUBJECTS.map((s) => s.key).join(", ")})`);
  for (const subject of subjects) await check(subject);
  console.log(failures.length ? `\nFAIL: ${failures.length}` : "\nok");
  for (const f of failures) console.log(`  - ${f}`);
  if (failures.length) process.exit(1);
}

async function check({ key: subjectKey, maps, pilot: cfg }: Subject) {
  const loaded = await loadSkills(db, cfg.learnChapters);
  console.log(`\n${target} ${subjectKey}: ${maps.length} chapter map(s), ${loaded.concepts.size} Learn concepts, ${loaded.inChapter.length} in-chapter links`);

  // 1. References resolve, approved, titles match.
  const refs = maps.flatMap((m) => [...Object.values(m.skills).flat(), ...m.cross.flatMap((e) => [e.skill, e.needs])]);
  for (const ref of new Map(refs.map((r) => [refSkill(r), r])).values()) {
    const c = loaded.concepts.get(refSkill(ref));
    if (!c) fail(`${refSkill(ref)} (${ref.title}): no such concept`);
    else if (c.title !== ref.title) fail(`${refSkill(ref)}: file says "${ref.title}", DB says "${c.title}"`);
    else if (c.status !== "approved") fail(`${refSkill(ref)}: status ${c.status}, not approved`);
  }

  // 2. Cross links: DB vs files.
  const fileCross = cfg.fallbackCross();
  const fileKeys = new Set(fileCross.map((e) => `${e.skill}<-${e.needs}`));
  if (loaded.cross === null) {
    console.log(`cross links: table not applied here yet (0349); using the files' ${fileKeys.size} links`);
  } else {
    const dbKeys = new Set(loaded.cross.map((e) => `${e.skill}<-${e.needs}`));
    for (const k of fileKeys) if (!dbKeys.has(k)) fail(`cross link in the files but not the DB: ${k} (run diagnose:seed-links)`);
    for (const k of dbKeys) if (!ALL_FILE_KEYS.has(k)) fail(`cross link in the DB but not the files: ${k}`);
    console.log(`cross links: ${dbKeys.size} in the DB, ${fileKeys.size} in the files`);
  }
  // Simulate on the files' links: the graph the next seed writes (any gap is a failure above).
  const ctx = contextFrom({ ...loaded, cross: null }, fileCross);

  // 3. No cycle.
  const cycle = findCycle(ctx.graph);
  if (cycle) fail(`cycle: ${cycle.join(" -> ")}`);

  const startOf = (direct: SkillId[]): Session => ({ directSkills: direct, missed: { skills: direct, correct: false, options: 4 }, history: [], probes: [] });

  // 4. Probe supply, and the concepts the 18-skill limit trims.
  const short = new Map<SkillId, number>();
  const trimmed: string[] = [];
  for (const m of maps) {
    for (const slug of Object.keys(m.skills)) {
      const direct = cfg.skillsOf(slug)!;
      for (const skill of candidates(startOf(direct), ctx).keys()) {
        const n = ctx.items.get(skill)?.length ?? 0;
        if (n < MIN_ITEMS) short.set(skill, n);
      }
      const full = ancestorsWithin(ctx.graph, direct, MAX_DEPTH).size;
      if (full > MAX_NODES) trimmed.push(`${m.bankChapter} / ${slug}: ${full} skills, nearest ${MAX_NODES} kept`);
    }
  }
  for (const [skill, n] of short) fail(`${skill}: ${n} checked question(s), needs ${MIN_ITEMS}`);
  console.log(`trimmed to ${MAX_NODES}: ${trimmed.length} concept(s)`);
  for (const t of trimmed) console.log(`  ~ ${t}`);

  // 5. Every PYQ concept tag of a mapped chapter is mapped.
  const tags = await readAllPages<{ question_id: string; subtopic_slug: string; concept_slug: string }>((from, to) =>
    db
      .from("question_concept_tags")
      .select("question_id, subtopic_slug, concept_slug, questions!inner(chapters!inner(name, subjects!inner(name, exams!inner(name))))")
      .in("questions.chapters.name", [...cfg.bank.chapters])
      .eq("questions.chapters.subjects.name", cfg.bank.subject)
      .eq("questions.chapters.subjects.exams.name", cfg.bank.exam)
      .order("question_id")
      .order("subtopic_slug")
      .order("concept_slug")
      .range(from, to),
  );
  const tagCounts = new Map<string, number>();
  for (const t of tags) tagCounts.set(t.concept_slug, (tagCounts.get(t.concept_slug) ?? 0) + 1);
  for (const slug of tagCounts.keys()) if (!cfg.skillsOf(slug)) fail(`PYQ concept tag not in the map: ${slug}`);
  console.log(`PYQ tags: ${tags.length} across ${tagCounts.size} concepts`);

  // 6. Simulated students, every concept.
  for (const m of maps) {
    for (const slug of Object.keys(m.skills)) {
      const direct = cfg.skillsOf(slug)!;
      const all = new Set(candidates(startOf(direct), ctx).keys());
      const fine = simulate(direct, new Set(), ctx);
      const none = simulate(direct, all, ctx);
      if (fine.verdict.kind !== "basics-ok") fail(`${slug}: a student lacking nothing got ${JSON.stringify(fine.verdict)}`);
      if (none.verdict.kind !== "missing") fail(`${slug}: a student lacking everything got ${JSON.stringify(none.verdict)}`);
      if (!show) continue;
      // Lacking a skill means lacking everything built on it too.
      const deep = [...all].at(-1)!;
      const lacksDeep = new Set([...all].filter((k) => k === deep || ancestorsWithin(ctx.graph, [k], 99).has(deep)));
      const one = simulate(direct, lacksDeep, ctx);
      console.log(`\n${m.bankChapter} / ${slug} (${direct.join(", ")})`);
      console.log(`  lacks nothing:  ${fine.path.join(" > ")} => ${fine.verdict.kind}`);
      console.log(`  lacks all:      ${none.path.join(" > ")} => ${JSON.stringify(none.verdict)}`);
      console.log(`  lacks ${deep}: ${one.path.join(" > ")} => ${JSON.stringify(one.verdict)}`);
    }
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
