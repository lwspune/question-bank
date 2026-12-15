import type { ReshapePlan } from "../../../reshape";

/**
 * CUET Biology, Sexual Reproduction in Flowering Plants (17 q, 2023-2026), re-cut for /notes into
 * three pages: the pollen grain, ovule and embryo sac; pollination and double fertilisation; and
 * what follows fertilisation (endosperm, embryo, seed, fruit).
 * Every key re-derived 2026-12-16: all 17 agree.
 */
const plan: ReshapePlan = {
  subject: "Biology",
  chapter: "Sexual Reproduction in Flowering Plants",
  order: [
    "Pollen Grain, Ovule and Embryo Sac",
    "Pollination and Double Fertilisation",
    "Endosperm, Embryo, Seed and Fruit",
  ],
  bySubtopic: {
    "Pollen Grain, Ovule and Embryo Sac": [
      "Stamen, Microsporangium and Pollen Grain",
      "Pistil, Megasporangium and Embryo Sac",
    ],
    "Pollination and Double Fertilisation": ["Pollination", "Double Fertilisation"],
    "Endosperm, Embryo, Seed and Fruit": ["Post-fertilisation: Structures and Events"],
  },
  expected: {
    "Pollen Grain, Ovule and Embryo Sac": 7,
    "Pollination and Double Fertilisation": 6,
    "Endosperm, Embryo, Seed and Fruit": 4,
  },
  total: 17,
};
export default plan;
