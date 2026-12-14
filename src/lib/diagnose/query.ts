/**
 * Reads the skill graph and the probe questions for a set of Learn chapters (knowledge-graph
 * pilot). Server-only: Learn content tables are revoked from the API roles (0192), so pass the
 * service-role client.
 *
 * Every list read goes through readInChunks, which sends ids 200 at a time and pages each chunk,
 * so neither PostgREST limit (the silent 1000-row cap, the URL length of `.in()`) can drop
 * rows as the pilot grows (CLAUDE.md "Recurring pitfalls").
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { readInChunks } from "@/lib/supabase/readInChunks";
import { buildGraph, skillId, type SkillId } from "./graph";
import type { CourseLevel } from "./run";
import type { SkillContext } from "./session";

export type LoadedConcept = { id: string; chapter: string; code: string; slug: string; title: string; status: string };
type Edge = { skill: SkillId; needs: SkillId };

export type LoadedSkills = {
  concepts: Map<SkillId, LoadedConcept>;
  inChapter: Edge[];
  /** null when 0349 is not applied on this database yet. */
  cross: Edge[] | null;
  /** Checked question ids per skill, in code order. */
  items: Map<SkillId, string[]>;
};

/** True when PostgREST says the table does not exist (not yet migrated). */
function isMissingTable(error: { code?: string; message?: string } | null): boolean {
  return !!error && (error.code === "PGRST205" || error.code === "42P01" || /does not exist|schema cache/i.test(error.message ?? ""));
}

export async function loadSkills(db: SupabaseClient, chapters: readonly string[]): Promise<LoadedSkills> {
  // Every subject's chapters at once (the seed script) passed 1,000 concepts on 2026-12-13.
  const chs = await readInChunks<{ id: string; slug: string }>([...chapters], (chunk, from, to) =>
    db.from("learn_chapters").select("id, slug").in("slug", chunk).order("id").range(from, to),
  );
  const slugOf = new Map(chs.map((c) => [c.id, c.slug]));

  type ConceptRow = { id: string; chapter_id: string; code: string; slug: string; title: string; status: string };
  const cs = await readInChunks<ConceptRow>([...slugOf.keys()], (chunk, from, to) =>
    db.from("learn_concepts").select("id, chapter_id, code, slug, title, status").in("chapter_id", chunk).order("id").range(from, to),
  );
  const concepts = new Map<SkillId, LoadedConcept>();
  const skillOf = new Map<string, SkillId>();
  for (const c of cs) {
    const chapter = slugOf.get(c.chapter_id)!;
    const id = skillId(chapter, c.code);
    concepts.set(id, { id: c.id, chapter, code: c.code, slug: c.slug, title: c.title, status: c.status });
    skillOf.set(c.id, id);
  }
  const ids = [...skillOf.keys()];

  const edgesOf = (rows: { concept_id: string; prereq_id: string }[]): Edge[] =>
    rows
      .filter((r) => skillOf.has(r.concept_id) && skillOf.has(r.prereq_id))
      .map((r) => ({ skill: skillOf.get(r.concept_id)!, needs: skillOf.get(r.prereq_id)! }));

  type EdgeRow = { concept_id: string; prereq_id: string };
  type ItemRow = { id: string; code: string; concept_id: string };
  // The in-chapter links, the cross links and the checked questions depend only on the concepts:
  // read side by side (a cold server used to make ~14 requests one after another here).
  const [inChapterRows, cross, itemRows] = await Promise.all([
    readInChunks<EdgeRow>(ids, (chunk, from, to) =>
      db.from("learn_concept_prereqs").select("concept_id, prereq_id").in("concept_id", chunk).order("concept_id").order("prereq_id").range(from, to),
    ),
    (async (): Promise<Edge[] | null> => {
      // 0349 may not be applied on this database: ask once, then read it like the rest.
      const { error: probe } = await db.from("learn_concept_cross_prereqs").select("concept_id", { head: true, count: "exact" }).limit(1);
      if (probe && !isMissingTable(probe)) throw new Error(`learn_concept_cross_prereqs: ${probe.message}`);
      if (probe) return null;
      return edgesOf(
        await readInChunks<EdgeRow>(ids, (chunk, from, to) =>
          db
            .from("learn_concept_cross_prereqs")
            .select("concept_id, prereq_id")
            .in("concept_id", chunk)
            .order("concept_id")
            .order("prereq_id")
            .range(from, to),
        ),
      );
    })(),
    readInChunks<ItemRow>(ids, (chunk, from, to) =>
      db.from("learn_items").select("id, code, concept_id").in("concept_id", chunk).eq("verified", true).order("code").order("id").range(from, to),
    ),
  ]);
  const inChapter = edgesOf(inChapterRows);

  const items = new Map<SkillId, string[]>();
  for (const r of itemRows) {
    const s = skillOf.get(r.concept_id)!;
    items.set(s, [...(items.get(s) ?? []), r.id]);
  }

  return { concepts, inChapter, cross, items };
}

/** Per concept (by id): each Learn course that carries it and the class it teaches it in. */
export async function loadCourses(db: SupabaseClient, conceptIds: readonly string[]): Promise<Map<string, CourseLevel[]>> {
  const links = await readInChunks<{ concept_id: string; course_chapter_id: string }>([...conceptIds], (chunk, from, to) =>
    db
      .from("learn_course_concepts")
      .select("concept_id, course_chapter_id")
      .in("concept_id", chunk)
      .order("concept_id")
      .order("course_chapter_id")
      .range(from, to),
  );
  const chapters = await readInChunks<{ id: string; course_id: string; standard: number }>(
    [...new Set(links.map((l) => l.course_chapter_id))],
    (chunk, from, to) => db.from("learn_course_chapters").select("id, course_id, standard").in("id", chunk).order("id").range(from, to),
  );
  const courses = await readInChunks<{ id: string; slug: string }>([...new Set(chapters.map((c) => c.course_id))], (chunk, from, to) =>
    db.from("learn_courses").select("id, slug").in("id", chunk).order("id").range(from, to),
  );
  const chapterById = new Map(chapters.map((c) => [c.id, c]));
  const slugOfCourse = new Map(courses.map((c) => [c.id, c.slug]));
  const out = new Map<string, CourseLevel[]>();
  for (const l of links) {
    const ch = chapterById.get(l.course_chapter_id);
    const slug = slugOfCourse.get(ch?.course_id ?? "");
    if (!ch || !slug) continue;
    out.set(l.concept_id, [...(out.get(l.concept_id) ?? []), { course: slug, standard: ch.standard }]);
  }
  return out;
}

/** The engine's context: in-chapter links plus cross links (the DB's, or `fallbackCross`
 *  while 0349 is not applied), and approved concepts' checked questions only. */
export function contextFrom(loaded: LoadedSkills, fallbackCross: Edge[] = []): SkillContext {
  const graph = buildGraph([...loaded.inChapter, ...(loaded.cross ?? fallbackCross)]);
  const items = new Map(
    [...loaded.items].filter(([s]) => loaded.concepts.get(s)?.status === "approved"),
  );
  return { graph, items };
}
