/** What a question's picture slots hold: the backup file's shape, and the live rows'. */
export type PictureState = {
  id: string;
  image_url: string | null;
  solution_image_url?: string | null;
  options: { label: string; image_url: string | null }[];
};
type Row = { id: string; figure?: string; solutionFigure?: string; options?: Record<string, string> };

/**
 * Figure key -> stored path, for the pictures a stopped run had already put live:
 * a slot that no longer holds what the before-state says. A re-run reuses them, so
 * it never uploads the same picture twice.
 */
export function alreadyUploaded(rows: Row[], before: PictureState[], now: PictureState[]): Map<string, string> {
  const was = new Map(before.map((b) => [b.id, b])), is = new Map(now.map((n) => [n.id, n]));
  const out = new Map<string, string>();
  for (const r of rows) {
    const b = was.get(r.id), n = is.get(r.id);
    if (!b || !n) continue;
    const note = (key: string | undefined, old: string | null | undefined, cur: string | null | undefined) => {
      if (key && cur && cur !== old) out.set(key, cur);
    };
    note(r.figure, b.image_url, n.image_url);
    note(r.solutionFigure, b.solution_image_url, n.solution_image_url);
    for (const [label, key] of Object.entries(r.options ?? {})) {
      const old = b.options.find((o) => o.label === label);
      if (old) note(key, old.image_url, n.options.find((o) => o.label === label)?.image_url);
    }
  }
  return out;
}
