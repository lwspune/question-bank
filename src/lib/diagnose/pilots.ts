/**
 * Every subject "Find what's missing" runs on. A subject is one pilot (its chapter maps, its bank
 * subject, its students' own Learn courses); the service picks the one that maps the question,
 * and a concept slug belongs to one subject only, so at most one does. A subject is listed once
 * it has a chapter map.
 */
import { HSC_PHYSICS, HSC_PHYSICS_MAPS } from "./hsc-physics";
import { NDA_MATHS, NDA_MATHS_MAPS } from "./nda-maths";
import type { ChapterMap, PilotConfig } from "./pilot";
import { diagnoseVFact } from "./run";

/** A subject's pilot, its maps, and how V names it. */
export type Subject = { label: string; maps: readonly ChapterMap[]; pilot: PilotConfig };

export const SUBJECTS: readonly Subject[] = [
  { label: "NDA Maths", maps: NDA_MATHS_MAPS, pilot: NDA_MATHS },
  { label: "Maharashtra HSC Class 12 Physics", maps: HSC_PHYSICS_MAPS, pilot: HSC_PHYSICS },
].filter((s) => s.maps.length > 0);

export const PILOTS: readonly PilotConfig[] = SUBJECTS.map((s) => s.pilot);

/** V's sentence on the button (CLAUDE.md: V is told about every button a student meets). */
export const DIAGNOSE_V_FACT = diagnoseVFact(SUBJECTS.map((s) => s.label));
