/**
 * The subjects under the page's exam in the shared menu (lib/nav/examMenuBuild).
 * Pure. Spec: tests/shared-exam-menu.test.ts, tests/homework-tab.test.ts.
 */
export type MenuSubject = { key: string; label: string; href: string; current?: boolean };

const CORE = ["Mathematics", "Physics", "Chemistry", "Biology"];

const rank = (name: string) => CORE.indexOf(name) + 1 || CORE.length + 1;
const bySubject = (a: string, b: string) => rank(a) - rank(b) || a.localeCompare(b);

/** One order on every tab: the four subjects most exams share, then A to Z. */
export function orderMenuSubjects(subjects: readonly MenuSubject[]): MenuSubject[] {
  return [...subjects].sort((a, b) => bySubject(a.label, b.label));
}

/** The same order over plain names (an exam's past papers page, 2026-12-30). */
export function orderSubjectNames(names: readonly string[]): string[] {
  return [...names].sort(bySubject);
}

/** One name on every tab: notes and homework titles say "Maths", the bank "Mathematics". */
export function menuSubjectName(label: string): string {
  return label === "Maths" ? "Mathematics" : label;
}

/**
 * Each title with what an exam's titles share removed: the common leading words
 * when there are several ("CBSE Class 12 Physics", "CBSE Class 12 Maths"), the
 * exam's short name when there is one. The subject's own name when that leaves
 * nothing.
 */
export function subjectLabels(plans: readonly { title?: string; subjectName: string }[], examLabel: string): string[] {
  const words = plans.map((p) => (p.title ?? "").split(/\s+/).filter(Boolean));
  let shared = 0;
  if (plans.length > 1) {
    while (words.every((w) => w.length > shared + 1 && w[shared] === words[0][shared])) shared++;
  }
  return plans.map((p, i) => {
    const title = p.title ?? "";
    let rest = "";
    if (shared > 0) rest = words[i].slice(shared).join(" ");
    else if (plans.length === 1 && title.startsWith(`${examLabel} `)) rest = title.slice(examLabel.length + 1);
    return rest || p.subjectName;
  });
}
