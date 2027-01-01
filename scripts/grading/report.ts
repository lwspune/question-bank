/**
 * The ONE place a checked sheet becomes marked pages and a report PDF (owner,
 * 2027-01-02: one flow for both). A student's own sheet (grading:preview) and a
 * tracker written test (grading:offline, by API or --session) both end here, so
 * anything added to the report reaches both without porting. Chapter-wise
 * strength is a required input: no report goes out without deciding it.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { SheetChapters } from "../../src/lib/answerSheets/chapterStrength";
import { reportPayload, type SheetCheck } from "../../src/lib/answerSheets/marking";
import { runPages } from "./inbox";

/** "2 Jan 2027", in IST. */
export const dayLabel = (at = new Date()) =>
  at.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" });

/** Draws `dir`/preview/NN.jpg and report.pdf afresh; returns the drawn pages. */
export function drawReport(input: {
  dir: string;
  title: string;
  totalMax: number;
  check: Extract<SheetCheck, { ok: true }>;
  chapters: SheetChapters;
  /** When it was first checked, for a rebuild; today otherwise. */
  gradedOn?: string;
}): string[] {
  const { dir, title, totalMax, check, chapters } = input;
  const out = join(dir, "preview");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });
  writeFileSync(join(out, "marks.json"), check.payloadJson);
  const drawn = runPages("draw", dir) as string[];
  const payload = reportPayload({ title, gradedOn: input.gradedOn ?? dayLabel(), totalMax, check, chapters });
  writeFileSync(join(out, "report.json"), JSON.stringify(payload));
  runPages("report", dir);
  return drawn;
}
