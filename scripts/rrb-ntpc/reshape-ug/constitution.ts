/**
 * Reshape plan: RRB NTPC Undergraduate General Awareness Polity "Indian Constitution" (76 q), for
 * scripts/ssc-cgl/reshape.ts.
 *
 * Read all 76 rows (2026-12-22). The ingest's nine subtopics are re-cut into seven teaching pages:
 * making and features (the two small history subtopics and the Preamble and borrowed-feature rows of
 * Features, Parts and Schedules folded in), Parts and Schedules, Citizenship, States, Union Territories
 * and Centre-State relations (Federal Structure, the three Centre-State Relations rows and the one
 * finance row together, since all of them ask which Article gives the Union or a State a power), the
 * amending power with the 42nd and 44th Amendments, the other amendments by number, and the
 * emergencies. Never featured: 83d12584 and b26a4421 (their solutions open with a Note).
 */
import type { ReshapePlan } from "../../ssc-cgl/reshape";

const T = {
  making: "Making and Features of the Constitution",
  schedules: "Parts and Schedules of the Constitution",
  citizenship: "Citizenship",
  federal: "States, Union Territories and Centre-State Relations",
  procedure: "Amendment Procedure and Landmark Amendments",
  amendments: "Constitutional Amendments",
  emergency: "Emergency Provisions",
} as const;

const plan: ReshapePlan = {
  lane: "rrb-ug",
  subject: "Polity",
  chapter: "Indian Constitution — Making, Foundation and Amendments",
  order: [T.making, T.schedules, T.citizenship, T.federal, T.procedure, T.amendments, T.emergency],
  byPrefix: {
    [T.making]: [
      // was Making of Constitution and Constitutional History
      "383c6a83", "d748ece9", "e71845ac",
      // was Making and Features of the Constitution
      "0f06df1f", "9eb77239", "a7dc5d03",
      // was Features, Parts and Schedules of Constitution: the Preamble, borrowed and unitary features
      "2f0c9728", "14803928", "d04b45ed", "a454940d",
    ],
    [T.schedules]: [
      // was Features, Parts and Schedules of Constitution
      "070a6931", "3aca857f", "4eb67b3b", "50e4b429", "73069b53", "907690ab", "aa596397", "b5bbd4ff",
    ],
    [T.citizenship]: [
      "0a8f877b", "0c79dd4e", "1dcbaeb1", "3a9b0dd1", "5c91993c", "bc390f7e", "d94bd08f", "ecbc3892",
    ],
    [T.federal]: [
      // was Federal Structure, States, UTs and Finance
      "30f1be64", "554b6132", "afdb2f96", "b7aa32a7", "b8ba595d", "d99c108a", "ed156405", "f7b054a2",
      // was Centre-State Relations
      "1a8067e8", "3d4e139a", "f3130e7b",
      // was Centre-State Finance and GST
      "85986c23",
    ],
    [T.procedure]: [
      // was Constitutional Amendments: Article 368 and the basic structure
      "10dc79b2", "aeaceea2", "eb7f2fa9", "68a4e49e", "83d12584",
      // was Constitutional Amendments: the 42nd and 44th Amendments
      "0fd30523", "a1b02a27", "a9ac75b5", "dd6fdf8e", "8e389e5a", "e6f47eb6", "b26a4421",
    ],
    [T.amendments]: [
      "0ce86fef", "8e1f13ef", "6babdf7c", "63f7c79d", "0c725d3c", "dd0c5b1f", "1e196d58", "774fcdfd",
      "7e3841ea", "f92285c9", "81aa0d99", "37fe81fd", "f2f8d1ad", "1caaf59e", "492e40af", "b82d26c8",
    ],
    [T.emergency]: [
      "03152a7f", "0c22bf3c", "21fc4efc", "35dc8d73", "5b632fb8", "6280aca5", "778f9f9a", "877b5f0a",
      "937ea15c", "9a5887c9",
    ],
  },
  expected: {
    [T.making]: 10,
    [T.schedules]: 8,
    [T.citizenship]: 8,
    [T.federal]: 12,
    [T.procedure]: 12,
    [T.amendments]: 16,
    [T.emergency]: 10,
  },
  total: 76,
};

export default plan;
