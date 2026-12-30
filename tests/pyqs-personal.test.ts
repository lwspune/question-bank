/**
 * The personal PYQs pages, pure rules (2026-12-04, owner: "thats the most
 * viewed tab. it needs personalisation. we have 50+ exams. students will be
 * lost").
 *
 *  - forYou: the exam page's four cards (Continue, mistakes waiting, Start
 *    next, weak spot) and each chapter row's chip.
 *  - examPicker: the short "Which exam are you preparing for?" list for a
 *    student with no exam, and the Exams menu with the student's exams first.
 *  - chapterMarks: a chapter page's own answers: the mark on each card, each
 *    topic's done count, the topic to open, "Show more" skipping what is done.
 *  - yearChoices: the chapter page's year buttons.
 */
import { describe, it, expect } from "vitest";
import type { ChapterWeight } from "@/lib/me/startNext";
import {
  buildForYou,
  chapterChip,
  WEAK_MIN_GRADED,
  type ChapterProgress,
  type ForYouChapter,
} from "@/lib/pyqs/forYou";
import { examMenu, mineFirstItems, pickerChoices, PICKER_SIZE, type PickCount, type PickerExam } from "@/lib/pyqs/examPicker";
import { pyqsSideNav, STAGE_GOAL_ORDER } from "@/lib/pyqs/pyqsNav";
import { EXAM_GOALS } from "@/lib/exam/examGoals";
import { EXAM_REGISTRY, getExamBySlug, TIER_LABELS } from "@/lib/exam/examContext";
import { examIndexCards, searchExams, startWith } from "@/lib/pyqs/examIndex";
import { cardMark, firstUndone, resumeTopic, skipDone, topicDone, type MyAnswer } from "@/lib/pyqs/chapterMarks";
import { yearChoices, yearsBetween } from "@/lib/pyqs/yearChoices";

const w = (chapterId: string, marksPerPaper: number, qPerPaper = marksPerPaper / 2): ChapterWeight => ({
  chapterId,
  chapter: chapterId,
  subject: "Maths",
  exam: "NDA",
  paperCode: "I",
  papers: 10,
  qPerPaper,
  marksPerPaper,
  paperMarks: 300,
});

const ch = (chapterId: string, count: number, weight: ChapterWeight | null = null): ForYouChapter => ({
  chapterId,
  name: `Chapter ${chapterId}`,
  subjectName: "Maths",
  href: `/questions/nda/mathematics/${chapterId}`,
  count,
  weight,
});

const prog = (chapterId: string, answered: number, graded: number, right: number, lastAt: string): ChapterProgress => ({
  chapterId,
  answered,
  graded,
  right,
  lastAt,
});

describe("forYou: Continue", () => {
  const chapters = [ch("prob", 120, w("prob", 22)), ch("trig", 80, w("trig", 8)), ch("mat", 60, w("mat", 14))];

  it("is the chapter answered most recently, from answers on any device", () => {
    const fy = buildForYou({
      chapters,
      progress: [prog("trig", 5, 5, 3, "2026-12-01T10:00:00Z"), prog("prob", 34, 30, 21, "2026-12-03T10:00:00Z")],
      chapterDue: null,
      local: null,
    });
    expect(fy.continueAt?.chapter.chapterId).toBe("prob");
    expect(fy.continueAt?.answered).toBe(34);
  });

  it("takes this device's chapter when it is newer", () => {
    const fy = buildForYou({
      chapters,
      progress: [prog("prob", 34, 30, 21, "2026-12-03T10:00:00Z")],
      chapterDue: null,
      local: { href: "/questions/nda/mathematics/mat", at: Date.parse("2026-12-04T09:00:00Z") },
    });
    expect(fy.continueAt?.chapter.chapterId).toBe("mat");
    expect(fy.continueAt?.answered).toBe(0);
  });

  it("ignores a remembered page that is not one of the exam's chapters", () => {
    const fy = buildForYou({
      chapters,
      progress: [],
      chapterDue: null,
      local: { href: "/browse?chapter=x", at: Date.now() },
    });
    expect(fy.continueAt).toBeNull();
  });

  it("signed out: this device only", () => {
    const fy = buildForYou({
      chapters,
      progress: [],
      chapterDue: null,
      local: { href: "/questions/nda/mathematics/trig", at: 1 },
    });
    expect(fy.continueAt?.chapter.chapterId).toBe("trig");
  });
});

