import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_EC_PYRAMIDS_NOTE: SubtopicNote = {
  subtopicName: "Ecological Pyramids",
  title: "Ecological Pyramids",
  oneLineDefinition:
    "Ecological pyramids draw each trophic level as a bar, with producers widest at the bottom, measured in number, biomass or energy; number and biomass pyramids may turn upside down, energy pyramids never.",
  whyItMatters:
    "4 questions, in 2025 and 2026. In 2025 a long answer asked you to describe the pyramid of biomass, with the pyramid of energy as its OR. In 2026 a long answer asked for a schematic diagram of the pyramid of numbers (with the nature of an aquatic ecosystem), and an MCQ asked the shape of the biomass pyramid in the sea.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rjbec-numbers",
      name: "Pyramid of numbers and how to draw a schematic pyramid",
      intuition:
        "Count heads at each level of a field: grass plants beyond counting, far fewer insects eating them, fewer frogs, and only a handful of snakes at the top. Stack those counts as bars and you get a pyramid.",
      definition:
        "- An **ecological pyramid** shows the food or energy link between trophic levels as **number, biomass or energy**. The **base** is always the **producers** (first trophic level) and the **apex** the tertiary or top consumers.\n" +
        "- Any count must take in **all the organisms** at a level; a few individuals give a false picture.\n" +
        "- In most ecosystems the **pyramid of numbers is upright**. In NCERT's grassland, nearly 6 million plants support only three top carnivores.\n" +
        "- **Exception**: a **single big tree** can feed many insects, which feed small birds, which feed a few larger birds. The producer bar is then narrow, so the pyramid is **not upright**.\n" +
        "- **Drawing it.** Draw horizontal bars one above the other, the producers at the bottom. Make each bar's width match its value, write the trophic level and the number beside each bar, and give the diagram a title.",
      table: {
        columns: ["Case", "Shape of the pyramid of numbers", "Why"],
        rows: [
          { cells: ["Grassland", "Upright", "Producers are many, top carnivores very few"] },
          { cells: ["One big tree with insects and birds", "Not upright (narrow base)", "One producer supports many herbivores"] },
        ],
      },
      selfCheckExample: {
        prompt: "One mango tree carries 2,500 caterpillars, which are eaten by 60 small birds, which are eaten by 4 hawks. Is this pyramid of numbers upright?",
        steps: [
          "The producer level is a single tree, the narrowest bar.",
          "The caterpillar bar (2,500) is far wider than the tree bar, then the bars shrink to 60 and 4.",
          "Since the base is not the widest bar, the pyramid is not upright.",
        ],
        answer: "No; the base is narrow because one tree supports many caterpillars",
      },
      practiceSet: [
        { prompt: "What does the apex of an ecological pyramid represent?", answer: "The tertiary or top level consumers" },
        { prompt: "Why must a pyramid include every organism at a trophic level?", answer: "Counting only a few individuals gives a wrong picture of that level" },
      ],
      pyqExampleId: "27270003-4b32-4762-93db-2f3beb72ae81",
      traps: [
        {
          title: "Label every bar",
          body: "A schematic pyramid without the name of each trophic level and its value is only a picture. Labels and a title carry the marks.",
        },
        {
          title: "A big tree turns the base narrow",
          body: "When one tree is the whole producer level, the pyramid of numbers is not upright even though the tree's biomass is large.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbec-biomass",
      name: "Pyramid of biomass, upright on land and inverted in the sea",
      intuition:
        "Weigh the living matter at each level instead of counting it. In the sea the floating plants are tiny and are eaten almost as fast as they grow, so at any moment the fish weigh more than the plants.",
      definition:
        "- The **pyramid of biomass** shows the **standing crop**, the mass of living matter (best as **dry weight**), at each trophic level.\n" +
        "- In most ecosystems it is **upright**, with biomass falling sharply at each higher level.\n" +
        "- In the **sea** it is **generally inverted**: the **biomass of fishes far exceeds that of phytoplankton**. A **small standing crop of phytoplankton supports a large standing crop of zooplankton**, because the phytoplankton multiply quickly and are eaten fast.\n" +
        "- Draw it like the other pyramids: bars from producers at the base upward, each labelled with its level and its dry weight per unit area.",
      table: {
        columns: ["Ecosystem", "Pyramid of biomass", "Reason"],
        rows: [
          { cells: ["Most land ecosystems", "Upright", "Producers carry the greatest living mass"] },
          {
            cells: ["Sea", "Generally inverted", "Fishes outweigh the fast growing phytoplankton"],
            pyqExampleId: "8ee72ad0-6c69-4f22-95d7-2068ee7c26c0",
            noteAmber: "Board 2026 asked this shape as an MCQ.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Standing crops in a sea patch are phytoplankton 4 g, zooplankton 21 g and fish 35 g per square metre. Name the pyramid and its shape.",
        steps: [
          "Grams of living matter per square metre are standing crops by weight: a pyramid of biomass.",
          "The producer bar is the smallest and each bar above is larger, so the pyramid is inverted.",
        ],
        answer: "An inverted pyramid of biomass",
      },
      practiceSet: [
        { prompt: "Why is biomass measured as dry weight?", answer: "Dry weight gives a more accurate measure than fresh weight" },
        { prompt: "In which ecosystem is the pyramid of biomass generally inverted?", answer: "In the sea" },
      ],
      pyqExampleId: "532c7c02-7196-45ba-98fb-2a151df3ed10",
      traps: [
        {
          title: "Inverted in the sea, upright on land",
          body: "Do not write that every pyramid of biomass is upright. The sea's pyramid of biomass is generally inverted; most land pyramids are upright.",
        },
        {
          title: "Standing crop is a snapshot",
          body: "A small standing crop of phytoplankton does not mean low production: they grow and are eaten quickly, so little is present at any moment.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbec-energybars",
      name: "Pyramid of energy and the limits of pyramids",
      intuition:
        "Every time energy is passed on, some escapes as heat and cannot be passed again. So each level up must hold less energy than the one below, and the pyramid can only get narrower.",
      definition:
        "- Each bar of the **pyramid of energy** shows the energy at a trophic level **in a given time, or per year, per unit area**.\n" +
        "- It is **always upright and can never be inverted**, because **some energy is lost as heat** each time it passes from one level to the next. By the **10 per cent law** only about a tenth goes up each step.\n" +
        "- In NCERT's ideal energy pyramid, producers turn only **1 per cent** of the sunlight they receive into NPP.\n" +
        "- A **trophic level is a function, not a species**: one species can work at two levels at once. A **sparrow** eating seeds, fruits and peas is a primary consumer; eating insects and worms it is a secondary consumer.\n" +
        "- **Limits of pyramids**: they ignore a species that belongs to two or more levels; they assume a simple food chain, which hardly ever exists, so they cannot show a **food web**; and they give **saprophytes** no place although these are vital.",
      table: {
        columns: ["Pyramid", "Can it be inverted?", "Example"],
        rows: [
          { cells: ["Numbers", "Yes", "A big tree feeding many insects"] },
          { cells: ["Biomass", "Yes", "The sea, generally"] },
          { cells: ["Energy", "Never", "Heat is lost at every step"] },
        ],
      },
      selfCheckExample: {
        prompt: "Producers in a lake store 48,000 kJ per square metre per year. Passing on one tenth each step, how much energy reaches the tertiary consumers, and could this pyramid ever be inverted?",
        steps: [
          "Primary consumers: one tenth of 48,000 kJ = 4,800 kJ.",
          "Secondary consumers: one tenth of 4,800 kJ = 480 kJ.",
          "Tertiary consumers: one tenth of 480 kJ = 48 kJ.",
          "Heat is lost at every transfer, so a pyramid of energy is always upright.",
        ],
        answer: "About 48 kJ per square metre per year; no, it can never be inverted",
      },
      practiceSet: [
        { prompt: "Give two limitations of ecological pyramids.", answer: "Any two: a species at two or more trophic levels is not shown; a simple food chain is assumed, not a food web; saprophytes are left out" },
        { prompt: "At what two trophic levels does a sparrow work?", answer: "Primary consumer when it eats seeds and fruits; secondary consumer when it eats insects and worms" },
      ],
      pyqExampleId: "52345cc0-0fee-4455-9185-48db943ddfe4",
      traps: [
        {
          title: "Energy never inverts, even under an inverted biomass",
          body: "In the sea the biomass pyramid is inverted, but energy at a lower level is still more than at the level above.",
        },
        {
          title: "Give the reason, not just the shape",
          body: "For why the energy pyramid is upright, write that some energy is lost as heat at each transfer. 'It is always upright' alone earns little.",
        },
      ],
    },
  ],
};
