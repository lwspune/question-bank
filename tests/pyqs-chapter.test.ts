/**
 * The PYQs chapter page's pure parts (step 4 of the PYQs tab plan, owner OK
 * 2026-12-04): how many questions each topic puts in the HTML, each topic's
 * line, the "Show more" label, the chapter's marks line, and the checks on a
 * "Show more" request before the route reads anything.
 */
import { describe, it, expect } from "vitest";
import type { ChapterWeight } from "@/lib/me/startNext";
import { chapterMarksLine, moreLabel, renderPlan, topicLine, topicsHeading, topUpRequests, type Topic } from "@/lib/pyqs/topics";
import { parseTopicMoreRequest, parseTopicYearsRequest, topicMoreQuery, topicYearsQuery } from "@/lib/pyqs/topicRequest";
import { practiceLink } from "@/lib/pyqs/practiceLink";

const topic = (n: number, count: number, fetched = Math.min(count, 14)): Topic => ({
  subtopicId: `t${n}`,
  name: `Topic ${n}`,
  count,
  questionIds: Array.from({ length: fetched }, (_, i) => `t${n}q${i}`),
  taught: false,
});

const weight = (qPerPaper: number, marksPerPaper = qPerPaper * 2.5): ChapterWeight => ({
  chapterId: "c",
  chapter: "Probability",
  subject: "Maths",
  exam: "NDA",
  paperCode: "maths",
  papers: 19,
  qPerPaper,
  marksPerPaper,
  paperMarks: 300,
});

