/**
 * Chapter counts for notes that serve several exams (lib/notes/alsoExamCounts.ts, 2026-12-30).
 * MPSC Forest Service's notes page said "60 past questions" on idioms: Group C Mains' number, the
 * exam the shared Marathi chapters are registered under.
 */
import { describe, it, expect, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";

const TAX: Record<string, { examId: string; subjectId: string; chapters: Map<string, { id: string }> }> = {
  Home: { examId: "h", subjectId: "hs", chapters: new Map([["Samas", { id: "h1" }], ["Kaal", { id: "h2" }]]) },
  Also: { examId: "a", subjectId: "as", chapters: new Map([["Samas", { id: "a1" }], ["Kaal", { id: "a2" }]]) },
};
const COUNTS: Record<string, number> = { h1: 9, h2: 4, a1: 5, a2: 2 };

vi.mock("@/lib/notes/taxonomyCache", () => ({
  getNotesTaxonomy: async (_c: unknown, exam: string) => {
    if (!TAX[exam]) throw new Error("no such exam");
    return TAX[exam];
  },
}));
vi.mock("@/lib/notes/chapterCounts", () => ({
  loadChapterPyqCounts: async (_c: unknown, a: { chapterIds: string[] }) => new Map(a.chapterIds.map((id) => [id, COUNTS[id]])),
}));

const { loadChapterCountsByName } = await import("@/lib/notes/alsoExamCounts");
const client = {} as SupabaseClient;
const read = (chapters: { chapterName: string; exams: string[] }[]) =>
  loadChapterCountsByName(client, { subjectName: "Marathi", chapters, kind: "pyq" }).then((m) => Object.fromEntries(m));

describe("loadChapterCountsByName", () => {
  it("counts one exam's own questions", async () => {
    expect(await read([{ chapterName: "Samas", exams: ["Also"] }, { chapterName: "Kaal", exams: ["Also"] }])).toEqual({ Samas: 5, Kaal: 2 });
  });

  it("adds up the exams each chapter serves, and only those", async () => {
    expect(await read([{ chapterName: "Samas", exams: ["Home", "Also"] }, { chapterName: "Kaal", exams: ["Home"] }])).toEqual({ Samas: 14, Kaal: 4 });
  });

  it("leaves out a chapter the exam lacks, and fails rather than cache a page of wrong numbers", async () => {
    expect(await read([{ chapterName: "Samas", exams: ["Home"] }, { chapterName: "Vrutta", exams: ["Home"] }])).toEqual({ Samas: 9 });
    await expect(read([{ chapterName: "Samas", exams: ["Home", "Gone"] }])).rejects.toThrow();
  });
});
