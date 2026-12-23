/**
 * "How did you get it?" on the card: the reads behind it (rules:
 * lib/questions/teachingMoment.ts). The switch, and whether this student was
 * already shown it on this question, through their own login (user_activity
 * is own-row under RLS). Read only when Same mistake again and the stuck offer
 * have both left the line free.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import type { ChatSettings } from "@/lib/chat/settings";
import { readChatSettings } from "@/lib/chat/settingsAdmin";
import type { ActivityEvent } from "@/lib/activity/events";
import { askHowFor, askHowShownKey, type AskHowMoment } from "./teachingMoment";

/** Tell V how opens V's ask-first flow, so the line needs everything that flow needs. */
export function askHowSwitchOn(s: ChatSettings): boolean {
  return s.aiEnabled && s.explainEnabled && s.askFirst && s.askHowCard;
}

export async function readAskHow(
  db: SupabaseClient,
  admin: SupabaseClient,
  userId: string,
  questionId: string,
  chose: string
): Promise<AskHowMoment | null> {
  if (!askHowSwitchOn(await readChatSettings(admin))) return null;
  const { data, error } = await db
    .from("user_activity")
    .select("id")
    .eq("user_id", userId)
    .eq("dedupe_key", askHowShownKey(userId, questionId))
    .limit(1);
  if (error) throw new Error(`readAskHow: ${error.message}`);
  return askHowFor(questionId, chose, { on: true, seenBefore: (data ?? []).length > 0 });
}

/** The shown row: no day in its key, so the table keeps it to once per question, ever. */
export function askHowShownEvent(userId: string, questionId: string): ActivityEvent {
  return {
    kind: "surface_viewed",
    metadata: { surface: "teaching_moment", moment: "ask_how", action: "shown", questionId },
    dedupeKey: askHowShownKey(userId, questionId),
  };
}
