/**
 * A chapter page's "Show more" request (GET /api/questions/topic), checked
 * before the route reads anything. The chapter comes as its three slugs, so
 * the route resolves it from the cached landing table: an unknown chapter
 * costs no database read, and the route learns the corpus (PYQ or practice)
 * and the page address from the same row.
 *
 * Pure. Spec: tests/pyqs-chapter.test.ts.
 */

const SLUG = /^[a-z0-9-]{1,120}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Further than any chapter goes: the biggest has 1,218 questions. */
const MAX_OFFSET = 5000;

export type TopicMoreRequest =
  | {
      ok: true;
      examSlug: string;
      subjectSlug: string;
      chapterSlug: string;
      /** null = the chapter's questions with no topic. */
      subtopicId: string | null;
      offset: number;
    }
  | { ok: false; error: string };

export function parseTopicMoreRequest(sp: URLSearchParams): TopicMoreRequest {
  const examSlug = sp.get("exam") ?? "";
  const subjectSlug = sp.get("subject") ?? "";
  const chapterSlug = sp.get("chapter") ?? "";
  if (![examSlug, subjectSlug, chapterSlug].every((s) => SLUG.test(s))) return { ok: false, error: "Unknown chapter." };

  const topic = sp.get("topic") ?? "";
  if (topic !== "none" && !UUID.test(topic)) return { ok: false, error: "Unknown topic." };

  const raw = sp.get("offset") ?? "";
  if (!/^\d{1,4}$/.test(raw) || Number(raw) > MAX_OFFSET) return { ok: false, error: "Bad offset." };

  return { ok: true, examSlug, subjectSlug, chapterSlug, subtopicId: topic === "none" ? null : topic, offset: Number(raw) };
}

/** The request's query string, built by the page's client island. */
export function topicMoreQuery(input: {
  examSlug: string;
  subjectSlug: string;
  chapterSlug: string;
  subtopicId: string | null;
  offset: number;
}): string {
  const sp = new URLSearchParams({
    exam: input.examSlug,
    subject: input.subjectSlug,
    chapter: input.chapterSlug,
    topic: input.subtopicId ?? "none",
    offset: String(input.offset),
  });
  return sp.toString();
}
