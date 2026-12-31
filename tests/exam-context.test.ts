import { describe, it, expect } from "vitest";
import {
  EXAM_REGISTRY,
  getExamBySlug,
  isExamSlug,
  isPracticeOnlyExam,
  resolveBankHref,
  resolveGuidesHref,
  resolveNotesHref,
  getActiveTab,
  examHasMocks,
  DEFAULT_EXAM_SLUG,
  BOARDS,
  stdsForBoard,
  getExamForBoardStd,
  type Board,
} from "@/lib/exam/examContext";

describe("isPracticeOnlyExam", () => {
  it("is true for the Foundation Course (worksheet-only corpus)", () => {
    expect(isPracticeOnlyExam("Foundation Course")).toBe(true);
  });
  // FLIPPED 2026-08-13, deliberately. This asserted `true` while the exam held
  // only the Balbharati textbook corpus. Its board PYQs are now in — 317
  // questions across all 15 Maths chapters, every sitting 2015-2025 — so the
  // flag has to read false: it tracks whether an exam HAS past-year questions,
  // not which corpus is larger (the textbook side is still ~8x bigger and stays
  // reachable on the /browse toggle). Same reasoning as mh-ssc-10, which has
  // never been practiceOnly because Class 10 is a board year.
  it("is FALSE for Maharashtra HSC Class 12 now that its board PYQs are in", () => {
    expect(isPracticeOnlyExam("Maharashtra HSC Class 12")).toBe(false);
  });

  // Class 9 and 11 are NOT board years, so they can never acquire PYQs and stay
  // practice-only permanently — unlike Class 12 above, whose flag was always
  // going to flip once the papers were ingested.
  it("is true for the non-board years, which can never have PYQs", () => {
    expect(isPracticeOnlyExam("Maharashtra State Board Class 9")).toBe(true);
    expect(isPracticeOnlyExam("Maharashtra State Board Class 11")).toBe(true);
  });
  it("is false for PYQ exams and unknown/empty names", () => {
    expect(isPracticeOnlyExam("NDA")).toBe(false);
    expect(isPracticeOnlyExam("MHT-CET")).toBe(false);
    expect(isPracticeOnlyExam("Nonexistent")).toBe(false);
    expect(isPracticeOnlyExam(null)).toBe(false);
    expect(isPracticeOnlyExam(undefined)).toBe(false);
  });
});

