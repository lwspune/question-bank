import { describe, expect, it } from "vitest";
import {
  ALL_PAPERS,
  ASP_CHAPTERS,
  ASP_PAPERS,
  EXAMS,
  FSP_CHAPTERS,
  FSP_PAPERS,
  PAPERS,
  SSP_CHAPTERS,
  SSP_CSAT_CHAPTERS,
  SSP_2023_DIR,
  MPSC_2026_DIR,
  MPSC_2015_DIR,
  GBC_CHAPTERS,
  SSP_CSAT_PAPERS,
  SSP_SOURCE_PDF,
  SSP_PAPERS,
  expectedNumbers,
  questionCount,
  requirePaper,
} from "../scripts/mpsc/config";

describe("MPSC paper registry", () => {
  it("keeps Group B & C and State Services papers in separate lists, each naming its exam", () => {
    expect(PAPERS.every((p) => p.exam === "gbc")).toBe(true);
    expect(SSP_PAPERS.every((p) => p.exam === "ssp")).toBe(true);
  });

  it("registers the fourteen State Services Prelims GS Paper I booklets, one per year 2013-2026", () => {
    expect(SSP_PAPERS.map((p) => p.pyqYear).sort()).toEqual([2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]);
  });

  it("reads 2023-2025 (both papers) from their own files, each booklet's set, every one on MPSC's FINAL key", () => {
    const sets = Object.fromEntries(
      [...SSP_PAPERS, ...SSP_CSAT_PAPERS].filter((p) => p.pyqYear >= 2023 && p.pyqYear <= 2025).map((p) => [p.id, p.bookletSet])
    );
    expect(sets).toEqual({
      "ssp-2023": "A", "ssp-2024": "D", "ssp-2025": "C",
      "ssp-csat-2023": "D", "ssp-csat-2024": "D", "ssp-csat-2025": "C",
    });
    for (const p of [...SSP_PAPERS, ...SSP_CSAT_PAPERS].filter((x) => x.pyqYear >= 2023 && x.pyqYear <= 2025)) {
      expect(p.sourcePdf.startsWith(SSP_2023_DIR)).toBe(true);
      // 2025 shipped on the first key; its final key (2 Jan 2026) came from mpsc.gov.in.
      expect(p.keyPdf?.startsWith(p.pyqYear === 2025 ? MPSC_2026_DIR : SSP_2023_DIR)).toBe(true);
      if (p.pyqYear === 2025) expect(p.keyPdf).toMatch(/-final\.pdf$/);
      expect(p.provisionalKey).toBeUndefined();
    }
  });

  it("tiles the 460-page State Services scan with no gap or overlap", () => {
    const ranges = SSP_PAPERS.filter((p) => p.sourcePdf === SSP_SOURCE_PDF).map((p) => p.pages).sort((a, b) => a[0] - b[0]);
    expect(ranges).toHaveLength(10);
    expect(ranges[0][0]).toBe(1);
    expect(ranges[ranges.length - 1][1]).toBe(460);
    for (let i = 1; i < ranges.length; i++) expect(ranges[i][0]).toBe(ranges[i - 1][1] + 1);
  });

  it("gives every State Services paper its own final-key PDF", () => {
    expect(SSP_PAPERS.every((p) => p.keyPdf && p.keyPdf !== p.sourcePdf)).toBe(true);
    expect(new Set(SSP_PAPERS.map((p) => p.keyPdf)).size).toBe(SSP_PAPERS.length);
  });

  it("keeps source_file labels and paper ids unique across BOTH exams (source_file is the rollback + mock key)", () => {
    expect(new Set(ALL_PAPERS.map((p) => p.sourceFile)).size).toBe(ALL_PAPERS.length);
    expect(new Set(ALL_PAPERS.map((p) => p.id)).size).toBe(ALL_PAPERS.length);
  });

  it("maps every paper to a known exam row", () => {
    for (const p of ALL_PAPERS) expect(EXAMS[p.exam]).toBeDefined();
    expect(EXAMS.ssp.name).toBe("MPSC State Services Prelims");
    expect(EXAMS.gbc.name).toBe("MPSC Group B & C Prelims");
  });

  it("finds a paper of either exam, and refuses an unknown id", () => {
    expect(requirePaper("ssp-2022").exam).toBe("ssp");
    expect(requirePaper("2024-b").exam).toBe("gbc");
    expect(() => requirePaper("ssp-2012")).toThrow(/unknown paper/);
  });
});

