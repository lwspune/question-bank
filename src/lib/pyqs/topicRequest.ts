/**
 * A chapter page's "Show more" request (GET /api/questions/topic), checked
 * before the route reads anything. The chapter comes as its three slugs, so
 * the route resolves it from the cached landing table: an unknown chapter
 * costs no database read, and the route learns the corpus (PYQ or practice)
 * and the page address from the same row.
 *
 * Both requests may carry a year range (the chapter page's year buttons,
 * 2026-12-04): `from` and `to`, each a year or absent (migration 0312's
 * p_year_from / p_year_to).
 *
 * Pure. Spec: tests/pyqs-chapter.test.ts.
 */

const SLUG = /^[a-z0-9-]{1,120}$/;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

/** Further than any chapter goes: the biggest has 1,218 questions. */
const MAX_OFFSET = 5000;

type Years = { yearFrom: number | null; yearTo: number | null };

/** `from` / `to` from a query: each a four-digit year or absent, and in order. */
function readYears(sp: URLSearchParams): (Years & { ok: true }) | { ok: false; error: string } {
  const one = (raw: string | null): number | null | undefined => {
    if (raw === null || raw === "") return null;
    if (!/^\d{4}$/.test(raw)) return undefined;
    const y = Number(raw);
    return y >= 1950 && y <= 2100 ? y : undefined;
  };
  const yearFrom = one(sp.get("from"));
  const yearTo = one(sp.get("to"));
  if (yearFrom === undefined || yearTo === undefined) return { ok: false, error: "Bad year." };
  if (yearFrom !== null && yearTo !== null && yearFrom > yearTo) return { ok: false, error: "Bad year." };
  return { ok: true, yearFrom, yearTo };
}

function putYears(sp: URLSearchParams, y: Years): void {
  if (y.yearFrom !== null) sp.set("from", String(y.yearFrom));
  if (y.yearTo !== null) sp.set("to", String(y.yearTo));
}

export type TopicMoreRequest =
  | {
      ok: true;
      examSlug: string;
      subjectSlug: string;
      chapterSlug: string;
      /** null = the chapter's questions with no topic. */
      subtopicId: string | null;
      offset: number;
    } & Years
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

  const years = readYears(sp);
  if (!years.ok) return years;

  return {
    ok: true,
    examSlug,
    subjectSlug,
    chapterSlug,
    subtopicId: topic === "none" ? null : topic,
    offset: Number(raw),
    yearFrom: years.yearFrom,
    yearTo: years.yearTo,
  };
}

/** The request's query string, built by the page's client island. */
export function topicMoreQuery(input: {
  examSlug: string;
  subjectSlug: string;
  chapterSlug: string;
  subtopicId: string | null;
  offset: number;
} & Partial<Years>): string {
  const sp = new URLSearchParams({
    exam: input.examSlug,
    subject: input.subjectSlug,
    chapter: input.chapterSlug,
    topic: input.subtopicId ?? "none",
    offset: String(input.offset),
  });
  putYears(sp, { yearFrom: input.yearFrom ?? null, yearTo: input.yearTo ?? null });
  return sp.toString();
}

/**
 * GET /api/questions/topics: a chapter's topics for some years, when a year
 * button is tapped. At least one year: All years is the page itself.
 */
export type TopicYearsRequest =
  | ({ ok: true; examSlug: string; subjectSlug: string; chapterSlug: string } & Years)
  | { ok: false; error: string };

export function parseTopicYearsRequest(sp: URLSearchParams): TopicYearsRequest {
  const examSlug = sp.get("exam") ?? "";
  const subjectSlug = sp.get("subject") ?? "";
  const chapterSlug = sp.get("chapter") ?? "";
  if (![examSlug, subjectSlug, chapterSlug].every((s) => SLUG.test(s))) return { ok: false, error: "Unknown chapter." };
  const years = readYears(sp);
  if (!years.ok) return years;
  if (years.yearFrom === null && years.yearTo === null) return { ok: false, error: "Pick a year." };
  return { ok: true, examSlug, subjectSlug, chapterSlug, yearFrom: years.yearFrom, yearTo: years.yearTo };
}

export function topicYearsQuery(input: { examSlug: string; subjectSlug: string; chapterSlug: string } & Years): string {
  const sp = new URLSearchParams({ exam: input.examSlug, subject: input.subjectSlug, chapter: input.chapterSlug });
  putYears(sp, input);
  return sp.toString();
}