describe("EXAM_REGISTRY", () => {
  it("includes NDA, MHT-CET, JEE Mains and NEET as known exams", () => {
    const slugs = EXAM_REGISTRY.map((e) => e.slug);
    expect(slugs).toContain("nda");
    expect(slugs).toContain("mht-cet");
    expect(slugs).toContain("jee-mains");
    expect(slugs).toContain("neet");
    expect(slugs).toContain("mh-hsc-12");
  });

  it("each exam has a non-empty display name and exam name", () => {
    for (const exam of EXAM_REGISTRY) {
      expect(exam.slug.length).toBeGreaterThan(0);
      expect(exam.displayName.length).toBeGreaterThan(0);
      expect(exam.examName.length).toBeGreaterThan(0);
    }
  });

  it("registers AFCAT as a graduate exam that has past-year questions (not practice-only)", () => {
    const afcat = getExamBySlug("afcat");
    expect(afcat?.examName).toBe("AFCAT");
    expect(afcat?.tier).toBe("graduate");
    expect(afcat?.practiceOnly).not.toBe(true);
    expect(afcat?.noPublicContent).not.toBe(true);
  });

  it("registers UCEED as a senior entrance with numeric rows whose figures stay out of image search", () => {
    const uceed = getExamBySlug("uceed");
    expect(uceed?.examName).toBe("UCEED");
    expect(uceed?.tier).toBe("senior");
    expect(uceed?.practiceOnly).not.toBe(true);
    expect(uceed?.noPublicContent).not.toBe(true);
    // 13 NAT rows beside 28 MCQ (2026 Part A), so /browse shows the format filter.
    expect(uceed?.mixedFormats).toBe(true);
    // Owner, 2026-11-03: IIT Bombay's figures carry third-party artworks and logos.
    expect(uceed?.noImageIndex).toBe(true);
  });

  it("registers CTET Paper I and Paper II as one CTET family under the teaching goal", () => {
    // Owner 2026-11-28/29: two exams, one picker family; graduate tier, a new
    // "teaching" goal; English first with Hindi as the second language.
    for (const [slug, examName, label] of [
      ["ctet-paper-1", "CTET Paper I", "Paper I"],
      ["ctet-paper-2", "CTET Paper II", "Paper II"],
    ] as const) {
      const e = getExamBySlug(slug);
      expect(e?.examName).toBe(examName);
      expect(e?.tier).toBe("graduate");
      expect(e?.goal).toBe("teaching");
      expect(e?.family).toBe("CTET");
      expect(e?.familyLabel).toBe(label);
      expect(e?.familyAxis).toBe("Paper");
      expect(e?.bilingual).toBe(true);
      expect(e?.secondLang).toBe("hi");
      expect(e?.practiceOnly).not.toBe(true);
      expect(e?.hasMocks).toBe(true);
      expect(e?.pastPaperSolutions).toBe(true);
    }
  });

  it("registers GATE CS as a graduate exam in the GATE family, with mocks and worked solutions", () => {
    const gate = getExamBySlug("gate-cs");
    expect(gate?.examName).toBe("GATE CS");
    expect(gate?.tier).toBe("graduate");
    expect(gate?.goal).toBe("engineering");
    // MCQ, MSQ and NAT in every paper since 2021, so /browse shows the format filter.
    expect(gate?.mixedFormats).toBe(true);
    // Owner 2026-11-23: a GATE family, Computer Science its first branch.
    expect(gate?.family).toBe("GATE");
    expect(gate?.familyLabel).toBe("Computer Science");
    expect(gate?.familyAxis).toBe("Branch");
    expect(gate?.practiceOnly).not.toBe(true);
    // PUBLIC since 2026-11-23: on the pickers, six mocks, every question solved.
    expect(gate?.noPublicContent).not.toBe(true);
    expect(gate?.hasMocks).toBe(true);
    expect(gate?.pastPaperSolutions).toBe(true);
  });

  it("registers SSC CGL as a graduate exam with mocks and worked solutions", () => {
    const ssc = getExamBySlug("ssc-cgl");
    expect(ssc?.examName).toBe("SSC CGL");
    expect(ssc?.tier).toBe("graduate");
    expect(ssc?.hasMocks).toBe(true);
    expect(ssc?.pastPaperSolutions).toBe(true);
    expect(ssc?.practiceOnly).not.toBe(true);
  });

  it("groups SSC CGL Tier I and Tier II as one picker family, Tier II its own exam with its own mocks", () => {
    const t1 = getExamBySlug("ssc-cgl");
    const t2 = getExamBySlug("ssc-cgl-tier-2");
    expect(t2?.examName).toBe("SSC CGL Tier II");
    expect(t2?.tier).toBe("graduate");
    // One "SSC" family since CHSL joined (owner, 2026-11-13): stage CGL -> Tier I / Tier II.
    expect([t1?.family, t1?.familyStage, t1?.familyLabel, t1?.familyAxis]).toEqual(["SSC", "CGL", "Tier I", "Tier"]);
    expect([t2?.family, t2?.familyStage, t2?.familyLabel, t2?.familyAxis]).toEqual(["SSC", "CGL", "Tier II", "Tier"]);
    expect(t2?.hasMocks).toBe(true);
    expect(t2?.pastPaperSolutions).toBe(true);
    expect(t2?.practiceOnly).not.toBe(true);
  });

  it("puts SSC CPO in the SSC family as its own exam (stage CPO, Paper I), with mocks", () => {
    const cpo = getExamBySlug("ssc-cpo");
    expect(cpo?.examName).toBe("SSC CPO");
    expect(cpo?.tier).toBe("graduate");
    expect(cpo?.goal).toBe("government");
    expect([cpo?.family, cpo?.familyStage, cpo?.familyLabel, cpo?.familyAxis]).toEqual(["SSC", "CPO", "Paper I", "Tier"]);
    expect(cpo?.hasMocks).toBe(true);
    expect(cpo?.pastPaperSolutions).toBe(true);
    expect(cpo?.practiceOnly).not.toBe(true);
  });

  it("puts SSC CHSL in the SSC family as its own exam (stage CHSL), with mocks", () => {
    const chsl = getExamBySlug("ssc-chsl");
    expect(chsl?.examName).toBe("SSC CHSL");
    expect(chsl?.tier).toBe("graduate");
    expect(chsl?.goal).toBe("government");
    expect([chsl?.family, chsl?.familyStage, chsl?.familyLabel, chsl?.familyAxis]).toEqual(["SSC", "CHSL", "Tier I", "Tier"]);
    expect(chsl?.hasMocks).toBe(true);
    expect(chsl?.pastPaperSolutions).toBe(true);
    expect(chsl?.practiceOnly).not.toBe(true);
  });

  it("groups Homi Bhabha Class 6 and 9 as one family split by class: school-tier science exams (goal scholarship since 2026-12-06), English only until the Marathi translations land (owner, 2026-11-19)", () => {
    for (const [slug, label] of [["homi-bhabha-6", "Class 6"], ["homi-bhabha-9", "Class 9"]] as const) {
      const e = getExamBySlug(slug);
      expect(e?.examName).toBe(`Homi Bhabha ${label}`);
      expect([e?.family, e?.familyStage, e?.familyLabel, e?.familyAxis]).toEqual(["Homi Bhabha", "Homi Bhabha", label, "Class"]);
      expect(e?.tier).toBe("school");
      expect(e?.goal).toBe("scholarship");
      // A language switch with nothing behind it is noise: bilingual comes on with the Marathi rows.
      expect(e?.bilingual).toBeFalsy();
      expect(e?.passScope).toBeUndefined(); // paid since 2026-12-16 (owner, migration 0357)
    }
  });

  it("Homi Bhabha Class 9 is public with notes and past-paper solutions; Class 6 is still hidden (owner, 2026-11-19)", () => {
    const nine = getExamBySlug("homi-bhabha-9");
    expect(nine?.noPublicContent).toBeFalsy();
    expect(nine?.notesPath).toBe("/notes/homi-bhabha-9");
    expect(nine?.pastPaperSolutions).toBe(true);
    expect(nine?.hasMocks).toBe(true);
    expect(getExamBySlug("homi-bhabha-6")?.noPublicContent).toBe(true);
  });

  it("RMS CET Class 6 and Class 9 have /notes (owner, 2026-12-08)", () => {
    expect(getExamBySlug("rms-cet-6")?.notesPath).toBe("/notes/rms-cet-6");
    expect(getExamBySlug("rms-cet-9")?.notesPath).toBe("/notes/rms-cet-9");
  });

  it("UCEED has /notes, one route per Part A area (owner, 2026-12-15)", () => {
    expect(getExamBySlug("uceed")?.notesPath).toBe("/notes/uceed");
  });

  it("groups the MH Scholarship's four classes as one family split by class: school-tier exams (owner, 2026-11-20)", () => {
    for (const cls of [4, 5, 7, 8]) {
      const e = EXAM_REGISTRY.find((x) => x.slug === `mh-scholarship-${cls}`);
      expect(e?.examName).toBe(`MH Scholarship Class ${cls}`);
      expect([e?.family, e?.familyStage, e?.familyLabel, e?.familyAxis]).toEqual(["MH Scholarship", "MH Scholarship", `Class ${cls}`, "Class"]);
      expect(e?.tier).toBe("school");
      expect(e?.passScope).toBeUndefined(); // paid since 2026-12-16 (owner, migration 0357)
      expect(e?.bilingual).toBeFalsy();
    }
  });

  it("MH Scholarship Class 4 and 7 (April 2026) are public with mocks; Class 5 and 8 stay hidden (owner, 2026-11-20: no Class 8 public)", () => {
    for (const cls of [4, 7]) {
      const e = EXAM_REGISTRY.find((x) => x.slug === `mh-scholarship-${cls}`);
      expect(e?.noPublicContent).toBeFalsy();
      expect(e?.hasMocks).toBe(true);
    }
    for (const cls of [5, 8]) {
      const e = EXAM_REGISTRY.find((x) => x.slug === `mh-scholarship-${cls}`);
      expect(e?.noPublicContent).toBe(true);
      expect(e?.hasMocks).toBe(false);
    }
  });

  it("MH Scholarship Class 4 and 7 have notes, one set per class (owner, 2026-11-21: separate notes per class, Intelligence Test + Maths)", () => {
    expect(getExamBySlug("mh-scholarship-4")?.notesPath).toBe("/notes/mh-scholarship-4");
    expect(getExamBySlug("mh-scholarship-7")?.notesPath).toBe("/notes/mh-scholarship-7");
    expect(getExamBySlug("mh-scholarship-5")?.notesPath).toBeNull();
    expect(getExamBySlug("mh-scholarship-8")?.notesPath).toBeNull();
  });

  it("groups AISSEE, RMS CET and RIMC as one family, split by class, all school-tier defence exams (owner, 2026-11-17)", () => {
    const rows: [string, string, string, string][] = [
      ["aissee-6", "AISSEE Class 6", "AISSEE", "Class 6"],
      ["aissee-9", "AISSEE Class 9", "AISSEE", "Class 9"],
      ["rms-cet-6", "RMS CET Class 6", "RMS CET", "Class 6"],
      ["rms-cet-9", "RMS CET Class 9", "RMS CET", "Class 9"],
      ["rimc", "RIMC", "RIMC", "Class 8"],
    ];
    for (const [slug, examName, stage, label] of rows) {
      const e = getExamBySlug(slug);
      expect(e?.examName).toBe(examName);
      expect([e?.family, e?.familyStage, e?.familyLabel, e?.familyAxis]).toEqual([
        "Sainik & Military Schools",
        stage,
        label,
        "Class",
      ]);
      expect(e?.tier).toBe("school");
      expect(e?.goal).toBe("defence");
      expect(e?.passScope).toBeUndefined(); // paid since 2026-12-16 (owner, migration 0357)
      expect(e?.practiceOnly).not.toBe(true);
    }
  });

  it("default exam slug is one of the registered slugs", () => {
    const slugs = EXAM_REGISTRY.map((e) => e.slug);
    expect(slugs).toContain(DEFAULT_EXAM_SLUG);
  });
});

