/**
 * Writer against checker (QUESTION_PAGES_SPEC.md 8.5): the two blind passes
 * lined up option by option, so the main session reads only what needs it.
 * Pure. Spec: tests/option-reasons.test.ts.
 *
 * "agree" means both name the same kind of mistake, or both see no common
 * reason. It is a screen, not a verdict: two passes can agree on a kind and
 * still describe different slips, so agreed rows are spot-checked too.
 */
import type { MistakeKind } from "./validate";

export type DraftRow = {
  question_id: string;
  label: string;
  no_common_reason: boolean;
  mistake_kind: MistakeKind | null;
  reason: string | null;
};

export type CompareVerdict = "agree" | "kind_differs" | "reason_vs_none" | "checker_missing" | "writer_missing";

export type CompareRow = { question_id: string; label: string; verdict: CompareVerdict; writer: DraftRow | null; checker: DraftRow | null };

const key = (r: { question_id: string; label: string }) => `${r.question_id} ${r.label}`;

export function compareDrafts(writer: readonly DraftRow[], checker: readonly DraftRow[]): { rows: CompareRow[]; agreement: number } {
  const byKey = new Map(checker.map((r) => [key(r), r]));
  const rows: CompareRow[] = [];
  for (const w of writer) {
    const c = byKey.get(key(w)) ?? null;
    byKey.delete(key(w));
    let verdict: CompareVerdict;
    if (!c) verdict = "checker_missing";
    else if (w.no_common_reason !== c.no_common_reason) verdict = "reason_vs_none";
    else if (w.no_common_reason || w.mistake_kind === c.mistake_kind) verdict = "agree";
    else verdict = "kind_differs";
    rows.push({ question_id: w.question_id, label: w.label, verdict, writer: w, checker: c });
  }
  for (const c of byKey.values()) rows.push({ question_id: c.question_id, label: c.label, verdict: "writer_missing", writer: null, checker: c });
  const compared = rows.filter((r) => r.writer && r.checker);
  const agreement = compared.length ? compared.filter((r) => r.verdict === "agree").length / compared.length : 0;
  return { rows, agreement };
}
