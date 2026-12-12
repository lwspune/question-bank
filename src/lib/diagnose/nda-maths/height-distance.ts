/**
 * NDA Maths Height & Distance (2026-12-12): Learn's "heights-and-distances" chapter, on Class 10
 * trigonometry (elevation, two triangles) and Class 9 standard ratios; ladders need Pythagoras,
 * leaning towers the sine rule, chords and arcs the circle and angle chapters.
 * Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const hd = learnChapter("heights-and-distances");
const t10 = learnChapter("trigonometry-10");

const ELEVATION = hd("C01", "Angles of elevation and depression");
const SHADOWS = hd("C02", "Shadows");
const TWO_POINTS = hd("C03", "Two points of observation");
const TOWERS = hd("C04", "Towers, flagstaffs and buildings");
const DIRECTIONS = hd("C05", "Directions and reflections");

const ELEVATION_10 = t10("C04", "Angles of elevation and depression");
const TWO_TRIANGLES_10 = t10("C05", "Problems with two triangles");
const STANDARD_RATIOS_9 = learnChapter("trigonometry-9")("C03", "Ratios of 0°, 30°, 45°, 60° and 90°");

const TAN_SUM = learnChapter("compound-and-multiple-angles")("C02", "tan of a sum or difference");
const HALF = learnChapter("compound-and-multiple-angles")("C05", "Half angles");
const STANDARD_VALUES = learnChapter("trigonometric-functions")("C03", "Values at standard angles");
const SINE_RULE = learnChapter("trigonometric-functions-12")("C07", "The sine rule");
const PYTHAGORAS = learnChapter("pythagoras-10")("C01", "Pythagoras theorem");
const TANGENT_RADIUS_10 = learnChapter("circle-10")("C01", "Tangent and radius");
const PERP_CHORD_9 = learnChapter("circle-9")("C01", "Perpendicular from the centre to a chord");
const ARC_LENGTH = learnChapter("angle-measurement")("C05", "Arc length");

const SKILLS: Record<string, SkillRef[]> = {
  // Angles of elevation
  "hd-foundation-right-triangle": [ELEVATION],
  "hd-single-observation": [ELEVATION],
  "hd-slant-and-half-angles": [ELEVATION, HALF],
  "hd-two-level-observations": [TWO_POINTS, TOWERS],
  "hd-tower-and-flagstaff": [TOWERS],
  "hd-angle-subtended-by-segment": [TOWERS, TAN_SUM],
  "hd-ladder-and-pythagoras": [ELEVATION, PYTHAGORAS],
  "hd-collinear-points": [TWO_POINTS],
  "hd-3d-different-directions": [DIRECTIONS],
  "hd-cloud-and-reflection": [DIRECTIONS],
  "hd-object-subtends-angle": [ELEVATION, TANGENT_RADIUS_10],
  // Shadows, leaning structures, circles
  "hd-shadows-and-sun": [SHADOWS],
  "hd-shadow-find-angle": [SHADOWS],
  "hd-leaning-tower": [TOWERS, SINE_RULE],
  "hd-chord-length": [PERP_CHORD_9, STANDARD_VALUES],
  "hd-arc-length": [ARC_LENGTH],
};

/** skill <- needs: Class 9 ratios -> Class 10 elevation -> Class 11 heights and distances. */
const CROSS: CrossLink[] = [
  { skill: ELEVATION, needs: ELEVATION_10 },
  { skill: TWO_POINTS, needs: TWO_TRIANGLES_10 },
  { skill: ELEVATION_10, needs: STANDARD_RATIOS_9 },
];

export const HEIGHT_DISTANCE: ChapterMap = {
  bankChapter: "Height & Distance",
  notes: "height-distance",
  skills: SKILLS,
  cross: CROSS,
};
