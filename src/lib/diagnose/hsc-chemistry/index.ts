/**
 * "Find what's missing" over Maharashtra HSC Class 12 Chemistry (owner, 2026-12-13): every chapter
 * map the button runs on, one file per bank chapter as for HSC Physics. Its basics come from the
 * Maharashtra Class 11 course first (own course first), then any other course that carries them.
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { CHEMICAL_THERMODYNAMICS } from "./chemical-thermodynamics";
import { IONIC_EQUILIBRIA } from "./ionic-equilibria";
import { SOLID_STATE } from "./solid-state";
import { SOLUTIONS } from "./solutions";

export const HSC_CHEMISTRY_MAPS: readonly ChapterMap[] = [
  SOLID_STATE,
  SOLUTIONS,
  IONIC_EQUILIBRIA,
  CHEMICAL_THERMODYNAMICS,
];

export const HSC_CHEMISTRY = configFromMaps(
  HSC_CHEMISTRY_MAPS,
  { exam: "Maharashtra HSC Class 12", subject: "Chemistry" },
  ["mh-hsc-12-chemistry", "mh-sb-11-chemistry"],
);
