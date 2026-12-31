import type { ChapterNote } from "@/app/notes/_types";

export const BITM_CS_CHAPTER: ChapterNote = {
  chapterName: "Conic Sections",
  title: "Conic Sections: BITSAT Maths",
  intro:
    "Conic Sections has 19 past-year questions in BITSAT Maths: 8 EASY, 9 MODERATE and 2 HARD. " +
    "The circle carries the largest share, with tangents, chords and the locus of a moving point. " +
    "Ellipse, hyperbola and parabola questions mostly test eccentricity, focus and tangent conditions. " +
    "Bring each curve to its standard form first, then apply one known condition. " +
    "A rough sketch often removes wrong options quickly.",
  cardBlurb:
    "Circle intercepts, tangents and chord loci, eccentricity and foci, and tangents and normals to conics.",
  subtopicOrder: [
    "bitm-cs-circle",
    "bitm-cs-ellipse",
    "bitm-cs-parabola",
  ],
};
