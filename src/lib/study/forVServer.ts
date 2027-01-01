import "server-only";
/** The lesson note for V (forV.ts), with the quick question read from the stored steps. Null when nothing can be said. */
import type { SupabaseClient } from "@supabase/supabase-js";
import { loadFreshStepsMany } from "@/lib/steps/service";
import { lessonNote, parseLessonRef } from "./forV";
import { ideaNames } from "./service";

export async function loadLessonNote(admin: SupabaseClient, raw: unknown): Promise<string | null> {
  const ref = parseLessonRef(raw);
  if (!ref) return null;
  const [names, hosts] = await Promise.all([ideaNames(admin, ref.ideas), ref.check ? loadFreshStepsMany(admin, [ref.check.questionId]) : Promise.resolve(null)]);
  const check = (ref.check && hosts?.get(ref.check.questionId)?.set.steps[ref.check.step]?.check) || null;
  const ideas = ref.ideas.map((i) => names[i]);
  if (!check && ideas.length === 0 && !ref.unanswered) return null;
  return lessonNote({ ideas, check: check ? { question: check.question, options: check.options.map((o) => o.text) } : null, unanswered: ref.unanswered });
}
