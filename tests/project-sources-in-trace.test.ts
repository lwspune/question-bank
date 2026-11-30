/**
 * scripts/notes/check-build.ts flags a route whose trace lists many of the PROJECT's own
 * sources (the sign of a whole-project trace). On 2026-11-30 its first version failed at 20,
 * and the three export routes, normal-sized (largest function 103 MB), list 23 of the
 * project's own sources: the deploy was stopped twice. A whole-project trace lists thousands,
 * so the line sits at 200, and the check names the files of any route past 20.
 * Only files that resolve, from the trace's folder, to <repo>/src/ count (a package's own
 * src/, e.g. pdf-lib or KaTeX, is not the project's).
 */
import path from "node:path";
import { describe, expect, it } from "vitest";
import { projectSourceFilesInTrace, projectSourcesInTrace, tracesWholeProject } from "../scripts/lib/notesContentFilesRoutes";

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

describe("projectSourceFilesInTrace", () => {
  it("names the project's own source files, relative to the repo", () => {
    const files = ["../../../../../src/lib/a.ts", "../../../../../node_modules/katex/src/k.ts"];
    expect(projectSourceFilesInTrace(TRACE_DIR, REPO, files)).toEqual(["src/lib/a.ts"]);
  });
});

describe("tracesWholeProject", () => {
  it("passes the 23 sources a normal export route lists (measured on the 2026-11-30 build)", () => {
    expect(tracesWholeProject(23)).toBe(false);
  });

  it("fails a trace listing the project's sources by the hundred", () => {
    expect(tracesWholeProject(200)).toBe(true);
    expect(tracesWholeProject(4000)).toBe(true);
  });
});
