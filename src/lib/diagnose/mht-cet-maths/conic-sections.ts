/**
 * MHT-CET Maths Conic Sections: each /notes concept -> the Learn skills a question tagged with it
 * needs. Shape: ../pilot.ts.
 */
import { learnChapter, type ChapterMap } from "../pilot";

const con = learnChapter("conic-sections");
const FOCUS_DIRECTRIX = con("C01", "Focus, directrix and eccentricity");
const PARABOLA = con("C02", "The parabola y² = 4ax");
const OTHER_PARABOLAS = con("C03", "The other three parabolas");
const PARABOLA_TANGENTS = con("C05", "Tangents to a parabola");
const ELLIPSE = con("C06", "The ellipse x²/a² + y²/b² = 1");
const ELLIPSE_TANGENTS = con("C09", "Tangents to an ellipse");
const HYPERBOLA = con("C11", "The hyperbola x²/a² − y²/b² = 1");
const HYPERBOLA_TANGENTS = con("C13", "Tangents to a hyperbola");

export const CONIC_SECTIONS: ChapterMap = {
  bankChapter: "Conic Sections",
  notes: "conic-sections",
  skills: {
    "cetcon-parabola-forms": [PARABOLA, OTHER_PARABOLAS],
    "cetcon-parabola-tangents": [PARABOLA_TANGENTS],
    "cetcon-eccentricity": [ELLIPSE, HYPERBOLA, FOCUS_DIRECTRIX],
    "cetcon-tangents-orthogonal": [ELLIPSE_TANGENTS, HYPERBOLA_TANGENTS],
  },
  cross: [],
};