describe("isExamSlug", () => {
  it("accepts known slugs", () => {
    expect(isExamSlug("nda")).toBe(true);
    expect(isExamSlug("mht-cet")).toBe(true);
    expect(isExamSlug("jee-mains")).toBe(true);
    expect(isExamSlug("neet")).toBe(true);
  });

  it("rejects unknown values", () => {
    expect(isExamSlug("ipmat")).toBe(false); // still on the roadmap, not yet registered
    expect(isExamSlug("")).toBe(false);
    expect(isExamSlug(null)).toBe(false);
    expect(isExamSlug(undefined)).toBe(false);
  });

  it("rejects malicious-looking inputs", () => {
    expect(isExamSlug("nda; drop table users")).toBe(false);
    expect(isExamSlug("../etc/passwd")).toBe(false);
  });
});

describe("getExamBySlug", () => {
  it("returns the registry entry for a known slug", () => {
    const exam = getExamBySlug("nda");
    expect(exam?.slug).toBe("nda");
    expect(exam?.displayName).toBe("NDA");
  });

  it("returns the registry entry for the neet slug", () => {
    const exam = getExamBySlug("neet");
    expect(exam?.slug).toBe("neet");
    expect(exam?.examName).toBe("NEET");
  });

  it("returns null for an unknown slug", () => {
    expect(getExamBySlug("ipmat")).toBeNull();
    expect(getExamBySlug("")).toBeNull();
    expect(getExamBySlug(null)).toBeNull();
  });
});

