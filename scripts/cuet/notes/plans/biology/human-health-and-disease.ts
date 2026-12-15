import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Human Health and Disease (21 q, 2023-2026), re-cut for /notes into three pages:
 * common diseases with cancer, immunity with the lymphoid organs, and drugs. Every key re-derived
 * 2026-12-16: all 21 agree. Five 2023 rows hang on the lymphatic-system figure (IMG).
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Human Health and Disease",
  order: ["Common Diseases and Cancer", "Immunity and the Lymphoid Organs", "Drugs: Sources, Effects and Abuse"],
  bySubtopic: {
    "Common Diseases and Cancer": ["Common Diseases in Humans", "Cancer"],
    "Immunity and the Lymphoid Organs": ["Immunity"],
    "Drugs: Sources, Effects and Abuse": ["Drugs and Alcohol Abuse"],
  },
  expected: { "Common Diseases and Cancer": 4, "Immunity and the Lymphoid Organs": 9, "Drugs: Sources, Effects and Abuse": 8 },
  total: 21,
};
export default plan;
