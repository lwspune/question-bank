/**
 * Reshape plan: Homi Bhabha Std IX "Magnetism and Electromagnetism" (11 q, seven of the nine papers,
 * 2017 to 2026), for scripts/homi-bhabha/reshape.ts (2026-11-28: the 2026 paper took the chapter to
 * 11, over the notes bar of 10).
 *
 * Read all 11 stems and solutions. The ingest filed them under two subtopics; cut here by what a
 * question asks: which substances are magnetic, a magnet's poles and induced magnetism; then lines of
 * force, the unit of the field, and the magnetic effect of a current with electromagnets. No row
 * carries a notice; every key checked.
 */
import type { ReshapePlan } from "../../reshape";

const T = {
  materials: "Magnets and Magnetic Materials",
  field: "Magnetic Field and Electromagnets",
} as const;

const plan: ReshapePlan = {
  subject: "Physics",
  chapter: "Magnetism and Electromagnetism",
  order: [T.materials, T.field],
  byPrefix: {
    [T.materials]: ["52a2bd54", "714abb03", "3f4a5a77", "553a5364", "b665006b"],
    [T.field]: ["24178809", "3c143b48", "56ee9ea6", "bc605ff7", "4175369f", "4d2db705"],
  },
  expected: { [T.materials]: 5, [T.field]: 6 },
  total: 11,
};

export default plan;
