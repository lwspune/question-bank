/**
 * The content_hash a question row should carry, by its format, for scripts that
 * correct a live row in place. Spec: tests/row-hash.test.ts.
 */
import { contentHash, numericContentHash, subjectiveContentHash } from "../../src/lib/upload/hash";

export function rowHash(format: string, text: string, context: string | null, options: { label: string; text: string; is_correct: boolean }[]): string {
  if (format === "numeric") return numericContentHash(text, context);
  if (format === "subjective") return subjectiveContentHash(text, context);
  if (format !== "mcq") throw new Error(`no hash rule here for a ${format} question`);
  const right = options.find((o) => o.is_correct);
  if (!right) throw new Error("no correct option");
  return contentHash(text, options.map((o) => o.text), right.label);
}
