import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Molecular Basis of Inheritance (17 q, 2023-2026), re-cut for /notes into three
 * pages: DNA structure, packaging and replication; transcription, the code and gene regulation;
 * the Human Genome Project and DNA fingerprinting. Keys re-derived 2026-12-16: 39572539 (NTA nine
 * histones, NCERT eight) and 2261eb5c (dropped by NTA) are grace; 6f3ded0e follows NCERT's list.
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Molecular Basis of Inheritance",
  order: [
    "DNA: Structure, Packaging and Replication",
    "Transcription, the Genetic Code and the lac Operon",
    "Human Genome Project and DNA Fingerprinting",
  ],
  bySubtopic: {
    "DNA: Structure, Packaging and Replication": ["The DNA", "Replication"],
    "Transcription, the Genetic Code and the lac Operon": ["Transcription", "Genetic Code", "Regulation of Gene Expression"],
    "Human Genome Project and DNA Fingerprinting": ["Human Genome Project", "DNA Fingerprinting"],
  },
  expected: {
    "DNA: Structure, Packaging and Replication": 6,
    "Transcription, the Genetic Code and the lac Operon": 6,
    "Human Genome Project and DNA Fingerprinting": 5,
  },
  total: 17,
};
export default plan;
