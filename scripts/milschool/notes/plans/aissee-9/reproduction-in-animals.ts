/**
 * Reshape plan: AISSEE Class 9 "Reproduction in Animals" (10 q, 2020, 2021, 2022, 2024, 2025, 2026). Every key re-solved and agreed.
 * One page: fertilisation and the reproductive organs, development (oviparous, viviparous, metamorphosis, the frog's life cycle),
 * and reproduction from one parent (budding, fission, regeneration, cloning).
 */
import type { ReshapePlan } from "../../../reshape";

const T = { modes: "Sexual and Asexual Reproduction" } as const;

const plan: ReshapePlan = {
  exam: "aissee-9",
  subject: "General Science",
  chapter: "Reproduction in Animals",
  order: [T.modes],
  byPrefix: {
    [T.modes]: ["3dfd2394", "feae73a8", "36b14a2a", "add9f3dc", "af384b49", "b1587e1d", "d90ceb16", "fdcf8b69", "621fb8d5", "3c1f89ed"],
  },
  expected: { [T.modes]: 10 },
  total: 10,
};

export default plan;
