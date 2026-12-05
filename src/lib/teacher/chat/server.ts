/**
 * The teacher chat's database reads (TEACHER_SITE_SPEC.md Phase 3), handed to
 * tools.ts as its loaders. Read with the teacher's own session, so RLS decides
 * what they may see; candidates are PUBLIC questions only. Server only.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { listChapterSearchRows } from "@/lib/chat/subtopicIndex";
import type { Difficulty } from "@/lib/questions/filters";
import { readAllPages } from "@/lib/supabase/readAllPages";
import { readInChunks } from "@/lib/supabase/readInChunks";
import { snippetOf, type Candidate } from "./core";
import type { CandidateFilter, ChatLoaders, LoadedRow } from "./tools";

function normalise(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

type CandidateRow = { id: string; chapter_id: string; pyq_year: number | null; difficulty: Difficulty };

async function loadCandidates(db: SupabaseClient, f: CandidateFilter): Promise<Candidate[]> {
  // Four short columns a row, so a whole chapter (NDA's biggest is ~1,000) reads in a page or two.
  const rows = await readAllPages<CandidateRow>((from, to) => {
    let q = db
      .from("questions")
      .select("id, chapter_id, pyq_year, difficulty")
      .in("chapter_id", f.chapterIds)
      .eq("visibility", "PUBLIC");
    if (f.subtopicIds.length > 0) q = q.in("subtopic_id", f.subtopicIds);
    if (f.difficulties.length > 0) q = q.in("difficulty", f.difficulties);
    if (f.kind !== "all") q = q.eq("question_kind", f.kind);
    if (f.format !== "all") q = q.eq("question_format", f.format);
    if (f.yearFrom !== null) q = q.gte("pyq_year", f.yearFrom);
    if (f.yearTo !== null) q = q.lte("pyq_year", f.yearTo);
    return q.order("id").range(from, to);
  });
  return rows.map((r) => ({ id: r.id, chapterId: r.chapter_id, year: r.pyq_year, difficulty: r.difficulty }));
}

async function resolveTopics(db: SupabaseClient, chapterIds: string[], names: string[]) {
  const { data, error } = await db.from("subtopics").select("id, name").in("chapter_id", chapterIds);
  if (error) throw new Error(`teacher chat topics: ${error.message}`);
  const wanted = names.map(normalise).filter(Boolean);
  return ((data ?? []) as { id: string; name: string }[]).filter((t) => {
    const n = normalise(t.name);
    return wanted.some((w) => n.includes(w) || w.includes(n));
  });
}

type QuestionRow = {
  id: string;
  pyq_year: number | null;
  difficulty: Difficulty;
  text: string;
  chapters: { name: string } | { name: string }[] | null;
};

async function loadRows(db: SupabaseClient, ids: string[]): Promise<LoadedRow[]> {
  if (ids.length === 0) return [];
  // A filter list rides in the URL, so readInChunks sends ~200 ids a request (CLAUDE.md, the PostgREST pitfall).
  const rows = await readInChunks<QuestionRow>(ids, (part, from, to) =>
    db.from("questions").select("id, pyq_year, difficulty, text, chapters(name)").in("id", part).order("id").range(from, to)
  );
  return rows.map((r) => ({
    id: r.id,
    chapter: (Array.isArray(r.chapters) ? r.chapters[0]?.name : r.chapters?.name) ?? "Unknown chapter",
    year: r.pyq_year,
    difficulty: r.difficulty,
    snippet: snippetOf(r.text ?? ""),
  }));
}

export function serverChatLoaders(db: SupabaseClient): ChatLoaders {
  return {
    loadChapters: listChapterSearchRows,
    resolveTopics: (chapterIds, names) => resolveTopics(db, chapterIds, names),
    loadCandidates: (f) => loadCandidates(db, f),
    loadRows: (ids) => loadRows(db, ids),
  };
}

export async function readExamName(db: SupabaseClient, examId: string | null): Promise<string | null> {
  if (!examId) return null;
  const { data, error } = await db.from("exams").select("name").eq("id", examId).maybeSingle();
  if (error) {
    console.error("teacher chat: exam name read failed", error.message);
    return null;
  }
  return (data as { name: string } | null)?.name ?? null;
}
