import { describe, expect, it } from "vitest";
import { STUDENT_QUOTES, HOME_QUOTE_LIMIT, homeQuotes, quoteAttribution } from "@/lib/testimonials/quotes";

/**
 * The "What students say" quotes (2026-12-23). The repo is public and these
 * are real students' words, so the file may hold their words, a first name
 * and a label, and nothing that could reach them: no phone number, email or
 * surname.
 */
describe("student quotes: what the file may hold", () => {
  it("has quotes, each with words and a label", () => {
    expect(STUDENT_QUOTES.length).toBeGreaterThan(0);
    for (const q of STUDENT_QUOTES) {
      expect(q.text.trim().length, q.id).toBeGreaterThan(0);
      expect(q.text.length, q.id).toBeLessThanOrEqual(320);
      expect(q.label.trim().length, q.id).toBeGreaterThan(0);
    }
  });

  it("ids are unique", () => {
    const ids = STUDENT_QUOTES.map((q) => q.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("carries no phone number or email anywhere", () => {
    for (const q of STUDENT_QUOTES) {
      for (const field of [q.text, q.label, q.firstName ?? "", q.student]) {
        expect(field, q.id).not.toMatch(/\d[\d\s-]{6,}\d/);
        expect(field, q.id).not.toContain("@");
      }
    }
  });

  it("a name is one capitalised first name, never a surname", () => {
    for (const q of STUDENT_QUOTES) {
      if (q.firstName === undefined) continue;
      expect(q.firstName, q.id).toMatch(/^[A-Z][a-z]+$/);
    }
  });

  it("has no em or en dash, in line with the voice rule", () => {
    for (const q of STUDENT_QUOTES) expect(q.text + q.label, q.id).not.toMatch(/[\u2013\u2014]/);
  });
});

describe("homeQuotes", () => {
  it("returns at most the limit, all marked for home, in file order", () => {
    const home = homeQuotes();
    expect(home.length).toBeGreaterThan(0);
    expect(home.length).toBeLessThanOrEqual(HOME_QUOTE_LIMIT);
    expect(home.every((q) => q.onHome)).toBe(true);
    const order = STUDENT_QUOTES.filter((q) => q.onHome).map((q) => q.id);
    expect(home.map((q) => q.id)).toEqual(order.slice(0, HOME_QUOTE_LIMIT));
  });

  it("never shows the same student twice on the homepage", () => {
    const students = homeQuotes().map((q) => q.student);
    expect(new Set(students).size).toBe(students.length);
  });

  it("marks no more quotes for home than it shows", () => {
    expect(STUDENT_QUOTES.filter((q) => q.onHome).length).toBeLessThanOrEqual(HOME_QUOTE_LIMIT);
  });
});

describe("quoteAttribution", () => {
  it("puts the first name before the label", () => {
    expect(
      quoteAttribution({ id: "x", student: "s", text: "t", firstName: "Avinash", label: "Cleared NDA 2 2026 (written)", source: "whatsapp" }),
    ).toBe("Avinash · Cleared NDA 2 2026 (written)");
  });

  it("is the label alone without a name", () => {
    expect(quoteAttribution({ id: "x", student: "s", text: "t", label: "NDA aspirant", source: "feedback" })).toBe("NDA aspirant");
  });
});