describe("renderPlan: questions each topic puts in the page", () => {
  it("puts at least 50 in the page, as the chapter page did, raising every topic alike", () => {
    const topics = [topic(1, 90), topic(2, 25), topic(3, 17), topic(4, 31), topic(5, 13)];
    const plan = renderPlan(topics, 50);
    expect(plan.reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(50);
    expect(plan[0]).toBeGreaterThanOrEqual(10);
    // 10 + 4 x 10 = 50: every other topic raised to the same 10.
    expect(plan).toEqual([10, 10, 10, 10, 10]);
  });

  it("never puts in more than a topic fetched", () => {
    expect(renderPlan([topic(1, 3), topic(2, 2)], 50)).toEqual([3, 2]);
  });

  it("keeps at least what each topic shows, even past 50", () => {
    const many = Array.from({ length: 12 }, (_, i) => topic(i + 1, 30));
    const plan = renderPlan(many, 50);
    expect(plan[0]).toBe(10);
    expect(plan.slice(1).every((n) => n === 5)).toBe(true);
  });
});

describe("topUpRequests: more ids for a chapter with few topics (2026-12-04)", () => {
  // The page read hands out 14 a topic, so 3 topics put 42 in the page where
  // the chapter page always carried 50 (SSC CGL Grammar; 274 chapters short).
  it("tops three big topics up alike until the page holds 50", () => {
    const topics = [topic(1, 300), topic(2, 200), topic(3, 53)];
    expect(topUpRequests(topics, 50)).toEqual([
      { index: 0, offset: 14, limit: 3 },
      { index: 1, offset: 14, limit: 3 },
      { index: 2, offset: 14, limit: 3 },
    ]);
  });

  it("splits a request past 20, the most one read hands out", () => {
    expect(topUpRequests([topic(1, 553)], 50)).toEqual([
      { index: 0, offset: 14, limit: 20 },
      { index: 0, offset: 34, limit: 16 },
    ]);
  });

  it("asks only a topic that has more than it fetched", () => {
    // Topic 2 holds 6 in all: the extra comes from topic 1 alone.
    // 44 + 6 = 50, so topic 1 needs 30 past its 14: 20, then 10.
    expect(topUpRequests([topic(1, 100), topic(2, 6)], 50)).toEqual([
      { index: 0, offset: 14, limit: 20 },
      { index: 0, offset: 34, limit: 10 },
    ]);
  });

  it("asks nothing when the fetched ids already fill the page, or the chapter is small", () => {
    expect(topUpRequests([topic(1, 90), topic(2, 25), topic(3, 17), topic(4, 31), topic(5, 13)], 50)).toEqual([]);
    expect(topUpRequests([topic(1, 8), topic(2, 6)], 50)).toEqual([]);
    expect(topUpRequests([], 50)).toEqual([]);
  });

  it("brings the page to 50 once the extra ids are in", () => {
    const topics = [topic(1, 300), topic(2, 200), topic(3, 53)];
    const grown = topics.map((t, i) => {
      const extra = topUpRequests(topics, 50).filter((r) => r.index === i).reduce((n, r) => n + r.limit, 0);
      return topic(i + 1, t.count, t.questionIds.length + extra);
    });
    expect(renderPlan(grown, 50).reduce((a, b) => a + b, 0)).toBeGreaterThanOrEqual(50);
  });
});

describe("topicLine: a topic's count, and how often a paper asks it", () => {
  it("shares the chapter's questions a paper out by the topic's size", () => {
    // Probability: 9 a paper, 176 PYQs; a topic of 90 is about 5 a paper.
    expect(topicLine({ count: 90, chapterCount: 176, weight: weight(9), noun: "PYQs" })).toBe("90 PYQs · about 5 a paper");
  });

  it("says how many papers apart for a rare topic", () => {
    expect(topicLine({ count: 8, chapterCount: 176, weight: weight(9), noun: "PYQs" })).toBe("8 PYQs · about 1 every 2 papers");
    expect(topicLine({ count: 2, chapterCount: 176, weight: weight(9), noun: "PYQs" })).toBe("2 PYQs · about 1 every 10 papers");
  });

  it("is the count alone where no paper weight exists", () => {
    expect(topicLine({ count: 1, chapterCount: 20, weight: null, noun: "questions" })).toBe("1 question");
    expect(topicLine({ count: 7, chapterCount: 20, weight: null, noun: "questions" })).toBe("7 questions");
  });
});

describe("moreLabel: the button under a topic", () => {
  it("says how many are left", () => {
    expect(moreLabel(90, 10)).toBe("Show 10 more · 80 left in this topic");
  });
  it("names the last few", () => {
    expect(moreLabel(17, 10)).toBe("Show the last 7");
    expect(moreLabel(11, 10)).toBe("Show the last one");
  });
  it("is nothing when all are shown", () => {
    expect(moreLabel(10, 10)).toBeNull();
    expect(moreLabel(5, 9)).toBeNull();
  });
});

describe("chapterMarksLine: the line under the chapter's name", () => {
  it("leads with marks a paper, then questions a paper, count and years", () => {
    expect(
      chapterMarksLine({ weight: weight(9.3, 23.3), count: 176, noun: "PYQs", minYear: 2017, maxYear: 2026 })
    ).toEqual({ marks: "23 of 300 marks a paper (8%)", rest: "about 9 questions a paper · 176 PYQs, 2017 to 2026" });
  });
  it("is the count and years alone with no weight", () => {
    expect(chapterMarksLine({ weight: null, count: 40, noun: "PYQs", minYear: 2024, maxYear: 2024 })).toEqual({
      marks: null,
      rest: "40 PYQs, 2024",
    });
    expect(chapterMarksLine({ weight: null, count: 40, noun: "questions", minYear: null, maxYear: null })).toEqual({
      marks: null,
      rest: "40 questions",
    });
  });
});

describe("parseTopicMoreRequest: Show more, checked before any read", () => {
  const q = (s: string) => parseTopicMoreRequest(new URLSearchParams(s));
  const ID = "0b9e6c1e-3c43-4a59-9c8a-6f0f6a4d1b2e";

  it("reads a topic and an offset", () => {
    expect(q(`exam=nda&subject=mathematics&chapter=probability&topic=${ID}&offset=10`)).toEqual({
      ok: true,
      examSlug: "nda",
      subjectSlug: "mathematics",
      chapterSlug: "probability",
      subtopicId: ID,
      offset: 10,
      yearFrom: null,
      yearTo: null,
    });
  });

  it("reads a year range, and refuses a bad one", () => {
    const base = `exam=nda&subject=m&chapter=p&topic=${ID}&offset=0`;
    const r = q(`${base}&from=2022`);
    expect(r.ok && [r.yearFrom, r.yearTo]).toEqual([2022, null]);
    const one = q(`${base}&from=2026&to=2026`);
    expect(one.ok && [one.yearFrom, one.yearTo]).toEqual([2026, 2026]);
    expect(q(`${base}&from=26`).ok).toBe(false);
    expect(q(`${base}&from=2026&to=2024`).ok).toBe(false);
    expect(q(`${base}&to=1800`).ok).toBe(false);
  });

  it("builds the same query the route reads", () => {
    const input = { examSlug: "nda", subjectSlug: "m", chapterSlug: "p", subtopicId: null, offset: 10, yearFrom: 2022, yearTo: null };
    const r = q(topicMoreQuery(input));
    expect(r).toEqual({ ok: true, ...input });
    expect(topicMoreQuery({ ...input, yearFrom: null })).not.toContain("from=");
  });

  it("reads 'none' as the questions with no topic", () => {
    const r = q("exam=nda&subject=mathematics&chapter=probability&topic=none&offset=0");
    expect(r.ok && r.subtopicId).toBeNull();
  });

  it("refuses a bad slug, topic or offset", () => {
    expect(q(`exam=NDA!&subject=m&chapter=p&topic=${ID}&offset=0`).ok).toBe(false);
    expect(q("exam=nda&subject=m&chapter=p&topic=nope&offset=0").ok).toBe(false);
    expect(q(`exam=nda&subject=m&chapter=p&topic=${ID}&offset=-1`).ok).toBe(false);
    expect(q(`exam=nda&subject=m&chapter=p&topic=${ID}&offset=1.5`).ok).toBe(false);
    expect(q(`exam=nda&subject=m&chapter=p&topic=${ID}&offset=5001`).ok).toBe(false);
    expect(q(`exam=nda&chapter=p&topic=${ID}&offset=0`).ok).toBe(false);
  });
});

describe("parseTopicYearsRequest: a chapter's topics for some years", () => {
  const q = (s: string) => parseTopicYearsRequest(new URLSearchParams(s));

  it("reads the chapter and the years, and round-trips its own query", () => {
    const input = { examSlug: "nda", subjectSlug: "mathematics", chapterSlug: "probability", yearFrom: 2024, yearTo: null };
    expect(q(topicYearsQuery(input))).toEqual({ ok: true, ...input });
  });

  it("needs a year: All years is the page itself", () => {
    expect(q("exam=nda&subject=m&chapter=p").ok).toBe(false);
  });

  it("refuses a bad slug or year", () => {
    expect(q("exam=NDA!&subject=m&chapter=p&from=2024").ok).toBe(false);
    expect(q("exam=nda&subject=m&chapter=p&from=2025&to=2024").ok).toBe(false);
    expect(q("exam=nda&subject=m&chapter=p&from=abcd").ok).toBe(false);
  });
});

describe("practiceLink: a PYQ chapter's practice questions", () => {
  const landing = {
    examSlug: "mh-hsc-12",
    examId: "e1",
    subjectId: "s1",
    chapterId: "c1",
    subjectName: "Mathematics",
    chapterName: "Matrices & Determinants",
    practiceOnly: false,
    practiceCount: 42,
  };

  it("opens the book reader on a board exam", () => {
    expect(practiceLink(landing, { boardExam: true })).toEqual({
      href: "/board/mh-hsc-12/mathematics/matrices-determinants",
      count: 42,
    });
  });

  it("opens the bank's practice questions elsewhere", () => {
    const l = practiceLink({ ...landing, examSlug: "nda" }, { boardExam: false });
    expect(l?.href).toBe("/browse?examId=e1&subjectId=s1&chapterIds=c1&kind=practice");
  });

  it("is nothing without practice questions, or on a practice-only exam", () => {
    expect(practiceLink({ ...landing, practiceCount: 0 }, { boardExam: true })).toBeNull();
    expect(practiceLink({ ...landing, practiceCount: undefined }, { boardExam: true })).toBeNull();
    expect(practiceLink({ ...landing, practiceOnly: true }, { boardExam: true })).toBeNull();
  });
});

describe("topicsHeading: the line above a chapter's topics, for the view on screen (2026-12-04)", () => {
  const t = (id: string | null) => ({ subtopicId: id });

  it("counts the topics of the view, so a year view with fewer topics says fewer", () => {
    expect(topicsHeading([t("a"), t("b"), t("c"), t("d"), t("e")], true)).toBe("5 topics, in teaching order");
    expect(topicsHeading([t("a"), t("c"), t("e")], true)).toBe("3 topics, in teaching order");
  });

  it("names the order only when there is more than one topic", () => {
    expect(topicsHeading([t("a"), t("b")], false)).toBe("2 topics, biggest first");
    expect(topicsHeading([t("a")], true)).toBe("1 topic");
  });

  it("leaves out the unnamed group and says nothing when no topic is named", () => {
    expect(topicsHeading([t("a"), t(null)], true)).toBe("1 topic");
    expect(topicsHeading([t(null)], true)).toBeNull();
    expect(topicsHeading([], true)).toBeNull();
  });
});
