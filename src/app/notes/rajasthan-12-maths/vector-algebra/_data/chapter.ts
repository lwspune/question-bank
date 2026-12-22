import type { ChapterNote } from "@/app/notes/_types";

export const RJ_MA_VA_CHAPTER: ChapterNote = {
  chapterName: "Vector Algebra",
  title: "Vector Algebra: Rajasthan Board Class 12 Maths",
  intro:
    "Vector Algebra has 21 questions in this bank, all from Rajasthan Board (BSER) Class 12 Maths papers of 2020, 2023, 2025 and 2026. " +
    "Fourteen are Section A parts of the last three papers (eight MCQs, two blanks and four one-line answers), and seven are numbered written questions, from a 1-mark determinant to a 6-mark proof, both on the 2020 paper. " +
    "The dot product asks the most, with the angle between two vectors on every paper from 2023 on, and the cross product gave an area in 2023 (a triangle from its corners) and 2026 (a parallelogram from its sides). " +
    "The 2020 paper was set on the old RBSE syllabus and asked a proof on the scalar triple product, which the present NCERT book has dropped. " +
    "Each written answer is a few lines of working, so marks go on small slips: the minus sign in front of the j term, i × k = −j, the length you divide by in a projection, which end takes m in the section formula, and the square units after an area.",
  cardBlurb:
    "Scalars and vectors, the laws of addition and the section formula, direction cosines, the dot product with angles and projections, the cross product with areas, and the old-syllabus triple product.",
  subtopicOrder: [
    "rjm-va-types",
    "rjm-va-addition",
    "rjm-va-components",
    "rjm-va-dot",
    "rjm-va-cross",
    "rjm-va-triple",
  ],
};
