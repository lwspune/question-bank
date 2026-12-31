/** How often a past question came, from the daily homework plan's groups. Pure. Spec: tests/lesson-asked.test.ts. */
export type AskedGroup = { tier: string; sittings: string[] };

/** `repeat` groups hold one question asked again; `type` groups hold one method. A star marks a changed reprint. */
export function askedLine(groups: readonly AskedGroup[]): string | null {
  const most = (tier: string) =>
    Math.max(0, ...groups.filter((g) => g.tier === tier).map((g) => new Set(g.sittings.map((s) => s.replace(/\*$/, ""))).size));
  const [same, type] = [most("repeat"), most("type")];
  if (Math.max(same, type) < 2) return null;
  return same >= type ? `asked in ${same} papers` : `this type came in ${type} papers`;
}
