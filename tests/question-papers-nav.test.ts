import { describe, it, expect } from "vitest";
import type { PaperListing } from "@/lib/questionPapers/listing";
import {
  paperNextStep,
  paperGroupHref,
  paperSectionLinks,
} from "@/lib/questionPapers/paperNav";
import { pyqsTabStorageKey } from "@/lib/pyqs/tabHref";
import { paperPageCopy } from "@/lib/questionPapers/paperLanguages";

const paper = (over: Partial<PaperListing>): PaperListing => ({
  id: "p",
  examId: "e",
  subjectId: "s",
  subjectName: "Chemistry",
  slug: "2026-february",
  groupSlug: "2026-february",
  setNumber: null,
  year: 2026,
  sitting: "February",
  paperCode: null,
  title: "Chemistry February 2026",
  totalMarks: 70,
  durationMinutes: 180,
  ...over,
});

// A Maharashtra subject as the subject page lists it: newest year first,
// sittings within a year in the subject page's own order.
const mh = [
  paper({ id: "1", slug: "2024-july", groupSlug: "2024-july", year: 2024, sitting: "July" }),
  paper({ id: "2", slug: "2026-june", groupSlug: "2026-june", sitting: "June" }),
  paper({ id: "3", slug: "2025-february", groupSlug: "2025-february", year: 2025 }),
  paper({ id: "4", slug: "2026-february", groupSlug: "2026-february" }),
  paper({ id: "5", slug: "2025-july", groupSlug: "2025-july", year: 2025, sitting: "July" }),
  paper({ id: "6", slug: "2024-february", groupSlug: "2024-february", year: 2024 }),
  paper({ id: "7", slug: "2023-march", groupSlug: "2023-march", year: 2023, sitting: "March" }),
];

describe("paperNextStep — where the end of a paper leads", () => {
  it("names the next paper in the subject page's order", () => {
    const step = paperNextStep(mh, "2026-february");
    expect(step.next).toEqual({ groupSlug: "2026-june", label: "2026 June" });
    expect(step.nextIsNewest).toBe(false);
  });

  it("goes back to the newest paper from the oldest one", () => {
    const step = paperNextStep(mh, "2023-march");
    expect(step.next).toEqual({ groupSlug: "2026-february", label: "2026 February" });
    expect(step.nextIsNewest).toBe(true);
  });

  it("lists the papers after the next one, wrapping, capped, never this paper", () => {
    const step = paperNextStep(mh, "2025-july", 4);
    expect(step.next?.groupSlug).toBe("2024-february");
    expect(step.more.map((p) => p.groupSlug)).toEqual(["2024-july", "2023-march", "2026-february", "2026-june"]);
    expect(step.total).toBe(7);
  });

  it("shows five more papers by default", () => {
    expect(paperNextStep(mh, "2026-february").more.map((p) => p.label)).toEqual([
      "2025 February",
      "2025 July",
      "2024 February",
      "2024 July",
      "2023 March",
    ]);
  });

  it("counts a CBSE code once, whatever its sets", () => {
    const cbse = [
      paper({ id: "a", slug: "2026-55-1-1", groupSlug: "2026-55-1", setNumber: 1, paperCode: "55/1/1", sitting: null }),
      paper({ id: "b", slug: "2026-55-1-2", groupSlug: "2026-55-1", setNumber: 2, paperCode: "55/1/2", sitting: null }),
      paper({ id: "c", slug: "2026-55-2-1", groupSlug: "2026-55-2", setNumber: 1, paperCode: "55/2/1", sitting: null }),
    ];
    const step = paperNextStep(cbse, "2026-55-1");
    expect(step.next).toEqual({ groupSlug: "2026-55-2", label: "2026 55/2" });
    expect(step.more).toEqual([]);
    expect(step.total).toBe(2);
  });

  it("has no next paper when the subject has one paper", () => {
    const step = paperNextStep([mh[3]], "2026-february");
    expect(step).toEqual({ next: null, nextIsNewest: false, more: [], total: 1 });
  });

  it("does not print the year twice when the year is the paper's only name", () => {
    const bare = [
      paper({ id: "a", slug: "2025", groupSlug: "2025", year: 2025, sitting: null }),
      paper({ id: "b", slug: "2024", groupSlug: "2024", year: 2024, sitting: null }),
    ];
    expect(paperNextStep(bare, "2025").next?.label).toBe("2024");
  });
});

describe("paperGroupHref — a link to another paper keeps the page's language", () => {
  const base = "/question-papers/up-board-12/chemistry";
  it("goes to the paper's own URL on the paper's own URL", () => {
    expect(paperGroupHref(base, "2025-347-dz", null, new Set(["2025-347-dz"]))).toBe(`${base}/2025-347-dz`);
  });
  it("goes to the same language when that paper has it", () => {
    expect(paperGroupHref(base, "2025-347-dz", "en", new Set(["2025-347-dz"]))).toBe(`${base}/2025-347-dz/en`);
  });
  it("falls back to the paper's own URL when that paper has no such language", () => {
    expect(paperGroupHref(base, "2024-347-dz", "en", new Set(["2025-347-dz"]))).toBe(`${base}/2024-347-dz`);
  });
});

describe("paperSectionLinks — the sections a student can jump to", () => {
  const item = (section: string) => ({ section });
  it("lists each section once, in printed order, with the id its heading carries", () => {
    const links = paperSectionLinks(
      "2026-february",
      [
        { key: "A", title: "Section A", note: "1 mark each" },
        { key: "B", title: "Section B", note: "2 marks each · attempt any 8" },
      ],
      [item("A"), item("A"), item("B"), item("C")]
    );
    expect(links).toEqual([
      { id: "2026-february-sec-A", title: "Section A", note: "1 mark each" },
      { id: "2026-february-sec-B", title: "Section B", note: "2 marks each · attempt any 8" },
      { id: "2026-february-sec-C", title: "Section C", note: "" },
    ]);
  });
});

describe("the PYQs page's remembered subject tab", () => {
  it("is keyed by exam, the key the PYQs page reads", () => {
    expect(pyqsTabStorageKey("mh-hsc-12")).toBe("qb_pyqs_tab:mh-hsc-12");
  });
});

describe("paperPageCopy — the end-of-paper card's words", () => {
  it("says one paper, not 'all 1 papers'", () => {
    const en = paperPageCopy("en");
    expect(en.allPapers(1, "Chemistry")).toBe("Chemistry papers");
    expect(en.allPapers(7, "Chemistry")).toBe("All 7 Chemistry papers");
  });
  it("has the card's words in every page language", () => {
    for (const lang of ["en", "hi", "mr", "ml"] as const) {
      const c = paperPageCopy(lang);
      for (const s of [c.nextStep, c.nextPaper, c.newestPaper, c.jumpTo, c.sectionsLabel]) expect(s.length).toBeGreaterThan(0);
      expect(c.morePapers("Chemistry")).toContain("Chemistry");
      expect(c.byChapter("Chemistry")).toContain("Chemistry");
    }
  });
});
