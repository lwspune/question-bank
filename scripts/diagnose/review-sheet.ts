/**
 * "Find what's missing" review sheet, read-only: for each NDA Maths chapter map, every /notes
 * concept with its PYQ count, the Learn skills a question on it needs, and the basics a run can
 * reach below them (Concept Ladder's in-chapter links plus the maps' cross links, 2 levels, each
 * marked with its Learn chapter so a jump to Class 9 or 10 is visible). For the owner to scan for
 * a link that looks wrong before the links are seeded.
 *
 *   npm run diagnose:sheet                     # production -> generated-papers/diagnose-map.md
 *   npm run diagnose:sheet -- --chapter="Logarithms"
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { config } from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { NOTES_CHAPTER_LOADERS } from "../../src/lib/notes/chapterLoaders.generated";
import { NDA_MATHS, NDA_MATHS_MAPS } from "../../src/lib/diagnose/nda-maths";
import { contextFrom, loadSkills } from "../../src/lib/diagnose/query";
import { ancestorsWithin } from "../../src/lib/diagnose/graph";
import { MAX_DEPTH } from "../../src/lib/diagnose/session";
import { readAllPages } from "../../src/lib/supabase/readAllPages";

const target = process.argv.find((a) => a.startsWith("--target="))?.split("=")[1] ?? "prod";
const only = process.argv.find((a) => a.startsWith("--chapter="))?.split("=")[1];
config({ path: join(process.cwd(), target === "test" ? ".env.test.local" : ".env.local") });
const url = target === "test" ? process.env.TEST_SUPABASE_URL : process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = target === "test" ? process.env.TEST_SUPABASE_SERVICE_ROLE_KEY : process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error(`Supabase settings for ${target} are missing`);
const db = createClient(url, key, { auth: { persistSession: false } });

async function main() {
  const loaded = await loadSkills(db, NDA_MATHS.learnChapters);
  const ctx = contextFrom({ ...loaded, cross: null }, NDA_MATHS.fallbackCross());
  const label = (skill: string) => {
    const c = loaded.concepts.get(skill);
    return c ? `${c.title} (${c.chapter})` : `${skill} (not in Learn)`;
  };

  const tags = await readAllPages<{ question_id: string; subtopic_slug: string; concept_slug: string }>((from, to) =>
    db
      .from("question_concept_tags")
      .select("question_id, subtopic_slug, concept_slug, questions!inner(question_kind, chapters!inner(name, subjects!inner(name, exams!inner(name))))")
      .eq("questions.question_kind", "pyq")
      .in("questions.chapters.name", [...NDA_MATHS.bank.chapters])
      .eq("questions.chapters.subjects.name", NDA_MATHS.bank.subject)
      .eq("questions.chapters.subjects.exams.name", NDA_MATHS.bank.exam)
      .order("question_id")
      .order("subtopic_slug")
      .order("concept_slug")
      .range(from, to),
  );
  const pyqs = new Map<string, number>();
  for (const t of tags) pyqs.set(t.concept_slug, (pyqs.get(t.concept_slug) ?? 0) + 1);

  const out: string[] = ["# Find what's missing: NDA Maths map", ""];
  out.push("Each concept: its PYQ count, the Learn skills a question on it needs, then the basics a run can ask about below them (one level `>`, two levels `>>`).", "");
  for (const m of NDA_MATHS_MAPS) {
    if (only && m.bankChapter !== only) continue;
    const { notes } = await NOTES_CHAPTER_LOADERS[`nda-maths/${m.notes}`]();
    const names = new Map(Object.values(notes).flatMap((n) => n.concepts.map((c) => [c.slug, c.name] as const)));
    out.push(`## ${m.bankChapter}`, "");
    for (const [slug, refs] of Object.entries(m.skills)) {
      const direct = NDA_MATHS.skillsOf(slug)!;
      out.push(`- **${names.get(slug) ?? slug}** (${pyqs.get(slug) ?? 0} PYQs): ${refs.map((r) => `${r.title} (${r.chapter})`).join(" + ")}`);
      const below = ancestorsWithin(ctx.graph, direct, MAX_DEPTH);
      for (const [skill, depth] of below) if (depth > 0) out.push(`  - ${depth === 1 ? ">" : ">>"} ${label(skill)}`);
    }
    out.push("", `Cross links added for this chapter (${m.cross.length}):`, "");
    for (const e of m.cross) out.push(`- ${e.skill.title} (${e.skill.chapter}) needs ${e.needs.title} (${e.needs.chapter})`);
    out.push("");
  }

  const dir = join(process.cwd(), "generated-papers");
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "diagnose-map.md");
  writeFileSync(file, out.join("\n"));
  console.log(`wrote ${file} (${NDA_MATHS_MAPS.length} chapter maps, ${tags.length} PYQ tags)`);
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
