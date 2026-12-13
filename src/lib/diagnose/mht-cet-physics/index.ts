/**
 * "Find what's missing" over MHT-CET Physics (owner, 2026-12-13): every chapter map the button
 * runs on, one file per bank chapter. Every chapter has lessons in MHT-CET's own Learn course (the
 * Maharashtra HSC and Class 11 lessons), so a basic's class comes from that course.
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { KINETIC_THEORY_OF_GASES } from "./kinetic-theory-of-gases";
import { MECHANICAL_PROPERTIES_OF_FLUIDS } from "./mechanical-properties-of-fluids";
import { OSCILLATIONS } from "./oscillations";
import { ROTATIONAL_DYNAMICS } from "./rotational-dynamics";
import { SUPERPOSITION_OF_WAVES } from "./superposition-of-waves";
import { THERMODYNAMICS } from "./thermodynamics";

export const MHT_CET_PHYSICS_MAPS: readonly ChapterMap[] = [
  ROTATIONAL_DYNAMICS,
  MECHANICAL_PROPERTIES_OF_FLUIDS,
  KINETIC_THEORY_OF_GASES,
  THERMODYNAMICS,
  OSCILLATIONS,
  SUPERPOSITION_OF_WAVES,
];

export const MHT_CET_PHYSICS = configFromMaps(MHT_CET_PHYSICS_MAPS, { exam: "MHT-CET", subject: "Physics" }, ["mht-cet-physics"]);
