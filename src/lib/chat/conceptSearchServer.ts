/**
 * The reads behind V's explain_concept tool (lib/chat/conceptSearch.ts):
 *   searchBankAnswers  v_search_answers (migration 0177) with the ANON client,
 *                      so only PUBLIC questions; THROWS on a failed read, so the
 *                      tool can tell an outage from "nothing found"
 *   loadNotesConceptIndex / loadNotesChapterList  every concept card and every
 *                      chapter, built from the published chapter summaries
 *                      (lib/notes/chapterMetaSource.ts, migration 0378)
 *   loadNotesConceptText  one concept card's teaching text, read from its
 *                      chapter alone
 * Not "server-only": V's test runner (scripts/chat/eval/run.ts) uses both.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { type BankAnswer, type ConceptToolDeps, type NotesConceptEntry } from "./conceptSearch";
import type { NotesChapterParts, NotesChapterRef } from "./chapterOverview";
import { loadNotesForKey } from "./notesSource";
import { NOTES_NAV_INDEX } from "@/lib/notes/notesNavIndex.generated";
import { loadChapterMetas } from "@/lib/notes/chapterMetaSource";
import { chapterRefsFromMeta, conceptEntriesFromMeta } from "@/lib/notes/chapterMeta";

type Row = { exam_name: string; chapter_id: string | null; chapter_name: string; question_format: string; text: string; solution: string; rank: number | null };

export async function searchBankAnswers(
  anon: SupabaseClient,
  query: string,
  examNames: string[],
  subjectName: string | null
): Promise<BankAnswer[]> {
  const { data, error } = await anon.rpc("v_search_answers", {
    p_query: query,
    p_exam_names: examNames,
    p_subject_name: subjectName,
    p_limit: 3,
  });
  if (error) throw new Error(`v_search_answers: ${error.message}`);
  return ((data ?? []) as Row[]).map((r) => ({
    examName: r.exam_name,
    chapterName: r.chapter_name,
    chapterId: r.chapter_id,
    format: r.question_format,
    text: r.text,
    solution: r.solution,
    rank: r.rank ?? undefined,
  }));
}

/**
 * Every notes concept card, in registry order (NOTES_NAV_INDEX carries the order and each chapter's
 * exam). The summaries are kept 10 minutes per server; building the list from them takes a few ms.
 * Throws when no summaries can be read; the tool reports an outage then.
 */
export async function loadNotesConceptIndex(): Promise<NotesConceptEntry[]> {
  return conceptEntriesFromMeta(NOTES_NAV_INDEX, await loadChapterMetas());
}

/** Every notes chapter with its exam, name and teaching order, for chapter_overview. Throws when no summaries can be read. */
export async function loadNotesChapterList(): Promise<NotesChapterRef[]> {
  return chapterRefsFromMeta(NOTES_NAV_INDEX, await loadChapterMetas());
}

/** The data sources of V's explain_concept and chapter_overview tools, for the route and the test runner alike. */
export type ConceptSources = Pick<ConceptToolDeps, "searchBank" | "loadNotesIndex" | "loadNotesConcept"> & {
  loadNotesChapters: () => Promise<readonly NotesChapterRef[]>;
  loadNotesChapter: (key: string) => Promise<NotesChapterParts | null>;
};

export function conceptSources(anon: SupabaseClient): ConceptSources {
  return {
    searchBank: (query, examNames, subjectName) => searchBankAnswers(anon, query, examNames, subjectName),
    loadNotesIndex: loadNotesConceptIndex,
    loadNotesConcept: loadNotesConceptText,
    loadNotesChapters: loadNotesChapterList,
    loadNotesChapter: loadNotesChapterParts,
  };
}

/** One notes chapter's parts (title + one-line definition), read from that chapter alone. Null for an unknown chapter. */
export async function loadNotesChapterParts(key: string): Promise<NotesChapterParts | null> {
  const notes = await loadNotesForKey(key);
  if (!notes) return null;
  const out: NotesChapterParts = {};
  for (const [slug, n] of Object.entries(notes)) out[slug] = { title: n.title, oneLineDefinition: n.oneLineDefinition, subtopicName: n.subtopicName };
  return out;
}

const plain = (s: string) => s.replace(/\*\*/g, "").replace(/\s+/g, " ").trim();

export async function loadNotesConceptText(entry: NotesConceptEntry): Promise<string | null> {
  try {
    const concept = (await loadNotesForKey(entry.key))?.[entry.subtopic]?.concepts.find((c) => c.slug === entry.concept);
    if (!concept) return null;
    const parts = [plain(concept.definition), plain(concept.intuition)];
    if (concept.kind === "formula" && concept.formula?.latex) parts.push(`Formula: ${concept.formula.latex}`);
    return parts.filter(Boolean).join(" ");
  } catch (err) {
    console.error("V: notes chapter unavailable", entry.key, err);
    return null;
  }
}
