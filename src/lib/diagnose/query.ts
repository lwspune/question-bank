/**
 * Reads the skill graph and the probe questions for a set of Learn chapters (knowledge-graph
 * pilot). Server-only: Learn content tables are revoked from the API roles (0192), so pass the
 * service-role client.
 *
 * Small by construction (the pilot's six chapters hold ~55 concepts and ~330 checked
 * questions), but every read is still checked against PostgREST's silent 1000-row cap, and
 * every `.in()` list stays well under the URL limit (CLAUDE.md "Recurring pitfalls").
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { buildGraph, skillId, type SkillId } from "./graph";
import type { SkillContext } from "./session";

const PAGE_CAP = 1000;
const IN_CHUNK = 150;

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

async function inChunks<T>(ids: string[], read: (chunk: string[]) => Promise<T[]>): Promise<T[]> {
  const out: T[] = [];
  for (let i = 0; i < ids.length; i += IN_CHUNK) out.push(...(await read(ids.slice(i, i + IN_CHUNK))));
  return out;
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

  const inChapter = edgesOf(
    await inChunks(ids, async (chunk) => {
      const { data, error } = await db.from("learn_concept_prereqs").select("concept_id, prereq_id").in("concept_id", chunk);
      if (error) throw new Error(`learn_concept_prereqs: ${error.message}`);
      return capped("learn_concept_prereqs", data) as { concept_id: string; prereq_id: string }[];
    }),
  );

  let cross: Edge[] | null = [];
  for (let i = 0; i < ids.length && cross; i += IN_CHUNK) {
    const { data, error } = await db
      .from("learn_concept_cross_prereqs")
      .select("concept_id, prereq_id")
      .in("concept_id", ids.slice(i, i + IN_CHUNK));
    if (isMissingTable(error)) cross = null;
    else if (error) throw new Error(`learn_concept_cross_prereqs: ${error.message}`);
    else cross.push(...edgesOf(capped("learn_concept_cross_prereqs", data) as { concept_id: string; prereq_id: string }[]));
  }

  const items = new Map<SkillId, string[]>();
  const itemRows = await inChunks(ids, async (chunk) => {
    const { data, error } = await db
      .from("learn_items")
      .select("id, code, concept_id")
      .in("concept_id", chunk)
      .eq("verified", true)
      .order("code");
    if (error) throw new Error(`learn_items: ${error.message}`);
    return capped("learn_items", data) as { id: string; code: string; concept_id: string }[];
  });
  for (const r of itemRows) {
    const s = skillOf.get(r.concept_id)!;
    items.set(s, [...(items.get(s) ?? []), r.id]);
  }

  return { concepts, inChapter, cross, items };
}

/** The Learn courses that carry each concept (by concept id), for a lesson link's `?course=`. */
export async function loadCourses(db: SupabaseClient, conceptIds: readonly string[]): Promise<Map<string, string[]>> {
  const links = await inChunks([...conceptIds], async (chunk) => {
    const { data, error } = await db.from("learn_course_concepts").select("concept_id, course_chapter_id").in("concept_id", chunk);
    if (error) throw new Error(`learn_course_concepts: ${error.message}`);
    return capped("learn_course_concepts", data) as { concept_id: string; course_chapter_id: string }[];
  });
  const chapters = await inChunks([...new Set(links.map((l) => l.course_chapter_id))], async (chunk) => {
    const { data, error } = await db.from("learn_course_chapters").select("id, course_id").in("id", chunk);
    if (error) throw new Error(`learn_course_chapters: ${error.message}`);
    return capped("learn_course_chapters", data) as { id: string; course_id: string }[];
  });
  const courses = await inChunks([...new Set(chapters.map((c) => c.course_id))], async (chunk) => {
    const { data, error } = await db.from("learn_courses").select("id, slug").in("id", chunk);
    if (error) throw new Error(`learn_courses: ${error.message}`);
    return capped("learn_courses", data) as { id: string; slug: string }[];
  });
  const courseOfChapter = new Map(chapters.map((c) => [c.id, c.course_id]));
  const slugOfCourse = new Map(courses.map((c) => [c.id, c.slug]));
  const out = new Map<string, string[]>();
  for (const l of links) {
    const slug = slugOfCourse.get(courseOfChapter.get(l.course_chapter_id) ?? "");
    if (slug) out.set(l.concept_id, [...(out.get(l.concept_id) ?? []), slug]);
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