describe("forYou: mistakes waiting", () => {
  const chapters = [ch("prob", 120), ch("trig", 80)];

  it("adds up the exam's chapters only", () => {
    const fy = buildForYou({ chapters, progress: [], chapterDue: { prob: 3, trig: 2, otherExam: 9 }, local: null });
    expect(fy.mistakes).toMatchObject({ count: 5, chapters: 2 });
  });

  it("opens the chapter with the most waiting", () => {
    const fy = buildForYou({ chapters, progress: [], chapterDue: { prob: 1, trig: 4 }, local: null });
    expect(fy.mistakes?.top.chapterId).toBe("trig");
  });

  it("is nothing with none waiting, or before the pulse arrives", () => {
    expect(buildForYou({ chapters, progress: [], chapterDue: { otherExam: 4 }, local: null }).mistakes).toBeNull();
    expect(buildForYou({ chapters, progress: [], chapterDue: null, local: null }).mistakes).toBeNull();
  });
});

describe("forYou: Start next", () => {
  it("is the not-started chapter worth the most marks a paper", () => {
    const chapters = [ch("prob", 120, w("prob", 22)), ch("mat", 60, w("mat", 14)), ch("trig", 80, w("trig", 8))];
    const fy = buildForYou({ chapters, progress: [prog("prob", 3, 3, 3, "2026-12-01T00:00:00Z")], chapterDue: null, local: null });
    expect(fy.startNext?.chapterId).toBe("mat");
  });

  it("is nothing when the exam has no past-paper weights", () => {
    const fy = buildForYou({ chapters: [ch("a", 50), ch("b", 40)], progress: [], chapterDue: null, local: null });
    expect(fy.startNext).toBeNull();
  });

  it("skips a chapter asked less than once a paper", () => {
    const fy = buildForYou({ chapters: [ch("rare", 10, w("rare", 1, 0.4))], progress: [], chapterDue: null, local: null });
    expect(fy.startNext).toBeNull();
  });
});

describe("forYou: weak spot", () => {
  const chapters = [ch("prob", 120, w("prob", 22)), ch("trig", 80, w("trig", 8)), ch("mat", 60, w("mat", 14))];

  it("needs enough GRADED answers: a reveal is not a miss", () => {
    // 30 answered but only 5 with a pick: not enough to call it weak.
    const fy = buildForYou({ chapters, progress: [prog("trig", 30, 5, 1, "2026-12-01T00:00:00Z")], chapterDue: null, local: null });
    expect(fy.weakSpot).toBeNull();
    expect(WEAK_MIN_GRADED).toBe(10);
  });

  it("is the chapter losing the most marks a paper, right / graded under 60%", () => {
    const fy = buildForYou({
      chapters,
      progress: [
        prog("trig", 22, 22, 9, "2026-12-01T00:00:00Z"), // 41%, 8 marks: loses ~4.7
        prog("mat", 20, 20, 10, "2026-11-30T00:00:00Z"), // 50%, 14 marks: loses 7
        prog("prob", 12, 12, 11, "2026-12-03T00:00:00Z"), // 92%: not weak, and the Continue
      ],
      chapterDue: null,
      local: null,
    });
    expect(fy.weakSpot?.chapter.chapterId).toBe("mat");
    expect(fy.weakSpot).toMatchObject({ graded: 20, right: 10 });
  });

  it("is never the Continue chapter", () => {
    const fy = buildForYou({ chapters, progress: [prog("trig", 22, 22, 9, "2026-12-03T00:00:00Z")], chapterDue: null, local: null });
    expect(fy.continueAt?.chapter.chapterId).toBe("trig");
    expect(fy.weakSpot).toBeNull();
  });

  it("without weights, goes by the lowest share right", () => {
    const fy = buildForYou({
      chapters: [ch("a", 50), ch("b", 40), ch("c", 30)],
      progress: [
        prog("c", 1, 1, 1, "2026-12-03T00:00:00Z"),
        prog("a", 15, 15, 8, "2026-12-01T00:00:00Z"),
        prog("b", 15, 15, 3, "2026-12-01T00:00:00Z"),
      ],
      chapterDue: null,
      local: null,
    });
    expect(fy.weakSpot?.chapter.chapterId).toBe("b");
  });
});

