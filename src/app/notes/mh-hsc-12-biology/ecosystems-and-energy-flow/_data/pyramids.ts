import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_EE_PYRAMIDS_NOTE: SubtopicNote = {
  subtopicName: "Ecological Pyramids",
  title: "Ecological Pyramids",
  oneLineDefinition:
    "The pyramids of number, biomass and energy, which of them can be inverted and with what example, and why the pyramid of energy is always upright.",
  whyItMatters:
    "Six questions. The 2024 board paper asked the pyramid of energy with a diagram. The exercise asks examples of inverted pyramids of number and biomass, upright against inverted biomass pyramids, and the long answer on pyramids of number and biomass.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbee-number-biomass",
      name: "Pyramids of number and biomass",
      intuition:
        "Stack the trophic levels like floors, each floor as wide as the amount at that level. Usually there are lots of plants, fewer plant eaters and very few top hunters, so the stack is a pyramid. But one big tree can feed thousands of insects, and tiny fast-growing algae can feed a larger mass of fish, so some pyramids turn upside down.",
      definition:
        "Ecological pyramids:\n" +
        "- An **ecological pyramid** is a graphic representation of the relationship between organisms of successive trophic levels with respect to **energy, biomass and number**. The concept was developed by **C. Elton (1927)**.\n" +
        "- The **base** is the producers (first trophic level); the **apex** is the top consumers. Every calculation includes **all** organisms at that level.\n" +
        "- **Pyramid of numbers:** individuals per unit area at each level. **Pyramid of biomass:** biomass per unit area. **Pyramid of energy:** energy accumulated per unit area.\n" +
        "- In most well balanced ecosystems all three are **upright**.\n\n" +
        "Limitations of ecological pyramids:\n" +
        "- They assume a simple food chain, which almost never exists, and do not show a **food web**.\n" +
        "- **Saprophytes** get no place in them, though they are vital.\n" +
        "- One species may occupy more than one trophic level.",
      table: {
        columns: ["Pyramid", "Upright example", "Inverted example"],
        rows: [
          {
            cells: ["Number", "Grassland: plants, about 500,000 herbivores, 5000 carnivores, 5 top carnivores", "A single tree, many insects on it, fewer small birds, many parasites on the birds"],
            pyqExampleId: "c9653f2e-cbcd-4ca4-ae0c-b5c6180a684c",
          },
          {
            cells: ["Biomass", "Grassland: 900 kg grasses, 100 kg mice, 50 kg snakes, 10 kg owls", "Ocean: the biomass of phytoplankton is less than that of the consumers"],
            pyqExampleId: "bed934ac-556d-43f3-bf3a-7f0ab44a8592",
          },
          { cells: ["Energy", "Every ecosystem", "Never inverted"] },
        ],
      },
      pyqExampleId: "a45e2c92-639f-4763-a333-7ea7ca5c48f0",
      selfCheckExample: {
        prompt: "In an ocean, the producers' biomass at any moment is less than the fishes' biomass. How can such small producers support them?",
        steps: [
          "Phytoplankton are tiny and reproduce very fast.",
          "At any moment there is little of them, but they are replaced quickly and eaten as fast as they grow.",
        ],
        answer: "The phytoplankton multiply so fast that a small standing biomass keeps feeding the consumers, which is why the ocean shows an inverted pyramid of biomass.",
      },
      practiceSet: [
        { prompt: "Who developed the concept of ecological pyramids?", answer: "C. Elton, in 1927" },
        { prompt: "Give an ecosystem with an inverted pyramid of biomass.", answer: "The oceanic ecosystem" },
        { prompt: "Give an example of an inverted pyramid of numbers.", answer: "A single tree with many insects, the small birds eating them, and the parasites on those birds" },
        { prompt: "Which organisms get no place in ecological pyramids?", answer: "Saprophytes (decomposers)" },
      ],
      traps: [
        {
          title: "Upright against inverted: same points on both sides",
          body: "Compare the **shape** (broad base or narrow base), the **biomass of producers** against consumers, and an **example** (grassland against ocean). An example on one side only is a one-sided distinction.",
        },
        {
          title: "Which pyramid is inverted where",
          body: "The single tree inverts the pyramid of **numbers**; the ocean inverts the pyramid of **biomass**. Swapping them is the common slip.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbee-energy-pyramid",
      name: "Pyramid of energy",
      intuition:
        "Energy is lost as heat at every step and can never be made back, so each level up always has less energy than the one below. However the numbers or the mass may look, the energy pyramid can only stand the right way up.",
      definition:
        "Pyramid of energy:\n" +
        "- It shows the amount of **energy accumulated per unit area** at successive trophic levels.\n" +
        "- It is **always upright** and can **never be inverted**: only about **10%** of the energy passes as net energy to the next level, and a large amount is **lost as heat** at each step.\n" +
        "- In shorter food chains more energy is available at the top than in longer ones.\n\n" +
        "Draw it as four stacked bars, widest at the base, labelled with the level and its share:\n" +
        "- Producers 100%, primary consumers 10%, secondary consumers 1%, tertiary consumers 0.1%.",
      table: {
        columns: ["Trophic level", "Energy (share of producers)"],
        rows: [
          { cells: ["Producers (base)", "100%"] },
          { cells: ["Primary consumers", "10%"] },
          { cells: ["Secondary consumers", "1%"] },
          { cells: ["Tertiary consumers (apex)", "0.1%"] },
        ],
      },
      pyqExampleId: "f055ceca-7565-4acc-86b6-28de94ce6aef",
      selfCheckExample: {
        prompt: "Why can a pyramid of biomass be inverted while a pyramid of energy cannot?",
        steps: [
          "Biomass is what is standing at one moment; fast-growing producers can be few but replaced quickly.",
          "Energy is counted as it flows, and each transfer loses most of it as heat.",
        ],
        answer: "Biomass is a snapshot and can be smaller at the base; energy flowing up always shrinks by about 90% at each step, so the energy pyramid is always upright.",
      },
      practiceSet: [
        { prompt: "Which ecological pyramid is always upright?", answer: "The pyramid of energy" },
        { prompt: "What share of the producers' energy reaches the secondary consumers?", answer: "1%" },
        { prompt: "In what form is most energy lost at each trophic level?", answer: "As heat" },
      ],
      traps: [
        {
          title: "Label the diagram fully",
          body: "A pyramid of energy earns its marks from the labels: each trophic level named, its energy (100%, 10%, 1%, 0.1%) written in, and a title. A bare triangle earns little.",
        },
        {
          title: "Give the reason with \"always upright\"",
          body: "Add why: energy is **lost as heat** at each transfer and only **10%** passes on.",
        },
      ],
    },
  ],
};
