/**
 * "Find what's missing" over Maharashtra HSC Class 12 Physics (owner, 2026-12-13): every chapter
 * map the button runs on, one file per bank chapter as for NDA Maths. Its basics come from the
 * Maharashtra Class 11 course first (own course first), then any other course that carries them.
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { KINETIC_THEORY } from "./kinetic-theory";
import { MECHANICAL_PROPERTIES_OF_FLUIDS } from "./mechanical-properties-of-fluids";
import { ROTATIONAL_DYNAMICS } from "./rotational-dynamics";
import { THERMODYNAMICS } from "./thermodynamics";

export const HSC_PHYSICS_MAPS: readonly ChapterMap[] = [ROTATIONAL_DYNAMICS, MECHANICAL_PROPERTIES_OF_FLUIDS, KINETIC_THEORY, THERMODYNAMICS];

export const HSC_PHYSICS = configFromMaps(
  HSC_PHYSICS_MAPS,
  { exam: "Maharashtra HSC Class 12", subject: "Physics" },
  ["mh-hsc-12-physics", "mh-sb-11-physics"],
);
