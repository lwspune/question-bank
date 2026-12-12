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
import type { SkillContext } from "./session";

const PAGE_CAP = 1000;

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

function capped<T>(what: string, rows: T[] | null): T[] {
  const list = rows ?? [];
  if (list.length >= PAGE_CAP) throw new Error(`${what}: hit the ${PAGE_CAP}-row cap, page this read`);
  return list;
}

/** True when PostgREST says the table does not exist (not yet migrated). */
function isMissingTable(error: { code?: string; message?: string } | null): boolean {
  return !!error && (error.code === "PGRST205" || error.code === "42P01" || /does not exist|schema cache/i.test(error.message ?? ""));
}

export async function loadSkills(db: SupabaseClient, chapters: readonly string[]): Promise<LoadedSkills> {
  const { data: chs, error: ce } = await db.from("learn_chapters").select("id, slug").in("slug", [...chapters]);
  if (ce) throw new Error(`learn_chapters: ${ce.message}`);
  const slugOf = new Map(capped("learn_chapters", chs).map((c) => [c.id as string, c.slug as string]));

  const { data: cs, error: ke } = await db
    .from("learn_concepts")
    .select("id, chapter_id, code, slug, title, status")
    .in("chapter_id", [...slugOf.keys()]);
  if (ke) throw new Error(`learn_concepts: ${ke.message}`);
  const concepts = new Map<SkillId, LoadedConcept>();
  const skillOf = new Map<string, SkillId>();
  for (const c of capped("learn_concepts", cs)) {
    const chapter = slugOf.get(c.chapter_id as string)!;
    const id = skillId(chapter, c.code as string);
    concepts.set(id, {
      id: c.id as string,
      chapter,
      code: c.code as string,
      slug: c.slug as string,
      title: c.title as string,
      status: c.status as string,
    });
    skillOf.set(c.id as string, id);
  }
  const ids = [...skillOf.keys()];

  const edgesOf = (rows: { concept_id: string; prereq_id: string }[]): Edge[] =>
    rows
      .filter((r) => skillOf.has(r.concept_id) && skillOf.has(r.prereq_id))
      .map((r) => ({ skill: skillOf.get(r.concept_id)!, needs: skillOf.get(r.prereq_id)! }));

  type EdgeRow = { concept_id: string; prereq_id: string };
  const inChapter = edgesOf(
    await readInChunks<EdgeRow>(ids, (chunk, from, to) =>
      db.from("learn_concept_prereqs").select("concept_id, prereq_id").in("concept_id", chunk).order("concept_id").order("prereq_id").range(from, to),
    ),
  );

  // 0349 may not be applied on this database: ask once, then read it like the rest.
  const { error: probe } = await db.from("learn_concept_cross_prereqs").select("concept_id", { head: true, count: "exact" }).limit(1);
  if (probe && !isMissingTable(probe)) throw new Error(`learn_concept_cross_prereqs: ${probe.message}`);
  const cross: Edge[] | null = probe
    ? null
    : edgesOf(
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

  const items = new Map<SkillId, string[]>();
  const itemRows = await readInChunks<{ id: string; code: string; concept_id: string }>(ids, (chunk, from, to) =>
    db.from("learn_items").select("id, code, concept_id").in("concept_id", chunk).eq("verified", true).order("code").order("id").range(from, to),
  );
  for (const r of itemRows) {
    const s = skillOf.get(r.concept_id)!;
    items.set(s, [...(items.get(s) ?? []), r.id]);
  }

  return { concepts, inChapter, cross, items };
}

/** The Learn courses that carry each concept (by concept id), for a lesson link's `?course=`. */
/** Per concept: the Learn courses that carry it, and the lowest class any of them teaches it in. */
export type ConceptCourses = { courses: string[]; level: number | null };

export async function loadCourses(db: SupabaseClient, conceptIds: readonly string[]): Promise<Map<string, ConceptCourses>> {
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
  const out = new Map<string, ConceptCourses>();
  for (const l of links) {
    const ch = chapterById.get(l.course_chapter_id);
    const slug = slugOfCourse.get(ch?.course_id ?? "");
    if (!ch || !slug) continue;
    const cur = out.get(l.concept_id) ?? { courses: [], level: null };
    out.set(l.concept_id, {
      courses: [...cur.courses, slug],
      level: cur.level === null ? ch.standard : Math.min(cur.level, ch.standard),
    });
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
