/**
 * The reads behind V's show_diagram tool (lib/chat/showDiagram.ts), all with
 * the ANON client, so only PUBLIC questions. A failed search THROWS, so V says
 * "could not search" and never "we have none". Not "server-only": V's test
 * runner (scripts/chat/eval/run.ts) uses it too.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { GALLERY_NAMES } from "@/lib/gallery/galleryNames.generated";
import { GALLERY_SUBJECTS } from "@/lib/gallery/galleryIndex.generated";
import { allWordsQuery } from "./conceptSearch";
import type { AnswerFigure, GalleryName, ShowDiagramDeps } from "./showDiagram";

/** Enough for the strict stem check to choose from; "convex lens" has 36. */
const SEARCH_LIMIT = 60;

let names: GalleryName[] | null = null;
export function galleryNames(): GalleryName[] {
  names ??= GALLERY_SUBJECTS.flatMap((s) =>
    (GALLERY_NAMES[s.subjectRoute] ?? []).map(([slug, name, subtopicTitle]) => ({
      slug,
      name,
      subtopicTitle,
      subjectRoute: s.subjectRoute,
      examName: s.examName,
      subjectName: s.subjectName,
    }))
  );
  return names;
}

type One<T> = T | T[] | null;
const one = <T,>(v: One<T>): T | null => (Array.isArray(v) ? (v[0] ?? null) : v);
type Row = { id: string; text: string; chapter: One<{ subject: One<{ name: string; exam: One<{ name: string }> }> }> };

export async function searchAnswerFigures(anon: SupabaseClient, words: readonly string[], near = false): Promise<AnswerFigure[]> {
  // Near: every word but one, each left out in turn.
  const query = near && words.length > 1 ? words.map((w) => `(${allWordsQuery(words.filter((x) => x !== w))})`).join(" | ") : allWordsQuery(words);
  const { data, error } = await anon
    .from("questions")
    .select("id, text, chapter:chapters!inner(subject:subjects!inner(name, exam:exams!inner(name)))")
    .eq("visibility", "PUBLIC")
    .not("solution_image_url", "is", null)
    .textSearch("search_vector", `(${query}) & (draw | sketch | diagram | label)`, { config: "english" })
    .limit(SEARCH_LIMIT);
  if (error) throw new Error(`answer figures search: ${error.message}`);
  return ((data ?? []) as Row[]).flatMap((r) => {
    const subject = one(one(r.chapter)?.subject ?? null);
    const exam = one(subject?.exam ?? null);
    return subject && exam ? [{ id: r.id, text: r.text, subjectName: subject.name, examName: exam.name }] : [];
  });
}

export async function loadQuestionDrawing(anon: SupabaseClient, id: string): Promise<{ hasFigure: boolean; hasSolutionFigure: boolean; text: string } | null> {
  const { data, error } = await anon
    .from("questions")
    .select("text, image_url, solution_image_url, solution_visual")
    .eq("id", id)
    .eq("visibility", "PUBLIC")
    .maybeSingle();
  if (error) throw new Error(`question drawing: ${error.message}`);
  if (!data) return null;
  const q = data as { text: string; image_url: string | null; solution_image_url: string | null; solution_visual: unknown };
  // The algebra-steps animation is lines of working: a student who asked for a drawing would not see one.
  const animated = !!q.solution_visual && (q.solution_visual as { scene?: unknown }).scene !== "algebraSteps";
  return { hasFigure: !!q.image_url, hasSolutionFigure: !!q.solution_image_url || animated, text: q.text };
}

export function diagramSources(anon: SupabaseClient): Pick<ShowDiagramDeps, "loadPictures" | "searchAnswerFigures" | "loadQuestion"> {
  return {
    loadPictures: async () => galleryNames(),
    searchAnswerFigures: (words, near) => searchAnswerFigures(anon, words, near),
    loadQuestion: (id) => loadQuestionDrawing(anon, id),
  };
}
