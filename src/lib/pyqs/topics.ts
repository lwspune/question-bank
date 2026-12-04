/**
 * A chapter page's topics (subtopics), folded like the /board reader's
 * sections, from get_chapter_topic_page (migration 0311).
 *
 * Order (owner, 2026-12-04): the teaching order where the chapter has one
 * (subtopics.order_index, written from the /notes chapters), then any topic
 * without one, biggest first. 842 of 1,439 chapter pages have at least one
 * topic without a teaching order, so "biggest first" is the common case.
 * Questions with no topic come last, as one "Other questions" group.
 *
 * Pure. Spec: tests/pyqs-core.test.ts, tests/pyqs-chapter.test.ts.
 */
import type { ChapterWeight } from "@/lib/me/startNext";
import { chapterWeightLines } from "@/lib/pyqs/examChapters";

/** One row of get_chapter_topic_page. */
export type TopicPageRow = {
  subtopic_id: string | null;
  subtopic_name: string | null;
  subtopic_order: number | null;
  topic_count: number;
  question_id: string;
  rn: number;
};

export type Topic = {
  /** null = the chapter's questions with no topic. */
  subtopicId: string | null;
  name: string;
  /** PUBLIC questions of this kind in the topic, all of them, not just the ones fetched. */
  count: number;
  /** The ids fetched for the page, newest paper first. */
  questionIds: string[];
  /** Has a teaching order (from the /notes chapter); false = placed by size. */
  taught: boolean;
};

export const OTHER_QUESTIONS_LABEL = "Other questions";

/** The first topic opens with 10 questions; the others hold 5 until opened ("Show 10 more" fetches the rest). */
export const TOPIC_FIRST_SHOWN = 10;
export const TOPIC_OTHERS_SHOWN = 5;
/** How many a "Show more" tap adds. */
export const TOPIC_MORE_STEP = 10;

export function buildTopics(rows: readonly TopicPageRow[]): Topic[] {
  const byId = new Map<string, { topic: Topic; order: number | null; ranked: { id: string; rn: number }[] }>();
  for (const r of rows) {
    const key = r.subtopic_id ?? "";
    let entry = byId.get(key);
    if (!entry) {
      entry = {
        topic: {
          subtopicId: r.subtopic_id,
          name: r.subtopic_id === null ? OTHER_QUESTIONS_LABEL : r.subtopic_name ?? OTHER_QUESTIONS_LABEL,
          count: Number(r.topic_count),
          questionIds: [],
          taught: r.subtopic_id !== null && r.subtopic_order !== null,
        },
        order: r.subtopic_id === null ? null : r.subtopic_order,
        ranked: [],
      };
      byId.set(key, entry);
    }
    entry.ranked.push({ id: r.question_id, rn: Number(r.rn) });
  }

  const entries = [...byId.values()];
  for (const e of entries) e.topic.questionIds = e.ranked.sort((a, b) => a.rn - b.rn).map((x) => x.id);

  const group = (e: (typeof entries)[number]) => (e.topic.subtopicId === null ? 2 : e.order === null ? 1 : 0);
  entries.sort((a, b) => {
    const g = group(a) - group(b);
    if (g) return g;
    if (group(a) === 0) return (a.order as number) - (b.order as number) || a.topic.name.localeCompare(b.topic.name);
    return b.topic.count - a.topic.count || a.topic.name.localeCompare(b.topic.name);
  });
  return entries.map((e) => e.topic);
}

/** The ids a topic shows before "Show more": 10 in the first topic, 5 in each other. */
export function shownInTopic(topic: Topic, index: number): string[] {
  return topic.questionIds.slice(0, index === 0 ? TOPIC_FIRST_SHOWN : TOPIC_OTHERS_SHOWN);
}

/** Questions the chapter page puts in its HTML: 50, as before topics (LANDING_PAGE_SIZE), so search engines read as much as they did. */
export const TOPICS_IN_PAGE = 50;

/**
 * How many of each topic's fetched questions go in the page: at least what the
 * topic shows, then every topic raised alike until the page holds `target`
 * (or every fetched question). The ones past what a topic shows sit hidden
 * until "Show more" reveals them, so the first taps need no request.
 */
export function renderPlan(topics: readonly Topic[], target: number = TOPICS_IN_PAGE): number[] {
  const floor = topics.map((t, i) => shownInTopic(t, i).length);
  const sum = (cap: number) => topics.reduce((n, t, i) => n + Math.min(t.questionIds.length, Math.max(floor[i], cap)), 0);
  const most = Math.max(0, ...topics.map((t) => t.questionIds.length));
  let cap = 0;
  while (cap < most && sum(cap) < target) cap++;
  return topics.map((t, i) => Math.min(t.questionIds.length, Math.max(floor[i], cap)));
}