describe("chapterChip", () => {
  it("says Not started before any answer", () => {
    expect(chapterChip(undefined, 120)).toEqual({ label: "Not started", tone: "none" });
  });

  it("shows done and % right over graded answers only", () => {
    expect(chapterChip(prog("x", 34, 30, 21, ""), 120)).toEqual({ label: "34/120 · 70% right", tone: "progress" });
  });

  it("shows done alone when nothing was graded (written or numeric chapters)", () => {
    expect(chapterChip(prog("x", 34, 0, 0, ""), 120)).toEqual({ label: "34/120 done", tone: "progress" });
  });

  it("marks a weak chapter", () => {
    expect(chapterChip(prog("x", 22, 22, 9, ""), 80)).toEqual({ label: "22/80 · 41% right", tone: "weak" });
  });

  it("marks a finished chapter, never more done than there are", () => {
    expect(chapterChip(prog("x", 60, 58, 51, ""), 58)).toEqual({ label: "58/58 · 88% right", tone: "done" });
  });
});

describe("examPicker", () => {
  const exams: PickerExam[] = [
    { slug: "nda", tier: "senior" },
    { slug: "jee-mains", tier: "senior" },
    { slug: "neet", tier: "senior" },
    { slug: "mht-cet", tier: "senior" },
    { slug: "cbse-12", tier: "senior" },
    { slug: "mh-hsc-12", tier: "senior" },
    { slug: "clat", tier: "senior" },
    { slug: "cbse-10", tier: "school" },
    { slug: "spi", tier: "school" },
    { slug: "cds", tier: "graduate" },
    { slug: "ssc-cgl", tier: "graduate" },
  ];
  const counts: PickCount[] = [
    { examSlug: "jee-mains", stage: "class-12", students: 90 },
    { examSlug: "mht-cet", stage: "class-12", students: 70 },
    { examSlug: "nda", stage: "class-12", students: 40 },
    { examSlug: "nda", stage: "college", students: 300 },
    { examSlug: "cbse-12", stage: "class-12", students: 30 },
    { examSlug: "cds", stage: "college", students: 120 },
    { examSlug: "ssc-cgl", stage: null, students: 80 },
    { examSlug: "cbse-10", stage: "class-9-10", students: 50 },
    { examSlug: "gone-exam", stage: "class-12", students: 999 },
  ];

  it("with a stage: that stage's exams, by how many students at that stage chose them", () => {
    const p = pickerChoices({ stage: "class-12", counts, exams });
    expect(p.tabs).toHaveLength(1);
    expect(p.tabs[0].tier).toBe("senior");
    expect(p.tabs[0].slugs).toEqual(["jee-mains", "mht-cet", "nda", "cbse-12", "neet", "mh-hsc-12"]);
    expect(p.tabs[0].slugs).toHaveLength(PICKER_SIZE);
  });

  it("never offers an exam that is not live", () => {
    const p = pickerChoices({ stage: "class-12", counts, exams });
    expect(p.tabs[0].slugs).not.toContain("gone-exam");
  });

  it("without a stage: three tabs, each by every student's choices", () => {
    const p = pickerChoices({ stage: null, counts, exams });
    expect(p.tabs.map((t) => t.tier)).toEqual(["school", "senior", "graduate"]);
    expect(p.tabs[1].slugs.slice(0, 3)).toEqual(["nda", "jee-mains", "mht-cet"]);
    expect(p.tabs[2].slugs).toEqual(["cds", "ssc-cgl"]);
    expect(p.tabs[0].slugs).toEqual(["cbse-10", "spi"]);
  });

  it("opens on the tab most students chose, not always the first", () => {
    expect(pickerChoices({ stage: null, counts, exams }).openTier).toBe("senior");
    expect(pickerChoices({ stage: null, counts: [], exams }).openTier).toBe("school");
    expect(pickerChoices({ stage: "college", counts, exams }).openTier).toBe("graduate");
  });

  it("the Exams menu lists the student's exams first, in their order", () => {
    const items = [
      { href: "/questions", label: "All exams" },
      { href: "/questions/nda", label: "NDA", slug: "nda" },
      { href: "/questions/mht-cet", label: "MHT-CET", slug: "mht-cet" },
      { href: "/questions/cds", label: "CDS", slug: "cds" },
    ];
    const m = examMenu(items, ["cds", "nda"]);
    expect(m.mine.map((i) => i.label)).toEqual(["CDS", "NDA"]);
    expect(m.rest.map((i) => i.label)).toEqual(["All exams", "MHT-CET"]);
    expect(examMenu(items, []).mine).toEqual([]);
  });
});

