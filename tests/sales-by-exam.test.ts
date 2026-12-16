/**
 * /dashboard/sales "Sales by exam" (2026-12-16): the pure core that places each
 * sale under an exam and adds them up.
 *
 * A pass covers every exam and records none, so its exam is worked out:
 *  1. the exam the buyer practised most before paying (the database picks it:
 *     7 days first, then 30), else
 *  2. the profile: the focus exam, or the only chosen exam, else
 *  3. "Not known". Several chosen exams and no practice is not a guess we make.
 * A book's exam is the start of its slug, the longest registry slug winning,
 * so an `ssc-cgl-tier-2-...` book is Tier II and not SSC CGL.
 */
import { describe, it, expect } from "vitest";
import {
  examForSale,
  summariseSalesByExam,
  NOT_KNOWN_KEY,
  type ExamSaleRow,
} from "@/lib/sales/byExam";

const pass = (over: Partial<ExamSaleRow> = {}): ExamSaleRow => ({
  kind: "pass",
  refunded: false,
  amount: 19900,
  currency: "INR",
  scope: "mocks",
  ebookSlug: null,
  practisedExam: null,
  focusExam: null,
  targetExams: [],
  ...over,
});

const book = (slug: string, over: Partial<ExamSaleRow> = {}): ExamSaleRow => ({
  kind: "book",
  refunded: false,
  amount: 9900,
  currency: "INR",
  scope: null,
  ebookSlug: slug,
  practisedExam: null,
  focusExam: null,
  targetExams: [],
  ...over,
});

describe("examForSale: books", () => {
  it("reads the exam from the slug, the longest registry slug first", () => {
    expect(examForSale(book("ssc-cgl-tier-2-quantitative-abilities-repeated-pyqs"))).toEqual({
      key: "ssc-cgl-tier-2",
      label: "SSC CGL Tier II",
      rule: "book",
    });
    expect(examForSale(book("ssc-cgl-quantitative-aptitude-repeated-pyqs"))).toEqual({
      key: "ssc-cgl",
      label: "SSC CGL",
      rule: "book",
    });
    expect(examForSale(book("mh-hsc-12-physics-chapterwise-pyqs")).key).toBe("mh-hsc-12");
  });

  it("needs a whole slug part: `ssc-cgl-tier-x` is SSC CGL, not Tier II", () => {
    expect(examForSale(book("ssc-cgl-tier-x-book")).key).toBe("ssc-cgl");
  });

  it("a book whose slug names no exam is not known, whatever the buyer practised", () => {
    expect(examForSale(book("zz-mystery-book", { practisedExam: "NDA" }))).toEqual({
      key: NOT_KNOWN_KEY,
      label: "Not known",
      rule: "unknown",
    });
  });
});

describe("examForSale: passes", () => {
  it("takes the exam practised before paying over the profile", () => {
    expect(examForSale(pass({ practisedExam: "JEE Mains", focusExam: "neet", targetExams: ["neet"] }))).toEqual({
      key: "jee-mains",
      label: "JEE Mains",
      rule: "practised",
    });
  });

  it("keeps a practised exam the registry does not know, under its database name", () => {
    expect(examForSale(pass({ practisedExam: "Some Retired Exam" }))).toEqual({
      key: "Some Retired Exam",
      label: "Some Retired Exam",
      rule: "practised",
    });
  });

  it("falls back to the profile's focus exam", () => {
    expect(examForSale(pass({ focusExam: "cds", targetExams: ["nda", "cds"] }))).toEqual({
      key: "cds",
      label: "CDS",
      rule: "profile",
    });
  });

  it("falls back to the only chosen exam when the focus is 'all' or unknown", () => {
    expect(examForSale(pass({ focusExam: "all", targetExams: ["ssc-cgl"] })).key).toBe("ssc-cgl");
    expect(examForSale(pass({ focusExam: "not-an-exam", targetExams: ["ssc-cgl"] })).rule).toBe("profile");
  });

  it("several chosen exams and no focus is not known; so is an empty profile", () => {
    expect(examForSale(pass({ targetExams: ["nda", "cds"] })).rule).toBe("unknown");
    expect(examForSale(pass({ targetExams: null })).key).toBe(NOT_KNOWN_KEY);
    expect(examForSale(pass({ targetExams: ["not-an-exam"] })).rule).toBe("unknown");
  });
});

describe("summariseSalesByExam", () => {
  const rows: ExamSaleRow[] = [
    pass({ practisedExam: "JEE Mains", amount: 19900, scope: "practice" }),
    pass({ practisedExam: "JEE Mains", amount: 49900 }),
    pass({ practisedExam: "JEE Mains", amount: 49900, refunded: true }), // sold and refunded, money not kept
    book("jee-mains-maths-repeated-pyqs", { amount: 9900 }),
    pass({ focusExam: "nda", amount: 99900 }),
    pass({ targetExams: ["nda", "cds"], amount: 19900 }), // not known
    // An intl pass: counted as a pass, its cents never added to rupees.
    pass({ practisedExam: "IMAT", amount: 1900, currency: "USD" }),
  ];
  const s = summariseSalesByExam(rows);

  it("adds each exam up like the period table: refunds counted, not kept; USD apart", () => {
    const jee = s.lines.find((l) => l.key === "jee-mains")!;
    expect(jee).toMatchObject({
      label: "JEE Mains",
      passesSold: 3,
      practiceSold: 1,
      refunded: 1,
      passPaise: 69800,
      passUsdCents: 0,
      booksSold: 1,
      bookPaise: 9900,
      totalPaise: 79700,
      rules: { practised: 3, profile: 0, book: 1, unknown: 0 },
    });
    const imat = s.lines.find((l) => l.key === "imat")!;
    expect(imat).toMatchObject({ passesSold: 1, passPaise: 0, passUsdCents: 1900, totalPaise: 0 });
  });

  it("sorts by rupees kept, most first, with Not known last whatever its money", () => {
    expect(s.lines.map((l) => l.key)).toEqual(["nda", "jee-mains", "imat", NOT_KNOWN_KEY]);
  });

  it("gives each exam's share of the rupees kept, in whole percent", () => {
    // 99,900 + 79,700 + 19,900 = 199,500 paise kept.
    expect(s.lines.map((l) => l.share)).toEqual([50, 40, 0, 10]);
  });

  it("totals every row and counts how each sale was placed", () => {
    expect(s.totals).toMatchObject({
      passesSold: 6,
      practiceSold: 1,
      refunded: 1,
      passPaise: 189600,
      passUsdCents: 1900,
      booksSold: 1,
      bookPaise: 9900,
      totalPaise: 199500,
    });
    expect(s.rules).toEqual({ practised: 4, profile: 1, book: 1, unknown: 1 });
  });

  it("no sales: no lines, and no share to divide by zero", () => {
    const empty = summariseSalesByExam([]);
    expect(empty.lines).toEqual([]);
    expect(empty.totals.totalPaise).toBe(0);
  });

  it("an exam whose only sale was refunded has a share of 0, not of nothing", () => {
    const only = summariseSalesByExam([pass({ practisedExam: "NDA", refunded: true })]);
    expect(only.lines[0]).toMatchObject({ key: "nda", passesSold: 1, refunded: 1, totalPaise: 0, share: null });
  });
});
