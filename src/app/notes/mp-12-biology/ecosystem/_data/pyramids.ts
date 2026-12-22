import type { SubtopicNote } from "@/app/notes/_types";

export const MP_BI_EC_PYRAMIDS_NOTE: SubtopicNote = {
  subtopicName: "Ecological Pyramids",
  title: "Ecological Pyramids",
  oneLineDefinition:
    "An ecological pyramid stacks the trophic levels as bars, producers at the base, measured as number, biomass or energy; only the pyramid of energy is upright in every ecosystem.",
  whyItMatters:
    "4 questions, one in every paper from 2023 to 2026. Three were on the pyramid of energy: a 2023 blank (it is always upright), a 2024 answer on why, and a 2025 drawing of the ideal pyramid. The 2026 paper asked the pyramid of numbers for a big tree, with a diagram.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpbec-energybar",
      name: "Pyramid of energy: always upright, and the ideal pyramid",
      intuition:
        "Pass a bucket of water along a line of people with leaky hands. Every person spills most of it, so each one down the line gets less than the one before. Energy moving up the trophic levels is lost as heat in the same way, so the bars can only shrink.",
      definition:
        "- The **base** of every ecological pyramid is the **producers** (first trophic level) and the **apex** is the tertiary or top consumers. The three pyramids studied are of **number, biomass and energy**.\n" +
        "- Each bar of the **pyramid of energy** shows the energy at one trophic level in a given time, per unit area.\n" +
        "- It is **always upright and can never be inverted**, because when energy flows from one trophic level to the next, **some energy is always lost as heat** at each step (in respiration and other life activities).\n" +
        "- By the **10 per cent law**, only about one tenth of the energy of a level reaches the level above it.\n" +
        "- **The ideal pyramid of energy (NCERT figure)**: four bars, primary producers (PP) at the base, then primary consumers (PC), secondary consumers (SC) and tertiary consumers (TC) at the top, each bar about one tenth of the one below. The producers turn only about **1 per cent** of the sunlight available to them into NPP.\n" +
        "- **Drawing it**: horizontal bars, widest at the bottom, each labelled with its trophic level and its energy in joules, with the title 'Pyramid of energy'.",
      formula: {
        label: "Energy reaching a higher trophic level by the 10 per cent law",
        latex: "E_{n}=E_{1}\\times(0.1)^{n-1}",
        symbols: [
          { symbol: "\\(E_{1}\\)", meaning: "Energy stored by the producers, the first trophic level" },
          { symbol: "\\(n\\)", meaning: "The number of the trophic level, counting the producers as 1" },
          { symbol: "\\(E_{n}\\)", meaning: "Energy that reaches trophic level n" },
        ],
      },
      authoredExample: {
        prompt: "The grasses of a meadow store 65,000 kJ per square metre in a year. Using the 10 per cent law, find the energy reaching the third trophic level and say why the pyramid of energy is upright.",
        steps: [
          "Given: \\(E_{1}=65000\\) kJ, \\(n=3\\).",
          "Formula: \\(E_{n}=E_{1}\\times(0.1)^{n-1}\\).",
          "Substitution: \\(E_{3}=65000\\times(0.1)^{2}=650\\) kJ.",
          "At every transfer some energy is lost as heat, so each bar is smaller than the one below and the pyramid stays upright.",
        ],
        answer: "About 650 kJ per square metre per year; upright because energy is lost as heat at every step",
      },
      selfCheckExample: {
        prompt: "Secondary consumers of a lake receive 340 kJ per square metre per year. About how much energy did the producers store, by the 10 per cent law?",
        steps: [
          "Secondary consumers are the third level, two steps above the producers.",
          "Each step down multiplies by 10: \\(340\\times10\\times10=34000\\).",
        ],
        answer: "About 34,000 kJ per square metre per year",
      },
      practiceSet: [
        { prompt: "Which ecological pyramid can never be inverted?", answer: "The pyramid of energy" },
        { prompt: "What forms the base of every ecological pyramid?", answer: "The producers, the first trophic level" },
        { prompt: "What fraction of the sunlight available to them do producers turn into NPP in the ideal energy pyramid?", answer: "About 1 per cent" },
      ],
      pyqExampleId: "88c37f57-4014-4b0f-a2c4-53fa76388be0",
      traps: [
        {
          title: "The blank wants 'upright'",
          body: "The pyramid of energy is always upright. 'Inverted' and 'spindle shaped' describe some pyramids of number or biomass, never of energy.",
        },
        {
          title: "The reason is heat loss",
          body: "Why the energy pyramid is upright: some energy is lost as heat at each transfer, so a higher level always has less. 'Because it is always so' earns nothing.",
        },
        {
          title: "The diagram carries marks",
          body: "In a drawing question, bars without the names PP, PC, SC and TC and their energy values lose most of the marks. Label each bar and add a title.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mpbec-treepyr",
      name: "Pyramids of number and biomass, and the big tree",
      intuition:
        "Count the living things on one old banyan tree. The producer is a single tree, but thousands of insects feed on its leaves. Drawn as bars, the base is a thin line with a fat bar above it: the pyramid stands on its head.",
      definition:
        "- The **pyramid of numbers** shows how many organisms there are at each trophic level. All the organisms at a level must be counted; counting a few gives a wrong picture.\n" +
        "- In most ecosystems it is **upright**: NCERT's grassland has millions of plants but only a handful of top carnivores.\n" +
        "- **A big tree** is the exception. **One tree** (the producer) supports a **very large number of insects**, so the base is narrow and the bar above it wide: the pyramid of numbers is **inverted**. If the count goes on to small birds and then fewer large birds, the top narrows again and the outline becomes **spindle shaped**.\n" +
        "- The **pyramid of biomass** shows the **standing crop**, the mass of living matter (best as **dry weight**) at each level. It is upright on land, but in the **sea** it is **generally inverted**, because the **biomass of fishes far exceeds that of phytoplankton**.\n" +
        "- **Drawing the tree pyramid**: a narrow bottom bar labelled 'one tree (producer)', a much wider bar above it labelled 'insects (herbivores)', and above that the next consumers, each bar labelled.",
      table: {
        columns: ["Pyramid", "Usual shape", "When it is inverted"],
        rows: [
          { cells: ["Number", "Upright, as in a grassland", "A big tree with many insects on it"] },
          { cells: ["Biomass", "Upright on land", "In the sea, where fishes outweigh phytoplankton"] },
          { cells: ["Energy", "Upright", "Never"] },
        ],
      },
      selfCheckExample: {
        prompt: "A single peepal tree carries 4,800 aphids, which are eaten by 75 ladybird beetles, which are eaten by 6 lizards. Draw the pyramid of numbers in words and name its shape.",
        steps: [
          "Bottom bar: 1 tree, very narrow.",
          "Next bar: 4,800 aphids, the widest.",
          "Then 75 ladybirds, narrower, and 6 lizards, narrowest.",
          "Narrow base, wide middle, narrow top: the pyramid is not upright; it is spindle shaped.",
        ],
        answer: "A spindle shaped (partly inverted) pyramid of numbers",
      },
      practiceSet: [
        { prompt: "What is the standing crop of a trophic level?", answer: "The mass of living matter (or number of organisms) at that level at a particular time" },
        { prompt: "Why is the pyramid of biomass in the sea generally inverted?", answer: "The biomass of fishes far exceeds that of the phytoplankton" },
      ],
      pyqExampleId: "3946b8eb-d57b-43c9-9e24-b5cdec39948c",
      traps: [
        {
          title: "Big biomass, small number",
          body: "A big tree has a huge biomass but counts as one in the pyramid of numbers. Its number pyramid is inverted while its biomass pyramid stays upright.",
        },
        {
          title: "Inverted biomass is not inverted energy",
          body: "Even in the sea, where the biomass pyramid is inverted, the pyramid of energy is upright.",
        },
      ],
    },
  ],
};
