/**
 * What a link in V's reply does when tapped (2026-11-29). Inside the chat window a
 * notes part opens in the panel over V (2026-11-27) and a Learn lesson plays full
 * screen over V, the same as a tap on V's chapter map: owner, from a phone, after
 * a lesson link in a reply left V for the Learn page and met "Not unlocked yet",
 * which the lesson in V never shows. Any other link leaves for its page, and so
 * does every link where no handler is given (the /dashboard/chat view).
 *
 * Pure. Spec: tests/chat-reply-link-action.test.ts.
 */
import { parseLessonHref, type LessonTarget } from "@/lib/learn/links";
import { parseNotesHref } from "@/lib/notes/teachPanel";

export type ReplyLinkAction = { kind: "notes" } | { kind: "lesson"; target: LessonTarget } | { kind: "navigate" };

export function replyLinkAction(href: string, handlers: { notes?: boolean; lesson?: boolean }): ReplyLinkAction {
  if (handlers.notes && parseNotesHref(href)) return { kind: "notes" };
  if (handlers.lesson) {
    const target = parseLessonHref(href);
    if (target) return { kind: "lesson", target };
  }
  return { kind: "navigate" };
}
