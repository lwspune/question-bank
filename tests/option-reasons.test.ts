/**
 * Wrong-option reasons (QUESTION_PAGES_SPEC.md section 8, owner 2026-12-01):
 * one short reason per WRONG option, or "no common reason" for a filler. This
 * is the pure core every batch file passes through before it is committed, and
 * that the later database commit will reuse: the shape, the writing rules
 * (8.4) and the writer-checker comparison (8.5).
 */
import { describe, it, expect } from "vitest";
import {
  MISTAKE_KINDS,
  CHECKED_HOW,
  REASON_MAX,
  validateEntry,
  validateQuestionEntries,
  type ReasonEntry,
} from "@/lib/optionReasons/validate";
import { compareDrafts, type DraftRow } from "@/lib/optionReasons/compare";

const Q = "11111111-1111-4111-8111-111111111111";
const HASH = "abc123";
const question = { id: Q, contentHash: HASH, options: [{ label: "A", isCorrect: true }, { label: "B", isCorrect: false }, { label: "C", isCorrect: false }] };

const entry = (over: Partial<ReasonEntry> = {}): ReasonEntry => ({
  question_id: Q,
  label: "B",
  content_hash: HASH,
  reason: "Forgetting to square the 2 gives 6, which is B.",
  no_common_reason: false,
  mistake_kind: "calculation_slip",
  checked_how: "recomputed",
  ...over,
});

describe("the shape", () => {
  it("names the mistake kinds and checks the spec lists", () => {
    expect(MISTAKE_KINDS).toEqual([
      "calculation_slip",
      "sign_or_units",
      "misread_question",
      "partial_answer",
      "mixed_up_fact",
      "rule_misapplied",
      "other",
    ]);
    expect(CHECKED_HOW).toEqual(["recomputed", "fact_checked", "both_agreed", "verifier_passed", "settled_by_hand"]);
    expect(REASON_MAX).toBe(200);
  });

  it("accepts a clean reason", () => {
    expect(validateEntry(entry(), question)).toEqual([]);
  });

  it("accepts no_common_reason with no reason text and no kind", () => {
    expect(validateEntry(entry({ reason: null, no_common_reason: true, mistake_kind: null }), question)).toEqual([]);
  });
});

describe("validateEntry refuses", () => {
  const problems = (over: Partial<ReasonEntry>) => validateEntry(entry(over), question).join(" | ");

  it("the key, an unknown label, or another question", () => {
    expect(problems({ label: "A" })).toMatch(/key/);
    expect(problems({ label: "E" })).toMatch(/not an option/);
    expect(problems({ question_id: "22222222-2222-4222-8222-222222222222" })).toMatch(/question/);
  });

  it("a hash that no longer matches the question", () => {
    expect(problems({ content_hash: "stale" })).toMatch(/hash/);
  });

  it("both a reason and no_common_reason, or neither", () => {
    expect(problems({ no_common_reason: true })).toMatch(/both/);
    expect(problems({ reason: null })).toMatch(/neither/);
    expect(problems({ reason: "   " })).toMatch(/neither/);
  });

  it("a reason with no mistake kind, or an unknown kind or check", () => {
    expect(problems({ mistake_kind: null })).toMatch(/mistake_kind/);
    expect(problems({ mistake_kind: "guess" as never })).toMatch(/mistake_kind/);
    expect(problems({ checked_how: "vibes" as never })).toMatch(/checked_how/);
  });

  it("a reason over 200 characters", () => {
    expect(problems({ reason: "x".repeat(REASON_MAX + 1) })).toMatch(/200/);
    expect(problems({ reason: "x".repeat(REASON_MAX) })).toBe("");
  });

  it("an em dash or a spaced dash", () => {
    expect(problems({ reason: "Forgetting the square — a common slip." })).toMatch(/dash/);
    expect(problems({ reason: "Forgetting the square – a common slip." })).toMatch(/dash/);
    expect(problems({ reason: "Forgetting the square -- a common slip." })).toMatch(/dash/);
    expect(problems({ reason: "A well-known self-check gives x - 1 = 0." })).toBe("");
  });

  it("a method note, or words about how the reason was made", () => {
    expect(problems({ reason: "Verified by PYQ Vault: the sign flips." })).toMatch(/method/);
    expect(problems({ reason: "The solver found that B comes from 2 + 3." })).toMatch(/method/);
    expect(problems({ reason: "[Answer worked out by PYQ Vault] B is 5." })).toMatch(/method/);
  });

  it("maths outside \\( \\), or an unclosed maths zone", () => {
    expect(problems({ reason: "Taking \\frac{1}{2} as 2 gives B." })).toMatch(/LaTeX/);
    expect(problems({ reason: "Taking \\(\\frac{1}{2}\\) as 2 gives B." })).toBe("");
    expect(problems({ reason: "Taking \\(x^2 as 2 gives B." })).toMatch(/LaTeX/);
    expect(problems({ reason: "Using $x^2$ gives B." })).toMatch(/LaTeX/);
  });

  it("names the student instead of the mistake", () => {
    expect(problems({ reason: "You forgot to square the 2." })).toMatch(/student/);
    expect(problems({ reason: "Students who forget to square the 2 get 6." })).toBe("");
  });
});

describe("validateQuestionEntries", () => {
  it("needs exactly one entry per wrong option", () => {
    const b = entry();
    const c = entry({ label: "C", reason: null, no_common_reason: true, mistake_kind: null });
    expect(validateQuestionEntries([b, c], question)).toEqual([]);
    expect(validateQuestionEntries([b], question).join(" ")).toMatch(/missing C/);
    expect(validateQuestionEntries([b, b, c], question).join(" ")).toMatch(/twice/);
  });
});

describe("compareDrafts", () => {
  const w = (label: string, kind: DraftRow["mistake_kind"], none = false): DraftRow => ({
    question_id: Q,
    label,
    no_common_reason: none,
    mistake_kind: none ? null : kind,
    reason: none ? null : `writer ${label}`,
  });

  it("agrees when both name the same kind, or both see no common reason", () => {
    const out = compareDrafts([w("B", "calculation_slip"), w("C", null, true)], [w("B", "calculation_slip"), w("C", null, true)]);
    expect(out.rows.map((r) => r.verdict)).toEqual(["agree", "agree"]);
    expect(out.agreement).toBe(1);
  });

  it("disagrees on a different kind, or when only one sees a reason, and flags a missing row", () => {
    const out = compareDrafts([w("B", "calculation_slip"), w("C", "mixed_up_fact")], [w("B", "sign_or_units"), w("C", null, true)]);
    expect(out.rows.map((r) => r.verdict)).toEqual(["kind_differs", "reason_vs_none"]);
    expect(out.agreement).toBe(0);
    const missing = compareDrafts([w("B", "calculation_slip")], []);
    expect(missing.rows[0].verdict).toBe("checker_missing");
  });
});
