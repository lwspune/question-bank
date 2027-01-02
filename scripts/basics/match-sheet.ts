/**
 * The reading sheet for matching basics ideas to Learn lessons (src/lib/basics/ideaLessons.json):
 * every idea students have missed that the file does not hold yet, beside the lessons of its chapter.
 * Read-only. `npx tsx --env-file=<.env.local> scripts/basics/match-sheet.ts --out=<file> [--all]`
 * (--all = every live idea, not only the missed ones). How to match: README.md here.
 */
import { writeFileSync } from "node:fs";
import { createClient } from "@supabase/supabase-js";
import { conceptLabel } from "@/lib/basics/check";
import ideaLessons from "@/lib/basics/ideaLessons.json";
import type { Outline } from "@/lib/learn/lessonState";
import { learnChapterFor } from "@/lib/learn/vLinks";

const arg = (k: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

async function all<T>(page: (from: number, to: number) => PromiseLike<{ data: unknown; error: { message: string } | null }>): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await page(from, from + 999);
    if (error) throw new Error(error.message);
    out.push(...(data as T[]));
    if ((data as T[]).length < 1000) return out;
  }
}

type Check = { concept: string; concept_name: string | null; chapters: { name: string; subjects: { name: string; exams: { name: string } } } };

async function main() {
  const out = arg("out");
  if (!out) throw new Error("--out=<file> is needed");
  const checks = await all<Check>((a, b) =>
    db.from("step_checks").select("id, concept, concept_name, chapters(name, subjects(name, exams(name)))").is("retired_at", null).not("concept", "is", null).order("id").range(a, b)
  );
  const missed = new Map<string, number>();
  for (const r of await all<{ concept: string }>((a, b) =>
    db.from("step_check_answers").select("id, concept").eq("correct", false).not("check_id", "is", null).not("concept", "is", null).order("id").range(a, b)
  ))
    missed.set(r.concept, (missed.get(r.concept) ?? 0) + 1);

  const seen = new Set<string>();
  const byChapter = new Map<string, { course: string; chapter: string; ideas: string[] }>();
  const noChapter: string[] = [];
  for (const c of checks) {
    if (seen.has(c.concept) || c.concept in ideaLessons) continue;
    if (!process.argv.includes("--all") && !missed.has(c.concept)) continue;
    seen.add(c.concept);
    const { name, subjects } = c.chapters;
    const link = learnChapterFor(subjects.exams.name, subjects.name, name);
    if (!link) {
      noChapter.push(c.concept);
      continue;
    }
    const key = `${link.course}/${link.chapter}`;
    const have = byChapter.get(key) ?? { ...link, ideas: [] };
    have.ideas.push(`${c.concept} | ${conceptLabel(c.concept, c.concept_name)}`);
    byChapter.set(key, have);
  }

  const outlines = new Map<string, Outline>();
  for (const course of new Set([...byChapter.values()].map((v) => v.course))) {
    const { data, error } = await db.rpc("learn_course_outline", { p_course: course });
    if (error) throw new Error(error.message);
    outlines.set(course, data as Outline);
  }
  const lines: string[] = [];
  for (const [key, v] of [...byChapter].sort(([a], [b]) => a.localeCompare(b))) {
    const ch = (outlines.get(v.course)?.chapters ?? []).find((c) => c.slug === v.chapter);
    lines.push(`## ${key}`);
    const pools = outlines.get(v.course)?.pools ?? {};
    const lessons = (ch?.parts ?? []).flatMap((p) =>
      p.concepts.flatMap((code) => (pools[p.chapter]?.concepts ?? []).filter((c) => c.code === code && c.published).map((c) => `${p.chapter}/${c.slug} | ${c.title}`))
    );
    lines.push(...lessons.map((l, i) => ` L${i + 1} ${l}`), ...v.ideas.sort().map((l, i) => `${i + 1} ${l}`), "");
  }
  writeFileSync(out, lines.join("\n") + `\nNO LEARN CHAPTER: ${noChapter.join(", ")}\n`, "utf8");
  console.log(`${seen.size} ideas to match in ${byChapter.size} chapters; ${noChapter.length} with no Learn chapter`);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
