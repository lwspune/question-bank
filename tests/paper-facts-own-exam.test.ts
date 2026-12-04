/**
 * The past-papers and syllabus pages read only their own exam's mocks
 * (2026-12-04): examIdForName turns the exam's name into its id from the
 * cached slug -> id map; with no id the loader falls back to the full list.
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { examIdForName } from "@/lib/mocks/ownExam";

describe("examIdForName", () => {
  it("finds the exam's id through its slug", () => {
    expect(examIdForName("NDA", { nda: "id-nda", cds: "id-cds" })).toBe("id-nda");
  });

  it("is null for an unknown name or an exam the map has no id for", () => {
    expect(examIdForName("No Such Exam", { nda: "id-nda" })).toBeNull();
    expect(examIdForName("NDA", { nda: null })).toBeNull();
    expect(examIdForName("NDA", {})).toBeNull();
  });
});

describe("pastPapersOf reads one exam", () => {
  it("asks for its own exam's mocks, the full list only as a fallback", () => {
    const src = readFileSync(join(__dirname, "..", "src/lib/mocks/paperFactsServer.ts"), "utf8");
    const body = src.slice(src.indexOf("export const pastPapersOf"), src.indexOf("export async function chapterHrefs"));
    expect(body).toMatch(/getPublishedMocksOfExam\(/);
    expect(body).toMatch(/examIdForName\(/);
  });
});
