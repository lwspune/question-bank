/**
 * The common-traps fallback's launch read (QUESTION_PAGES_SPEC.md section 6,
 * owner 2026-12-01): "read 50 random pilot pages; ship if 10% or fewer traps
 * miss their question, else run a per-question 'does this trap apply?' check
 * first". This prints a random sample, each pilot question's stem with the
 * traps its page would show, for a person to judge. Read-only.
 *
 *   npx tsx scripts/question-pages/traps-sample.ts [n=50] [--seed=<0..1>]
 *
 * Needs NEXT_PUBLIC_SUPABASE_URL + NEXT_PUBLIC_SUPABASE_ANON_KEY in the
 * environment (it reads PUBLIC rows and tags only).
 */
import { createClient } from "@supabase/supabase-js";
import { QUESTION_PAGE_PILOT, MIN_SOLUTION_CHARS } from "../../src/lib/questionPages/pilot";
import { pickTraps } from "../../src/lib/questionPages/extras";
import { displayStem } from "../../src/lib/questionPages/slug";
import { NOTES_CHAPTER_INDEX } from "../../src/lib/notes/chapterIndex.generated";
import { loadChapterContent } from "../../src/lib/notes/chapterSource";
import { readAllPages } from "../../src/lib/supabase/readAllPages";

const N = Number(process.argv.find((a) => /^\d+$/.test(a)) ?? 50);
const seedArg = process.argv.find((a) => a.startsWith("--seed="));
let seed = seedArg ? Number(seedArg.slice(7)) : 0.42;
/** A small seeded shuffle, so a read can be repeated exactly. */
function rand(): number {
  seed = (seed * 9301 + 49297) % 233280;
  return seed / 233280;
}

async function main() {
  const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  seed = Math.floor(seed * 233280);

  const { data: exams } = await db.from("exams").select("id, name");
  const ids: { id: string; exam: string }[] = [];
  for (const entry of QUESTION_PAGE_PILOT) {
    const examId = exams?.find((e) => e.name === entry.examName)?.id;
    if (!examId) continue;
    const rows = await readAllPages<{ id: string }>((from, to) =>
      db
        .rpc("question_page_pool", { p_exam_id: examId, p_year: entry.year, p_min_solution: MIN_SOLUTION_CHARS })
        .range(from, to)
    );
    ids.push(...rows.map((r) => ({ id: r.id, exam: entry.examSlug })));
  }
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }

  let shown = 0;
  let looked = 0;
  for (const { id, exam } of ids) {
    if (shown >= N) break;
    looked++;
    const { data: tags } = await db.from("question_concept_tags").select("subtopic_slug, concept_slug").eq("question_id", id).order("tagged_at");
    if (!tags?.length) continue;
    const trapMap = new Map<string, { href: string; traps: { title: string; body: string }[] }>();
    for (const sub of new Set(tags.map((t) => t.subtopic_slug as string))) {
      const meta = NOTES_CHAPTER_INDEX.find((c) => c.slugs.includes(sub));
      if (!meta) continue;
      const content = await loadChapterContent(meta.subjectRoute, meta.chapterSlug);
      for (const c of content.notes[sub]?.concepts ?? []) {
        trapMap.set(`${sub}/${c.slug}`, { href: `${meta.subjectRoute}/${sub}#${c.slug}`, traps: (c.traps ?? []).map((t) => ({ title: t.title, body: t.body })) });
      }
    }
    const traps = pickTraps(
      tags.map((t) => ({ subtopicSlug: t.subtopic_slug as string, conceptSlug: t.concept_slug as string })),
      trapMap
    );
    if (traps.length === 0) continue;
    const { data: q } = await db.from("questions").select("text").eq("id", id).single();
    shown++;
    console.log(`\n#${shown} [${exam}] ${id}`);
    console.log(`Q: ${displayStem(q?.text ?? "").slice(0, 400)}`);
    traps.forEach((t, i) => console.log(`T${i + 1}: ${displayStem(t.title)} :: ${displayStem(t.body).slice(0, 220)}`));
  }
  console.log(`\nshown ${shown} of ${looked} sampled pilot questions (the rest had no tagged concept with traps)`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
