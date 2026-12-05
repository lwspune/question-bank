/**
 * Splits a side menu's items into runs under their group heading (2026-11-04).
 * An item with no group stays ungrouped, so a page that passes plain items
 * renders exactly as before. Pure; spec tests/side-nav-groups.test.ts.
 */
export type SideNavGroup = {
  label: string;
  href?: string;
  /** A section that folds (2026-12-05, the PYQs Exams menu's stages): closed
   *  unless it holds the page's own link. Its links stay in the HTML. */
  collapsible?: boolean;
};

export function sideNavSegments<I extends { href: string; group?: SideNavGroup }>(
  items: readonly I[]
): { group: SideNavGroup | null; items: I[] }[] {
  const out: { group: SideNavGroup | null; items: I[] }[] = [];
  for (const item of items) {
    const group = item.group ?? null;
    const last = out[out.length - 1];
    if (last && (last.group?.label ?? null) === (group?.label ?? null)) last.items.push(item);
    else out.push({ group, items: [item] });
  }
  return out;
}

/** An exam family inside a folding section (the PYQs menu's MPSC, SSC, CBSE). */
export type SideNavFamily = { key: string; label: string };

/**
 * Splits a section's items into runs by family (owner, 2026-12-06: the PYQs
 * menu's Graduation section was ~24 exams, 9 of them MPSC). Consecutive items
 * of one family make one run, drawn as a row that folds; a run of one is a
 * plain item, because a family can be left with one exam (the rest have no
 * chapters yet, or went up to "Your exams").
 */
export function familyRuns<I extends { href: string; family?: SideNavFamily }>(
  items: readonly I[]
): { family: SideNavFamily | null; items: I[] }[] {
  const runs: { family: SideNavFamily | null; items: I[] }[] = [];
  for (const item of items) {
    const last = runs[runs.length - 1];
    if (item.family && last?.family?.key === item.family.key) last.items.push(item);
    else runs.push({ family: item.family ?? null, items: [item] });
  }
  return runs.flatMap((r) => (r.family && r.items.length < 2 ? r.items.map((i) => ({ family: null, items: [i] })) : [r]));
}