describe("resolveBankHref", () => {
  it("returns /browse with no examId when given no exam UUID", () => {
    expect(resolveBankHref(null)).toBe("/browse");
  });

  it("returns /browse?examId=<uuid> when given a UUID", () => {
    expect(resolveBankHref("abc-123")).toBe("/browse?examId=abc-123");
  });

  it("URL-encodes special characters in the UUID just in case", () => {
    // UUIDs never contain these in practice, but defence-in-depth.
    expect(resolveBankHref("a b&c")).toBe("/browse?examId=a+b%26c");
  });
});

describe("resolveGuidesHref", () => {
  it("returns /guide/nda for the nda slug (real guide subtree)", () => {
    expect(resolveGuidesHref("nda")).toBe("/guide/nda");
  });

  it("returns the MHT-CET subtree for mht-cet", () => {
    // Shipped 2026-08-22 (Template C, Mathematics). The guide-less fallback
    // is still covered below by neet.
    expect(resolveGuidesHref("mht-cet")).toBe("/guide/mht-cet");
  });

  it("returns the JEE Mains subtree for jee-mains", () => {
    // Shipped 2026-09-30 (Template C, Mathematics).
    expect(resolveGuidesHref("jee-mains")).toBe("/guide/jee-mains");
  });

  it("returns /guide for null exam (no exam context)", () => {
    expect(resolveGuidesHref(null)).toBe("/guide");
  });

  it("returns /guide for neet (no guide subtree yet — falls back to index)", () => {
    expect(resolveGuidesHref("neet")).toBe("/guide");
  });

  it("returns /guide for unknown slug", () => {
    expect(resolveGuidesHref("ipmat")).toBe("/guide");
  });
});

