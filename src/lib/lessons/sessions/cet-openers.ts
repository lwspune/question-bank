import type { LessonSession } from "../types";
import type { Asked } from "../write";
import { ASKED as ASKED_MATHS_1, OPENERS as MATHS_1 } from "./cet-openers-maths-1";
import { ASKED as ASKED_MATHS_2, OPENERS as MATHS_2 } from "./cet-openers-maths-2";
import { ASKED as ASKED_MATHS_3, OPENERS as MATHS_3 } from "./cet-openers-maths-3";
import { ASKED as ASKED_MATHS_4, OPENERS as MATHS_4 } from "./cet-openers-maths-4";
import { ASKED as ASKED_PHYSICS_1, OPENERS as PHYSICS_1 } from "./cet-openers-physics-1";
import { ASKED as ASKED_PHYSICS_2, OPENERS as PHYSICS_2 } from "./cet-openers-physics-2";
import { ASKED as ASKED_PHYSICS_3, OPENERS as PHYSICS_3 } from "./cet-openers-physics-3";
import { ASKED as ASKED_CHEMISTRY_1, OPENERS as CHEMISTRY_1 } from "./cet-openers-chemistry-1";
import { ASKED as ASKED_CHEMISTRY_2, OPENERS as CHEMISTRY_2 } from "./cet-openers-chemistry-2";
import { ASKED as ASKED_CHEMISTRY_3, OPENERS as CHEMISTRY_3 } from "./cet-openers-chemistry-3";
import { ASKED as ASKED_CHEMISTRY_4, OPENERS as CHEMISTRY_4 } from "./cet-openers-chemistry-4";

/** Ten minutes before session 1 of every MHT-CET chapter, in teaching order. */
export const CET_OPENERS: readonly LessonSession[] = [...MATHS_1, ...MATHS_2, ...MATHS_3, ...MATHS_4, ...PHYSICS_1, ...PHYSICS_2, ...PHYSICS_3, ...CHEMISTRY_1, ...CHEMISTRY_2, ...CHEMISTRY_3, ...CHEMISTRY_4];

/** By subject, since two subjects could share a chapter name. Labels are the homework plan's own: the daily live test compares the counts. */
export const CET_ASKED: Record<string, Record<string, Asked[]>> = {
  Maths: { ...ASKED_MATHS_1, ...ASKED_MATHS_2, ...ASKED_MATHS_3, ...ASKED_MATHS_4 },
  Physics: { ...ASKED_PHYSICS_1, ...ASKED_PHYSICS_2, ...ASKED_PHYSICS_3 },
  Chemistry: { ...ASKED_CHEMISTRY_1, ...ASKED_CHEMISTRY_2, ...ASKED_CHEMISTRY_3, ...ASKED_CHEMISTRY_4 },
};