describe("chapterMarks", () => {
  const ans = (questionId: string, subtopicId: string | null, isRight: boolean | null, chose: string | null): MyAnswer => ({
    questionId,
    subtopicId,
    isRight,
    chose,
  });

  it("marks a card right, wrong with the option chosen, or seen", () => {
    expect(cardMark(ans("q", "t", true, "C"))).toEqual({ kind: "right", chose: "C" });
    expect(cardMark(ans("q", "t", false, "B"))).toEqual({ kind: "wrong", chose: "B" });
    expect(cardMark(ans("q", "t", null, null))).toEqual({ kind: "seen", chose: null });
    expect(cardMark(undefined)).toBeNull();
  });

  it("counts each topic's done questions, the no-topic group included", () => {
    const done = topicDone([ans("a", "t1", true, "A"), ans("b", "t1", null, null), ans("c", null, false, "D")]);
    expect(done.get("t1")).toBe(2);
    expect(done.get(null)).toBe(1);
  });

  describe("Continue (2026-12-30): the topic they were last on", () => {
    const three = [
      { subtopicId: "a", count: 3 },
      { subtopicId: "b", count: 2 },
      { subtopicId: "c", count: 2 },
    ];
    let n = 0;
    const at = (subtopicId: string | null, day: number): MyAnswer => ({
      questionId: `r${n++}`,
      subtopicId,
      isRight: null,
      chose: null,
      lastAt: `2026-12-0${day}T10:00:00Z`,
    });

    it("is the last answered topic, not the first with questions left", () => {
      expect(resumeTopic(three, [at("a", 1), at("b", 3), at("a", 2)])).toEqual({ index: 1, left: 1 });
    });
    it("moves on to the next topic with questions left when that one is done", () => {
      expect(resumeTopic(three, [at("a", 1), at("b", 2), at("b", 3)])).toEqual({ index: 2, left: 2 });
    });
    it("comes back to an earlier topic when nothing after it is left", () => {
      expect(resumeTopic(three, [at("a", 1), at("c", 2), at("c", 3), at("b", 1), at("b", 1)])).toEqual({ index: 0, left: 2 });
    });
    it("is null with no answers, and when every question is done", () => {
      expect(resumeTopic(three, [])).toBeNull();
      expect(resumeTopic([{ subtopicId: "a", count: 1 }], [at("a", 1)])).toBeNull();
    });
    it("reads the questions with no topic as a topic, and ignores one no longer on the page", () => {
      expect(resumeTopic([...three, { subtopicId: null, count: 4 }], [at(null, 4), at("a", 1)])).toEqual({ index: 3, left: 3 });
      expect(resumeTopic(three, [at("gone", 5), at("b", 2)])).toEqual({ index: 1, left: 1 });
    });
    it("compares times, not text: the database may write an offset", () => {
      const early = { ...at("b", 1), lastAt: "2026-12-03T10:00:00+05:30" };
      const late = { ...at("a", 1), lastAt: "2026-12-03T06:00:00+00:00" };
      expect(resumeTopic(three, [early, late])?.index).toBe(0);
    });
    it("lands on the first question not done", () => {
      expect(firstUndone([{ id: "x" }, { id: "y" }], new Set(["x"]))).toBe(1);
      expect(firstUndone([{ id: "x" }], new Set(["x"]))).toBe(-1);
    });
  });

  it("Show more skips what is done", () => {
    expect(skipDone(["a", "b", "c"], new Set(["b"]))).toEqual(["a", "c"]);
  });
});

