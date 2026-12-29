/**
 * The PYQs tab's pure core (src/lib/pyqs): the exam page's chapter order and
 * wording, a chapter's topic order, the remembered last chapter, and where
 * the PYQs tab goes. Plan: owner OK 2026-12-04 (marks a paper, topics in
 * teaching order else biggest first, last chapter on this device only).
 */
import { describe, it, expect } from "vitest";
import type { ChapterWeight } from "@/lib/me/startNext";
import {
  buildExamSubjects,
  chapterWeightLines,
  nextChapterByMarks,
  toExamChapterInputs,
  type ExamChapterInput,
} from "@/lib/pyqs/examChapters";
import {
  buildTopics,
  shownInTopic,
  OTHER_QUESTIONS_LABEL,
  TOPIC_FIRST_SHOWN,
  TOPIC_OTHERS_SHOWN,
  type TopicPageRow,
} from "@/lib/pyqs/topics";
import {
  LAST_PYQ_CHAPTER_KEY,
  parseLastChapters,
  rememberLastChapter,
  serializeLastChapters,
  MAX_REMEMBERED_EXAMS,
} from "@/lib/pyqs/lastChapter";
import { pyqsTabFromNav, pyqsTabHref } from "@/lib/pyqs/tabHref";

const w = (chapterId: string, marks: number, q: number, paperMarks = 300, paperCode = "maths"): ChapterWeight => ({
  chapterId,
  chapter: chapterId,
  subject: "x",
  exam: "NDA",
  paperCode,
  papers: 19,
  qPerPaper: q,
  marksPerPaper: marks,
  paperMarks,
});

const ch = (chapterId: string, subjectName: string, count: number, href = `/questions/nda/s/${chapterId}`): ExamChapterInput => ({
  chapterId,
  name: chapterId,
  subjectName,
  count,
  href,
});

describe("buildExamSubjects: chapters by marks a paper", () => {
  it("orders a subject's chapters by marks a paper, biggest first", () => {
    const subjects = buildExamSubjects(
      [ch("stats", "Maths", 165), ch("matrices", "Maths", 181), ch("prob", "Maths", 176)],
      [w("stats", 21.7, 8.7), w("matrices", 23.8, 9.5), w("prob", 23.2, 9.3)]
    );
    expect(subjects).toHaveLength(1);
    expect(subjects[0].chapters.map((c) => c.chapterId)).toEqual(["matrices", "prob", "stats"]);
    expect(subjects[0].orderedBy).toBe("marks");
  });

  it("puts a chapter no paper asked after the weighed ones, by question count", () => {
    const subjects = buildExamSubjects(
      [ch("small", "Maths", 40), ch("never", "Maths", 30), ch("big", "Maths", 100), ch("never2", "Maths", 50)],
      [w("small", 1, 0.4), w("big", 20, 8)]
    );
    expect(subjects[0].chapters.map((c) => c.chapterId)).toEqual(["big", "small", "never2", "never"]);
  });

  it("falls back to question count when the exam has no published papers at all", () => {
    const subjects = buildExamSubjects([ch("a", "Maths", 10), ch("b", "Maths", 30)], []);
    expect(subjects[0].chapters.map((c) => c.chapterId)).toEqual(["b", "a"]);
    expect(subjects[0].orderedBy).toBe("count");
  });

  it("takes a chapter's biggest paper when two papers of the exam ask it", () => {
    const [s] = buildExamSubjects([ch("a", "GS", 50)], [w("a", 4, 2, 200, "gs1"), w("a", 10, 5, 200, "gs2")]);
    expect(s.chapters[0].weight?.marksPerPaper).toBe(10);
    expect(s.chapters[0].weight?.paperCode).toBe("gs2");
  });

  it("orders subjects by their marks a paper, then by question count", () => {
    const subjects = buildExamSubjects(
      [ch("eng1", "English", 300), ch("m1", "Maths", 100), ch("m2", "Maths", 100), ch("gk1", "Static GK", 5)],
      [w("eng1", 70, 17.5, 600, "gat"), w("m1", 24, 9.5), w("m2", 23, 9.3)]
    );
    expect(subjects.map((s) => s.subjectName)).toEqual(["English", "Maths", "Static GK"]);
  });

  it("puts subjects worth the same whole marks in school order: Physics, Chemistry, Maths, Biology", () => {
    // JEE Main 2026-12-04: Chemistry 100.02, Maths 100.00, Physics 99.98 of 300.
    const subjects = buildExamSubjects(
      [ch("c1", "Chemistry", 50), ch("m1", "Maths", 900), ch("p1", "Physics", 10)],
      [w("c1", 100.02, 25, 300, "p1"), w("m1", 100, 25, 300, "p1"), w("p1", 99.98, 25, 300, "p1")]
    );
    expect(subjects.map((s) => s.subjectName)).toEqual(["Physics", "Chemistry", "Maths"]);
    const neet = buildExamSubjects(
      [ch("b1", "Biology", 10), ch("c1", "Chemistry", 10), ch("p1", "Physics", 10)],
      [w("b1", 360, 90, 720, "neet"), w("c1", 180, 45, 720, "neet"), w("p1", 180, 45, 720, "neet")]
    );
    expect(neet.map((s) => s.subjectName)).toEqual(["Biology", "Physics", "Chemistry"]);
  });

  it("keeps each chapter's own link, a landing page or the question tool", () => {
    const [s] = buildExamSubjects([ch("tiny", "Maths", 6, "/go/chapter/nda/mathematics/tiny")], []);
    expect(s.chapters[0].href).toBe("/go/chapter/nda/mathematics/tiny");
  });
});

