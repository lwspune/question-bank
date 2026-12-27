/**
 * Finds the classes, question papers and students in a folder of scanned
 * school-test answer sheets (grading:offline, OFFLINE.md). PURE: it reads a
 * tree the runner built, so the rules are tested without a disk.
 *
 * The shape it expects, one level per row:
 *   <test>/<class>/<question paper>.pdf
 *   <test>/<class>/<student>/<sheet>.pdf (or photos)
 * or a single class, with the paper and student folders straight in <test>.
 * A class folder holds exactly ONE PDF at its top: two, and it cannot tell
 * which is the paper, so it warns and skips that class rather than guess.
 */
export type Tree = { name: string; files: string[]; dirs: Tree[] };

export type Student = { name: string; path: string[]; scans: string[] };
export type ClassGroup = { name: string; path: string[]; paper: string; students: Student[] };

const SHEET = /\.(pdf|jpe?g|png|webp)$/i;
const PDF = /\.pdf$/i;
/** What grading:offline writes into a student's folder: never read back as a sheet. */
const OWN_REPORT = / - graded\.pdf$/i;

export const reportFileName = (student: string) => `${student} - graded.pdf`;

/** A folder name under grading-inbox/offline/: the test, each class, each student (tracker-grade:send finds its files by it). */
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "x";

const byName = (a: string, b: string) => a.localeCompare(b, "en", { numeric: true, sensitivity: "base" });

function sheets(files: string[]): string[] {
  return files.filter((f) => SHEET.test(f) && !OWN_REPORT.test(f)).sort(byName);
}

function papers(files: string[]): string[] {
  return files.filter((f) => PDF.test(f) && !OWN_REPORT.test(f)).sort(byName);
}

function readClass(tree: Tree, path: string[], label: string, warnings: string[]): ClassGroup | null {
  const students: Student[] = [];
  for (const d of [...tree.dirs].sort((a, b) => byName(a.name, b.name))) {
    const scans = sheets(d.files);
    if (scans.length === 0) {
      warnings.push(`${label}/${d.name}: no answer sheet (PDF or photo) in it; skipped.`);
      continue;
    }
    students.push({ name: d.name, path: [...path, d.name], scans });
  }
  return { name: tree.name, path, paper: papers(tree.files)[0], students };
}

export function discoverTest(root: Tree): { classes: ClassGroup[]; warnings: string[] } {
  const warnings: string[] = [];
  if (papers(root.files).length === 1) {
    const one = readClass(root, [], root.name, warnings);
    return { classes: one ? [one] : [], warnings };
  }

  const classes: ClassGroup[] = [];
  for (const d of [...root.dirs].sort((a, b) => byName(a.name, b.name))) {
    const top = papers(d.files);
    if (top.length === 0) continue;
    if (top.length > 1) {
      warnings.push(`${d.name}: ${top.length} PDFs at its top (${top.join(", ")}); keep only the question paper there.`);
      continue;
    }
    const c = readClass(d, [d.name], d.name, warnings);
    if (c) classes.push(c);
  }
  return { classes, warnings };
}
