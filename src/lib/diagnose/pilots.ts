/**
 * Every subject "Find what's missing" runs on. A subject is one pilot (its chapter maps, its bank
 * subject, its students' own Learn courses); the service picks the one that maps the question,
 * and a concept slug belongs to one subject only, so at most one does. A subject is listed once
 * it has a chapter map.
 */
import { HSC_CHEMISTRY, HSC_CHEMISTRY_MAPS } from "./hsc-chemistry";
import { HSC_MATHS, HSC_MATHS_MAPS } from "./hsc-maths";
import { HSC_PHYSICS, HSC_PHYSICS_MAPS } from "./hsc-physics";
import { MHT_CET_CHEMISTRY, MHT_CET_CHEMISTRY_MAPS } from "./mht-cet-chemistry";
import { MHT_CET_MATHS, MHT_CET_MATHS_MAPS } from "./mht-cet-maths";
import { MHT_CET_PHYSICS, MHT_CET_PHYSICS_MAPS } from "./mht-cet-physics";
import { NDA_MATHS, NDA_MATHS_MAPS } from "./nda-maths";
import type { ChapterMap, PilotConfig } from "./pilot";
import { diagnoseVFact } from "./run";

/**
 * A subject: its key (the scripts' `--subject=`), how V names it, its /notes route (the concept
 * tags' source: a map's `notes` folder sits under it), its maps and its pilot.
 */
export type Subject = { key: string; label: string; notesRoute: string; maps: readonly ChapterMap[]; pilot: PilotConfig };

export const SUBJECTS: readonly Subject[] = [
  { key: "nda-maths", label: "NDA Maths", notesRoute: "nda-maths", maps: NDA_MATHS_MAPS, pilot: NDA_MATHS },
  { key: "hsc-physics", label: "Maharashtra HSC Class 12 Physics", notesRoute: "mh-hsc-12-physics", maps: HSC_PHYSICS_MAPS, pilot: HSC_PHYSICS },
  { key: "hsc-chemistry", label: "Maharashtra HSC Class 12 Chemistry", notesRoute: "mh-hsc-12-chemistry", maps: HSC_CHEMISTRY_MAPS, pilot: HSC_CHEMISTRY },
  { key: "hsc-maths", label: "Maharashtra HSC Class 12 Mathematics", notesRoute: "mh-hsc-12-maths", maps: HSC_MATHS_MAPS, pilot: HSC_MATHS },
  { key: "mht-cet-physics", label: "MHT-CET Physics", notesRoute: "mht-cet-physics", maps: MHT_CET_PHYSICS_MAPS, pilot: MHT_CET_PHYSICS },
  { key: "mht-cet-chemistry", label: "MHT-CET Chemistry", notesRoute: "mht-cet-chemistry", maps: MHT_CET_CHEMISTRY_MAPS, pilot: MHT_CET_CHEMISTRY },
  { key: "mht-cet-maths", label: "MHT-CET Maths", notesRoute: "mht-cet-maths", maps: MHT_CET_MATHS_MAPS, pilot: MHT_CET_MATHS },
].filter((s) => s.maps.length > 0);

export const PILOTS: readonly PilotConfig[] = SUBJECTS.map((s) => s.pilot);

/** V's sentence on the button (CLAUDE.md: V is told about every button a student meets). */
export const DIAGNOSE_V_FACT = diagnoseVFact(SUBJECTS.map((s) => s.label));
