import "server-only";
/**
 * The basics set as its two pages use it: the offer on a chapter's page in Fix
 * your mistakes, and /drill/basics. Rules in plan.ts, reads in query.ts.
 */
import { unstable_cache } from "next/cache";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { NOTES_CHAPTER_INDEX } from "@/lib/notes/chapterIndex.generated";
import { stepsEligible } from "@/lib/steps/core";
import type { DueQuestion } from "@/lib/drill/select";
import { loadBasicsPlan, loadCommonBasics } from "./query";
import type { BasicsPlan } from "./plan";

const DAY_SECONDS = 86_400;
/** A chapter's shared basics, read once a day. */
export const commonBasicsCached = unstable_cache((chapterId: string) => loadCommonBasics(createSupabaseAdminClient(), chapterId), ["chapter-basics"], {
  revalidate: DAY_SECONDS,
});

/**
 * The student's set for one chapter, from their own waiting questions
 * (`drillable` is their drill pool). Null when there is none, or on a failed
 * read: Fix your mistakes then works as it did.
 */
export async function getBasicsPlan(
  userId: string,
  chapterId: string,
  drillable: readonly DueQuestion[],
  now: Date,
  o: { skipToday?: boolean } = {}
): Promise<BasicsPlan | null> {
  const here = drillable.filter((q) => q.chapterId === chapterId);
  // Subjects without step-by-step solutions cost no read.
  if (!here.length || !here[0].exam || !stepsEligible(here[0].exam, here[0].subject)) return null;
  const waiting = [...here].sort((a, b) => (a.lastWrongAt < b.lastWrongAt ? 1 : a.lastWrongAt > b.lastWrongAt ? -1 : 0)).map((q) => q.questionId);
  try {
    return await loadBasicsPlan(createSupabaseAdminClient(), { userId, chapterId, waiting, now, common: commonBasicsCached, ...o });
  } catch (e) {
    console.error("basics plan failed", e instanceof Error ? e.message : e);
    return null;
  }
}

/** The notes card that teaches a check's concept ("subtopic/concept"), when the notes have it. */
export function conceptNotesHref(concept: string | null): string | null {
  const [subtopic, slug] = (concept ?? "").split("/");
  if (!subtopic || !slug) return null;
  const meta = NOTES_CHAPTER_INDEX.find((c) => c.slugs.includes(subtopic));
  return meta ? `/notes/${meta.subjectRoute}/${meta.chapterSlug}/${subtopic}#${slug}` : null;
}