describe("chapterWeightLines: the row's two lines", () => {
  it("uses the owner's Start next format for a chapter asked every paper", () => {
    expect(chapterWeightLines(w("a", 23.8, 9.5))).toEqual({
      marks: "24 of 300 marks a paper (8%)",
      questions: "about 10 questions a paper",
    });
  });

  it("rounds half a question a paper or more to about 1 a paper", () => {
    expect(chapterWeightLines(w("a", 1.8, 0.7))?.questions).toBe("about 1 question a paper");
    expect(chapterWeightLines(w("a", 1.3, 0.5))?.questions).toBe("about 1 question a paper");
  });

  it("rounds a rare chapter to whole papers", () => {
    expect(chapterWeightLines(w("a", 0.8, 0.3))?.questions).toBe("about 1 question every 3 papers");
    expect(chapterWeightLines(w("a", 0.4, 0.1))?.questions).toBe("about 1 question every 10 papers");
    expect(chapterWeightLines(w("a", 0.8, 0.3))?.marks).toBe("1 of 300 marks a paper (under 1%)");
  });

  it("has no weight lines for a chapter no paper asked", () => {
    expect(chapterWeightLines(null)).toBeNull();
  });
});

describe("nextChapterByMarks", () => {
  const subjects = buildExamSubjects(
    [ch("a", "Maths", 100), ch("b", "Maths", 90), ch("c", "Maths", 80), ch("e", "English", 50)],
    [w("a", 24, 9), w("b", 22, 8), w("c", 10, 4), w("e", 70, 17, 600, "gat")]
  );
  it("is the next chapter down in the same subject", () => {
    expect(nextChapterByMarks(subjects, "a")?.chapterId).toBe("b");
  });
  it("is nothing after a subject's last chapter, or for a chapter not listed", () => {
    expect(nextChapterByMarks(subjects, "c")).toBeNull();
    expect(nextChapterByMarks(subjects, "zzz")).toBeNull();
  });
});

