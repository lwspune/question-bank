/**
 * The Exams side menu with the student's own exams first (2026-12-04, the
 * PYQs pages). Its own module, with no imports, because the side menu ships
 * on every /guide, /notes and /mock page.
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */

/** An exam's entry, or a collapsed family's (the /mock menu's MPSC) with its member exams. */
type MenuEntry = { slug?: string; members?: readonly string[]; group?: MenuGroup; current?: boolean };

/**
 * The Exams menu: the student's exams first (in their own order), then the
 * rest as they were. A family entry counts as theirs when one of its member
 * exams is, and is listed once.
 */
export function examMenu<T extends MenuEntry>(items: readonly T[], mySlugs: readonly string[]): { mine: T[]; rest: T[] } {
  const mine: T[] = [];
  for (const s of mySlugs) {
    for (const i of items) {
      if ((i.slug === s || i.members?.includes(s)) && !mine.includes(i)) mine.push(i);
    }
  }
  const taken = new Set(mine);
  return { mine, rest: items.filter((i) => !taken.has(i)) };
}

export type MenuGroup = {
  label: string;
  collapsible?: boolean;
  /** A line above the first of these sections: "Other exams" over the folding stages. */
  eyebrow?: string;
};
export const THIS_EXAM_GROUP: MenuGroup = { label: "This exam" };
export const MY_EXAMS_GROUP: MenuGroup = { label: "Your exams" };
export const OTHER_EXAMS_GROUP: MenuGroup = { label: "Other exams" };

/**
 * The exam menu as this reader sees it (owner, 2026-12-29): the page's own exam
 * first, open on its subjects, under "Your exams" when it is one of theirs and
 * under "This exam" when it is not; then their other exams; then the rest under
 * "Other exams" ("Choose another exam" when we know none of theirs), in their
 * folding stages where the menu has them. An item with no exam ("All exams")
 * stays on top. A menu with no page exam and none of theirs is returned as it
 * was. The first render has no session, so it matches the cached page.
 */
export function mineFirstItems<T extends MenuEntry>(
  items: readonly T[],
  mySlugs: readonly string[]
): (T & { group?: MenuGroup })[] {
  const { mine, rest } = examMenu(items, mySlugs);
  const current = items.find((i) => i.current);
  if (mine.length === 0 && !current) return [...items];
  const own = current && mine.includes(current) ? [current, ...mine.filter((i) => i !== current)] : mine;
  const here = current && !mine.includes(current) ? [current] : [];
  const others = mine.length > 0 ? OTHER_EXAMS_GROUP.label : "Choose another exam";
  return [
    ...rest.filter((i) => !i.slug),
    ...here.map((i) => ({ ...i, group: THIS_EXAM_GROUP })),
    ...own.map((i) => ({ ...i, group: MY_EXAMS_GROUP })),
    ...rest
      .filter((i) => i.slug && i !== current)
      .map((i) => ({ ...i, group: i.group ? { ...i.group, eyebrow: others } : { label: others } })),
  ];
}