describe("yearChoices", () => {
  it("All · Last 5 · Last 3, then every year behind More, newest first (owner, 2026-12-06)", () => {
    const years = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
    const { ranges, more } = yearChoices(years);
    expect(ranges).toEqual([
      { key: "all", label: "All years", from: null, to: null },
      { key: "last5", label: "Last 5 years", from: 2022, to: null },
      { key: "last3", label: "Last 3 years", from: 2024, to: null },
    ]);
    expect(more.map((c) => c.label)).toEqual([
      "2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015",
    ]);
    expect(more[0]).toEqual({ key: "y2026", label: "2026", from: 2026, to: 2026 });
    expect(more.at(-1)).toEqual({ key: "y2015", label: "2015", from: 2015, to: 2015 });
  });

  it("drops a range that would be the same as All; every year is still under More", () => {
    const three = yearChoices([2026, 2024, 2025, 2025]);
    expect(three.ranges.map((c) => c.key)).toEqual(["all"]);
    expect(three.more.map((c) => c.key)).toEqual(["y2026", "y2025", "y2024"]);
    expect(yearChoices([2022, 2023, 2024, 2025]).ranges.map((c) => c.key)).toEqual(["all", "last3"]);
  });

  it("a chapter's years run from its first to its latest", () => {
    expect(yearsBetween(2022, 2026)).toEqual([2022, 2023, 2024, 2025, 2026]);
    expect(yearsBetween(null, 2026)).toEqual([]);
    expect(yearsBetween(2026, 2020)).toEqual([]);
  });

  it("offers nothing with one year or none", () => {
    expect(yearChoices([2026])).toEqual({ ranges: [], more: [] });
    expect(yearChoices([])).toEqual({ ranges: [], more: [] });
  });
});

