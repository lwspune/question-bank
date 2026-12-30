import "server-only";
/** The basics check and Back to basics as the routes and pages use them: the reads in checkQuery.ts, with a chapter's shared checks cached for a day. */
import { unstable_cache } from "next/cache";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { NOTES_CHAPTER_INDEX } from "@/lib/notes/chapterIndex.generated";
import { loadNotesForKey } from "@/lib/chat/notesSource";
import type { ConceptUnit } from "@/app/notes/_types";
import { loadBackIdea, loadBasicsOffer, loadTopicBasics, type BackIdeaPage, type TopicBasics } from "./checkQuery";
import type { Basic } from "./plan";

const topicBasicsCached: TopicBasics = unstable_cache(
  (chapterId: string, topics: string[]) => loadTopicBasics(createSupabaseAdminClient(), chapterId, topics),
  ["topic-basics"],
  { revalidate: 86_400 }
);

/** The offer, or null: a failed read means no offer, never a failed answer. */
export async function getBasicsOffer(userId: string, questionId: string, now: Date): Promise<Basic[] | null> {
  try {
    return await loadBasicsOffer(createSupabaseAdminClient(), { userId, questionId, now, topicBasics: topicBasicsCached });
  } catch (e) {
    console.error("basics offer failed", e instanceof Error ? e.message : e);
    return null;
  }
}

export function getBackIdea(userId: string, concept: string, now: Date): Promise<BackIdeaPage | null> {
  return loadBackIdea(createSupabaseAdminClient(), { userId, concept, now, topicBasics: topicBasicsCached });
}

/** The idea's card in our notes; null when the notes have none, or cannot be read. */
export async function getIdeaNote(concept: string): Promise<ConceptUnit | null> {
  const [topic, idea] = concept.split("/");
  const meta = NOTES_CHAPTER_INDEX.find((c) => c.slugs.includes(topic));
  if (!meta) return null;
  try {
    const notes = await loadNotesForKey(`${meta.subjectRoute}/${meta.chapterSlug}`);
    return notes?.[topic]?.concepts.find((c) => c.slug === idea) ?? null;
  } catch (e) {
    console.error("back to basics note failed", e instanceof Error ? e.message : e);
    return null;
  }
}