describe("resolveNotesHref", () => {
  it("returns the /notes/nda exam hub for the nda slug", () => {
    expect(resolveNotesHref("nda")).toBe("/notes/nda");
  });

  it("returns the /notes/mht-cet exam hub for mht-cet", () => {
    expect(resolveNotesHref("mht-cet")).toBe("/notes/mht-cet");
  });

  it("returns the /notes/jee-mains hub for jee-mains (shows coming-soon until notes ship)", () => {
    expect(resolveNotesHref("jee-mains")).toBe("/notes/jee-mains");
  });

  it("returns /notes for null exam", () => {
    expect(resolveNotesHref(null)).toBe("/notes");
  });

  it("returns the /notes/neet hub for neet (shows coming-soon until notes ship)", () => {
    expect(resolveNotesHref("neet")).toBe("/notes/neet");
  });

  it("returns the /notes/mh-hsc-12 hub for mh-hsc-12 (coming-soon until notes ship)", () => {
    expect(resolveNotesHref("mh-hsc-12")).toBe("/notes/mh-hsc-12");
  });

  it("returns /notes for unknown slug", () => {
    expect(resolveNotesHref("cuet")).toBe("/notes");
  });
});

describe("getActiveTab", () => {
  it("returns 'bank' for /browse and sub-routes", () => {
    expect(getActiveTab("/browse")).toBe("bank");
    expect(getActiveTab("/browse/")).toBe("bank");
    expect(getActiveTab("/browse?examId=x")).toBe("bank");
  });

  it("returns 'guides' for /guide and sub-routes", () => {
    expect(getActiveTab("/guide")).toBe("guides");
    expect(getActiveTab("/guide/nda")).toBe("guides");
    expect(getActiveTab("/guide/nda-maths/principles/modulus-absolute-value")).toBe(
      "guides"
    );
  });

  it("returns 'notes' for /notes and sub-routes", () => {
    expect(getActiveTab("/notes")).toBe("notes");
    expect(getActiveTab("/notes/nda-maths")).toBe("notes");
    expect(getActiveTab("/notes/nda-maths/statistics/central-tendency")).toBe(
      "notes"
    );
  });

  it("returns 'mock' for /mock and sub-routes", () => {
    expect(getActiveTab("/mock")).toBe("mock");
    expect(getActiveTab("/mock/nda-2024-sep-maths")).toBe("mock");
    expect(getActiveTab("/mock/nda-2024-sep-maths/attempt/abc-123")).toBe("mock");
    expect(getActiveTab("/mock/attempt/abc-123/result")).toBe("mock");
  });

  it("returns 'fix' for /drill, the page the graduate Fix tab opens", () => {
    expect(getActiveTab("/drill")).toBe("fix");
    expect(getActiveTab("/drill?from=nav")).toBe("fix");
    expect(getActiveTab("/drilling")).toBeNull();
  });

  it("returns 'homework' for /homework and sub-routes, the tab that replaced Learn (2026-11-04)", () => {
    expect(getActiveTab("/homework")).toBe("homework");
    expect(getActiveTab("/homework/exam/nda")).toBe("homework");
    expect(getActiveTab("/homework/nda-maths/day/3")).toBe("homework");
    expect(getActiveTab("/homework/nda-maths/top/vectors")).toBe("homework");
    expect(getActiveTab("/homeworks")).toBeNull();
  });

  it("returns 'blog' for /blog and sub-routes", () => {
    expect(getActiveTab("/blog")).toBe("blog");
    expect(getActiveTab("/blog/")).toBe("blog");
    expect(getActiveTab("/blog/nda-2-2026-maths-paper-analysis")).toBe("blog");
  });

  it("returns 'papers' for /dashboard/papers and sub-routes", () => {
    expect(getActiveTab("/dashboard/papers")).toBe("papers");
    expect(getActiveTab("/dashboard/papers/")).toBe("papers");
    expect(getActiveTab("/dashboard/papers/abc-123")).toBe("papers");
  });

  it("returns 'bank' for the PYQs pages under /questions (2026-12-04)", () => {
    expect(getActiveTab("/questions")).toBe("bank");
    expect(getActiveTab("/questions/nda")).toBe("bank");
    expect(getActiveTab("/questions/nda/mathematics/probability")).toBe("bank");
  });

  it("returns null for routes not owned by a primary surface", () => {
    expect(getActiveTab("/")).toBeNull();
    // bare /dashboard is admin tooling, not a primary tab
    expect(getActiveTab("/dashboard")).toBeNull();
    expect(getActiveTab("/upload")).toBeNull();
    expect(getActiveTab("/uploads")).toBeNull();
    expect(getActiveTab("/uploads/abc-123")).toBeNull();
    expect(getActiveTab("/questions/abc-123/edit")).toBeNull();
    expect(getActiveTab("/login")).toBeNull();
  });

  it("does not match prefix-only false positives", () => {
    // /browser would not exist but defensively confirm we don't match it.
    expect(getActiveTab("/browser-other")).toBeNull();
    expect(getActiveTab("/guides")).toBeNull(); // 's' suffix isn't a real route
    expect(getActiveTab("/notes-x")).toBeNull();
    expect(getActiveTab("/blogroll")).toBeNull();
  });
});

