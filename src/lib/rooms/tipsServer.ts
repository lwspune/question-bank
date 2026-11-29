/**
 * Post V's tips link under a student's circle message (2026-11-29), called
 * from the message POST inside after(), so the student's own post never waits.
 *
 * It goes through postVReply, so the database's guard still holds (one V reply
 * per message, 5 V replies per student per IST day, open circle, member). Those
 * refusals are expected and stay quiet: the student's message simply waits for
 * the team. Anything else is logged, since this runs at a system boundary.
 */
import type { SupabaseClient } from "@supabase/supabase-js";
import { getPublishedArticles } from "@/lib/blog/articles";
import { postVReply } from "./server";
import { findTipsArticle, tipsReplyBody, tipsSubject } from "./tipsReply";

/** The guard's refusals a tips reply may meet in normal use. */
const EXPECTED = /exam_room:(v_limit|v_target|closed|not_member)|exam_room_messages_one_v_reply/;

export async function replyWithTipsLink(
  db: SupabaseClient,
  userId: string,
  slug: string,
  message: { id: number; body: string }
): Promise<void> {
  const subject = tipsSubject(message.body);
  if (!subject) return;
  try {
    const article = findTipsArticle(await getPublishedArticles(), slug, subject);
    if (!article) return;
    const r = await postVReply(db, userId, slug, message.id, tipsReplyBody(article));
    if ("dbError" in r && !EXPECTED.test(r.dbError)) console.error("rooms tips reply failed:", r.dbError);
  } catch (err) {
    console.error("rooms tips reply failed:", err);
  }
}
