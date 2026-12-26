/**
 * The class marks workbook grading:offline leaves in the test folder: one sheet
 * per class, a column per question, the total, and what to check by hand.
 * classSheetRows is PURE (spec: tests/grading-offline-workbook.test.ts);
 * writeWorkbook writes it with the xlsx package the repo already carries.
 */
import * as XLSX from "xlsx";
import type { GradeRow } from "@/lib/answerSheets/grade";
import type { Scheme } from "./scheme";

export type StudentResult =
  | { name: string; kind: "graded"; rows: Pick<GradeRow, "printedNumber" | "outcome" | "awarded">[]; total: number; checkThese: string[] }
  | { name: string; kind: "failed"; reason: string };

type Cell = string | number;

export function classSheetRows(scheme: Scheme, students: StudentResult[]): Cell[][] {
  const numbers = scheme.questions.map((q) => q.number);
  const header: Cell[] = ["Student", ...scheme.questions.map((q) => `Q${q.number} (${q.marks})`), `Total (/${scheme.totalMarks})`, "Check these"];
  const blanks = numbers.map(() => "");

  const body: Cell[][] = students.map((s) => {
    if (s.kind === "failed") return [s.name, ...blanks, "", `Not graded, check by hand: ${s.reason}`];
    const byNumber = new Map(s.rows.map((r) => [r.printedNumber, r]));
    const cells = numbers.map((n): Cell => {
      const r = byNumber.get(n);
      if (!r) return "";
      if (r.outcome === "scored") return r.awarded ?? 0;
      return r.outcome === "not_counted" ? "NC" : "-";
    });
    return [s.name, ...cells, s.total, s.checkThese.join("\n")];
  });

  const graded = students.filter((s): s is Extract<StudentResult, { kind: "graded" }> => s.kind === "graded");
  const average = graded.length ? Math.round((graded.reduce((t, s) => t + s.total, 0) / graded.length) * 10) / 10 : "";
  return [header, ...body, [`Class average (${graded.length} graded)`, ...blanks, average, ""]];
}

/** One sheet per class, then a Notes sheet. Excel caps sheet names at 31 characters. */
export function writeWorkbook(path: string, sheets: { name: string; rows: Cell[][] }[], notes: string[]): void {
  const book = XLSX.utils.book_new();
  for (const s of sheets) {
    const ws = XLSX.utils.aoa_to_sheet(s.rows);
    ws["!cols"] = s.rows[0].map((_, i) => ({ wch: i === 0 ? 24 : i === s.rows[0].length - 1 ? 60 : 10 }));
    XLSX.utils.book_append_sheet(book, ws, s.name.replace(/[\\/?*[\]:]/g, " ").slice(0, 31));
  }
  const ws = XLSX.utils.aoa_to_sheet(notes.map((n) => [n]));
  ws["!cols"] = [{ wch: 120 }];
  XLSX.utils.book_append_sheet(book, ws, "Notes");
  XLSX.writeFile(book, path);
}
