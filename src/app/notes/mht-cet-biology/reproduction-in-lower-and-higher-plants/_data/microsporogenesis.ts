import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_MICROSPOROGENESIS_NOTE: SubtopicNote = {
  subtopicName: "Microsporogenesis",
  title: "Microsporogenesis: Anther, Pollen Grain and Male Gametophyte",
  oneLineDefinition:
    "The four layers of the anther wall, the pollen wall of exine and intine, pollen viability, and the one meiosis and two mitoses that lead to two male gametes.",
  whyItMatters:
    "17 questions: three from the 2025 shifts and fourteen from 2026, the most of any page in this chapter. Six ask the anther wall (the order of its layers, inside out or outside in, and the one with fibrous thickenings), seven ask the pollen grain (exine, intine, germ pores, viability), and four ask counts and sequences. Two of the three MODERATE items here are counts, and both reduce to one rule.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-anther-layers",
      name: "The anther wall and where its cells come from",
      intuition:
        "Think of a pollen sac as a room with four walls. The outer skin protects, the next layer helps the anther split open, the middle layers are filler, and the innermost layer feeds the pollen being made inside.",
      definition:
        "- An anther is usually **dithecous** (two lobes) and **tetrasporangiate** (four pollen sacs, two in each lobe).\n" +
        "- In a young anther some **hypodermal cells** become **archesporial cells**.\n" +
        "- An archesporial cell divides into an **outer primary parietal cell** and an **inner sporogenous cell**.\n" +
        "- The **parietal cell** divides further and builds the **anther wall**. The **sporogenous cell** forms the **sporogenous tissue**, and every cell of that tissue can form a **microspore tetrad**.\n" +
        "- A mature anther wall has **four layers**. From outside in: **epidermis, endothecium, middle layers, tapetum**.",
      table: {
        columns: ["Layer", "Place", "Cells", "Job"],
        rows: [
          {
            cells: ["Epidermis", "Outermost", "One layer of tabular (flattened) cells", "Protection"],
            noteAmber: "MHT-CET 2026, 10 May Shift I: the clue was \"flattened cells\" for the epidermis; the paper printed the word as \"tubular\".",
            pyqExampleId: "0b824632-594c-4cff-946d-0f7dbc35539a",
          },
          {
            cells: ["Endothecium", "Just under the epidermis", "Radially elongated, with fibrous thickenings", "Helps the anther open"],
            noteAmber: "MHT-CET 2026, 25 April Shift II: fibrous thickenings mark the endothecium.",
            pyqExampleId: "f48689c1-cba1-4d05-a1e1-7e8cfa8bd266",
          },
          { cells: ["Middle layers", "Inner to the endothecium", "One or two layers of thin-walled cells", "May break down in a mature anther"] },
          {
            cells: ["Tapetum", "Innermost, around the sporogenous tissue", "One layer", "Nourishes the developing pollen"],
            noteAmber: "MHT-CET 2026, 24 April Shift II: the order asked was from INSIDE out, so the tapetum came first.",
            pyqExampleId: "cbd74bc3-3713-4d7c-94dc-cacd2aafb3ed",
          },
        ],
      },
      pyqExampleId: "b189191b-fe05-424d-bfe9-d084866d09b8",
      selfCheckExample: {
        prompt: "A slide of a mature anther shows a layer of radially long cells with bands of thickening, lying just under the skin. Which layer is it, and which layer lies just inside it?",
        steps: [
          "Radially elongated cells with fibrous thickenings, just under the epidermis, are the endothecium.",
          "Going inward, the layer after the endothecium is the middle layer.",
        ],
        answer: "Endothecium; the middle layers lie just inside it.",
      },
      practiceSet: [
        { prompt: "Which cell, formed from an archesporial cell, builds the anther wall?", answer: "The primary parietal cell" },
        { prompt: "Which is the nutritive layer of the anther wall?", answer: "The tapetum" },
        { prompt: "How many pollen sacs does a dithecous anther have?", answer: "Four (it is tetrasporangiate)" },
        { prompt: "Write the four anther wall layers from inside out.", answer: "Tapetum, middle layers, endothecium, epidermis" },
      ],
      traps: [
        {
          title: "Read the direction before the options",
          body: "One 2026 shift asked the layers **outside in** (epidermis, endothecium, middle layers, tapetum). Another asked them **inside out** (tapetum, middle layers, endothecium, epidermis). Both options sat side by side, so a student who skips the direction loses the mark.",
        },
        {
          title: "The wall is not from the sporogenous tissue",
          body: "The sporogenous tissue makes the **microspore tetrads**. The **anther wall** comes from the **parietal cell**. A statement giving the wall to the sporogenous tissue is false.",
        },
        {
          title: "Endothecium, not epidermis, has the thickenings",
          body: "The epidermis is the outer layer, so it is the hurried pick for \"thickened\". The **fibrous thickenings** are in the **endothecium**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbre-pollen-wall",
      name: "The pollen grain, its wall and its viability",
      intuition:
        "A pollen grain must survive wind, water or an insect's body before it reaches a stigma. So it wears a hard outer coat with a few thin windows, and a soft inner lining. The tube that carries the male gametes grows out through one of those windows.",
      definition:
        "- Each **microspore mother cell** divides by **meiosis** into a **tetrad of haploid microspores** (pollen grains).\n" +
        "- A pollen grain is **non-motile, haploid** and **unicellular** with one nucleus. Its two-layered wall is the **sporoderm**.\n" +
        "- **Exine:** the thick outer layer of **sporopollenin**, a complex, non-biodegradable substance that resists chemicals. It may be smooth or sculptured in a pattern typical of the species.\n" +
        "- **Germ pores:** spots where the exine is very thin. Sporopollenin is absent there, and the **pollen tube grows out** through them.\n" +
        "- **Intine:** the inner layer of **cellulose and pectin**.\n" +
        "- **Viability**, the ability of pollen to germinate, depends on **temperature and humidity**: about **30 minutes** in **rice and wheat**, but **months** in some Solanaceae, Rosaceae and Leguminosae.\n" +
        "- The first mitosis of a pollen grain gives a large **vegetative cell** and a small **generative cell**. In most angiosperms pollen is **shed at this 2-celled stage**.",
      table: {
        columns: ["Part or property", "Made of or value", "What the CET asks"],
        rows: [
          {
            cells: ["Exine", "Sporopollenin", "The outer thick layer; why pollen lasts as fossils"],
          },
          {
            cells: ["Germ pore", "Thin exine, no sporopollenin", "Growth of the pollen tube when the grain germinates"],
            noteAmber: "MHT-CET 2025, 9 April Shift I: germ pores serve the growing pollen tube, not the radicle of a seed.",
            pyqExampleId: "828cbba8-df21-44fe-8619-ea948176a616",
          },
          {
            cells: ["Intine", "Cellulose and pectin", "The inner wall layer"],
            noteAmber: "MHT-CET 2026, 10 May Shift I: the inner wall is cellulose and pectin.",
            pyqExampleId: "e11a771a-e1ff-49e7-ae41-2e1b07ff0223",
          },
          {
            cells: ["Viability in rice and wheat", "About 30 minutes", "Which plants lose viability fastest"],
            noteAmber: "MHT-CET 2026, 21 April Shift II: rice and wheat were the 30-minute pair.",
            pyqExampleId: "978ebbca-6577-4ae1-8ce8-94b7211d1681",
          },
          {
            cells: ["Stage at shedding", "2-celled (vegetative + generative)", "Pairs with the intine in statement questions"],
            noteAmber: "MHT-CET 2026, 24 April Shift I: both statements, the intine's make-up and 2-celled shedding, were true.",
            pyqExampleId: "2fce83a7-91d2-4589-9716-35e60e79eb5a",
          },
        ],
      },
      pyqExampleId: "beb4e50e-8fa7-4520-9b2e-54eed2e51e8a",
      selfCheckExample: {
        prompt: "A pollen grain is treated with a strong acid and its outer coat survives. Name that coat and the substance it is made of, and say where a pollen tube would leave it.",
        steps: [
          "The outer coat of a pollen grain is the exine.",
          "The exine is made of sporopollenin, which resists chemicals.",
          "The tube leaves through a germ pore, where the exine is thin.",
        ],
        answer: "The exine, made of sporopollenin; the tube leaves through a germ pore.",
      },
      practiceSet: [
        { prompt: "What is the two-layered wall of a pollen grain called?", answer: "The sporoderm" },
        { prompt: "In which families can pollen stay viable for months?", answer: "Some members of Solanaceae, Rosaceae and Leguminosae" },
        { prompt: "On which two conditions does pollen viability depend?", answer: "Temperature and humidity" },
        { prompt: "Is a pollen grain motile or non-motile?", answer: "Non-motile" },
      ],
      traps: [
        {
          title: "Exine is sporopollenin, intine is cellulose and pectin",
          body: "Swapping the two layers is the most common slip on this page. **Exine** (outer, thick) = **sporopollenin**. **Intine** (inner) = **cellulose and pectin**.",
        },
        {
          title: "Germ pores are for the pollen tube only",
          body: "Options about water entry or the radicle belong to a **seed** and its micropyle. A germ pore lets the **pollen tube grow out** of the pollen grain.",
        },
        {
          title: "Solanaceae lasts months, rice lasts minutes",
          body: "Do not pick a family option for \"30 minutes\". The short-lived pollen is that of **rice and wheat**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbre-pollen-counts",
      name: "Counting divisions, pollen grains and male gametes",
      intuition:
        "One mother cell, one meiosis, four pollen grains. Each pollen grain then does two mitoses: the first makes a vegetative and a generative cell, the second splits the generative cell into two male gametes. So every mother cell ends in eight male gametes.",
      definition:
        "- **Sequence:** sporogenous tissue, microspore mother cell, **meiosis**, microspore tetrad, pollen grain.\n" +
        "- **First mitosis** of a pollen grain: one **vegetative cell** (large, rich in food, irregular nucleus) and one **generative cell** (small, floating in the vegetative cell).\n" +
        "- **Second mitosis**, of the **generative cell only**: two **non-motile male gametes**. It happens in the pollen grain or in the pollen tube.\n" +
        "- **From one pollen mother cell to male gametophytes: one meiotic and two mitotic divisions.**\n" +
        "- Per mother cell: **1 : 4 : 4 : 4 : 8** = mother cell : pollen grains : vegetative cells : generative cells : male gametes.",
      formula: {
        label: "Male gametes from mother cells",
        latex: "\\text{male gametes} = 2 \\times \\text{pollen grains} = 8 \\times \\text{microspore mother cells}",
        symbols: [
          { symbol: "pollen grains", meaning: "4 for every microspore mother cell" },
          { symbol: "male gametes", meaning: "2 for every pollen grain" },
        ],
      },
      authoredExample: {
        prompt: "A pollen sac has 25 microspore mother cells, and all of them complete development. How many pollen grains, vegetative cells, generative cells and male gametes form?",
        steps: [
          "Each mother cell gives 4 pollen grains by meiosis: \\(25 \\times 4 = 100\\) pollen grains.",
          "Each pollen grain gives one vegetative and one generative cell: 100 of each.",
          "Each generative cell gives 2 male gametes: \\(100 \\times 2 = 200\\).",
          "Check with the rule: \\(8 \\times 25 = 200\\).",
        ],
        answer: "100 pollen grains, 100 vegetative cells, 100 generative cells and 200 male gametes.",
      },
      pyqExampleId: "a20f803a-a066-4a6b-a413-de9b767f16e8",
      selfCheckExample: {
        prompt: "How many microspore mother cells are needed to give 72 male gametes?",
        steps: [
          "Two male gametes come from each pollen grain: \\(72 \\div 2 = 36\\) pollen grains.",
          "Four pollen grains come from each mother cell: \\(36 \\div 4 = 9\\).",
          "Check: \\(8 \\times 9 = 72\\).",
        ],
        answer: "9 microspore mother cells.",
      },
      practiceSet: [
        { prompt: "How many pollen grains do 18 microspore mother cells give?", answer: "72", method: "\\(18 \\times 4 = 72\\)" },
        { prompt: "How many male gametes come from 30 pollen grains?", answer: "60", method: "\\(30 \\times 2 = 60\\)" },
        { prompt: "How many mitotic divisions does one pollen grain go through to give its two male gametes?", answer: "Two" },
        { prompt: "Which cell of the pollen grain divides in the second mitosis?", answer: "The generative cell only" },
      ],
      traps: [
        {
          title: "Meiosis happens once, before the pollen grain",
          body: "\"Two meiotic and one mitotic\" is the hurried pick. Meiosis happens **once**, in the mother cell. The pollen grain then needs **two mitoses**.",
        },
        {
          title: "Vegetative and generative cells are equal in number",
          body: "Each pollen grain gives exactly **one** vegetative and **one** generative cell, so their counts always match the pollen count. Only the male gametes double.",
        },
        {
          title: "Divide by 8, not by 4",
          body: "From male gametes back to mother cells, divide by **2** (to pollen grains) and then by **4**. Dividing by 4 alone gives the pollen count, not the mother cells.",
        },
      ],
    },
  ],
};
