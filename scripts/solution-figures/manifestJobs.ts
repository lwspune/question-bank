/**
 * The NCERT crops recorded in scripts/figures-fix/manifest, as recrop-ncert.ts
 * jobs: one a row, named by question id. Pure. Spec: tests/recrop-manifest-jobs.test.ts.
 */
export type Part = { page: number; bbox: number[]; mask?: number[][] };
type Figure = Partial<Part> & { pdf?: string; file?: string; stack?: Part[] };
export type FigureManifest = {
  batch: string;
  pdf?: string;
  figures?: Record<string, Figure>;
  rows?: { id: string; figure?: string }[];
};
export type ManifestJob = { key: string; label: string; id: string; pdf: string; parts: Part[] };

const isNcertBook = (pdf: string) => /[\\/]NCERT[\\/]/.test(pdf);

export function manifestJobs(m: FigureManifest): ManifestJob[] {
  const jobs: ManifestJob[] = [];
  for (const row of m.rows ?? []) {
    const fig = row.figure ? m.figures?.[row.figure] : undefined;
    const pdf = fig?.pdf ?? m.pdf ?? "";
    if (!fig || !isNcertBook(pdf)) continue;
    const parts = (fig.stack ?? [fig]).flatMap((p) =>
      typeof p.page === "number" && p.bbox ? [{ page: p.page, bbox: p.bbox, ...(p.mask ? { mask: p.mask } : {}) }] : []);
    if (!parts.length) continue; // a drawn picture, not a page crop
    jobs.push({ key: `fix_${row.id}`, label: `${m.batch} ${row.figure} ${row.id}`, id: row.id, pdf, parts });
  }
  return jobs;
}
