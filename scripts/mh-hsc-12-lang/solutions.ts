/**
 * Which stored solutions a paper's data/<id>.questions.json changes. Pure, so
 * apply-solutions.ts stays a thin read-and-write shell around it.
 *
 * Rows match by question_number (= the file's ref) within one paper's
 * source_file. A file row with no answer never blanks a stored one, and a ref
 * the bank does not hold under this paper (a repeat stored under the earlier
 * sitting) is named, not guessed at.
 */
export interface FileSolutionRow {
  ref: string;
  solution?: string;
}

export interface BankSolutionRow {
  id: string;
  question_number: string | null;
  solution: string | null;
}

export interface SolutionUpdate {
  id: string;
  ref: string;
  solution: string;
}

export function solutionUpdates(
  file: readonly FileSolutionRow[],
  bank: readonly BankSolutionRow[],
): { updates: SolutionUpdate[]; notInBank: string[] } {
  const byRef = new Map(bank.map((r) => [r.question_number ?? "", r]));
  const updates: SolutionUpdate[] = [];
  const notInBank: string[] = [];
  for (const row of file) {
    const next = row.solution?.trim();
    const stored = byRef.get(row.ref);
    if (!stored) {
      if (next) notInBank.push(row.ref);
      continue;
    }
    if (!next) continue;
    if ((stored.solution ?? "").trim() === next) continue;
    updates.push({ id: stored.id, ref: row.ref, solution: next });
  }
  return { updates, notInBank };
}
