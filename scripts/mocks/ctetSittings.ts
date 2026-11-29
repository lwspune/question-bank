/**
 * CTET sittings for the mock builder: one Paper I mock per Paper I booklet, two
 * Paper II mocks per Paper II booklet (Mathematics and Science, Social Studies).
 * scripts/ctet/commit.ts writes one source file per booklet.
 *
 * A booklet prints Language I and Language II twice, in English and in Hindi,
 * under the same numbers (91-120, 121-150); a candidate sits one of each in two
 * different languages. `prepare` keeps Language I in English and Language II
 * in Hindi, and on Paper II drops the section the mock is not about. Every
 * flawed question rides as grace (src/lib/mocks/flawed.json), so no mock shortens.
 *
 * Unit-tested in tests/mock-ctet.test.ts.
 */
import type { PaperQuestionRow } from "../../src/lib/mocks/reconstruct";
import { BOOKLETS, sourceFileFor, pyqYearFor, type Booklet } from "../ctet/config";

export type CtetVariant = "paper-1" | "maths-science" | "social-studies";

export type CtetSitting = {
  key: string;
  year: number;
  sourceFile: string;
  slug: string;
  title: string;
  prepare: (rows: PaperQuestionRow[]) => PaperQuestionRow[];
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** The Paper II section a mock leaves out. */
const DROPPED: Record<CtetVariant, string[]> = {
  "paper-1": [],
  "maths-science": ["Social Studies"],
  "social-studies": ["Mathematics", "Science"],
};

const LABEL: Record<CtetVariant, string> = {
  "paper-1": "",
  "maths-science": "Mathematics and Science, ",
  "social-studies": "Social Studies, ",
};

/** Language I in English (printed 91-120), Language II in Hindi (121-150). */
function keepRow(r: PaperQuestionRow, variant: CtetVariant): boolean {
  const n = Number(r.questionNumber);
  if (r.subjectName === "English Language") return n >= 91 && n <= 120;
  if (r.subjectName === "Hindi Language") return n >= 121 && n <= 150;
  return !DROPPED[variant].includes(r.subjectName);
}

export function deriveCtetSittings(booklets: readonly Booklet[], variant: CtetVariant): CtetSitting[] {
  const paper = variant === "paper-1" ? 1 : 2;
  return booklets
    .filter((b) => b.paper === paper)
    .sort((a, b) => a.heldOn.localeCompare(b.heldOn))
    .map((b) => {
      const [y, m, d] = b.heldOn.split("-").map(Number);
      return {
        key: b.id,
        year: pyqYearFor(b),
        sourceFile: sourceFileFor(b),
        slug: `ctet-paper-${paper}-${b.heldOn}${variant === "paper-1" ? "" : `-${variant}`}`,
        title: `CTET Paper ${paper === 1 ? "I" : "II"}, ${LABEL[variant]}${b.sitting} (held ${d} ${MONTHS[m - 1]} ${y})`,
        prepare: (rows: PaperQuestionRow[]) => rows.filter((r) => keepRow(r, variant)),
      };
    });
}

export function ctetSittings(variant: CtetVariant): CtetSitting[] {
  return deriveCtetSittings(BOOKLETS, variant);
}
