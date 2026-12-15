import type { SubtopicNote } from "@/app/notes/_types";

export const CUET_BI_EC_ENERGY_NOTE: SubtopicNote = {
  subtopicName: "Energy Flow, Trophic Levels and Pyramids",
  title: "Energy Flow, Trophic Levels and Pyramids",
  oneLineDefinition:
    "How energy passes one way from producers to consumers, how to count trophic levels, what the standing crop is, and why pyramids of number and biomass can be inverted while the pyramid of energy never is.",
  whyItMatters:
    "This page has 5 of the chapter's 13 questions. Two ask you to count trophic levels, one names the standing crop, and two are on inverted pyramids of biomass.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cuetbec-trophic",
      name: "Food chains and trophic levels",
      intuition:
        "Count the steps from the sun. Whatever makes its own food is on the first step; whatever eats it is on the second; whatever eats that is on the third; and so on. To place an animal, trace what it eats back down to a plant and count.",
      definition:
        "- Energy flows **one way**: from the sun to producers to consumers. Ecosystems obey the second law of thermodynamics; they need a constant supply of energy.\n" +
        "- **Grazing food chain (GFC)**: starts with producers. **Detritus food chain (DFC)**: starts with dead organic matter and is made of decomposers (fungi, bacteria).\n" +
        "- **Trophic levels**: producers are the **first**; herbivores (primary consumers) the **second**; carnivores (secondary consumers) the **third**; top carnivores the **fourth**.\n" +
        "- On land: grass (first), goat or cow (second), wolf (third). In water: phytoplankton (first), zooplankton (second), and the animals that eat them.\n" +
        "- Only about **10%** of the energy is transferred to each next trophic level (the 10 per cent law), so a food chain rarely has more than four or five levels.",
      table: {
        columns: ["Trophic level", "Who", "Examples"],
        rows: [
          { cells: ["First", "Producers", "Phytoplankton, trees, grass"] },
          { cells: ["Second", "Herbivores (primary consumers)", "Zooplankton, cow, goat"] },
          { cells: ["Third", "Carnivores (secondary consumers)", "Birds, wolves"] },
          { cells: ["Fourth", "Top carnivores", "Lion"] },
        ],
      },
      selfCheckExample: {
        prompt: "In the chain grass → grasshopper → frog, which trophic level is the frog on?",
        steps: ["Grass is the producer, first.", "The grasshopper eats it, second."],
        answer: "Third",
      },
      practiceSet: [
        { prompt: "What does a detritus food chain begin with?", answer: "Dead organic matter" },
        { prompt: "On which trophic level are herbivores?", answer: "The second" },
        { prompt: "About what share of energy passes to the next trophic level?", answer: "About 10%" },
      ],
      pyqExampleId: "088dd7b6-6a20-452e-ae90-c18b399e89fb",
      traps: [
        {
          title: "Count from the producer, not from the eater",
          body: "The producer is level one. An animal's level is one more than the level of what it eats; tracing upwards from the eater gives the wrong number.",
        },
        {
          title: "Zooplankton are herbivores",
          body: "Zooplankton eat phytoplankton, so they sit on the second trophic level alongside the cow, not on the first.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbec-standing-crop",
      name: "The standing crop",
      intuition:
        "Productivity tells you how fast a trophic level grows; the standing crop tells you how much of it is there right now, as if you could weigh every living thing on that level at one moment.",
      definition:
        "- Each trophic level has a certain mass of living material at a particular time, called the **standing crop**.\n" +
        "- It is measured as the **biomass** of living organisms or the **number** in a unit area.\n" +
        "- Biomass is better measured as **dry weight**.\n" +
        "- Standing crop is an **amount present**; productivity is a **rate** of production.",
      table: {
        columns: ["Term", "Is it a rate or an amount?"],
        rows: [
          { cells: ["Standing crop", "Amount (at a given time)"] },
          { cells: ["Standing state", "Amount (of nutrients, at a given time)"] },
          { cells: ["Productivity", "Rate"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why is biomass better measured as dry weight?",
        steps: ["Water content changes with season and conditions; it carries no energy."],
        answer: "Dry weight removes the variable water and gives a truer measure",
      },
      practiceSet: [
        { prompt: "In what two ways can standing crop be measured?", answer: "As biomass or as the number in a unit area" },
        { prompt: "Is productivity an amount or a rate?", answer: "A rate" },
        { prompt: "What does standing state refer to?", answer: "The nutrients in the soil at a given time" },
      ],
      pyqExampleId: "ac6f3ae2-1331-4572-91a7-2d7c33052922",
      traps: [
        {
          title: "Dry weight, not fresh weight",
          body: "Biomass in a pyramid is measured as dry weight, because water content varies and does not count.",
        },
        {
          title: "An amount is not a rate",
          body: "Respiration loss and productivity are rates over time. The standing crop is what is there at one time.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cuetbec-pyramids",
      name: "Ecological pyramids",
      intuition:
        "Stack the trophic levels like bricks, each brick as wide as its numbers, biomass or energy. Usually each level up is narrower. Numbers and biomass can flip when a single big producer feeds many small consumers, or when tiny, fast-dividing producers feed bigger, long-lived consumers. Energy can never flip, because each level gets only a fraction of the one below.",
      definition:
        "- There are three ecological pyramids: of **number**, of **biomass** and of **energy**. The base is always the producers, and the top the top carnivores.\n" +
        "- In most ecosystems all three are **upright**: producers are more in number and biomass than herbivores, and herbivores more than carnivores.\n" +
        "- The **pyramid of numbers** can be **inverted**: for example one large tree supporting many insects.\n" +
        "- The **pyramid of biomass** can be **inverted** where a small standing crop of producers supports a larger standing crop of consumers, because the producers are small and reproduce very fast.\n" +
        "- The **pyramid of energy** is **always upright**: energy is lost as heat at every step, so a level can never have more energy than the level below it.\n" +
        "- Limitations: a pyramid does not show a species that belongs to two or more trophic levels; it assumes a simple food chain, not a food web; saprophytes are not given a place.",
      table: {
        columns: ["Pyramid", "Can it be inverted?", "Example of inversion"],
        rows: [
          { cells: ["Number", "Yes", "One tree with many insects"] },
          { cells: ["Biomass", "Yes", "Small producer crop, large consumer crop"] },
          { cells: ["Energy", "Never", ""] },
        ],
      },
      selfCheckExample: {
        prompt: "Why can a pyramid of energy never be inverted?",
        steps: ["Each trophic level passes on only about 10% of its energy; the rest is lost as heat."],
        answer: "A higher level always has less energy than the one below",
      },
      practiceSet: [
        { prompt: "Which pyramid is inverted for a single tree with many insects?", answer: "The pyramid of numbers" },
        { prompt: "What forms the base of every ecological pyramid?", answer: "The producers" },
        { prompt: "Name one limitation of ecological pyramids.", answer: "They ignore species on two or more levels (also food webs, saprophytes)" },
      ],
      pyqExampleId: "080cae75-45aa-4a75-a042-764b11312540",
      traps: [
        {
          title: "The energy pyramid never flips",
          body: "Only number and biomass pyramids can be inverted. An option saying the pyramid of energy is inverted, or sometimes inverted, is always wrong.",
        },
        {
          title: "A tree inverts numbers, not biomass",
          body: "One tree with many insects inverts the pyramid of numbers; the tree still outweighs the insects, so its pyramid of biomass stays upright.",
        },
      ],
    },
  ],
};
