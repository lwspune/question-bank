/**
 * The ebook catalog (2026-10-20, split into three kinds the same day): a
 * Formula Book and a Notes Book per subject, built from the /notes chapters,
 * and a PYQ Book built from a compiled /books definition. A chapter missing
 * from a book would silently vanish from something a student paid for, so
 * each book must carry every chapter of its source exactly once, in the
 * textbook's order.
 */
import { describe, it, expect } from "vitest";
import {
  CHAPTERWISE_EBOOKS,
  EBOOKS,
  PAPERS_EBOOKS,
  REPEATS_EBOOKS,
  TEXTBOOK_EBOOKS,
  getEbook,
  ebookChapters,
  chapterClassLabel,
  isBoardEbook,
} from "@/lib/ebooks/catalog";
import { AISSEE_ORDER, HOMI_BHABHA_9_ORDER, RMS_CET_ORDER } from "@/lib/ebooks/paperBooks";
import { getExamBySlug } from "@/lib/exam/examContext";
import { getBookBySlug } from "@/lib/books/registry";
import { getNotesChaptersForSubject } from "@/lib/notes/chapters";

describe("ebook catalog", () => {
  it("sells seven CET books (formulas and notes for three subjects, the Maths PYQ book) and the Homi Bhabha and RMS CET Notes Books", () => {
    expect(EBOOKS.filter((e) => !isBoardEbook(e)).map((e) => e.slug).sort()).toEqual([
      "aissee-6-notes",
      "aissee-9-notes",
      "homi-bhabha-9-notes",
      "mht-cet-chemistry-formulas",
      "mht-cet-chemistry-notes",
      "mht-cet-maths-formulas",
      "mht-cet-maths-notes",
      "mht-cet-maths-pyq",
      "mht-cet-physics-formulas",
      "mht-cet-physics-notes",
      "rms-cet-6-notes",
      "rms-cet-9-notes",
    ]);
  });

  it.each(EBOOKS.filter((e) => e.kind === "pyq").map((e) => [e.slug, e] as const))(
    "%s prints every chapter of its compiled book exactly once",
    (_slug, ebook) => {
      if (ebook.kind !== "pyq") throw new Error("unreachable");
      const book = getBookBySlug(ebook.bookSlug)!;
      expect([...ebook.chapterOrder].sort()).toEqual(book.chapters.map((c) => c.slug).sort());
      expect(new Set(ebook.chapterOrder).size).toBe(ebook.chapterOrder.length);
    }
  );

  it.each(EBOOKS.flatMap((e) => (e.kind === "notes" && e.notesRoute ? [[e.slug, e] as const] : [])))(
    "%s carries every notes chapter of its subject, in book order",
    (_slug, ebook) => {
      const expected = getNotesChaptersForSubject(ebook.notesRoute!).map((c) => c.chapterSlug);
      expect(ebookChapters(ebook).map((c) => c.slug)).toEqual(expected);
    }
  );

  it.each(EBOOKS.flatMap((e) => (e.kind === "formula" && e.notesRoute ? [[e.slug, e] as const] : [])))(
    "%s carries every notes chapter that has a formula, table or trap, in book order",
    (_slug, ebook) => {
      const chapters = ebookChapters(ebook);
      expect(chapters.length).toBeGreaterThan(15);
      const all = getNotesChaptersForSubject(ebook.notesRoute!).map((c) => c.chapterSlug);
      const order = chapters.map((c) => all.indexOf(c.slug));
      expect(order).toEqual([...order].sort((a, b) => a - b));
      expect(chapters.every((c) => c.notes)).toBe(true);
    }
  );

  it.each(EBOOKS.flatMap((e) => (isBoardEbook(e) ? [] : [[e.slug, e] as const])))(
    "%s has a sample chapter inside the book",
    (_slug, ebook) => {
      expect(ebookChapters(ebook).map((c) => c.slug)).toContain(ebook.sampleChapter);
    }
  );

  // Solved Papers (2026-10-26): one book per board subject with stored papers.
  // Their papers come from the database at build time; what is pinned here is
  // which subjects get a book and the rule each follows.
  it("has a Solved Papers book for each of the 17 board subjects with stored papers", () => {
    expect(PAPERS_EBOOKS).toHaveLength(17);
    expect(new Set(EBOOKS.map((e) => e.slug)).size).toBe(EBOOKS.length);
    for (const b of PAPERS_EBOOKS) expect(getExamBySlug(b.examSlug)?.boardExam, b.slug).toBe(true);
  });

  it("seeds a store row (0186) for exactly the Solved Papers books in the catalog", async () => {
    const { readFileSync } = await import("node:fs");
    const sql = readFileSync("supabase/migrations/0186_ebook_solved_papers.sql", "utf8");
    const seeded = Array.from(sql.matchAll(/\('([a-z0-9-]+-solved-papers)'/g)).map((m) => m[1]);
    expect(seeded.sort()).toEqual(PAPERS_EBOOKS.map((b) => b.slug).sort());
  });

  it("carries every Maharashtra paper, and one CBSE paper a year", () => {
    for (const b of PAPERS_EBOOKS) expect(b.rule, b.slug).toBe(b.examSlug.startsWith("cbse") ? "first-set-per-year" : "every");
  });

  // Repeated PYQs (2026-10-26): one book per board subject with a homework plan;
  // CBSE 12 Biology joined once its plan existed (2026-11-16).
  it("has a Repeated PYQs book for each of the 18 board subjects with a homework plan", () => {
    const board = REPEATS_EBOOKS.filter((b) => b.examiner === "board");
    expect(board).toHaveLength(18);
    for (const b of board) expect(getExamBySlug(b.examSlug)?.boardExam, b.slug).toBe(true);
    expect(board.map((b) => b.slug)).toContain("cbse-12-biology-repeated-pyqs");
  });

  // Competitive exams (2026-11-16): JEE Mains, MHT-CET and SSC CGL, from the
  // same homework plans, the SSC general subjects as one book.
  it("has ten competitive-exam Repeated PYQs books", () => {
    expect(
      REPEATS_EBOOKS.filter((b) => b.examiner === "exam")
        .map((b) => b.slug)
        .sort()
    ).toEqual([
      "jee-mains-chemistry-repeated-pyqs",
      "jee-mains-maths-repeated-pyqs",
      "jee-mains-physics-repeated-pyqs",
      "mht-cet-chemistry-repeated-pyqs",
      "mht-cet-maths-repeated-pyqs",
      "mht-cet-physics-repeated-pyqs",
      "ssc-cgl-english-repeated-pyqs",
      "ssc-cgl-general-awareness-repeated-pyqs",
      "ssc-cgl-quantitative-aptitude-repeated-pyqs",
      "ssc-cgl-reasoning-repeated-pyqs",
    ]);
    for (const b of REPEATS_EBOOKS.filter((b) => b.examiner === "exam")) {
      expect(getExamBySlug(b.examSlug)?.boardExam, b.slug).toBeFalsy();
      expect(`${b.title} ${b.subtitle}`, b.slug).not.toMatch(/\bboard\b/i);
    }
  });

  it("reads the SSC general subjects' eight plans (Static GK last) into one book", () => {
    const ga = getEbook("ssc-cgl-general-awareness-repeated-pyqs");
    if (ga?.kind !== "repeats") throw new Error("the SSC General Awareness book is missing");
    expect(ga.planSubjects).toEqual(["History", "Geography", "Polity", "Economics", "Physics", "Chemistry", "Biology", "Static GK"]);
    expect(ga.title).toBe("SSC CGL General Awareness");
  });

  it("orders the CET Maths Repeated PYQs book as the CET Maths PYQ book", () => {
    const repeats = getEbook("mht-cet-maths-repeated-pyqs");
    const pyq = getEbook("mht-cet-maths-pyq");
    if (repeats?.kind !== "repeats" || pyq?.kind !== "pyq") throw new Error("a CET Maths book is missing");
    const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    expect(repeats.chapterOrder?.Maths?.map(slug)).toEqual([...pyq.chapterOrder]);
  });

  it("pins a chapter order, without repeats, for every subject a competitive-exam book reads", () => {
    for (const b of REPEATS_EBOOKS.filter((b) => b.examiner === "exam")) {
      for (const subject of b.planSubjects ?? [b.subject]) {
        const order = b.chapterOrder?.[subject];
        expect(order?.length, `${b.slug} ${subject}`).toBeGreaterThan(0);
        expect(new Set(order).size, `${b.slug} ${subject}`).toBe(order!.length);
      }
    }
  });

  it("puts the CET books under the subject their other CET books carry", () => {
    expect(getEbook("mht-cet-maths-repeated-pyqs")?.title).toBe("MHT-CET Mathematics");
  });

  it("seeds a store row (0187, 0264) for exactly the Repeated PYQs books in the catalog", async () => {
    const { readFileSync } = await import("node:fs");
    const sql = ["0187_ebook_repeated_pyqs.sql", "0264_ebook_more_repeated_pyqs.sql"]
      .map((f) => readFileSync(`supabase/migrations/${f}`, "utf8"))
      .join("\n");
    const seeded = Array.from(sql.matchAll(/\('([a-z0-9-]+-repeated-pyqs)'/g)).map((m) => m[1]);
    expect(seeded.sort()).toEqual(REPEATS_EBOOKS.map((b) => b.slug).sort());
  });

  // Chapter-wise PYQs (2026-10-27): CBSE from its one-paper-a-year selection, Maharashtra from its homework plans.
  it("has a Chapter-wise PYQs book for 18 board subjects: CBSE from papers, Maharashtra from plans", () => {
    const board = CHAPTERWISE_EBOOKS.filter((b) => b.source !== "bank");
    expect(board).toHaveLength(18);
    for (const b of board) expect(b.source, b.slug).toBe(b.examSlug.startsWith("cbse") ? "papers" : "plan");
    expect(CHAPTERWISE_EBOOKS.map((b) => b.slug)).toContain("cbse-12-biology-chapterwise-pyqs");
    expect(CHAPTERWISE_EBOOKS.map((b) => b.slug)).toContain("mh-ssc-10-political-science-chapterwise-pyqs");
  });

  it("seeds a store row (0188) for exactly the Chapter-wise PYQs books in the catalog", async () => {
    const { readFileSync } = await import("node:fs");
    const sql = ["0188_ebook_chapterwise_pyqs.sql", "0279_ebook_homi_bhabha.sql", "0337_ebook_rms_cet.sql", "0359_ebook_aissee.sql"]
      .map((f) => readFileSync(`supabase/migrations/${f}`, "utf8"))
      .join("\n");
    const seeded = Array.from(sql.matchAll(/\('([a-z0-9-]+-chapterwise-pyqs)'/g)).map((m) => m[1]);
    expect(seeded.sort()).toEqual(CHAPTERWISE_EBOOKS.map((b) => b.slug).sort());
  });

  // Textbook Solutions (2026-10-27): one per textbook on /board; a textbook
  // over about 500 pages is split at its own Part I / Part II.
  it("has a Textbook Solutions book per textbook, the two big Maths books in two parts", () => {
    expect(TEXTBOOK_EBOOKS).toHaveLength(33);
    for (const b of TEXTBOOK_EBOOKS) expect(getExamBySlug(b.examSlug)?.boardExam, b.slug).toBe(true);
    for (const exam of ["mh-hsc-12", "mh-sb-11"]) {
      const maths = TEXTBOOK_EBOOKS.filter((b) => b.examSlug === exam && b.subject === "Mathematics");
      expect(maths.map((b) => b.part?.label)).toEqual(["Part I", "Part II"]);
      expect(maths.map((b) => b.subjectTitle)).toEqual(["Mathematics Part I", "Mathematics Part II"]);
    }
  });

  it("seeds a store row (0189) for exactly the Textbook Solutions books in the catalog", async () => {
    const { readFileSync } = await import("node:fs");
    const sql = readFileSync("supabase/migrations/0189_ebook_textbook_solutions.sql", "utf8");
    const seeded = Array.from(sql.matchAll(/\('([a-z0-9-]+-textbook-solutions)'/g)).map((m) => m[1]);
    expect(seeded.sort()).toEqual(TEXTBOOK_EBOOKS.map((b) => b.slug).sort());
  });

  // Homi Bhabha Class 9 (2026-11-21): no homework plan and no stored papers, so
  // its Chapter-wise PYQs book reads the bank, and its four notes subjects make
  // one Notes Book. Both follow one pinned order, the subjects in turn.
  it("has a Homi Bhabha Class 9 Chapter-wise PYQs book read from the bank, subject by subject", () => {
    const hb = getEbook("homi-bhabha-9-chapterwise-pyqs");
    if (hb?.kind !== "chapterwise") throw new Error("the Homi Bhabha book is missing");
    expect(hb.source).toBe("bank");
    expect(hb.examiner).toBe("exam");
    expect(hb.bankSubjects).toEqual(["Physics", "Chemistry", "Biology", "General Science"]);
    expect(hb.title).toBe("Homi Bhabha Class 9 Science");
    expect(`${hb.title} ${hb.subtitle}`).not.toMatch(/\bboard\b/i);
    for (const subject of hb.bankSubjects!) {
      const order = HOMI_BHABHA_9_ORDER[subject];
      expect(order?.length, subject).toBeGreaterThan(0);
      expect(new Set(order).size, subject).toBe(order.length);
    }
  });

  it("the Homi Bhabha Notes Book carries every notes chapter of its four subjects once, in the pinned order", () => {
    const notes = getEbook("homi-bhabha-9-notes");
    if (notes?.kind !== "notes" || !notes.parts) throw new Error("the Homi Bhabha Notes Book is missing");
    const routes = notes.parts.map((p) => p.route);
    expect(routes).toEqual([
      "homi-bhabha-9-physics",
      "homi-bhabha-9-chemistry",
      "homi-bhabha-9-biology",
      "homi-bhabha-9-general-science",
    ]);
    const chapters = ebookChapters(notes);
    const expected = routes.flatMap((r) => getNotesChaptersForSubject(r).map((c) => `${r}/${c.chapterSlug}`));
    expect(chapters.map((c) => `${c.notes!.subjectRoute}/${c.slug}`).sort()).toEqual(expected.sort());
    expect(chapters.map((c) => c.number)).toEqual(chapters.map((_, i) => i + 1));
    // Physics first, General Science last; each chapter labelled with its subject.
    expect(chapters[0]).toMatchObject({ name: "Measurement and Units", classLabel: "Physics" });
    expect(chapters[chapters.length - 1]).toMatchObject({ name: "Scientists and Discoveries", classLabel: "General Science" });
    for (const p of notes.parts) {
      const names = chapters.filter((c) => c.classLabel === p.label).map((c) => c.name);
      const order = names.map((n) => HOMI_BHABHA_9_ORDER[p.label].indexOf(n));
      expect(order, p.label).toEqual([...order].sort((a, b) => a - b));
    }
    expect(notes.cover).toEqual({ over: "Homi Bhabha Class 9", main: "Science" });
  });

  it("seeds store rows (0279) for exactly the two Homi Bhabha books, both off sale", async () => {
    const { readFileSync } = await import("node:fs");
    const sql = readFileSync("supabase/migrations/0279_ebook_homi_bhabha.sql", "utf8");
    const seeded = Array.from(sql.matchAll(/\('(homi-bhabha-[a-z0-9-]+)'/g)).map((m) => m[1]);
    expect(seeded.sort()).toEqual(["homi-bhabha-9-chapterwise-pyqs", "homi-bhabha-9-notes"]);
    expect(sql).not.toMatch(/active/i);
  });

  // RMS CET Class 6 and 9 (2026-12-08): no homework plan and no stored papers, so
  // each class's Chapter-wise PYQs book reads the bank, subjects in the paper's
  // order, and its notes subjects make one Notes Book in the same order.
  const RMS = {
    "rms-cet-6": {
      subjects: ["English", "General Knowledge", "Intelligence", "Mathematics"],
      routes: ["rms-cet-6-english", "rms-cet-6-gk", "rms-cet-6-intelligence", "rms-cet-6-maths"],
    },
    "rms-cet-9": {
      subjects: ["English", "Hindi", "Social Science", "Mathematics", "Science"],
      routes: ["rms-cet-9-english", "rms-cet-9-hindi", "rms-cet-9-social-science", "rms-cet-9-maths", "rms-cet-9-science"],
    },
  } as const;

  it.each(Object.entries(RMS))("has an RMS CET Chapter-wise PYQs book for %s read from the bank, in the paper's order", (exam, want) => {
    const b = getEbook(`${exam}-chapterwise-pyqs`);
    if (b?.kind !== "chapterwise") throw new Error(`${exam}: the Chapter-wise PYQs book is missing`);
    expect(b.source).toBe("bank");
    expect(b.examiner).toBe("exam");
    expect(b.examSlug).toBe(exam);
    expect(b.bankSubjects).toEqual(want.subjects);
    expect(`${b.title} ${b.subtitle}`).not.toMatch(/\bboard\b/i);
    for (const subject of want.subjects) {
      const order = RMS_CET_ORDER[exam as keyof typeof RMS_CET_ORDER][subject];
      expect(order?.length, subject).toBeGreaterThan(0);
      expect(new Set(order).size, subject).toBe(order.length);
    }
  });

  it.each(Object.entries(RMS))("the %s Notes Book carries every notes chapter of its subjects once, in the pinned order", (exam, want) => {
    const notes = getEbook(`${exam}-notes`);
    if (notes?.kind !== "notes" || !notes.parts) throw new Error(`${exam}: the Notes Book is missing`);
    expect(notes.parts.map((p) => p.route)).toEqual(want.routes);
    expect(notes.parts.map((p) => p.label)).toEqual(want.subjects);
    const chapters = ebookChapters(notes);
    const expected = want.routes.flatMap((r) => getNotesChaptersForSubject(r).map((c) => `${r}/${c.chapterSlug}`));
    expect(chapters.map((c) => `${c.notes!.subjectRoute}/${c.slug}`).sort()).toEqual(expected.sort());
    expect(chapters.map((c) => c.number)).toEqual(chapters.map((_, i) => i + 1));
    for (const p of notes.parts) {
      const names = chapters.filter((c) => c.classLabel === p.label).map((c) => c.name);
      const order = names.map((n) => RMS_CET_ORDER[exam as keyof typeof RMS_CET_ORDER][p.label].indexOf(n));
      expect(order, p.label).toEqual([...order].sort((a, b) => a - b));
    }
    expect(notes.cover).toEqual({ over: exam === "rms-cet-6" ? "RMS CET Class 6" : "RMS CET Class 9", main: "All Subjects" });
  });

  it("seeds store rows (0337) for exactly the four RMS CET books, all off sale", async () => {
    const { readFileSync } = await import("node:fs");
    const sql = readFileSync("supabase/migrations/0337_ebook_rms_cet.sql", "utf8");
    const seeded = Array.from(sql.matchAll(/\('(rms-cet-[a-z0-9-]+)'/g)).map((m) => m[1]);
    expect(seeded.sort()).toEqual(["rms-cet-6-chapterwise-pyqs", "rms-cet-6-notes", "rms-cet-9-chapterwise-pyqs", "rms-cet-9-notes"]);
    expect(sql).not.toMatch(/active/i);
  });

  // AISSEE Class 6 and 9 (2026-12-16): the RMS CET pattern on the Sainik School
  // paper's subject order (Class 6 opens with English, Class 9 with Mathematics).
  const AISSEE = {
    "aissee-6": {
      subjects: ["English", "Mathematics", "Intelligence", "General Knowledge"],
      routes: ["aissee-6-english", "aissee-6-maths", "aissee-6-intelligence", "aissee-6-gk"],
    },
    "aissee-9": {
      subjects: ["Mathematics", "Intelligence", "English", "General Science", "Social Science"],
      routes: ["aissee-9-maths", "aissee-9-intelligence", "aissee-9-english", "aissee-9-science", "aissee-9-social-science"],
    },
  } as const;

  it.each(Object.entries(AISSEE))("has an AISSEE Chapter-wise PYQs book for %s read from the bank, in the paper's order", (exam, want) => {
    const b = getEbook(`${exam}-chapterwise-pyqs`);
    if (b?.kind !== "chapterwise") throw new Error(`${exam}: the Chapter-wise PYQs book is missing`);
    expect(b.source).toBe("bank");
    expect(b.examiner).toBe("exam");
    expect(b.examSlug).toBe(exam);
    expect(b.bankSubjects).toEqual(want.subjects);
    expect(`${b.title} ${b.subtitle}`).not.toMatch(/\bboard\b/i);
    for (const subject of want.subjects) {
      const order = AISSEE_ORDER[exam as keyof typeof AISSEE_ORDER][subject];
      expect(order?.length, subject).toBeGreaterThan(0);
      expect(new Set(order).size, subject).toBe(order.length);
    }
    expect(AISSEE_ORDER["aissee-9"].Mathematics).toContain("Speed, Distance and Time");
  });

  it.each(Object.entries(AISSEE))("the %s Notes Book carries every notes chapter of its subjects once, in the pinned order", (exam, want) => {
    const notes = getEbook(`${exam}-notes`);
    if (notes?.kind !== "notes" || !notes.parts) throw new Error(`${exam}: the Notes Book is missing`);
    expect(notes.parts.map((p) => p.route)).toEqual(want.routes);
    expect(notes.parts.map((p) => p.label)).toEqual(want.subjects);
    const chapters = ebookChapters(notes);
    const expected = want.routes.flatMap((r) => getNotesChaptersForSubject(r).map((c) => `${r}/${c.chapterSlug}`));
    expect(chapters.map((c) => `${c.notes!.subjectRoute}/${c.slug}`).sort()).toEqual(expected.sort());
    expect(chapters.map((c) => c.number)).toEqual(chapters.map((_, i) => i + 1));
    for (const p of notes.parts) {
      const names = chapters.filter((c) => c.classLabel === p.label).map((c) => c.name);
      const order = names.map((n) => AISSEE_ORDER[exam as keyof typeof AISSEE_ORDER][p.label].indexOf(n));
      expect(order, p.label).not.toContain(-1);
      expect(order, p.label).toEqual([...order].sort((a, b) => a - b));
    }
    expect(notes.cover).toEqual({ over: exam === "aissee-6" ? "AISSEE Class 6" : "AISSEE Class 9", main: "All Subjects" });
  });

  it("seeds store rows (0359) for exactly the four AISSEE books, all off sale", async () => {
    const { readFileSync } = await import("node:fs");
    const sql = readFileSync("supabase/migrations/0359_ebook_aissee.sql", "utf8");
    const seeded = Array.from(sql.matchAll(/\('(aissee-[a-z0-9-]+)'/g)).map((m) => m[1]);
    expect(seeded.sort()).toEqual(["aissee-6-chapterwise-pyqs", "aissee-6-notes", "aissee-9-chapterwise-pyqs", "aissee-9-notes"]);
    expect(sql).not.toMatch(/active/i);
  });

  it("names the SSC History book for both parts of its paper", () => {
    expect(getEbook("mh-ssc-10-history-solved-papers")?.title).toBe("Maharashtra SSC Class 10 History and Political Science");
    expect(getEbook("mh-hsc-12-physics-solved-papers")?.title).toBe("Maharashtra HSC Class 12 Physics");
  });

  it("the PYQ book opens with Class XI and closes with Class XII", () => {
    const book = getEbook("mht-cet-maths-pyq");
    if (!book || isBoardEbook(book)) throw new Error("the CET PYQ book is missing");
    const chapters = ebookChapters(book);
    expect(chapters[0].slug).toBe("trigonometry-ii");
    expect(chapters[chapters.length - 1].slug).toBe("binomial-distribution");
    expect(chapters.filter((c) => !c.notes).map((c) => c.slug).sort()).toEqual(["quadratic-equations", "sequences-and-series"]);
  });

  it("labels each chapter with its class, including the two PYQ chapters without notes", () => {
    expect(chapterClassLabel("mht-cet-maths", "circle")).toBe("Class XI");
    expect(chapterClassLabel("mht-cet-maths", "vectors")).toBe("Class XII");
    expect(chapterClassLabel("mht-cet-maths", "quadratic-equations")).toBe("Class XI");
    expect(chapterClassLabel("mht-cet-maths", "sequences-and-series")).toBe("Class XI");
    expect(chapterClassLabel("mht-cet-physics", "no-such-chapter")).toBeNull();
  });
});