/** The most ids one get_chapter_topic_more read hands out (migration 0311 holds p_limit to 1..20). */
export const TOPIC_MORE_MAX = 20;

/**
 * The extra reads that bring a chapter with few topics up to `target`
 * questions in the page (2026-12-04). The page read hands out 14 a topic, so
 * three topics put 42 in the page where it always carried 50. Plans the page
 * as if every topic had fetched all its questions, then asks each topic for
 * what it lacks, at most TOPIC_MORE_MAX a read. Empty when the fetched ids
 * already fill the page or no topic has more.
 */
export function topUpRequests(
  topics: readonly Topic[],
  target: number = TOPICS_IN_PAGE
): { index: number; offset: number; limit: number }[] {
  const whole = topics.map((t) => ({ ...t, questionIds: Array.from({ length: Math.max(t.count, t.questionIds.length) }, (_, k) => String(k)) }));
  const want = renderPlan(whole, target);
  const out: { index: number; offset: number; limit: number }[] = [];
  topics.forEach((t, index) => {
    let offset = t.questionIds.length;
    while (offset < want[index]) {
      const limit = Math.min(TOPIC_MORE_MAX, want[index] - offset);
      out.push({ index, offset, limit });
      offset += limit;
    }
  });
  return out;
}

/** "about 5 a paper", or "about 1 every 3 papers" below half a question a paper. */
function perPaper(q: number): string {
  if (q >= 0.5) return `about ${Math.max(1, Math.round(q))} a paper`;
  return `about 1 every ${Math.max(2, Math.round(1 / q))} papers`;
}

function counted(count: number, noun: string): string {
  if (count !== 1) return `${count} ${noun}`;
  return `1 ${noun === "PYQs" ? "PYQ" : noun.replace(/s$/, "")}`;
}

/**
 * A topic's line: its count, and how often a paper asks it. No paper weight
 * exists per topic, so the chapter's questions a paper are shared out by the
 * topic's size: an estimate, worded "about".
 */
export function topicLine(input: { count: number; chapterCount: number; weight: ChapterWeight | null; noun: string }): string {
  const { count, chapterCount, weight, noun } = input;
  const head = counted(count, noun);
  if (!weight || chapterCount <= 0 || weight.qPerPaper <= 0) return head;
  return `${head} · ${perPaper((weight.qPerPaper * count) / chapterCount)}`;
}

/** The button under a topic: null when every question is shown. */
export function moreLabel(count: number, shown: number): string | null {
  const left = count - shown;
  if (left <= 0) return null;
  if (left === 1) return "Show the last one";
  if (left <= TOPIC_MORE_STEP) return `Show the last ${left}`;
  return `Show ${TOPIC_MORE_STEP} more · ${left} left in this topic`;
}

/** The chapter's line under its name: "23 of 300 marks a paper (8%)", then "about 9 questions a paper · 176 PYQs, 2017 to 2026". */
export function chapterMarksLine(input: {
  weight: ChapterWeight | null;
  count: number;
  noun: string;
  minYear: number | null;
  maxYear: number | null;
}): { marks: string | null; rest: string } {
  const { weight, count, noun, minYear, maxYear } = input;
  const years = minYear && maxYear ? (minYear === maxYear ? `, ${minYear}` : `, ${minYear} to ${maxYear}`) : "";
  const tail = `${counted(count, noun)}${years}`;
  const lines = chapterWeightLines(weight);
  return lines ? { marks: lines.marks, rest: `${lines.questions} · ${tail}` } : { marks: null, rest: tail };
}

/**
 * The line above a chapter's topics ("5 topics, in teaching order"), counted
 * over the topics of the view on screen: a year view lists only the topics
 * with questions in those years, so it can hold fewer (2026-12-04). The
 * unnamed group ("Other questions") is not a topic; with no named topic there
 * is no line. `taught` is the chapter's order, the same in every view.
 */
export function topicsHeading(topics: readonly { subtopicId: string | null }[], taught: boolean): string | null {
  const n = topics.filter((t) => t.subtopicId !== null).length;
  if (n === 0) return null;
  if (n === 1) return "1 topic";
  return `${n} topics, ${taught ? "in teaching order" : "biggest first"}`;
}
