/**
 * Reshape plan: RRB NTPC (Graduate) CBT 1 Physics "Light and Optics" (8 q), for scripts/ssc-cgl/reshape.ts.
 *
 * Read all 8 rows and solutions (2026-12-22, notes wave) and checked every key: none disputed, none
 * flawed, no solution opens with a Note. The ingest left five subtopics of 1 to 3 rows each, too thin
 * for pages of their own, so the chapter is one page in teaching order: mirrors, then lenses, then
 * refraction and dispersion, then the wave behaviour of light (interference, diffraction, polarisation).
 * PRIVATE rows: the Graduate transcripts file exactly 8 rows under this chapter (one in each of 8
 * shifts), the same 8 the dump holds, so none is held back.
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  light: "Mirrors, Lenses and Refraction",
} as const;

const plan: ReshapePlan = {
  lane: "rrb",
  subject: "Physics",
  chapter: "Light and Optics",
  order: [T.light],
  byPrefix: {
    [T.light]: ["cf702fa9", "de9800c3", "cfe48c97", "6b600bcc", "bc42f4d9", "6fcf8947", "78ecbb2e", "e6da5b93"],
  },
  expected: {
    [T.light]: 8,
  },
  total: 8,
};

export default plan;
