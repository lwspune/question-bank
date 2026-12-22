import type { ChapterNote } from "@/app/notes/_types";

export const BT_MA_RN_CHAPTER: ChapterNote = {
  chapterName: "Real Numbers",
  title: "Real Numbers: Bihar Board Class 10 Maths",
  intro:
    "Real Numbers has 28 questions in this bank, all from Bihar Board Class 10 papers of 2024 to 2026: twelve from 2024, five from 2025 and eleven from 2026. " +
    "Twenty-one of them are Section A MCQs and seven are Section B written answers. " +
    "Bihar still asks two parts that the present NCERT book has dropped, Euclid's division algorithm and the decimal form of a fraction, and together they give half of the chapter's questions. " +
    "The written answers are an HCF by Euclid's algorithm, a proof that a number is irrational, or a reason why a fraction's decimal repeats. " +
    "Marks come from writing every division step on its own line and from ending a proof with its contradiction.",
  cardBlurb:
    "Euclid's division lemma and algorithm, prime factors, HCF and LCM, proofs that a number is irrational, surds, and terminating or repeating decimals.",
  subtopicOrder: [
    "btm-rn-euclid",
    "btm-rn-fta",
    "btm-rn-hcf-lcm",
    "btm-rn-irrational",
    "btm-rn-decimal",
  ],
};
