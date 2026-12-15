import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_SR_FERTILISATION_NOTE: SubtopicNote = {
  subtopicName: "Pollination and Double Fertilisation",
  title: "Pollination and Double Fertilisation",
  oneLineDefinition:
    "The agents of pollination, with water pollination in a few submerged plants, and the two fusions of double fertilisation: syngamy giving the diploid zygote and triple fusion giving the triploid primary endosperm nucleus.",
  whyItMatters:
    "This page has 6 of the chapter's 17 questions. Two are on water pollination (2023 and 2026), and four on double fertilisation: which fusion gives the zygote or the primary endosperm nucleus, what guides the pollen tube in, and a ploidy count.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbsr-pollination",
      name: "Pollination and its agents",
      intuition:
        "Pollen cannot move itself, so plants hire carriers: wind, water or animals. Each kind of flower is built for its carrier. Water pollination is rare and found in only a few plants that flower under or on the water; most plants that grow in water still raise their flowers into the air.",
      definition:
        "- **Pollination** is the transfer of pollen grains from the anther to the stigma. It may be **autogamy** (same flower), **geitonogamy** (another flower of the same plant) or **xenogamy** (a flower of a different plant).\n" +
        "- **Wind pollination** (anemophily): light, non-sticky pollen, well-exposed stamens, large feathery stigma; common in grasses. Maize tassels are the stigmas and styles waving in the wind.\n" +
        "- **Water pollination** (hydrophily) is found in about 30 genera, mostly monocots: *Vallisneria*, *Hydrilla* and the marine sea-grass *Zostera*. In *Vallisneria* the female flowers reach the surface on long stalks and the pollen is released onto the water and carried by currents. In sea-grasses the long, ribbon-like pollen grains are carried inside the water; they are protected by a mucilaginous covering.\n" +
        "- Not every aquatic plant is water-pollinated: in most of them the flowers emerge above the water and are pollinated by insects or wind, as in land plants.\n" +
        "- **Animal pollination**: insects (bees most of all), birds (sunbirds, hummingbirds), bats; such flowers are large, colourful, fragrant and rich in nectar.",
      table: {
        columns: ["Agent", "Examples"],
        rows: [
          { cells: ["Wind", "Grasses, maize"] },
          { cells: ["Water (surface)", "Vallisneria"] },
          { cells: ["Water (inside)", "Zostera and other sea-grasses"] },
          { cells: ["Insects", "Most flowering plants; bees"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why do wind-pollinated flowers usually have no colour, scent or nectar?",
        steps: ["Those features attract animals.", "Wind needs none of them; it needs light pollen and exposed stamens and stigmas."],
        answer: "They have no animal to attract",
      },
      practiceSet: [
        { prompt: "What is pollination between two flowers of the same plant called?", answer: "Geitonogamy" },
        { prompt: "Name the marine sea-grass that is water pollinated.", answer: "Zostera" },
        { prompt: "What protects the pollen of water-pollinated plants?", answer: "A mucilaginous covering" },
      ],
      pyqExampleId: "ef64f3d7-8766-49af-a6a1-c3cf174d7ec7",
      traps: [
        {
          title: "Geitonogamy is genetically like selfing",
          body: "It moves pollen between two flowers, but both are on one plant, so the pollen is genetically the same. Only xenogamy brings new genes.",
        },
        {
          title: "Vallisneria pollen floats on the surface",
          body: "In Vallisneria the pollen moves on the water surface; it is the sea-grasses whose pollen travels inside the water.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbsr-double",
      name: "Double fertilisation",
      intuition:
        "A pollen tube brings two male gametes into the embryo sac, and both are used. One fuses with the egg to make the zygote; the other fuses with the two polar nuclei to make a food tissue. Two fusions in one embryo sac is what makes flowering plants unique.",
      definition:
        "- The pollen tube grows through the style, enters the ovule through the micropyle and then one of the **synergids**, guided by the **filiform apparatus**, and releases two male gametes there.\n" +
        "- **Syngamy**: one male gamete (n) fuses with the **egg cell** (n) to form the **diploid zygote** (2n).\n" +
        "- **Triple fusion**: the other male gamete (n) fuses with the **two polar nuclei** (n + n) in the central cell to form the **triploid primary endosperm nucleus** (PEN, 3n). It involves three haploid nuclei, hence the name.\n" +
        "- Both fusions happen in one embryo sac: **double fertilisation**, unique to flowering plants.\n" +
        "- The zygote becomes the embryo; the primary endosperm cell becomes the endosperm.\n" +
        "- Ploidy follows from the haploid number n: egg, synergids, antipodals, male gametes n; zygote and embryo 2n; endosperm 3n.",
      table: {
        columns: ["Fusion", "Nuclei that fuse", "Product"],
        rows: [
          { cells: ["Syngamy", "Male gamete + egg", "Zygote (2n)"] },
          { cells: ["Triple fusion", "Male gamete + two polar nuclei", "Primary endosperm nucleus (3n)"] },
        ],
      },
      selfCheckExample: {
        prompt: "An onion leaf cell has 16 chromosomes. How many does its endosperm cell have?",
        steps: ["The leaf cell is diploid, so 2n = 16 and n = 8.", "Endosperm is triploid: 3n = 3 × 8."],
        answer: "24",
      },
      practiceSet: [
        { prompt: "Which fusion gives the zygote?", answer: "Syngamy" },
        { prompt: "What is the ploidy of the primary endosperm nucleus?", answer: "Triploid (3n)" },
        { prompt: "Into which cell does the pollen tube release the male gametes?", answer: "A synergid" },
      ],
      pyqExampleId: "e90160ea-6c66-46ca-aa1e-376c36b46136",
      traps: [
        {
          title: "Triple fusion, not double fusion",
          body: "The primary endosperm nucleus comes from triple fusion: one male gamete and two polar nuclei. 'Double fertilisation' names both events together, not one fusion.",
        },
        {
          title: "Filiform apparatus guides; the synergid receives",
          body: "The pollen tube enters a synergid, but the structure that guides it in is the filiform apparatus at the synergid's tip.",
        },
      ],
    },
  ],
};