// ---------------------------------------------------------------------------
// Board x Std axis — the written-paper picker's first two dropdowns.
//
// The `exams` table CONFLATES board and class into one row (mh-ssc-10 IS
// "Maharashtra State Board" x 10), so the registry is the only place the two
// can be separated. These tests pin the derivation, and — just as important —
// pin the HONEST GAPS: CBSE 9/10 resolve to null because there is no corpus,
// so the picker can never offer a paper the bank cannot fill. Maharashtra Std 11
// WAS such a gap until the mh-sb-11 Class-11 Maths corpus landed (2026-08-10);
// CBSE Std 11 was the last remaining one until the NCERT Class-11 Maths corpus
// landed (2026-08-17). Both boards now carry 11 — so a `null` here means only
// CBSE 9/10, and if either of those ever ships, this block must move again.
// ---------------------------------------------------------------------------

describe("BOARDS", () => {
  // Asserts the INVARIANT this block is named for, not the current board list.
  // It previously read `toEqual(["Maharashtra State Board", "CBSE"])`, which
  // tested neither uniqueness nor ordering and failed on 2026-09-16 purely
  // because a third board (CISCE, for ISC Class 12) was added — a legitimate
  // data addition breaking a test of data rather than of behaviour. Order is
  // re-derived here by FIRST-APPEARANCE INDEX rather than by repeating the
  // implementation's Set trick, so the two disagree if the impl changes.
  it("lists each board exactly once", () => {
    expect(new Set(BOARDS).size).toBe(BOARDS.length);
  });

  it("covers exactly the boards the registry declares", () => {
    const declared = new Set(
      EXAM_REGISTRY.map((e) => e.board).filter((b): b is Board => Boolean(b))
    );
    expect(new Set(BOARDS)).toEqual(declared);
  });

  it("is ordered by each board's first appearance in the registry", () => {
    const firstIndex = (board: Board) =>
      EXAM_REGISTRY.findIndex((e) => e.board === board);
    const positions = BOARDS.map(firstIndex);
    expect(positions).toEqual([...positions].sort((a, b) => a - b));
    expect(positions).not.toContain(-1);
  });
});

