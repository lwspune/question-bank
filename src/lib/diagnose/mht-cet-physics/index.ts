/**
 * "Find what's missing" over MHT-CET Physics (owner, 2026-12-13): every chapter map the button
 * runs on, one file per bank chapter. Every chapter has lessons in MHT-CET's own Learn course (the
 * Maharashtra HSC and Class 11 lessons), so a basic's class comes from that course.
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { AC_CIRCUITS } from "./ac-circuits";
import { ATOMS_NUCLEI } from "./atoms-nuclei";
import { CURRENT_ELECTRICITY } from "./current-electricity";
import { DUAL_NATURE } from "./dual-nature";
import { ELECTROMAGNETIC_INDUCTION } from "./electromagnetic-induction";
import { ELECTROSTATICS } from "./electrostatics";
import { KINETIC_THEORY_OF_GASES } from "./kinetic-theory-of-gases";
import { MAGNETIC_FIELDS } from "./magnetic-fields";
import { MAGNETIC_MATERIALS } from "./magnetic-materials";
import { MECHANICAL_PROPERTIES_OF_FLUIDS } from "./mechanical-properties-of-fluids";
import { OSCILLATIONS } from "./oscillations";
import { RAY_OPTICS } from "./ray-optics";
import { ROTATIONAL_DYNAMICS } from "./rotational-dynamics";
import { SEMICONDUCTOR_DEVICES } from "./semiconductor-devices";
import { SOUND } from "./sound";
import { SUPERPOSITION_OF_WAVES } from "./superposition-of-waves";
import { THERMODYNAMICS } from "./thermodynamics";
import { WAVE_OPTICS } from "./wave-optics";

export const MHT_CET_PHYSICS_MAPS: readonly ChapterMap[] = [
  ROTATIONAL_DYNAMICS,
  MECHANICAL_PROPERTIES_OF_FLUIDS,
  KINETIC_THEORY_OF_GASES,
  THERMODYNAMICS,
  OSCILLATIONS,
  SUPERPOSITION_OF_WAVES,
  WAVE_OPTICS,
  ELECTROSTATICS,
  CURRENT_ELECTRICITY,
  MAGNETIC_FIELDS,
  MAGNETIC_MATERIALS,
  ELECTROMAGNETIC_INDUCTION,
  AC_CIRCUITS,
  DUAL_NATURE,
  ATOMS_NUCLEI,
  SEMICONDUCTOR_DEVICES,
  RAY_OPTICS,
  SOUND,
];

export const MHT_CET_PHYSICS = configFromMaps(MHT_CET_PHYSICS_MAPS, { exam: "MHT-CET", subject: "Physics" }, ["mht-cet-physics"]);
