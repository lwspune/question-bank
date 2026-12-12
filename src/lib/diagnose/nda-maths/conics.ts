/**
 * NDA Maths Conics (2026-12-12): all of Learn's "conic-sections" chapter. The focus-directrix
 * definition needs both distances (point to point, point to line); the hyperbola's parametric
 * point needs sec² − tan² = 1. Shape: src/lib/diagnose/pilot.ts ChapterMap.
 */
import { learnChapter, type ChapterMap, type CrossLink, type SkillRef } from "../pilot";

const cs = learnChapter("conic-sections");

const DEFINITION = cs("C01", "Focus, directrix and eccentricity");
const PARABOLA = cs("C02", "The parabola y² = 4ax");
const OTHER_PARABOLAS = cs("C03", "The other three parabolas");
const FOCAL_DISTANCE = cs("C04", "Parametric points and focal distance");
const PARABOLA_TANGENTS = cs("C05", "Tangents to a parabola");
const ELLIPSE = cs("C06", "The ellipse x²/a² + y²/b² = 1");
const ELLIPSE_DATA = cs("C07", "Finding an ellipse from its data");
const ELLIPSE_FOCAL = cs("C08", "Focal distances of an ellipse");
const HYPERBOLA = cs("C11", "The hyperbola x²/a² − y²/b² = 1");
const HYPERBOLA_DATA = cs("C12", "Finding a hyperbola from its data");

const GENERAL_CIRCLE = learnChapter("circle")("C03", "The general equation");
const FUNDAMENTAL = learnChapter("trigonometric-functions")("C05", "The fundamental identities");
const DISTANCE_10 = learnChapter("coordinate-geometry-10")("C01", "Distance formula");
const POINT_LINE = learnChapter("straight-line")("C10", "Distance of a point from a line");

const SKILLS: Record<string, SkillRef[]> = {
  "conics-what-is-a-conic": [DEFINITION],
  "conics-eccentricity-classification": [DEFINITION, ELLIPSE, HYPERBOLA],
  "conics-general-equation-identification": [DEFINITION, GENERAL_CIRCLE],
  // Parabola
  "conics-parabola-standard-forms": [PARABOLA, OTHER_PARABOLAS],
  "conics-parabola-latus-rectum": [PARABOLA, OTHER_PARABOLAS],
  "conics-parabola-focal-distance": [FOCAL_DISTANCE],
  "conics-parabola-tangent-and-chords": [PARABOLA_TANGENTS],
  // Ellipse
  "conics-ellipse-foci-eccentricity": [ELLIPSE],
  "conics-ellipse-focal-distances": [ELLIPSE_FOCAL],
  "conics-ellipse-from-conditions": [ELLIPSE_DATA],
  // Hyperbola
  "conics-hyperbola-standard-form": [HYPERBOLA, HYPERBOLA_DATA],
  "conics-hyperbola-parametric-properties": [HYPERBOLA, FUNDAMENTAL],
};

/** skill <- needs: a conic is a locus of PF = e·PM. */
const CROSS: CrossLink[] = [
  { skill: DEFINITION, needs: DISTANCE_10 },
  { skill: DEFINITION, needs: POINT_LINE },
];

export const CONICS: ChapterMap = {
  bankChapter: "Conics",
  notes: "conics",
  skills: SKILLS,
  cross: CROSS,
};