describe("stdsForBoard", () => {
  it("returns Maharashtra's stds ascending — 11 present since the Class-11 corpus landed", () => {
    expect(stdsForBoard("Maharashtra State Board")).toEqual([9, 10, 11, 12]);
  });

  it("returns CBSE's stds ascending: 6 to 9 present since the new NCERT books landed", () => {
    expect(stdsForBoard("CBSE")).toEqual([6, 7, 8, 9, 10, 11, 12]);
  });

  it("registers CBSE 6 to 9 as textbook-only school exams with a /board reader", () => {
    for (const std of [6, 7, 8, 9] as const) {
      const e = getExamForBoardStd("CBSE", std);
      expect(e?.slug).toBe(`cbse-${std}`);
      expect(e?.examName).toBe(`CBSE Class ${std}`);
      expect(e?.tier).toBe("school");
      expect(e?.practiceOnly).toBe(true);
      expect(e?.boardExam).toBe(true);
      expect(e?.hasMocks).not.toBe(true);
    }
  });

  it("returns [] for an unknown or empty board", () => {
    expect(stdsForBoard("ICSE")).toEqual([]);
    expect(stdsForBoard("")).toEqual([]);
    expect(stdsForBoard(null)).toEqual([]);
    expect(stdsForBoard(undefined)).toEqual([]);
  });
});

describe("getExamForBoardStd", () => {
  it("resolves each Maharashtra board+std pair to its exam", () => {
    expect(getExamForBoardStd("Maharashtra State Board", 9)?.slug).toBe("mh-sb-9");
    expect(getExamForBoardStd("Maharashtra State Board", 10)?.slug).toBe("mh-ssc-10");
    expect(getExamForBoardStd("Maharashtra State Board", 11)?.slug).toBe("mh-sb-11");
    expect(getExamForBoardStd("Maharashtra State Board", 12)?.slug).toBe("mh-hsc-12");
  });

  it("resolves each CBSE board+std pair to its exam", () => {
    expect(getExamForBoardStd("CBSE", 11)?.slug).toBe("cbse-11");
    expect(getExamForBoardStd("CBSE", 12)?.slug).toBe("cbse-12");
  });

  it("returns null for a CBSE class that has no corpus", () => {
    // Classes 6 to 9 landed on 2026-12-31 (the new NCERT books); 5 has none.
    expect(getExamForBoardStd("CBSE", 5)).toBeNull();
  });

  it("returns null for an unknown board or a missing argument", () => {
    expect(getExamForBoardStd("ICSE", 10)).toBeNull();
    expect(getExamForBoardStd(null, 10)).toBeNull();
    expect(getExamForBoardStd("CBSE", null)).toBeNull();
  });
});

describe("board/std registry invariants", () => {
  it("board and std are declared together — never one without the other", () => {
    for (const exam of EXAM_REGISTRY) {
      expect(exam.board === undefined).toBe(exam.std === undefined);
    }
  });

  it("no two exams claim the same board+std pair (the pair must resolve to one exam)", () => {
    const seen = new Set<string>();
    for (const exam of EXAM_REGISTRY) {
      if (!exam.board || !exam.std) continue;
      const pair = `${exam.board}|${exam.std}`;
      expect(seen.has(pair)).toBe(false);
      seen.add(pair);
    }
  });

  it("every board+std exam is a school board, and coaching exams carry no board", () => {
    // Foundation Course spans Class 9 AND 10 and is an LWS course, not a board —
    // it must stay off this axis or the picker would offer it as a "board".
    expect(getExamBySlug("foundation-course")?.board).toBeUndefined();
    expect(getExamBySlug("nda")?.board).toBeUndefined();
    expect(getExamBySlug("neet")?.board).toBeUndefined();
  });
});

