/**
 * How an exam twin names its paper: the sitting the student knows, reusing the
 * homework plans' labels (lib/homework/sittings.ts) so the two never disagree.
 */
import { describe, it, expect } from "vitest";
import { twinPaper } from "@/lib/crossExam/paper";

describe("twinPaper", () => {
  it("names an NDA paper by sitting, newest ordering last month first", () => {
    expect(twinPaper("NDA", 2023, "September", null)).toEqual({
      examLabel: "NDA",
      paper: "NDA 2 2023",
      paperOrder: 202309,
    });
    expect(twinPaper("NDA", 2019, "April", null).paper).toBe("NDA 1 2019");
  });

  it("prefixes an MHT-CET shift with the exam", () => {
    expect(twinPaper("MHT-CET", 2025, "May", "10th May Shift 2")).toMatchObject({
      examLabel: "MHT-CET",
      paper: "MHT-CET 10 May 2025 S2",
      paperOrder: 202505,
    });
  });

  it("names a JEE Mains paper by its day (and shift from 2026), ordered by the date in the note", () => {
    // JEE rows carry no pyq_month: the date lives in the note alone.
    expect(twinPaper("JEE Mains", 2024, null, "29 January 2024")).toEqual({
      examLabel: "JEE Mains",
      paper: "JEE Mains 29 Jan 2024",
      paperOrder: 202401.29,
    });
    expect(twinPaper("JEE Mains", 2026, null, "2 Apr 2026 Shift 1")).toMatchObject({
      paper: "JEE Mains 2 Apr 2026 S1",
      paperOrder: 202604.02,
    });
    expect(twinPaper("JEE Mains", 2022, null, "14 June 2022").paper).toBe("JEE Mains 14 Jun 2022");
    expect(twinPaper("JEE Mains", 2021, null, "2021 Compilation Paper 13")).toMatchObject({
      paper: "JEE Mains 2021 Paper 13",
      paperOrder: 202100,
    });
    // A later day of the same month sorts as newer.
    const a = twinPaper("JEE Mains", 2025, null, "22 Jan 2025").paperOrder;
    const b = twinPaper("JEE Mains", 2025, null, "29 Jan 2025").paperOrder;
    expect(b).toBeGreaterThan(a);
    expect(twinPaper("JEE Mains", 2025, null, "2 Apr 2025").paperOrder).toBeGreaterThan(b);
  });

  it("falls back to exam, month and year for an exam without its own labeller", () => {
    expect(twinPaper("NEET", 2023, null, null)).toMatchObject({ paper: "NEET 2023", paperOrder: 202300 });
    expect(twinPaper("JEE Mains", 2019, null, "year-only reprint")).toMatchObject({ paper: "JEE Mains 2019", paperOrder: 201900 });
  });

  it("never throws on a row its labeller cannot read", () => {
    expect(twinPaper("NDA", 2021, null, null).paper).toBe("NDA 2021");
    expect(twinPaper("MHT-CET", 2024, "May", "no shift here").paper).toBe("MHT-CET May 2024");
  });
});
