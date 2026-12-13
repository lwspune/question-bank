/**
 * NEST chapter + subtopic catalog.
 *
 * NEST's syllabus (2026 brochure) is the NCERT Class XI and XII books for Biology, Chemistry,
 * Mathematics and Physics, the same as IISER IAT's, so those four subjects reuse the IAT catalog
 * verbatim (its `legacy` chapters cover the pre-2023 books the 2018-2022 papers were set on).
 * A chapter is created in the bank only once a question lands in it.
 *
 * General: the compulsory General section NEST set until 2020 (science passages, general science
 * and reasoning). Its chapters are NEST's own.
 */
import { IAT_TAXONOMY, type IatChapter } from "../iat/taxonomy";
import type { NestSubject } from "./config";

export const NEST_TAXONOMY: Readonly<Record<NestSubject, readonly IatChapter[]>> = {
  ...IAT_TAXONOMY,
  General: [
    { name: "Reading Comprehension", subtopics: ["Science Passages", "General Passages"] },
    { name: "General Science", subtopics: ["Physics", "Chemistry", "Biology", "Earth and Space Science", "Mathematics", "Scientists and Discoveries"] },
    { name: "Logical and Quantitative Reasoning", subtopics: ["Logical Reasoning", "Quantitative Reasoning", "Data Interpretation"] },
  ],
};
