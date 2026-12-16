import type { SupabaseClient } from "@supabase/supabase-js";
import { getNotesTaxonomy } from "./taxonomyCache";
import { loadSubtopicPyqCounts } from "./subtopicCounts";
import type { NotesCountKind } from "./countKind";

/**
 * Per-subtopic question counts, keyed by subtopic NAME, summed over a chapter's `alsoExams`
 * (src/lib/notes/alsoExams.ts). The chapter landing adds them onto the registered exam's counts
 * with mergeCountsByName, because the concept tags it divides by span every exam. A failed read
 * adds nothing, like loadSubtopicPyqCounts.
 */
export async function loadAlsoExamCountsByName(
  client: SupabaseClient,
  args: { alsoExams: readonly string[]; subjectName: string; chapterName: string; kind: NotesCountKind },
): Promise<Map<string, number>> {
  const out = new Map<string, number>();
  for (const exam of args.alsoExams) {
    const tax = await getNotesTaxonomy(client, exam, args.subjectName).catch(() => null);
    const ch = tax?.chapters.get(args.chapterName);
    if (!tax || !ch) continue;
    const nameById = new Map([...ch.subtopics].map(([name, id]) => [id, name]));
    const counts = await loadSubtopicPyqCounts(client, {
      chapterId: ch.id,
      examId: tax.examId,
      subjectId: tax.subjectId,
      subtopicIds: [...nameById.keys()],
      kind: args.kind,
    });
    for (const [id, n] of counts) {
      const name = nameById.get(id);
      if (name) out.set(name, (out.get(name) ?? 0) + n);
    }
  }
  return out;
}
