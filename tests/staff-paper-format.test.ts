/**
 * Institute staff choose Word or PDF for the Question Paper and Answer Key in
 * /browse's download box (2026-12-24). A teacher whose viewer garbled the
 * two-column Word file (Google Docs, phone viewers) can take the PDF, and the
 * box remembers the choice on that browser. Everyone else keeps the format the
 * gate grants (the PDF), whatever is stored.
 */
import { describe, it, expect } from "vitest";
import { paperFormatFor, readStaffFormat, STAFF_FORMAT_KEY } from "@/lib/export/staffFormat";
import { chooseFormat, resolveExportAccess } from "@/lib/export/access";

describe("readStaffFormat: the remembered choice", () => {
  it("reads a stored PDF or Word choice", () => {
    expect(readStaffFormat("pdf")).toBe("pdf");
    expect(readStaffFormat("docx")).toBe("docx");
  });

  it("defaults to Word when nothing, or nonsense, is stored", () => {
    for (const stored of [null, "", "PDF", "exe", "{}", " pdf"]) {
      expect(readStaffFormat(stored)).toBe("docx");
    }
  });

  it("is stored under an underscore key, like the site's other names", () => {
    expect(STAFF_FORMAT_KEY).toBe("qb_staff_paper_format");
  });
});

describe("paperFormatFor: what the box shows and sends", () => {
  it("gives staff their choice", () => {
    expect(paperFormatFor({ granted: "docx", isStaff: true, choice: "pdf" })).toBe("pdf");
    expect(paperFormatFor({ granted: "docx", isStaff: true, choice: "docx" })).toBe("docx");
  });

  it("keeps everyone else on what the gate granted, whatever is stored", () => {
    expect(paperFormatFor({ granted: "pdf", isStaff: false, choice: "docx" })).toBe("pdf");
    expect(paperFormatFor({ granted: "pdf", isStaff: false, choice: "pdf" })).toBe("pdf");
  });

  it("agrees with the server's chooseFormat for every case, so the file matches its name", () => {
    for (const isStaff of [true, false]) {
      for (const choice of ["pdf", "docx"] as const) {
        const granted = isStaff ? "docx" : "pdf";
        expect(paperFormatFor({ granted, isStaff, choice })).toBe(
          chooseFormat({ granted, isStaff, requested: choice })
        );
      }
    }
  });
});

describe("a staff PDF stays unbranded", () => {
  it("the gate grants staff an unbranded paper and key, so the PDF carries no watermark either", () => {
    for (const kind of ["paper", "key"] as const) {
      const access = resolveExportAccess({ kind, isSignedIn: true, isStaff: true });
      expect(access.allowed).toBe(true);
      if (access.allowed) expect(access.branded).toBe(false);
    }
  });
});
