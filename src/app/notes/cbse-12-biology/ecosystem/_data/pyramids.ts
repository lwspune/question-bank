import type { SubtopicNote } from "@/app/notes/_types";

export const CB_BI_EC_PYRAMIDS_NOTE: SubtopicNote = {
  subtopicName: "Ecological Pyramids",
  title: "Ecological Pyramids",
  oneLineDefinition:
    "Pyramids of number, biomass and energy stack the trophic levels with producers at the base; number and biomass pyramids can be inverted, the energy pyramid never.",
  whyItMatters:
    "23 questions, 20 of them from board papers: three in 2023, six each in 2024 and 2025, and five in 2026. The board gives numbers or standing crops and asks you to draw and name the pyramid, explain why the sea's biomass pyramid is inverted, and list the limits of pyramids.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cbbec-numbers",
      name: "Pyramid of numbers",
      intuition:
        "Count the individuals at each level. Usually the plants are many and the top carnivores few, unless one plant is huge.",
      definition:
        "- An **ecological pyramid** shows the food or energy relationship between trophic levels in terms of **number, biomass or energy**. Its **base** is the **producers** (first trophic level) and its **apex** the tertiary or top level consumer.\n" +
        "- Calculations of number, biomass or energy must include **all organisms** at a trophic level, not a few individuals.\n" +
        "- In most ecosystems the pyramid of number is **upright**: producers are more in number than herbivores, and herbivores more than carnivores. In a **grassland**, nearly **6 million plants** support only **three top carnivores**.\n" +
        "- An exception is a **big tree** feeding many insects, which feed small birds, which feed larger birds: the producer level is a single tree, so the base is narrow and the pyramid of number is **not upright**.",
      table: {
        columns: ["Ecosystem", "Pyramid of number"],
        rows: [
          { cells: ["Grassland", "Upright: about 6 million plants, only 3 top carnivores"] },
          {
            cells: ["Ecosystem dominated by trees", "Inverted at the base: few producers support many herbivores"],
            pyqExampleId: "3604e4b9-ab30-46ff-bd1b-cfc89094c666",
            noteAmber: "NCERT exercise: the type of pyramid of number where trees dominate.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "A single mango tree supports 500 caterpillars, which feed 20 small birds, which feed 2 hawks. Describe the shape of the pyramid of number.",
        steps: [
          "The base (producers) has 1 tree, much narrower than the 500 caterpillars above it.",
          "Above that the numbers fall: 20 birds, then 2 hawks.",
        ],
        answer: "Narrow base, widest at the herbivores, then narrowing: the pyramid is not upright",
      },
      practiceSet: [
        { prompt: "What forms the base of every ecological pyramid?", answer: "The producers, the first trophic level" },
        { prompt: "How many top carnivores does NCERT's grassland of about 6 million plants support?", answer: "Three" },
      ],
      pyqExampleId: "bb8c0369-d287-4034-a35d-2311f834d989",
      traps: [
        {
          title: "Count all the organisms at a level",
          body: "A pyramid must include every organism at a trophic level; a few individuals give a wrong picture.",
        },
        {
          title: "One tree changes the shape",
          body: "Counting a single big tree as the producer level makes the pyramid of number inverted at the base, though its biomass is large.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbec-biomass",
      name: "Pyramid of biomass and the sea",
      intuition:
        "Weigh the living matter at each level. In the sea the plants are tiny and eaten fast, so at any moment they weigh less than the animals.",
      definition:
        "- The **pyramid of biomass** shows the **standing crop** (mass of living matter) at each trophic level. In most ecosystems it is **upright**, with a sharp decrease in biomass at higher levels.\n" +
        "- The pyramid of biomass in the **sea is generally inverted**, because the **biomass of fishes far exceeds that of phytoplankton**. A **small standing crop of phytoplankton supports a large standing crop of zooplankton**.\n" +
        "- Standing crop is measured as the mass of living organisms (biomass) or the number in a unit area; biomass is expressed as fresh or dry weight, dry weight being more accurate.",
      table: {
        columns: ["Ecosystem", "Pyramid of biomass"],
        rows: [
          { cells: ["Most ecosystems, such as grassland", "Upright"] },
          {
            cells: ["Sea", "Generally inverted"],
            pyqExampleId: "2fd5c8c0-3e9b-490a-befd-9b167336e20c",
            noteAmber: "Board 2025: naming the pyramid from given biomasses.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Standing crops in a lake are: phytoplankton 15 g, zooplankton 45 g, small fish 70 g per square metre. Name the pyramid and its shape.",
        steps: [
          "The figures are masses of living matter, so this is a pyramid of biomass.",
          "The producer level is the smallest and each level above is larger, so the pyramid is inverted.",
        ],
        answer: "An inverted pyramid of biomass",
      },
      practiceSet: [
        { prompt: "What does each bar of a pyramid of biomass show?", answer: "The standing crop, the mass of living matter, at that trophic level" },
        { prompt: "Name two ways of measuring standing crop.", answer: "As biomass (fresh or dry weight) or as the number of organisms in a unit area" },
      ],
      pyqExampleId: "7e6e6806-36ed-491d-96f5-136006249d71",
      traps: [
        {
          title: "Generally inverted, in the sea",
          body: "NCERT says the pyramid of biomass in the sea is generally inverted. Most ecosystems have an upright pyramid of biomass.",
        },
        {
          title: "Inverted biomass does not break the energy rule",
          body: "Even where biomass is inverted, energy at a lower level is still more than at the level above.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cbbec-energypyramid",
      name: "Pyramid of energy and the limits of pyramids",
      intuition:
        "Energy is lost as heat at every step, so the energy pyramid can only narrow upward.",
      definition:
        "- The **pyramid of energy is always upright**; it can **never be inverted**, because some energy is always **lost as heat** at each step from one trophic level to the next.\n" +
        "- Each bar shows the energy present at a trophic level in a given time or annually per unit area. In an ideal energy pyramid, primary producers convert only **1 per cent** of the sunlight available to them into NPP.\n" +
        "- A **trophic level is a functional level**, not a species. A given species may occupy **more than one trophic level** at the same time: a **sparrow** is a primary consumer when it eats seeds, fruits and peas, and a secondary consumer when it eats insects and worms.\n" +
        "- **Limitations** of ecological pyramids: they do not take into account the **same species belonging to two or more trophic levels**; they assume a **simple food chain**, which almost never exists, and do not accommodate a **food web**; and **saprophytes** are given no place in them though they play a vital role.",
      table: {
        columns: ["Pyramid", "Can it be inverted?"],
        rows: [
          { cells: ["Number", "Yes, for example a big tree with many insects on it"] },
          { cells: ["Biomass", "Yes, generally in the sea"] },
          {
            cells: ["Energy", "Never: energy is lost as heat at every step"],
            pyqExampleId: "cf975c5c-5559-44dd-9548-cd522c00ac19",
            noteAmber: "Board 2024: why pyramids may be upright or inverted.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Producers in a pond hold 20,000 J. If each level passes on 10 per cent, how much energy does the third trophic level hold, and can this pyramid be inverted?",
        steps: [
          "Second level: 10 per cent of 20,000 J = 2,000 J.",
          "Third level: 10 per cent of 2,000 J = 200 J.",
          "Energy is lost as heat at each step, so the pyramid of energy is always upright.",
        ],
        answer: "200 J; no, a pyramid of energy is never inverted",
      },
      practiceSet: [
        { prompt: "List two limitations of ecological pyramids.", answer: "Any two: they ignore a species at two or more trophic levels; they assume a simple food chain, not a web; they leave out saprophytes" },
        { prompt: "What share of available sunlight do producers turn into NPP in an ideal energy pyramid?", answer: "About 1 per cent" },
      ],
      pyqExampleId: "b5851617-afa5-4b68-bb55-0f468518a36f",
      traps: [
        {
          title: "A trophic level is a function",
          body: "The same species can sit at two trophic levels at once, as the sparrow does. A trophic level is not a species.",
        },
        {
          title: "Saprophytes are missing",
          body: "Ecological pyramids give no place to saprophytes, though they play a vital role in the ecosystem.",
        },
      ],
    },
  ],
};