describe("buildTopics: a chapter's topics", () => {
  const row = (sid: string | null, name: string | null, order: number | null, count: number, qid: string, rn: number): TopicPageRow => ({
    subtopic_id: sid,
    subtopic_name: name,
    subtopic_order: order,
    topic_count: count,
    question_id: qid,
    rn,
  });

  it("follows the teaching order, and keeps each topic's questions in their order", () => {
    const topics = buildTopics([
      row("t2", "Second", 2, 3, "q21", 1),
      row("t1", "First", 1, 2, "q12", 2),
      row("t1", "First", 1, 2, "q11", 1),
    ]);
    expect(topics.map((t) => t.name)).toEqual(["First", "Second"]);
    expect(topics[0].questionIds).toEqual(["q11", "q12"]);
    expect(topics[0].count).toBe(2);
  });

  it("puts topics with no teaching order after the taught ones, biggest first", () => {
    const topics = buildTopics([
      row("small", "Small", null, 3, "a", 1),
      row("taught", "Taught", 1, 1, "b", 1),
      row("big", "Big", null, 40, "c", 1),
    ]);
    expect(topics.map((t) => t.name)).toEqual(["Taught", "Big", "Small"]);
    expect(topics.map((t) => t.taught)).toEqual([true, false, false]);
  });

  it("orders a chapter with no teaching order biggest first, ties by name", () => {
    const topics = buildTopics([row("b", "Beta", null, 5, "x", 1), row("a", "Alpha", null, 5, "y", 1), row("c", "Gamma", null, 9, "z", 1)]);
    expect(topics.map((t) => t.name)).toEqual(["Gamma", "Alpha", "Beta"]);
  });

  it("puts the questions with no topic last, as Other questions", () => {
    const topics = buildTopics([row(null, null, null, 99, "n", 1), row("t", "Topic", null, 2, "t1", 1)]);
    expect(topics.map((t) => t.name)).toEqual(["Topic", OTHER_QUESTIONS_LABEL]);
    expect(topics[1].subtopicId).toBeNull();
  });

  it("shows 10 in the first topic and 5 in each other, never more than it has", () => {
    expect(TOPIC_FIRST_SHOWN).toBe(10);
    expect(TOPIC_OTHERS_SHOWN).toBe(5);
    const ids = Array.from({ length: 14 }, (_, i) => `q${i}`);
    const topic = { subtopicId: "t", name: "T", count: 90, questionIds: ids, taught: true };
    expect(shownInTopic(topic, 0)).toHaveLength(10);
    expect(shownInTopic(topic, 3)).toHaveLength(5);
    expect(shownInTopic({ ...topic, questionIds: ["a", "b"], count: 2 }, 0)).toEqual(["a", "b"]);
  });
});

describe("lastChapter: the chapter to come back to, per exam, on this device", () => {
  const at = Date.UTC(2026, 11, 4);

  it("round-trips a chapter per exam", () => {
    const map = rememberLastChapter({}, { examSlug: "nda", href: "/questions/nda/mathematics/probability", title: "Probability" }, at);
    expect(parseLastChapters(serializeLastChapters(map))).toEqual(map);
    expect(LAST_PYQ_CHAPTER_KEY).toBe("qb_last_pyq_chapter");
  });

  it("replaces an exam's chapter and keeps the other exams'", () => {
    let map = rememberLastChapter({}, { examSlug: "nda", href: "/questions/nda/m/a", title: "A" }, at);
    map = rememberLastChapter(map, { examSlug: "cds", href: "/questions/cds/m/b", title: "B" }, at + 1);
    map = rememberLastChapter(map, { examSlug: "nda", href: "/questions/nda/m/c", title: "C" }, at + 2);
    expect(map.nda.href).toBe("/questions/nda/m/c");
    expect(map.cds.href).toBe("/questions/cds/m/b");
  });

  it("forgets the oldest exam past the limit", () => {
    let map = {};
    for (let i = 0; i <= MAX_REMEMBERED_EXAMS; i++) {
      map = rememberLastChapter(map, { examSlug: `e${i}`, href: `/questions/e${i}/s/c`, title: "C" }, at + i);
    }
    expect(Object.keys(map)).toHaveLength(MAX_REMEMBERED_EXAMS);
    expect(map).not.toHaveProperty("e0");
  });

  it("refuses a chapter address outside its own exam's pages", () => {
    expect(rememberLastChapter({}, { examSlug: "nda", href: "https://evil.example/x", title: "X" }, at)).toEqual({});
    expect(rememberLastChapter({}, { examSlug: "nda", href: "/questions/cds/m/a", title: "X" }, at)).toEqual({});
  });

  it("reads anything broken or foreign as nothing remembered", () => {
    expect(parseLastChapters(null)).toEqual({});
    expect(parseLastChapters("not json")).toEqual({});
    expect(parseLastChapters("[1,2]")).toEqual({});
    expect(parseLastChapters(JSON.stringify({ nda: { href: "//evil.example", title: "x", at: 1 } }))).toEqual({});
    expect(parseLastChapters(JSON.stringify({ nda: { href: "/questions/nda/m/a", title: 5, at: 1 } }))).toEqual({});
  });
});

describe("pyqsTabHref: where the PYQs tab goes", () => {
  const stored = { nda: { href: "/questions/nda/mathematics/probability", title: "Probability", at: 1 } };

  it("opens the last chapter of the student's exam", () => {
    expect(pyqsTabHref({ examSlug: "nda", stored, fallback: "/browse" })).toBe("/questions/nda/mathematics/probability");
  });

  it("opens the exam page when this exam has no remembered chapter", () => {
    expect(pyqsTabHref({ examSlug: "cds", stored, fallback: "/browse" })).toBe("/questions/cds");
  });

  it("opens the exam picker when no exam is chosen", () => {
    expect(pyqsTabHref({ examSlug: null, stored, fallback: "/browse" })).toBe("/browse");
  });
});