describe("MPSC papers from mpsc.gov.in (2026-11-04): booklet + FINAL key, each its own file", () => {
  const cases = [
    { id: "ssp-2026", code: "D25", date: "2026-05-31", note: "GS Paper I · 31 May 2026", paper: "paper-gs-2026.pdf", key: "key-gs-2026.pdf", pages: 48 },
    { id: "ssp-csat-2026", code: "E25", date: "2026-05-31", note: "CSAT Paper II · 31 May 2026", paper: "paper-csat-2026.pdf", key: "key-csat-2026.pdf", pages: 40 },
    { id: "2025-b", code: "M21", date: "2026-01-04", note: "Group B · 4 Jan 2026", paper: "paper-gb-2025.pdf", key: "key-gb-2025.pdf", pages: 40 },
    { id: "2025-c", code: "P21", date: "2026-01-11", note: "Group C · 11 Jan 2026", paper: "paper-gc-2025.pdf", key: "key-gc-2025.pdf", pages: 40 },
    { id: "2026-b", code: "H25", date: "2026-06-14", note: "Group B · 14 Jun 2026", paper: "paper-gb-2026.pdf", key: "key-gb-2026.pdf", pages: 40 },
  ];
  it.each(cases)("$id: $code, $note, Set A, read from its own booklet and final key", (c) => {
    const p = requirePaper(c.id);
    expect(p.code).toBe(c.code);
    expect(p.date).toBe(c.date);
    expect(p.pyqNote).toBe(c.note);
    expect(p.bookletSet).toBe("A");
    expect(p.sourcePdf).toBe(`${MPSC_2026_DIR}/${c.paper}`);
    expect(p.keyPdf).toBe(`${MPSC_2026_DIR}/${c.key}`);
    expect(p.pages).toEqual([1, c.pages]);
    expect(p.keyPages).toEqual([1, 2]);
    expect(p.sourceFile).toBe(c.id.startsWith("ssp") ? `MPSC-${c.id}-${c.code}` : `MPSC-${c.id}-${c.code}`);
    expect(p.provisionalKey).toBeUndefined();
  });

  it("files the Group B and C papers under Group B & C (pyqYear = MPSC's exam year, the sitting in pyqNote)", () => {
    expect(requirePaper("2025-b").exam).toBe("gbc");
    expect(requirePaper("2025-b").pyqYear).toBe(2025);
    expect(requirePaper("2025-c").group).toBe("C");
    expect(requirePaper("2026-b").pyqYear).toBe(2026);
    for (const id of ["2025-b", "2025-c", "2026-b"]) expect(PAPERS).toContain(requirePaper(id));
  });
});

