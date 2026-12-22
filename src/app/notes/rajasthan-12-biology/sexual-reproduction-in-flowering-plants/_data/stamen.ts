import type { SubtopicNote } from "@/app/notes/_types";

export const RJ_BI_SR_STAMEN_NOTE: SubtopicNote = {
  subtopicName: "Stamen, Microsporangium and Pollen Grain",
  title: "Microsporogenesis and the Pollen Grain",
  oneLineDefinition:
    "How the four pollen sacs of an anther turn each pollen mother cell into four pollen grains by meiosis, and the wall and the two cells of a mature pollen grain.",
  whyItMatters:
    "1 question, from the Rajasthan Board 2025 paper: define microsporogenesis and explain the structure of the pollen grain. It was a long written answer, with the embryo sac question as its OR, so learn both halves: the definition with its meiosis, then the wall layers and the two cells.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rjbsr-pmc-count",
      name: "From pollen mother cell to pollen grain",
      intuition:
        "Each pollen sac starts packed with plain cells. Every one of them can become a pollen mother cell, go through meiosis once, and split into a group of four. So the arithmetic is always the same: one meiosis, four pollen grains, and each pollen grain later gives two male gametes.",
      definition:
        "- A typical anther is **bilobed** and each lobe has two thecae (**dithecous**). In section it shows **four microsporangia**, which become the **pollen sacs**.\n" +
        "- The wall of each microsporangium has four layers, from outside in: **epidermis**, **endothecium**, **middle layers** and **tapetum**. The outer three protect and help the anther split open; the **tapetum** feeds the developing pollen.\n" +
        "- The centre of a young microsporangium is filled with **sporogenous tissue**.\n" +
        "- **Microsporogenesis** is the formation of microspores from a **pollen mother cell (PMC)** by **meiosis**. Each PMC gives a cluster of four cells, the **microspore tetrad**.\n" +
        "- As the anther matures and dries, the microspores separate and grow into **pollen grains**.",
      formula: {
        label: "Counting pollen and male gametes",
        latex: "N_{\\text{pollen}} = 4 \\times N_{\\text{PMC}}, \\qquad N_{\\text{male gametes}} = 2 \\times N_{\\text{pollen}}",
        symbols: [
          { symbol: "\\(N_{\\text{PMC}}\\)", meaning: "number of pollen mother cells, which is also the number of meiotic divisions" },
          { symbol: "\\(N_{\\text{pollen}}\\)", meaning: "number of pollen grains formed" },
          { symbol: "\\(N_{\\text{male gametes}}\\)", meaning: "number of male gametes those pollen grains finally carry" },
        ],
      },
      authoredExample: {
        prompt: "An anther has four microsporangia, and each holds 45 pollen mother cells. How many pollen grains and how many male gametes can this anther give?",
        steps: [
          "Pollen mother cells in the anther: \\(4 \\times 45 = 180\\).",
          "Each mother cell gives a tetrad of four microspores: \\(180 \\times 4 = 720\\) pollen grains.",
          "Each pollen grain gives two male gametes: \\(720 \\times 2 = 1440\\).",
        ],
        answer: "720 pollen grains and 1440 male gametes",
      },
      selfCheckExample: {
        prompt: "How many meiotic divisions are needed to form 260 pollen grains?",
        steps: [
          "One meiotic division of one pollen mother cell gives four pollen grains.",
          "\\(260 \\div 4 = 65\\).",
        ],
        answer: "65 meiotic divisions",
      },
      practiceSet: [
        { prompt: "How many pollen grains do 52 pollen mother cells give?", answer: "\\(52 \\times 4 = 208\\) pollen grains" },
        { prompt: "How many pollen grains are needed to carry 150 male gametes?", answer: "\\(150 \\div 2 = 75\\) pollen grains" },
        { prompt: "Name the innermost wall layer of a microsporangium and give its job.", answer: "The tapetum; it nourishes the developing pollen grains" },
      ],
      traps: [
        {
          title: "Counting a meiosis for every pollen grain",
          body: "One meiosis of one pollen mother cell gives four pollen grains. To find the meioses, divide the pollen count by 4; never take them as equal.",
        },
        {
          title: "Putting the tapetum outside",
          body: "From outside in the layers run epidermis, endothecium, middle layers, tapetum. The tapetum is the innermost layer, next to the sporogenous tissue it feeds.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rjbsr-pollen-wall",
      name: "The pollen grain: exine, intine and two cells",
      intuition:
        "A pollen grain is a small travelling case. Its outer shell is so tough that pollen from long ago is still found as fossils, and the shell is left open only at a few doors, the germ pores, for the pollen tube to come out. Inside are two cells: a big one carrying the food and a small one that will make the two male gametes.",
      definition:
        "- **Microsporogenesis** is the formation of microspores from a pollen mother cell by meiosis; each microspore becomes a pollen grain, the **male gametophyte**.\n" +
        "- Pollen grains are usually spherical, about **25 to 50 micrometres** across, with a **two-layered wall**.\n" +
        "- The **exine** is the hard outer layer of **sporopollenin**, among the most resistant organic materials known. It stands high temperature and strong acids and alkali, and no enzyme is known to break it down.\n" +
        "- **Germ pores** are gaps in the exine where sporopollenin is absent.\n" +
        "- The **intine** is the thin, continuous inner layer of **cellulose and pectin**.\n" +
        "- A mature pollen grain holds the large **vegetative cell** (abundant food reserve, big irregular nucleus) and the small, spindle-shaped **generative cell**, which floats in the vegetative cell's cytoplasm.\n" +
        "- In over **60 per cent** of angiosperms pollen is shed at this **2-celled stage**; in the rest the generative cell has already divided into the two male gametes (**3-celled stage**).",
      table: {
        columns: ["Part", "Made of or holds", "Why it matters"],
        rows: [
          { cells: ["Exine", "Sporopollenin", "Tough outer wall; keeps pollen safe and lets it survive as fossils"] },
          { cells: ["Germ pore", "A gap with no sporopollenin", "The pollen tube comes out here"] },
          { cells: ["Intine", "Cellulose and pectin", "Thin inner wall all round the cells"] },
          { cells: ["Vegetative cell", "Food reserve and a large irregular nucleus", "The bigger cell; it carries the food"] },
          {
            cells: ["Generative cell", "Dense cytoplasm and a nucleus", "Divides by mitosis to give the two male gametes"],
            noteAmber: "Board 2025 asked the full structure of the pollen grain with the definition of microsporogenesis.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Pollen grains are found in rocks millions of years old. Which layer of the pollen wall explains this, and what is it made of?",
        steps: [
          "Only a wall that resists heat, acids, alkalis and enzymes could last that long.",
          "That is the outer wall, the exine, made of sporopollenin.",
        ],
        answer: "The exine, made of sporopollenin",
      },
      practiceSet: [
        { prompt: "Which layer of the pollen wall is made of cellulose and pectin?", answer: "The intine" },
        { prompt: "Which cell of a pollen grain gives the two male gametes?", answer: "The generative cell" },
        { prompt: "At what stage is pollen shed in most angiosperms?", answer: "The 2-celled stage (vegetative and generative cell), in over 60 per cent of angiosperms" },
      ],
      pyqExampleId: "aa707d3c-f168-4dcf-8547-2ca139c8b383",
      traps: [
        {
          title: "Swapping exine and intine",
          body: "Exine is outside and is sporopollenin. Intine is inside and is cellulose and pectin. Writing them the other way round loses the mark for both.",
        },
        {
          title: "Saying the vegetative cell makes the gametes",
          body: "The small generative cell divides to give the two male gametes. The big vegetative cell carries the food reserve.",
        },
        {
          title: "Germ pores are not holes in the whole wall",
          body: "A germ pore is a place where sporopollenin is missing from the exine. The intine still runs under it, and the pollen tube grows out through it.",
        },
      ],
    },
  ],
};
