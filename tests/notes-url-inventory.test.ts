/**
 * Every /notes URL, listed from the registries, must have a page; made-up ones must not
 * (ARCHITECTURE_SPEC.md 1.7).
 *
 * WHY: 1.7 replaces the 603 per-subject route files (201 subjects x 3) with one dynamic route
 * set. A route change is the kind of edit that can quietly drop a page search engines know, so
 * this list was written and passing on the OLD layout first, and has to pass unchanged on the new.
 * The second block is the clash guard: one folder serves both exam hubs and subject pages, so a
 * subject named like an exam (or "print") would silently become the other kind of page.
 */
import { describe, it, expect } from "vitest";
import { NOTES_CHAPTERS } from "@/lib/notes/chapters";
import { notesExamSlugs } from "@/lib/notes/notesNav";
import { appPageExists } from "./helpers/appRoutes";

const SUBJECTS = [...new Set(NOTES_CHAPTERS.map((c) => c.subjectRoute))].sort();
const EXAMS: string[] = [...notesExamSlugs()];

function inventory(): string[] {
  const urls = ["/notes", ...EXAMS.map((e) => `/notes/${e}`), ...SUBJECTS.map((s) => `/notes/${s}`)];
  for (const c of NOTES_CHAPTERS) {
    const base = `/notes/${c.subjectRoute}/${c.chapterSlug}`;
    urls.push(base, `/notes/print/${c.subjectRoute}/${c.chapterSlug}`, ...c.slugs.map((t) => `${base}/${t}`));
  }
  return urls;
}

describe("every notes URL has a page", () => {
  it("covers the whole registry (sanity: the list is the size we think)", () => {
    expect(SUBJECTS.length).toBeGreaterThan(190);
    expect(EXAMS.length).toBeGreaterThan(20);
    expect(inventory().length).toBeGreaterThan(10_000);
  });

  it("resolves every listed URL", () => {
    expect(inventory().filter((u) => !appPageExists(u))).toEqual([]);
  });

  it("rejects made-up URLs at every level", () => {
    const fake = [
      "/notes/zz-not-real",
      "/notes/nda-maths/zz-not-real",
      "/notes/nda-maths/statistics/zz-not-real",
      "/notes/nda/statistics", // an exam hub has no chapters under it
      "/notes/nda-maths/statistics/central-tendency/extra",
    ];
    expect(fake.filter((u) => appPageExists(u))).toEqual([]);
  });
});

describe("one folder serves exam hubs and subject pages, so their names must never clash", () => {
  it("no subject is named like an exam hub", () => {
    expect(SUBJECTS.filter((s) => EXAMS.includes(s))).toEqual([]);
  });

  it("no subject or exam is named print (the print route's own folder)", () => {
    expect([...SUBJECTS, ...EXAMS].filter((s) => s === "print")).toEqual([]);
  });
});
