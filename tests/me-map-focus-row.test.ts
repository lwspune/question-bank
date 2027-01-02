import { describe, it, expect } from "vitest";
import { focusDefaultExam } from "@/lib/me/mapNav";

/**
 * Which exam the Map opens on when no link names one (owner, 2026-12-14): the
 * map's own pick when it is in Focus, else the first Focus exam it has. The
 * exam row this used to fill went on 2027-01-02 (tests/me-exam-picks.test.ts).
 */
const focusExams = ["NDA", "Maharashtra HSC Class 12", "MHT-CET"];

describe("focusDefaultExam", () => {
  it("keeps the map's own pick when it is in Focus", () => {
    expect(focusDefaultExam({ navExams: ["MHT-CET", "NDA"], focusExams, selectedExam: "NDA" })).toBe("NDA");
  });
  it("opens the first Focus exam, in the map's order, when the pick is outside Focus", () => {
    expect(
      focusDefaultExam({ navExams: ["CDS", "MHT-CET", "NDA"], focusExams, selectedExam: "CDS" })
    ).toBe("MHT-CET");
  });
  it("no Focus list, or none of it on the map: the map's own pick", () => {
    expect(focusDefaultExam({ navExams: ["CDS", "NDA"], focusExams: [], selectedExam: "CDS" })).toBe("CDS");
    expect(focusDefaultExam({ navExams: ["CDS"], focusExams, selectedExam: "CDS" })).toBe("CDS");
  });
});
