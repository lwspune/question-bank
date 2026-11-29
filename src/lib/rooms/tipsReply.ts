/**
 * Tips questions in a circle get a link to our tips post (owner, 2026-11-29).
 *
 * Students asked "Tips for maths", "Tips for chemistry", "how to get centum in
 * maths??" in the CBSE 12 circle and waited hours for the team. The answer is a
 * blog post (tagged Tips + the subject), so no model is needed: the circle knows
 * its exam, and the message names the subject. A message that is not a tips ask,
 * or names no subject, or has no post for it, gets nothing, and the team sees it
 * in the evening circles email as before.
 *
 * Pure. Spec: tests/rooms-tips-reply.test.ts.
 */
import { SITE_URL } from "@/lib/brand";
import { articlePath } from "@/lib/blog/paths";
import type { DbPost } from "@/lib/blog/catalog";

export type TipsSubject = "maths" | "physics" | "chemistry" | "biology" | "english";

/** Every name a student or a post's tag uses for a subject, lowercase. */
const SUBJECT_NAMES: Record<TipsSubject, readonly string[]> = {
  maths: ["maths", "math", "mathematics"],
  physics: ["physics", "phy", "phys"],
  chemistry: ["chemistry", "chem"],
  biology: ["biology", "bio"],
  english: ["english", "eng"],
};

/** Asking how to prepare or score, as opposed to a doubt about one question. */
const TIPS_ASK =
  /\btips?\b|\bstrateg(?:y|ies)\b|\bweightage\b|\bcentum\b|\bfull marks\b|\bpreparation\b|\bnot started\b|\bimportant chapters?\b|\bhow (?:to|do i|can i|should i|shall i) (?:prepare|study|score|get|crack|clear|start|revise|improve|top)\b/i;

function subjectAt(text: string): { subject: TipsSubject; at: number } | null {
  let best: { subject: TipsSubject; at: number } | null = null;
  for (const [subject, names] of Object.entries(SUBJECT_NAMES) as [TipsSubject, readonly string[]][]) {
    for (const name of names) {
      const m = new RegExp(`(?<![a-z])${name}(?![a-z])`, "i").exec(text);
      if (m && (!best || m.index < best.at)) best = { subject, at: m.index };
    }
  }
  return best;
}

/** The subject a tips question names, or null when the message is not one. */
export function tipsSubject(body: string): TipsSubject | null {
  if (!TIPS_ASK.test(body)) return null;
  return subjectAt(body)?.subject ?? null;
}

export type TipsArticle = Pick<DbPost, "slug" | "kind" | "examSlug" | "title" | "tags">;

function tagIsSubject(tag: string, subject: TipsSubject): boolean {
  return SUBJECT_NAMES[subject].includes(tag.trim().toLowerCase());
}

/**
 * The published post for this circle's exam tagged Tips and the subject. The
 * list comes newest first (getPublishedArticles), so the first match is the
 * newest post.
 */
export function findTipsArticle<T extends TipsArticle>(articles: readonly T[], examSlug: string, subject: TipsSubject): T | null {
  return (
    articles.find(
      (a) =>
        a.examSlug === examSlug &&
        a.tags.some((t) => t.trim().toLowerCase() === "tips") &&
        a.tags.some((t) => tagIsSubject(t, subject))
    ) ?? null
  );
}

/** V's reply: the post's title and its full link (the window makes our own links tappable). */
export function tipsReplyBody(a: TipsArticle): string {
  return `${a.title}\n${SITE_URL}${articlePath(a)}`;
}
