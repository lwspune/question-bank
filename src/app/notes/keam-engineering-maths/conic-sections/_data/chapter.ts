import type { ChapterNote } from "@/app/notes/_types";

export const KEM_CS_CHAPTER: ChapterNote = {
  chapterName: "Conic Sections",
  title: "Conic Sections: KEAM Engineering Maths",
  intro:
    "Conic Sections has 73 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 59 EASY and 14 MODERATE, with none HARD. " +
    "Circles, parabolas and ellipses get about 20 questions each, and hyperbolas get 12. " +
    "Almost every question gives you one fact about the curve and asks for another, such as the eccentricity from the axes or the focus from an equation. " +
    "So the working is always the same: complete the square, write the equation in its standard form, read off the constants, and only then look at the options. " +
    "A small sketch showing which way the curve opens or which axis is longer prevents most of the lost marks.",
  cardBlurb:
    "Centre and radius, tangents and chords of a circle, the parts and equations of a parabola, ellipse axes and eccentricity, focal distances and the hyperbola.",
  subtopicOrder: [
    "kem-cs-circle",
    "kem-cs-lines",
    "kem-cs-parabola",
    "kem-cs-parabola-equation",
    "kem-cs-ellipse",
    "kem-cs-ellipse-equation",
    "kem-cs-hyperbola",
  ],
};