// Exam tiers (EXAM_TIER_SPEC.md §3.1). The table is asserted slug by slug so a
// later edit is a deliberate change, not drift.
import { EXAM_TIERS, TIER_LABELS, type ExamTier } from "@/lib/exam/examContext";

describe("exam tiers", () => {
  const EXPECTED: Record<ExamTier, string[]> = {
    school: ["foundation-course", "mh-sb-9", "mh-ssc-10", "cbse-6", "cbse-7", "cbse-8", "cbse-9", "cbse-10", "icse-10", "up-board-10", "bihar-10", "rajasthan-10", "mp-10", "karnataka-10", "spi", "aissee-6", "aissee-9", "rms-cet-6", "rms-cet-9", "rimc", "homi-bhabha-6", "homi-bhabha-9", "mh-scholarship-4", "mh-scholarship-5", "mh-scholarship-7", "mh-scholarship-8"],
    senior: [
      "nda",
      "mht-cet",
      "jee-mains",
      "neet",
      "worksheets-11-12",
      "cbse-11",
      "cbse-12",
      "isc-12",
      "up-board-12",
      "karnataka-12",
      "bihar-12",
      "mp-12",
      "rajasthan-12",
      "tamil-nadu-12",

      "telangana-12",
      "kerala-12",
      "mh-sb-11",
      "mh-hsc-12",
      "ipmat-indore",
      "ipmat-rohtak",
      "jipmat",
      "uceed",
      "iiser-iat",
      "imat",
      "enem",
      "cuet-ug",
      "jee-advanced",
      "kcet",
      "keam-engineering",
      "keam-pharmacy",
      "ap-eapcet-engineering",
      "ap-eapcet-agriculture",
      "ts-eapcet-engineering",
      "ts-eapcet-agriculture",
      "wbjee",
      "clat",
      "nest",
      "isi-bstat-bmath",
      "cmi-entrance",
      "cusat-cat",
      "bitsat",
      "ailet",
    ],
    graduate: [
      "cds",
      "mpsc-group-b-c",
      "mpsc-state-services-prelims",
      "mpsc-forest-service-prelims",
      "mpsc-agriculture-service-prelims",
      "mpsc-state-services-mains",
      "mpsc-group-b-combined-mains",
      "mpsc-group-c-combined-mains",
      "mpsc-sti-mains",
      "mpsc-aso-mains",
      "mpsc-psi-mains",
      "upsc-cse",
      "afcat",
      "ssc-cgl",
      "ssc-cgl-tier-2",
      "ssc-chsl",
      "ssc-cpo",
      "ugc-net",
      "rrb-ntpc",
      "rrb-ntpc-undergraduate",
      "capf-ac",
      "rpsc-ras",
      "bpsc-aedo",
      "gate-cs",
      "ctet-paper-1",
      "ctet-paper-2",
    ],
  };

  it("gives every registry entry a tier from EXAM_TIERS", () => {
    for (const e of EXAM_REGISTRY) expect(EXAM_TIERS).toContain(e.tier);
  });

  it("gives every tier a label and at least one exam with public content", () => {
    for (const t of EXAM_TIERS) {
      expect(TIER_LABELS[t]).toBeTruthy();
      expect(EXAM_REGISTRY.some((e) => e.tier === t && !e.noPublicContent)).toBe(true);
    }
  });

  // Owner, 2026-12-05: "Class 9–10" left out the scholarship exams (MH
  // Scholarship Class 4, AISSEE Class 6). The school label must start at the
  // youngest class any school exam names.
  it("names the school tier from its youngest exam's class", () => {
    const classes = EXAM_REGISTRY.filter((e) => e.tier === "school")
      .map((e) => /Class (\d+)/.exec(e.displayName)?.[1])
      .filter((c): c is string => !!c)
      .map(Number);
    expect(TIER_LABELS.school).toBe(`Class ${Math.min(...classes)}–10`);
  });

  it("matches the spec's tier table slug by slug", () => {
    for (const t of EXAM_TIERS) {
      expect(
        EXAM_REGISTRY.filter((e) => e.tier === t).map((e) => e.slug).sort()
      ).toEqual([...EXPECTED[t]].sort());
    }
  });
});
