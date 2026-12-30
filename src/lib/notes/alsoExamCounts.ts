import type { SupabaseClient } from "@supabase/supabase-js";
import { getNotesTaxonomy } from "./taxonomyCache";
import { loadChapterPyqCounts } from "./chapterCounts";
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

/**
 * Per-chapter question counts, keyed by chapter NAME, summed over the exams given for each chapter.
 * An exam's hub passes that exam alone, so its page never shows another exam's number; the subject
 * page passes every exam a chapter serves, as the chapter's own page counts. An exam whose taxonomy
 * cannot be read throws: these pages are cached, and a wrong count would stay for a day.
 */
export async function loadChapterCountsByName(
  client: SupabaseClient,
  args: { subjectName: string; chapters: readonly { chapterName: string; exams: readonly string[] }[]; kind: NotesCountKind },
): Promise<Map<string, number>> {
  const out = new Map<string, number>();
  const exams = [...new Set(args.chapters.flatMap((c) => c.exams))];
  await Promise.all(
    exams.map(async (exam) => {
      const tax = await getNotesTaxonomy(client, exam, args.subjectName);
      const nameById = new Map<string, string>();
      for (const c of args.chapters) {
        const id = c.exams.includes(exam) ? tax.chapters.get(c.chapterName)?.id : undefined;
        if (id) nameById.set(id, c.chapterName);
      }
      const counts = await loadChapterPyqCounts(client, {
        examId: tax.examId,
        subjectId: tax.subjectId,
        chapterIds: [...nameById.keys()],
        kind: args.kind,
      });
      for (const [id, n] of counts) {
        const name = nameById.get(id);
        if (name) out.set(name, (out.get(name) ?? 0) + n);
      }
    }),
  );
  return out;
}
