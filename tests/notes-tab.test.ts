/**
 * The Notes tab, an exam's subject buttons and the /notes list on a phone
 * (owner, 2026-12-30): the tab opens the exam the page is about, the buttons
 * drop the repeated exam name, and each exam on /notes is one row.
 */
import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { notesTabHref } from "@/lib/notes/tabHref";
import { tabPrefixes } from "@/lib/notes/examHub";
import { getNotesExamGroups } from "@/lib/notes/notesNav";
import { examFromPath } from "@/lib/exam/examFromPath";
import NotesHubChapters from "@/app/notes/_components/NotesHubChapters";
import NotesExamFold from "@/app/notes/_components/NotesExamFold";

const withNotes = getNotesExamGroups().map((g) => g.slug);

describe("notesTabHref", () => {
  const tab = (path: string | null, examSlug: string | null = null, notesHref = "/notes") =>
    notesTabHref({ notesHref, examSlug, path, notesSlugs: withNotes });

  it("opens the notes of the exam the page is about", () => {
    expect(tab("/questions/mh-hsc-12")).toBe("/notes/mh-hsc-12");
    expect(tab("/homework/exam/nda")).toBe("/notes/nda");
    expect(tab("/mock/exam/cds")).toBe("/notes/cds");
  });

  it("goes up from a subject or chapter to the exam, and from the exam page to every exam", () => {
    expect(tab("/notes/mh-hsc-12-physics")).toBe("/notes/mh-hsc-12");
    expect(tab("/notes/mh-hsc-12-physics/oscillations")).toBe("/notes/mh-hsc-12");
    expect(tab("/notes/mh-hsc-12")).toBe("/notes");
    expect(tab("/notes/mh-hsc-12/")).toBe("/notes");
  });

  it("keeps the full list where the page names no exam, one with no notes, or an intl one", () => {
    expect(tab("/")).toBe("/notes");
    expect(tab("/notes")).toBe("/notes");
    expect(tab("/board/cbse-11")).toBe("/notes");
    expect(notesTabHref({ notesHref: "/notes", examSlug: null, path: "/notes/imat", notesSlugs: ["imat"] })).toBe("/notes");
    expect(tab(null)).toBe("/notes");
  });

  it("lets a saved exam win, with or without notes", () => {
    expect(tab("/questions/mh-hsc-12", "nda", "/notes/nda")).toBe("/notes/nda");
    expect(tab("/questions/mh-hsc-12", "cbse-11", "/notes")).toBe("/notes");
  });

  it("never sends a notes subject to an exam that does not list it", () => {
    const wrong = getNotesExamGroups().flatMap((g) => g.subjects.map((s) => s.subjectRoute)).filter((route) => {
      const exam = examFromPath(`/notes/${route}`);
      const group = getNotesExamGroups().find((g) => g.slug === exam);
      return exam !== null && !group?.subjects.some((s) => s.subjectRoute === route);
    });
    expect(wrong).toEqual([]);
  });
});

describe("tabPrefixes", () => {
  const short = (labels: string[], exam: string) => tabPrefixes(labels, exam).map((p, i) => labels[i].slice(p.length));

  it("finds the exam name a button repeats", () => {
    expect(short(["HSC Physics", "HSC Maths"], "MH HSC 12")).toEqual(["Physics", "Maths"]);
    expect(short(["SSC Science Part 2", "SSC Algebra"], "MH SSC 10")).toEqual(["Science Part 2", "Algebra"]);
    expect(short(["MPSC State Services History", "MPSC State Services Polity"], "MPSC State Services Prelims")).toEqual(["History", "Polity"]);
    expect(short(["RMS Class 6 Maths", "RMS Class 6 GK"], "RMS CET Class 6")).toEqual(["Maths", "GK"]);
    expect(short(["KEAM Engineering Physics", "KEAM Engineering Chemistry"], "KEAM Pharmacy")).toEqual(["Physics", "Chemistry"]);
    expect(short(["CTET CDP", "English"], "CTET Paper II")).toEqual(["CDP", "English"]);
  });

  it("leaves a subject's own words alone and never empties a name", () => {
    expect(short(["Science", "Social Science"], "CBSE Class 10")).toEqual(["Science", "Social Science"]);
    expect(short(["General Science", "General Knowledge"], "SPI")).toEqual(["General Science", "General Knowledge"]);
    expect(short(["Paper 1"], "UGC NET")).toEqual(["Paper 1"]);
    expect(short(["CTET"], "CTET Paper I")).toEqual(["CTET"]);
  });

  it("gives every live exam distinct, non-empty button names", () => {
    for (const g of getNotesExamGroups()) {
      const names = short(g.subjects.map((s) => s.subjectDisplay), g.displayName);
      expect(names.every((n) => n.trim().length > 0), g.slug).toBe(true);
      expect(new Set(names).size, g.slug).toBe(names.length);
    }
  });
});

describe("the pages", () => {
  it("hides the repeated exam name on phones only, so it stays in the HTML", () => {
    const subject = (name: string) => ({
      subjectRoute: name, subjectDisplay: `HSC ${name}`, tabLabel: `HSC ${name}`, tabPrefix: "HSC ", startHereSlug: null,
      chapters: [{ slug: "a", name: "A", subtopicCount: 1, count: 0, href: "/notes/x/a" }],
    });
    const html = renderToStaticMarkup(createElement(NotesHubChapters, { examSlug: "mh-hsc-12", subjects: [subject("Physics"), subject("Maths")] }));
    expect(html).toContain('<span class="max-sm:hidden">HSC </span>Physics');
  });

  it("shows an exam on /notes as a closed row on a phone, with every link in the HTML", () => {
    const li = createElement("li", null, createElement("a", { href: "/notes/nda-maths" }, "NDA Maths"));
    const html = renderToStaticMarkup(createElement(NotesExamFold, { slug: "nda", label: "NDA", subjectCount: 5, children: li }));
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain("5 subjects");
    expect(html).toContain('href="/notes/nda"');
    expect(html).toContain('href="/notes/nda-maths"');
  });
});