describe("the PYQs Exams menu", () => {
  const items = [
    { href: "/questions", label: "All exams" },
    { href: "/questions/nda", label: "NDA", slug: "nda" },
    { href: "/questions/mht-cet", label: "MHT-CET", slug: "mht-cet" },
    { href: "/questions/cds", label: "CDS", slug: "cds" },
  ];

  it("with no exams of the student's own, the menu is exactly as it was", () => {
    expect(mineFirstItems(items, [])).toEqual(items);
    expect(mineFirstItems(items, ["upsc-cse"])).toEqual(items);
  });

  it("puts the student's exams under 'Your exams', the rest under 'Other exams', All exams on top", () => {
    const out = mineFirstItems(items, ["cds", "nda"]);
    expect(out.map((i) => [i.label, i.group?.label ?? null])).toEqual([
      ["All exams", null],
      ["CDS", "Your exams"],
      ["NDA", "Your exams"],
      ["MHT-CET", "Other exams"],
    ]);
  });

  it("lists every exam with chapters in registry order, the international ones only on an international exam", () => {
    const nav = pyqsSideNav(["cds", "nda", "imat", "no-such-exam"], "nda");
    expect(nav[0]).toEqual({ href: "/questions", label: "All exams" });
    expect(nav.slice(1).map((i) => i.slug)).toEqual(["nda", "cds"]);
    expect(nav[1].href).toBe("/questions/nda");
    const intl = pyqsSideNav(["cds", "nda", "imat"], "imat");
    expect(intl.slice(1).map((i) => i.slug)).toEqual(["imat"]);
  });

  // Owner, 2026-12-05: ~60 exams in one flat list; group them by stage in
  // sections that fold, using the registry tier every exam must declare.
  it("puts each exam in one stage section, school first, then Class 11-12, then graduation", () => {
    const withChapters = EXAM_REGISTRY.map((e) => e.slug as string);
    const nav = pyqsSideNav(withChapters, "nda").slice(1);
    // The /questions picker's stage labels, so the two cannot drift apart.
    const order = [TIER_LABELS.school, TIER_LABELS.senior, TIER_LABELS.graduate];
    const seen = nav.map((i) => i.group?.label);
    expect(seen.every((l) => l !== undefined && order.includes(l))).toBe(true);
    // Sections appear in order and each once (one run per section).
    const runs = seen.filter((l, k) => l !== seen[k - 1]);
    expect(runs).toEqual(order);
    // Every www exam exactly once, under its own tier's section.
    const www = EXAM_REGISTRY.filter((e) => e.site !== "intl");
    expect(nav.map((i) => i.slug).sort()).toEqual(www.map((e) => e.slug as string).sort());
    for (const i of nav) {
      const tier = getExamBySlug(i.slug)!.tier;
      expect(i.group?.label).toBe(order[["school", "senior", "graduate"].indexOf(tier)]);
      expect(i.group?.collapsible).toBe(true);
    }
  });

  // Owner, 2026-12-06 (second): inside each stage, small headings by what the
  // exam is for (its registry goal), in a fixed order per stage.
  it("puts the stage's exams under goal headings, in the stage's own order", () => {
    const nav = pyqsSideNav(EXAM_REGISTRY.map((e) => e.slug as string), "nda").slice(1);
    const headingsOf = (label: string) =>
      nav.filter((i) => i.group?.label === label).map((i) => i.heading?.label).filter((l, k, a) => l !== a[k - 1]);
    expect(headingsOf(TIER_LABELS.school)).toEqual(["School boards", "Defence schools", "Scholarships & olympiads"]);
    // Owner, 2026-12-14: boards first (most Class 11-12 students pick a board),
    // and the old "Engineering & medical" split by what each exam leads to.
    expect(headingsOf(TIER_LABELS.senior)).toEqual([
      "School boards",
      "Engineering",
      "Medical",
      "Science, maths & design",
      "Defence",
      "University, law & management",
    ]);
    expect(headingsOf(TIER_LABELS.graduate)).toEqual(["Government jobs", "Defence", "Teaching", "Engineering"]);
    // Every exam in a stage carries a heading; each heading is one unbroken run.
    expect(nav.every((i) => i.heading)).toBe(true);
  });

  // Owner, 2026-12-14: each heading carries an icon, the one /browse and the
  // homepage cards show for that goal; the menu draws it from heading.goal.
  it("tells each heading which goal's icon to draw", () => {
    const nav = pyqsSideNav(EXAM_REGISTRY.map((e) => e.slug as string), "nda").slice(1);
    expect(nav.every((i) => i.heading?.goal)).toBe(true);
    const goalOf = (slug: string) => nav.find((i) => i.slug === slug)?.heading?.goal;
    expect(goalOf("mh-hsc-12")).toBe("boards");
    expect(goalOf("jee-mains")).toBe("science");
    expect(goalOf("neet")).toBe("medical");
    expect(goalOf("iiser-iat")).toBe("research");
    expect(goalOf("nda")).toBe("defence");
    expect(goalOf("gate-cs")).toBe("engineering");
    // The shared heading takes its first goal's icon, the same for all its exams.
    for (const slug of ["cuet-ug", "clat", "ipmat-indore"]) expect(goalOf(slug), slug).toBe("university");
  });

  it("orders each stage's headings over every goal, so a new goal cannot drop out of the menu", () => {
    for (const tier of ["school", "senior", "graduate"] as const) {
      expect([...STAGE_GOAL_ORDER[tier]].sort()).toEqual([...EXAM_GOALS].sort());
    }
  });

  it("lists a heading's exams most-chosen first, as /browse does", () => {
    const nav = pyqsSideNav(["cds", "nda", "jee-mains", "mht-cet", "upsc-cse", "ssc-cgl", "ssc-chsl", "rpsc-ras"], "nda").slice(1);
    expect(nav.map((i) => i.slug)).toEqual(["mht-cet", "jee-mains", "nda", "ssc-cgl", "ssc-chsl", "upsc-cse", "rpsc-ras", "cds"]);
  });

  it("a board with one class in a stage keeps its board's place: UP Board and ISC before Karnataka", () => {
    const nav = pyqsSideNav(["karnataka-12", "up-board-12", "isc-12", "cbse-12", "cbse-11"]).slice(1);
    expect(nav.map((i) => i.slug)).toEqual(["cbse-11", "cbse-12", "up-board-12", "isc-12", "karnataka-12"]);
  });

  // Owner, 2026-12-14: a student reads JEE Advanced as JEE Mains' second step,
  // so it sits right under Mains whatever its own demand.
  it("puts JEE Advanced right after JEE Mains", () => {
    const nav = pyqsSideNav(["kcet", "jee-advanced", "ap-eapcet-engineering", "jee-mains", "mht-cet"]).slice(1);
    expect(nav.map((i) => i.slug)).toEqual(["mht-cet", "jee-mains", "jee-advanced", "ap-eapcet-engineering", "kcet"]);
  });

  it("files NEET, the science institutes and CUET UG under their own headings", () => {
    const nav = pyqsSideNav(["neet", "iiser-iat", "uceed", "cuet-ug", "clat", "ipmat-indore", "jee-mains"], "nda").slice(1);
    const headingOf = (slug: string) => nav.find((i) => i.slug === slug)?.heading;
    expect(headingOf("jee-mains")?.label).toBe("Engineering");
    expect(headingOf("neet")?.label).toBe("Medical");
    expect(headingOf("iiser-iat")?.label).toBe("Science, maths & design");
    expect(headingOf("uceed")?.label).toBe("Science, maths & design");
    // University, law and management share ONE heading in Class 11-12: one key, one run.
    for (const slug of ["cuet-ug", "clat", "ipmat-indore"]) {
      expect(headingOf(slug)?.label, slug).toBe("University, law & management");
      expect(headingOf(slug)?.key, slug).toBe(headingOf("cuet-ug")?.key);
    }
  });

  it("puts Homi Bhabha under Scholarships & olympiads and UGC NET under Teaching (owner, 2026-12-06)", () => {
    const nav = pyqsSideNav(["homi-bhabha-9", "ugc-net", "ctet-paper-1"], "nda").slice(1);
    expect(nav.find((i) => i.slug === "homi-bhabha-9")?.heading?.label).toBe("Scholarships & olympiads");
    expect(nav.find((i) => i.slug === "ugc-net")?.heading?.label).toBe("Teaching");
  });

  // Owner, 2026-12-06: families fold inside their stage (MPSC's nine exams one row).
  it("tags a family's exams and lists them together, under one heading", () => {
    const withChapters = EXAM_REGISTRY.map((e) => e.slug as string);
    const nav = pyqsSideNav(withChapters, "nda").slice(1);
    const grad = nav.filter((i) => i.group?.label === TIER_LABELS.graduate);
    const mpsc = grad.filter((i) => i.family?.key === "MPSC");
    expect(mpsc.length).toBeGreaterThanOrEqual(2);
    expect(mpsc.every((i) => i.family?.label === "MPSC" && i.heading?.label === "Government jobs")).toBe(true);
    // One unbroken run: no other exam between two MPSC exams.
    const at = grad.map((i, k) => (i.family?.key === "MPSC" ? k : -1)).filter((k) => k >= 0);
    expect(at.at(-1)! - at[0]).toBe(at.length - 1);
    // An exam in no family carries none.
    expect(grad.find((i) => i.slug === "cds")?.family).toBeUndefined();
  });

  it("a family is grouped within a stage only: CBSE Class 10 is alone in Class 4-10", () => {
    const nav = pyqsSideNav(["cbse-10", "cbse-11", "cbse-12"], "nda").slice(1);
    expect(nav.find((i) => i.slug === "cbse-10")?.family).toBeUndefined();
    expect(nav.filter((i) => i.family?.label === "CBSE").map((i) => i.slug)).toEqual(["cbse-11", "cbse-12"]);
  });

  it("a family with one exam that has chapters is a plain exam", () => {
    const nav = pyqsSideNav(["ssc-cgl", "cds"], "nda").slice(1);
    expect(nav.find((i) => i.slug === "ssc-cgl")?.family).toBeUndefined();
  });

  it("leaves the international menu flat", () => {
    const intl = pyqsSideNav(["imat", "nda"], "imat");
    expect(intl.every((i) => !("group" in i) || i.group === undefined)).toBe(true);
  });

  it("with the student's exams, those go under Your exams and the rest keep their section", () => {
    const nav = pyqsSideNav(["cds", "nda", "cbse-10"], "nda");
    const out = mineFirstItems(nav, ["nda"]);
    expect(out.map((i) => [i.slug ?? null, i.group?.label ?? null])).toEqual([
      [null, null],
      ["nda", "Your exams"],
      ["cbse-10", "Class 4–10"],
      ["cds", "Graduation & after"],
    ]);
  });
});