describe("MPSC prelims 2015-2017 from mpscmaterial.com (2026-12-07): one booklet + final key per paper", () => {
  const cases = [
    { id: "2015-aso", file: "aso-2015", group: "B", year: 2015, code: "B06", date: "2015-07-05", note: "Group B (Assistant) · 5 Jul 2015", pages: 44 },
    { id: "2015-sti", file: "sti-2015", group: "B", year: 2015, code: "T07", date: "2016-06-19", note: "Group B (STI) · 19 Jun 2016", pages: 48 },
    { id: "2016-aso", file: "aso-2016", group: "B", year: 2016, code: "V07", date: "2016-07-31", note: "Group B (ASO) · 31 Jul 2016", pages: 48 },
    { id: "2016-sti", file: "sti-2016", group: "B", year: 2016, code: "U08", date: "2017-01-29", note: "Group B (STI) · 29 Jan 2017", pages: 48 },
    { id: "2016-psi", file: "psi-2016", group: "B", year: 2016, code: "V08", date: "2017-03-12", note: "Group B (PSI) · 12 Mar 2017", pages: 44 },
    { id: "2017-c-clerk", file: "clerk-2017", group: "C", year: 2017, code: "G09", date: "2017-06-11", note: "Group C (Clerk-Typist) · 11 Jun 2017", pages: 16 },
    { id: "2017-c-ta", file: "ta-2017", group: "C", year: 2017, code: "U09", date: "2017-08-20", note: "Group C (Tax Assistant) · 20 Aug 2017", pages: 16 },
  ];

  it.each(cases)("$id: $code, $note, Set A, its own booklet and final key", (c) => {
    const p = requirePaper(c.id);
    expect(p.exam).toBe("gbc");
    expect(p.group).toBe(c.group);
    expect(p.pyqYear).toBe(c.year);
    expect(p.code).toBe(c.code);
    expect(p.date).toBe(c.date);
    expect(p.pyqNote).toBe(c.note);
    expect(p.bookletSet).toBe("A");
    expect(p.sourcePdf).toBe(`${MPSC_2015_DIR}/paper-${c.file}.pdf`);
    expect(p.keyPdf).toBe(`${MPSC_2015_DIR}/key-${c.file}.pdf`);
    expect(p.pages).toEqual([1, c.pages]);
    expect(p.keyPages).toEqual([1, 2]);
    expect(p.sourceFile).toBe(`MPSC-${c.id}-${c.code}`);
    expect(p.provisionalKey).toBeUndefined();
    expect(PAPERS).toContain(p);
  });

  it("holds the Group B papers to the fixed Group B & C chapter list", () => {
    for (const id of ["2015-aso", "2015-sti", "2016-aso", "2016-sti", "2016-psi"]) {
      expect(requirePaper(id).chapters).toBe(GBC_CHAPTERS);
    }
  });

  it("adds the Marathi and English sections (Mains chapter lists) only for the 2017 Group C papers", () => {
    for (const id of ["2017-c-clerk", "2017-c-ta"]) {
      const chapters = requirePaper(id).chapters!;
      expect(Object.keys(chapters).sort()).toEqual([...Object.keys(GBC_CHAPTERS), "English", "Marathi"].sort());
      expect(chapters.Marathi).toBe(FSP_CHAPTERS.Marathi);
      expect(chapters.English).toBe(FSP_CHAPTERS.English);
    }
    expect(GBC_CHAPTERS.Marathi).toBeUndefined();
  });

  it("names only the seven Group B & C subjects, each chapter once, with no drifted duplicates", () => {
    expect(Object.keys(GBC_CHAPTERS).sort()).toEqual(
      ["Current Affairs", "Economics", "General Science", "Geography", "History", "Polity", "Reasoning and Aptitude"]
    );
    const all = Object.values(GBC_CHAPTERS).flat();
    expect(new Set(all).size).toBe(all.length);
    // The live bank holds both spellings; new papers use the first of each pair only.
    for (const drifted of ["Local Self Government", "Maharashtra Economy", "Awards and Honours", "Defence", "Science and Technology"]) {
      expect(all).not.toContain(drifted);
    }
  });
});

describe("MPSC State Services CSAT Paper II registry", () => {
  it("registers the CSAT booklets on file, 2017 included since 2026-12-08", () => {
    expect(SSP_CSAT_PAPERS.map((p) => p.pyqYear).sort()).toEqual([2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026]);
  });

  it("puts CSAT under the State Services exam row, 80 questions, with its own chapter list", () => {
    for (const p of SSP_CSAT_PAPERS) {
      expect(p.exam).toBe("ssp");
      expect(questionCount(p)).toBe(80);
      expect(p.chapters).toBe(SSP_CSAT_CHAPTERS);
      expect(p.pyqNote).toMatch(/^CSAT Paper II · /);
    }
  });

  it("files Comprehension under two skill chapters, not passage themes (notes re-cut, 2026-12-15)", () => {
    expect(SSP_CSAT_CHAPTERS.Comprehension).toEqual(["Reading Comprehension", "Language Comprehension"]);
  });

  it("keeps GS Paper I at 100 questions on the GS chapter list", () => {
    for (const p of SSP_PAPERS) {
      expect(questionCount(p)).toBe(100);
      expect(p.chapters).toBe(SSP_CHAPTERS);
    }
  });

  it("dates each CSAT paper on the same day as that year's GS Paper I (both papers sit together)", () => {
    for (const c of SSP_CSAT_PAPERS) {
      const gs = SSP_PAPERS.find((p) => p.pyqYear === c.pyqYear)!;
      expect(c.date).toBe(gs.date);
    }
  });

  it("gives every CSAT paper its own booklet and key PDF", () => {
    expect(new Set(SSP_CSAT_PAPERS.map((p) => p.sourcePdf)).size).toBe(SSP_CSAT_PAPERS.length);
    expect(new Set(SSP_CSAT_PAPERS.map((p) => p.keyPdf)).size).toBe(SSP_CSAT_PAPERS.length);
  });

  it("reads 2017 and 2018 from their own booklets (the 2018 one was once mislabelled paper-2017.pdf)", () => {
    expect(requirePaper("ssp-csat-2017").sourcePdf).toMatch(/paper-2017\.pdf$/);
    expect(requirePaper("ssp-csat-2017").keyPdf).toMatch(/key-2017\.pdf$/);
    expect(requirePaper("ssp-csat-2018").sourcePdf).toMatch(/paper-2018\.pdf$/);
    expect(requirePaper("ssp-csat-2018").keyPdf).toMatch(/key-2018\.pdf$/);
  });

  it("includes CSAT in ALL_PAPERS with unique ids and source_file labels", () => {
    for (const p of SSP_CSAT_PAPERS) expect(ALL_PAPERS).toContain(p);
    expect(new Set(ALL_PAPERS.map((p) => p.sourceFile)).size).toBe(ALL_PAPERS.length);
  });
});

