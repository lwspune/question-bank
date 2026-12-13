/**
 * "Find what's missing" over MHT-CET Chemistry: one map per bank chapter, only where MHT-CET's own
 * Learn course has lessons (owner, 2026-12-13); Surface Chemistry and the four hydrocarbon chapters
 * wait for theirs.
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { CHEMICAL_BONDING } from "./chemical-bonding";
import { PERIODIC_TABLE } from "./periodic-table";
import { REDOX_REACTIONS } from "./redox-reactions";
import { S_BLOCK_ELEMENTS } from "./s-block-elements";
import { STATES_OF_MATTER } from "./states-of-matter";
import { STRUCTURE_OF_ATOM } from "./structure-of-atom";
import { ALCOHOLS_PHENOLS_ETHERS } from "./alcohols-phenols-ethers";
import { ALDEHYDES_KETONES_ACIDS } from "./aldehydes-ketones-acids";
import { AMINES } from "./amines";
import { HALOGEN_DERIVATIVES } from "./halogen-derivatives";
import { ORGANIC_CHEMISTRY_BASICS } from "./organic-chemistry-basics";
import { SOME_BASIC_CONCEPTS } from "./some-basic-concepts";
import { BIOMOLECULES } from "./biomolecules";
import { COORDINATION_COMPOUNDS } from "./coordination-compounds";
import { GREEN_CHEMISTRY } from "./green-chemistry-nanochemistry";
import { P_BLOCK_16_17_18 } from "./p-block-16-17-18";
import { POLYMERS } from "./polymers";
import { TRANSITION_ELEMENTS } from "./transition-elements";
import { CHEMICAL_KINETICS } from "./chemical-kinetics";
import { CHEMICAL_THERMODYNAMICS } from "./chemical-thermodynamics";
import { ELECTROCHEMISTRY } from "./electrochemistry";
import { IONIC_EQUILIBRIA } from "./ionic-equilibria";
import { SOLID_STATE } from "./solid-state";
import { SOLUTIONS } from "./solutions";

export const MHT_CET_CHEMISTRY_MAPS: readonly ChapterMap[] = [
  SOLID_STATE,
  SOLUTIONS,
  IONIC_EQUILIBRIA,
  CHEMICAL_THERMODYNAMICS,
  ELECTROCHEMISTRY,
  CHEMICAL_KINETICS,
  P_BLOCK_16_17_18,
  TRANSITION_ELEMENTS,
  COORDINATION_COMPOUNDS,
  GREEN_CHEMISTRY,
  POLYMERS,
  BIOMOLECULES,
  HALOGEN_DERIVATIVES,
  ALCOHOLS_PHENOLS_ETHERS,
  ALDEHYDES_KETONES_ACIDS,
  AMINES,
  ORGANIC_CHEMISTRY_BASICS,
  SOME_BASIC_CONCEPTS,
  STRUCTURE_OF_ATOM,
  CHEMICAL_BONDING,
  REDOX_REACTIONS,
  PERIODIC_TABLE,
  S_BLOCK_ELEMENTS,
  STATES_OF_MATTER,
];

export const MHT_CET_CHEMISTRY = configFromMaps(MHT_CET_CHEMISTRY_MAPS, { exam: "MHT-CET", subject: "Chemistry" }, ["mht-cet-chemistry"]);
