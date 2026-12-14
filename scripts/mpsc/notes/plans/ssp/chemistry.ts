/**
 * Reshape plan: MPSC State Services Prelims "Chemistry" (85 q). Every key re-solved.
 * Cancelled (no key), owner notices, language-only remarks and keys that could not be confirmed from
 * a second source are tagged but never featured or taught as fact: see scripts/mpsc/notes/tags/sch.json "bad".
 */
import type { ReshapePlan } from "../../../reshape";

const T = {
  t0: "Atoms and Isotopes",
  t1: "Periodic Table and Chemical Bonding",
  t2: "Moles, Solutions and Gases",
  t3: "Reactions, Rates and Redox",
  t4: "Acids, Bases and Salts",
  t5: "Mixtures and Colloids",
  t6: "Carbon, Metals and Industry",
  t7: "Chemistry in Everyday Life",
  t8: "Carbohydrates and Fats",
} as const;

const plan: ReshapePlan = {
  exam: "ssp",
  subject: "General Science",
  chapter: "Chemistry",
  order: [T.t0, T.t1, T.t2, T.t3, T.t4, T.t5, T.t6, T.t7, T.t8],
  byPrefix: {
    [T.t0]: ["aab60da4", "b2ba4de6", "429b0662", "86a63055", "c5df891b", "72c16529", "6f3a7319", "4b916784"],
    [T.t1]: ["7d8d586f", "47324c81", "649a2fb0", "f55006f5", "357e05ea", "4150030a", "83b802d5", "a876da4c", "b1fa72ef", "754a226d", "3252f082", "6734dece", "b220283f"],
    [T.t2]: ["22637800", "9cab6200", "f3c259f0", "84aa0cd6", "39aafb24", "0969438b", "605b23aa", "3aa07cd6", "a510583e"],
    [T.t3]: ["2e9d47a7", "5927945d", "14cb1eba", "b63087f8", "8c0a707a", "25149864", "0380be33", "5b445a52", "8507baae", "f77a3ab7", "40444558"],
    [T.t4]: ["c185f1d9", "79fdca7e", "0c5bc3a4", "83a36f65", "0f1d1f41", "d7244891", "e161d29c", "85dfacbb", "373b16d6", "8cf6ce2a"],
    [T.t5]: ["0ce9cd4a", "1573a64c", "ac91a67b", "a7c85d20", "e6b3e15c", "8af7ecee"],
    [T.t6]: ["0c9bb5f3", "4e51e13f", "d89ec942", "93bd5fd0", "8268975e", "dad173bd", "66b2328d", "162381b6", "b2b2e5a5"],
    [T.t7]: ["34961b9a", "390acfd2", "27210013", "3a848612", "775cff18", "b8224b82", "beef8ebf", "2437b1dc", "c1cd9ae0", "658507a5", "4c6b6225", "7a194fc1", "2e5d41d0", "51c4331e"],
    [T.t8]: ["34847878", "c37a8f98", "c65f7ca4", "bbcc154d", "9aa50636"],
  },
  expected: { [T.t0]: 8, [T.t1]: 13, [T.t2]: 9, [T.t3]: 11, [T.t4]: 10, [T.t5]: 6, [T.t6]: 9, [T.t7]: 14, [T.t8]: 5 },
  total: 85,
};

export default plan;
