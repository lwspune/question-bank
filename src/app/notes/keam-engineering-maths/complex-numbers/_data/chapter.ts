import type { ChapterNote } from "@/app/notes/_types";

export const KEM_CN_CHAPTER: ChapterNote = {
  chapterName: "Complex Numbers",
  title: "Complex Numbers: KEAM Engineering Maths",
  intro:
    "Complex Numbers has 69 past-year questions in KEAM Engineering Maths, from 2024 to 2026: 54 EASY, 14 MODERATE and 1 HARD. " +
    "The algebra is that of ordinary brackets with one extra rule, so the risk is in the signs and not in the ideas. " +
    "Before you multiply anything out, ask what the question really wants. If it wants only a size, work with moduli and never find the number itself. If it wants a high power, square once first, because the square is often much simpler. " +
    "Conditions such as an equal distance from two points become a line or a circle after one squaring. " +
    "Write the real part and the imaginary part in separate columns, and the last step is safe.",
  cardBlurb:
    "Division and equal parts, powers of i and of 1 + i, modulus and conjugate, lines and circles in the Argand plane, rotation and polar form.",
  subtopicOrder: [
    "kem-cn-algebra",
    "kem-cn-powers",
    "kem-cn-modulus",
    "kem-cn-plane",
  ],
};
