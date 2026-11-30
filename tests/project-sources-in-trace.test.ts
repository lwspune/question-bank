/**
 * scripts/notes/check-build.ts flags a route whose trace lists many of the PROJECT's own
 * sources (the sign of a whole-project trace). On 2026-11-30 its first version counted any
 * path containing `src/...ts`, so the three export routes, which ship pdf-lib and KaTeX
 * (both carry TypeScript under their own src/), were flagged at 23 "project sources" and the
 * deploy was stopped though every function was a normal size (largest 103 MB).
 * Only files that resolve, from the trace's folder, to <repo>/src/ count.
 */
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projectSourcesInTrace } from "../scripts/lib/notesContentFilesRoutes";

const REPO = path.resolve("/repo");
const TRACE_DIR = path.join(REPO, ".next/server/app/api/export");

describe("projectSourcesInTrace", () => {
  it("counts the project's own src/ TypeScript files", () => {
    const files = ["../../../../../src/lib/a.ts", "../../../../../src/app/b.tsx", "../../../chunks/x.js"];
    expect(projectSourcesInTrace(TRACE_DIR, REPO, files)).toBe(2);
  });

  it("ignores TypeScript that packages ship under their own src/", () => {
    const files = [
      "../../../../../node_modules/pdf-lib/src/api/PDFDocument.ts",
      "../../../../../node_modules/katex/src/katex.ts",
      "../../../../../node_modules/.pnpm/x/node_modules/y/src/z.ts",
    ];
    expect(projectSourcesInTrace(TRACE_DIR, REPO, files)).toBe(0);
  });

  it("ignores non-TypeScript files under src/ (fonts the PDF export reads)", () => {
    expect(projectSourcesInTrace(TRACE_DIR, REPO, ["../../../../../src/lib/export/pdf/fonts/a.woff2"])).toBe(0);
  });
});