describe("MPSC Forest + Agriculture Service Prelims registry", () => {
  it("registers the four Forest booklets and five Agriculture booklets in the merged mains scan", () => {
    expect(FSP_PAPERS.map((p) => p.pyqYear)).toEqual([2014, 2016, 2017, 2018]);
    expect(ASP_PAPERS.map((p) => p.pyqYear)).toEqual([2011, 2012, 2016, 2017, 2018]);
    expect(FSP_PAPERS.every((p) => p.exam === "fsp")).toBe(true);
    expect(ASP_PAPERS.every((p) => p.exam === "asp")).toBe(true);
    expect(EXAMS.fsp.name).toBe("MPSC Forest Service Prelims");
    expect(EXAMS.asp.name).toBe("MPSC Agriculture Service Prelims");
  });

  it("tiles pages 741-1081 booklet then key, with no gap or overlap (pp.711-740 are the duplicate 2018 Group B paper)", () => {
    const spans = [...FSP_PAPERS, ...ASP_PAPERS].flatMap((p) => [p.pages, p.keyPages]).sort((a, b) => a[0] - b[0]);
    expect(spans[0][0]).toBe(741);
    expect(spans[spans.length - 1][1]).toBe(1081);
    for (let i = 1; i < spans.length; i++) expect(spans[i][0]).toBe(spans[i - 1][1] + 1);
    for (const p of [...FSP_PAPERS, ...ASP_PAPERS]) expect(p.keyPages[0]).toBe(p.pages[1] + 1);
  });

  it("reads each key from the same scan as its booklet", () => {
    for (const p of [...FSP_PAPERS, ...ASP_PAPERS]) {
      expect(p.keyPdf).toBeUndefined();
      expect(p.sourcePdf).toMatch(/All PYQ mar eng/);
    }
  });

  it("knows the two 200-question Agriculture papers (2011, 2012); the rest are 100", () => {
    expect(ASP_PAPERS.filter((p) => questionCount(p) === 200).map((p) => p.id)).toEqual(["asp-2011", "asp-2012"]);
    expect(FSP_PAPERS.every((p) => questionCount(p) === 100)).toBe(true);
  });

  it("holds both exams to a fixed list with the language sections, aptitude and GS; only Agriculture adds its own head", () => {
    for (const p of FSP_PAPERS) expect(p.chapters).toBe(FSP_CHAPTERS);
    for (const p of ASP_PAPERS) expect(p.chapters).toBe(ASP_CHAPTERS);
    for (const s of ["Marathi", "English", "Reasoning and Aptitude", "History", "Environment"]) {
      expect(FSP_CHAPTERS[s]?.length).toBeGreaterThan(0);
      expect(ASP_CHAPTERS[s]).toBe(FSP_CHAPTERS[s]);
    }
    expect(FSP_CHAPTERS.Agriculture).toBeUndefined();
    expect(ASP_CHAPTERS.Agriculture.length).toBeGreaterThan(0);
  });

  it("keeps ids and source_file labels unique across every MPSC Prelims exam", () => {
    expect(ALL_PAPERS).toHaveLength(PAPERS.length + SSP_PAPERS.length + SSP_CSAT_PAPERS.length + FSP_PAPERS.length + ASP_PAPERS.length);
    expect(new Set(ALL_PAPERS.map((p) => p.id)).size).toBe(ALL_PAPERS.length);
    expect(new Set(ALL_PAPERS.map((p) => p.sourceFile)).size).toBe(ALL_PAPERS.length);
    expect(requirePaper("fsp-2018").code).toBe("K11");
    expect(requirePaper("asp-2011").provisionalKey).toBe(true);
  });
});

describe("MPSC questions left out on purpose", () => {
  it("expects every number of a whole paper", () => {
    expect(expectedNumbers(requirePaper("fsp-2018"))).toHaveLength(100);
  });

  it("leaves fsp-2016 Q7 out of what merge and commit expect, with its reason on record", () => {
    const p = requirePaper("fsp-2016");
    const nums = expectedNumbers(p);
    expect(nums).toHaveLength(99);
    expect(nums).not.toContain(7);
    expect(p.omitted?.[7]).toMatch(/\S/);
  });
});