describe("toExamChapterInputs: each chapter's link", () => {
  const row = (chapterSlug: string, questionCount: number) => ({
    examSlug: "nda",
    subjectSlug: "mathematics",
    subjectName: "Mathematics",
    chapterSlug,
    chapterName: chapterSlug,
    chapterId: `id-${chapterSlug}`,
    questionCount,
  });

  it("links a chapter with a page to it, and a smaller one to the question tool", () => {
    const [big, small] = toExamChapterInputs([row("probability", 176), row("binary-numbers", 14)], 15);
    expect(big).toEqual({
      chapterId: "id-probability",
      name: "probability",
      subjectName: "Mathematics",
      count: 176,
      href: "/questions/nda/mathematics/probability",
    });
    expect(small.href).toBe("/go/chapter/nda/mathematics/binary-numbers");
  });

  it("leaves out a chapter with no questions", () => {
    expect(toExamChapterInputs([row("empty", 0)], 15)).toEqual([]);
  });
});

describe("pyqsTabFromNav: the superadmin's PYQs tab after load", () => {
  const stored = { nda: { href: "/questions/nda/mathematics/probability", title: "Probability", at: 1 } };
  const su = { stored, isSuperadmin: true };

  it("swaps the exam page for the chapter the superadmin was last on", () => {
    expect(pyqsTabFromNav({ ...su, bankHref: "/questions/nda", browseHref: "/browse?examId=n", examSlug: "nda" })).toBe("/questions/nda/mathematics/probability");
  });

  it("leaves any other tab address alone: an intl exam, an exam with no chapter remembered", () => {
    expect(pyqsTabFromNav({ ...su, bankHref: "/browse?examId=x", browseHref: "/browse?examId=x", examSlug: "nda" })).toBe("/browse?examId=x");
    expect(pyqsTabFromNav({ ...su, bankHref: "/questions/cds", browseHref: "/browse?examId=c", examSlug: "cds" })).toBe("/questions/cds");
  });
});

describe("pyqsTabFromNav: no saved exam, so the page's own exam (owner, 2026-12-29)", () => {
  const examIds = { afcat: "a", nda: "n", "mht-cet": "m", imat: "i", cds: null };
  const anon = { bankHref: "/browse", examSlug: null, stored: {}, arm: "new" as const, browseHref: "/browse", examIds };
  const tab = (path: string | null, more = {}) => pyqsTabFromNav({ ...anon, path, ...more });

  it("opens the exam the page is about", () => {
    expect(tab("/notes/afcat/ratio-and-proportion")).toBe("/questions/afcat");
    expect(tab("/notes/mht-cet-maths/lines")).toBe("/questions/mht-cet");
    expect(tab("/nda")).toBe("/questions/nda");
  });

  it("opens the chapter last read in that exam, as the tab does for a saved exam", () => {
    const stored = { nda: { href: "/questions/nda/mathematics/probability", title: "Probability", at: 1 } };
    expect(tab("/notes/nda-maths/lines", { stored })).toBe("/questions/nda/mathematics/probability");
    expect(tab("/notes/afcat/ratio-and-proportion", { stored })).toBe("/questions/afcat");
  });

  it("never links a page to itself: a chapter goes up to its exam, the exam page to the picker", () => {
    const stored = { nda: { href: "/questions/nda/mathematics/probability", title: "Probability", at: 1 } };
    expect(tab("/questions/nda/mathematics/probability", { stored })).toBe("/questions/nda");
    expect(tab("/questions/nda", { stored })).toBe("/questions");
    expect(tab("/questions/nda/")).toBe("/questions");
  });

  it("keeps the picker where the page names no exam, or one with no PYQs page here", () => {
    expect(tab("/")).toBe("/questions");
    expect(tab("/pricing")).toBe("/questions");
    expect(tab("/notes/imat/biology")).toBe("/questions");
    expect(tab("/notes/cds-maths")).toBe("/questions");
    expect(tab(null)).toBe("/questions");
  });

  it("a saved exam wins, and staff and the old tab keep the bank", () => {
    expect(tab("/notes/afcat/percentage", { examSlug: "nda", bankHref: "/questions/nda" })).toBe("/questions/nda");
    expect(tab("/notes/afcat/percentage", { isStaff: true })).toBe("/browse");
    expect(tab("/notes/afcat/percentage", { arm: "old" })).toBe("/browse");
  });
});
