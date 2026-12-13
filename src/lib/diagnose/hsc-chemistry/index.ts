/**
 * "Find what's missing" over Maharashtra HSC Class 12 Chemistry (owner, 2026-12-13): every chapter
 * map the button runs on, one file per bank chapter as for HSC Physics. Its basics come from the
 * Maharashtra Class 11 course first (own course first), then any other course that carries them.
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { ALCOHOLS_PHENOLS_ETHERS } from "./alcohols-phenols-ethers";
import { ALDEHYDES_KETONES_ACIDS } from "./aldehydes-ketones-acids";
import { AMINES } from "./amines";
import { BIOMOLECULES } from "./biomolecules";
import { CHEMICAL_KINETICS } from "./chemical-kinetics";
import { CHEMICAL_THERMODYNAMICS } from "./chemical-thermodynamics";
import { COORDINATION_COMPOUNDS } from "./coordination-compounds";
import { ELECTROCHEMISTRY } from "./electrochemistry";
import { GREEN_CHEMISTRY_NANOCHEMISTRY } from "./green-chemistry-nanochemistry";
import { HALOGEN_DERIVATIVES } from "./halogen-derivatives";
import { IONIC_EQUILIBRIA } from "./ionic-equilibria";
import { P_BLOCK_16_17_18 } from "./p-block-16-17-18";
import { POLYMERS } from "./polymers";
import { SOLID_STATE } from "./solid-state";
import { SOLUTIONS } from "./solutions";
import { TRANSITION_ELEMENTS } from "./transition-elements";

export const HSC_CHEMISTRY_MAPS: readonly ChapterMap[] = [
  SOLID_STATE,
  SOLUTIONS,
  IONIC_EQUILIBRIA,
  CHEMICAL_THERMODYNAMICS,
  ELECTROCHEMISTRY,
  CHEMICAL_KINETICS,
  P_BLOCK_16_17_18,
  TRANSITION_ELEMENTS,
  COORDINATION_COMPOUNDS,
  HALOGEN_DERIVATIVES,
  ALCOHOLS_PHENOLS_ETHERS,
  ALDEHYDES_KETONES_ACIDS,
  AMINES,
  BIOMOLECULES,
  POLYMERS,
  GREEN_CHEMISTRY_NANOCHEMISTRY,
];

export const HSC_CHEMISTRY = configFromMaps(
  HSC_CHEMISTRY_MAPS,
  { exam: "Maharashtra HSC Class 12", subject: "Chemistry" },
  ["mh-hsc-12-chemistry", "mh-sb-11-chemistry"],
);
