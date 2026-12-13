/**
 * "Find what's missing" over MHT-CET Maths: one map per bank chapter, only where MHT-CET's own Learn
 * course has lessons (owner, 2026-12-13); Probability Distribution and Measures of Dispersion wait.
 */
import { configFromMaps, type ChapterMap } from "../pilot";
import { CIRCLE } from "./circle";
import { CONIC_SECTIONS } from "./conic-sections";
import { PAIR_OF_STRAIGHT_LINES } from "./pair-of-straight-lines";
import { STRAIGHT_LINE } from "./straight-line";
import { TRIGONOMETRIC_FUNCTIONS } from "./trigonometric-functions";
import { TRIGONOMETRY_II } from "./trigonometry-ii";

export const MHT_CET_MATHS_MAPS: readonly ChapterMap[] = [
  TRIGONOMETRIC_FUNCTIONS,
  TRIGONOMETRY_II,
  STRAIGHT_LINE,
  CIRCLE,
  CONIC_SECTIONS,
  PAIR_OF_STRAIGHT_LINES,
];

export const MHT_CET_MATHS = configFromMaps(MHT_CET_MATHS_MAPS, { exam: "MHT-CET", subject: "Maths" }, ["mht-cet-maths"]);