describe("startWith: the PYQs index's line under each exam", () => {
  const chapters = [
    { chapterId: "prob", name: "Probability", href: "/questions/nda/mathematics/probability", count: 176 },
    { chapterId: "mat", name: "Matrices", href: "/questions/nda/mathematics/matrices", count: 181 },
    { chapterId: "lim", name: "Limits", href: "/questions/nda/mathematics/limits", count: 40 },
  ];

  it("the chapter worth the most marks a paper", () => {
    expect(startWith(chapters, [w("prob", 23), w("mat", 24), w("lim", 6)])).toEqual({
      name: "Matrices",
      href: "/questions/nda/mathematics/matrices",
      byMarks: true,
    });
  });

  it("ignores a weighed chapter the page does not list", () => {
    expect(startWith(chapters, [w("gone", 90), w("prob", 23)])?.name).toBe("Probability");
  });

  it("with no paper weights, the biggest chapter", () => {
    expect(startWith(chapters, [])).toEqual({ name: "Matrices", href: "/questions/nda/mathematics/matrices", byMarks: false });
  });

  it("nothing with no chapters", () => {
    expect(startWith([], [])).toBeNull();
  });
});

describe("examIndexCards: one card per exam on the PYQs index", () => {
  const row = (examSlug: string, chapterId: string, questionCount: number, practiceOnly = false) => ({
    examSlug,
    examName: examSlug.toUpperCase(),
    chapterId,
    questionCount,
    practiceOnly,
  });

  it("totals questions and chapters per exam, in the order the exams first appear", () => {
    const cards = examIndexCards([row("nda", "a", 40), row("cds", "c", 10), row("nda", "b", 2)]);
    expect(cards).toEqual([
      { slug: "nda", name: "NDA", questions: 42, chapters: 2, practiceOnly: false },
      { slug: "cds", name: "CDS", questions: 10, chapters: 1, practiceOnly: false },
    ]);
  });

  it("carries a practice-only exam's flag, so its card says questions, not PYQs", () => {
    expect(examIndexCards([row("foundation-course", "f", 5, true)])[0].practiceOnly).toBe(true);
  });
});

describe("searchExams: the picker's search box", () => {
  const exams = [
    { slug: "nda", name: "NDA" },
    { slug: "jee-mains", name: "JEE Mains" },
    { slug: "mht-cet", name: "MHT-CET" },
    { slug: "mh-hsc-12", name: "Maharashtra HSC Class 12" },
  ];

  it("matches any part of the name or slug, ignoring case, spaces and dashes", () => {
    expect(searchExams(exams, "jee").map((e) => e.slug)).toEqual(["jee-mains"]);
    expect(searchExams(exams, "mhtcet").map((e) => e.slug)).toEqual(["mht-cet"]);
    expect(searchExams(exams, "class 12").map((e) => e.slug)).toEqual(["mh-hsc-12"]);
  });

  it("puts names that start with the search first", () => {
    expect(searchExams(exams, "m").map((e) => e.slug)).toEqual(["mht-cet", "mh-hsc-12", "jee-mains"]);
  });

  it("returns nothing for an empty search", () => {
    expect(searchExams(exams, "  ")).toEqual([]);
  });
});
