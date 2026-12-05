/**
 * The Exams side menu with the student's own exams first (2026-12-04, the
 * PYQs pages). Its own module, with no imports, because the side menu ships
 * on every /guide, /notes and /mock page.
 *
 * Pure. Spec: tests/pyqs-personal.test.ts.
 */

/** An exam's entry, or a collapsed family's (the /mock menu's MPSC) with its member exams. */
type MenuEntry = { slug?: string; members?: readonly string[]; group?: MenuGroup };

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

export type MenuGroup = { label: string; collapsible?: boolean };
export const MY_EXAMS_GROUP: MenuGroup = { label: "Your exams" };
export const OTHER_EXAMS_GROUP: MenuGroup = { label: "Other exams" };

/**
 * The Exams side menu, the student's exams first under "Your exams", the rest
 * under "Other exams", or under their own section where the menu has
 * sections (the PYQs menu's stages, 2026-12-05); an item with no exam ("All
 * exams") stays on top. With
 * none of the student's exams in the menu it is returned as it was, so the
 * first render (no session yet) matches the cached page.
 */
export function mineFirstItems<T extends MenuEntry>(
  items: readonly T[],
  mySlugs: readonly string[]
): (T & { group?: MenuGroup })[] {
  const { mine, rest } = examMenu(items, mySlugs);
  if (mine.length === 0) return [...items];
  return [
    ...rest.filter((i) => !i.slug),
    ...mine.map((i) => ({ ...i, group: MY_EXAMS_GROUP })),
    ...rest.filter((i) => i.slug).map((i) => ({ ...i, group: i.group ?? OTHER_EXAMS_GROUP })),
  ];
}
