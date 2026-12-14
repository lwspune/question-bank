import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_MICROSPOROGENESIS_NOTE: SubtopicNote = {
  subtopicName: "Microsporogenesis",
  title: "Microsporogenesis and the Male Gametophyte",
  oneLineDefinition:
    "The anther wall and its tapetum, meiosis that forms the pollen grains, the two-layered pollen wall, and the two mitoses that turn a pollen grain into the male gametophyte.",
  whyItMatters:
    "6 questions. Four were set in board papers: the substance that protects pollen from chemicals and the development of the male gametophyte with a diagram (July 2025), the role of the tapetum (February 2026), and the meiotic divisions needed for a number of male gametes (June 2026). The textbook adds the nourishing layer and the stages of maturing of a microspore.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-anther-wall",
      name: "The wall of the anther and the tapetum",
      intuition:
        "A pollen sac is like a nursery with four walls around it. The outer layers protect it, and the innermost layer, the tapetum, is the nurse that feeds the developing pollen grains. In the middle sit the microspore mother cells, each ready to make four pollen grains.",
      definition:
        "- A young anther is a mass of parenchyma inside a single-layered epidermis. Some **hypodermal cells** become **archesporial cells**.\n" +
        "- An archesporial cell divides into an inner **sporogenous cell** and an outer **primary parietal cell**.\n" +
        "- The sporogenous cell forms the **sporogenous tissue**; each of its cells (a **microspore mother cell**) can form a tetrad of microspores.\n" +
        "- The parietal cell divides to form the **wall layers** of the anther. A mature anther wall has **four layers**, from outside in: epidermis, endothecium, middle layers and tapetum.",
      table: {
        columns: ["Layer", "Position", "Cells and job"],
        rows: [
          { cells: ["Epidermis", "Outermost", "Single layer of tabular (flattened) cells; protective"] },
          { cells: ["Endothecium", "Just below the epidermis", "Radially elongated cells with fibrous thickenings"] },
          { cells: ["Middle layers", "Inside the endothecium", "One or two layers of thin-walled cells that may disintegrate in a mature anther"] },
          {
            cells: ["Tapetum", "Innermost; immediately encloses the sporogenous tissue", "Nutritive layer: nourishes the developing pollen grains"],
            noteAmber: "Board February 2026 asked the role of the tapetum.",
          },
          { cells: ["Sporogenous tissue", "Centre of each pollen sac", "Its cells (microspore mother cells) form tetrads of microspores"] },
        ],
      },
      pyqExampleId: "532312ea-59ce-41a3-95db-335b36d5d629",
      selfCheckExample: {
        prompt: "Name the four wall layers of a mature anther in order from outside to inside.",
        steps: [
          "The outermost protective layer of flattened cells is the epidermis.",
          "Below it is the endothecium, then one or two thin-walled middle layers.",
          "The innermost layer, around the sporogenous tissue, is the tapetum.",
        ],
        answer: "Epidermis, endothecium, middle layers, tapetum.",
      },
      practiceSet: [
        { prompt: "Which layer of the anther wall has radially elongated cells with fibrous thickenings?", answer: "The endothecium" },
        { prompt: "Into which two cells does an archesporial cell divide?", answer: "An inner sporogenous cell and an outer primary parietal cell" },
        { prompt: "From which cell do the wall layers of the anther arise?", answer: "The primary parietal cell" },
        { prompt: "Which layers of the anther wall may disintegrate in a mature anther?", answer: "The middle layers" },
      ],
      traps: [
        {
          title: "Tapetum is the innermost layer",
          body: "The **tapetum** is the innermost wall layer, touching the sporogenous tissue. The outermost layer is the **epidermis**. Placing the tapetum outside the endothecium is a wrong order.",
        },
        {
          title: "Give the role, not just the position",
          body: "\"Innermost layer of the anther wall\" says where the tapetum is. The mark is for what it does: it **nourishes the developing pollen grains**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-pollen-wall",
      name: "Microspores and the pollen wall",
      intuition:
        "Each microspore mother cell divides once by meiosis and gives four haploid pollen grains. A pollen grain has to survive a journey through air, water or on an insect, so it wears a tough coat. The outer layer is one of the most resistant materials in nature, with a few thin windows left for the pollen tube to come out.",
      definition:
        "- **Microsporogenesis:** each microspore mother cell divides **meiotically** to form a **tetrad of haploid microspores** (pollen grains).\n" +
        "- A typical **pollen grain** is non-motile, haploid and unicellular, with a single nucleus. Its two-layered wall is the **sporoderm**.\n" +
        "- **Exine** (outer): thick, made of **sporopollenin**, a complex, non-biodegradable substance that is **resistant to chemicals**. It may be smooth or sculptured, in a pattern typical of the species.\n" +
        "- **Germ pores:** places where the exine is very thin; the pollen tube grows out through them.\n" +
        "- **Intine** (inner): made of **cellulose and pectin**.\n" +
        "- **Pollen viability** (the ability of a pollen grain to germinate) depends on **temperature and humidity**: 30 minutes in rice and wheat, but months in some members of Solanaceae, Rosaceae and Leguminosae.",
      table: {
        columns: ["Part", "Made of", "Feature"],
        rows: [
          { cells: ["Exine", "Sporopollenin", "Thick outer layer; non-biodegradable and resistant to chemicals; smooth or sculptured"] },
          { cells: ["Germ pores", "Thin areas of the exine", "The pollen tube grows out through them"] },
          { cells: ["Intine", "Cellulose and pectin", "Thin inner layer of the wall"] },
          { cells: ["Pollen grain as a whole", "One haploid cell with one nucleus", "Non-motile; marks the start of the male gametophyte"] },
        ],
      },
      pyqExampleId: "42ed258d-ebf0-46d9-9218-a8732538c6b4",
      selfCheckExample: {
        prompt: "A pollen grain germinates on a stigma. Through which part of its wall does the pollen tube come out, and why there?",
        steps: [
          "The exine is thick and tough over most of the grain.",
          "At some places it is very thin; these are the germ pores.",
          "The growing pollen tube pushes out through these thin places.",
        ],
        answer: "Through a germ pore, because the exine is very thin there.",
      },
      practiceSet: [
        { prompt: "What is the inner wall layer of a pollen grain made of?", answer: "Cellulose and pectin" },
        { prompt: "On which two environmental conditions does pollen viability depend?", answer: "Temperature and humidity" },
        { prompt: "For how long do the pollen grains of rice and wheat stay viable?", answer: "About 30 minutes" },
        { prompt: "What is the ploidy of a pollen grain, and by which division is it formed?", answer: "Haploid; formed by meiosis of a microspore mother cell" },
      ],
      traps: [
        {
          title: "Exine and intine have different materials",
          body: "**Exine** = sporopollenin. **Intine** = cellulose and pectin. Swapping them is the commonest error on this page.",
        },
        {
          title: "A pollen grain is not a male gamete",
          body: "The pollen grain is the **microspore**, the first cell of the male gametophyte. The **male gametes** form later, two from each pollen grain.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-male-gametophyte",
      name: "Development of the male gametophyte",
      intuition:
        "A pollen grain grows into the male gametophyte by just two mitoses. The first gives a big feeding cell and a small cell that will make the gametes. The second, of that small cell only, gives two male gametes. Meiosis is already over by now: it happened in the mother cell.",
      definition:
        "Steps, in order:\n" +
        "- The **pollen grain** marks the beginning of the male gametophyte.\n" +
        "- **First mitotic division:** it gives a bigger, naked **vegetative cell** (rich in food, with an irregular nucleus) and a small, thin-walled **generative cell**, which floats in the cytoplasm of the vegetative cell.\n" +
        "- In most angiosperms the pollen grains are **shed at this two-celled stage**.\n" +
        "- **Second mitotic division:** of the **generative cell only**, giving **two non-motile male gametes**. It takes place either in the pollen grain or in the pollen tube.\n" +
        "- On the stigma the pollen tube grows out through a germ pore; the nucleus in it is the **tube nucleus**.\n\n" +
        "Labels for the diagram (book Fig. 1.5): exine, intine, germ pore, cytoplasm, vegetative cell, vegetative nucleus, generative cell, generative nucleus, pollen tube, tube nucleus, male gametes.",
      table: {
        columns: ["Step", "What happens", "Result"],
        rows: [
          { cells: ["1. First mitosis", "The pollen grain nucleus divides", "A large vegetative cell and a small generative cell"] },
          { cells: ["2. Shedding", "Most angiosperms shed pollen from the anther now", "Two-celled pollen grain"] },
          { cells: ["3. Second mitosis", "Only the generative cell divides, in the pollen grain or the pollen tube", "Two non-motile male gametes"] },
          { cells: ["4. Pollen tube", "On the stigma a tube grows out through a germ pore", "Tube carrying the tube nucleus and the two male gametes"] },
        ],
      },
      pyqExampleId: "dc1157b1-d5c7-4f72-bea7-0de6beb26c14",
      selfCheckExample: {
        prompt: "Which cell of a two-celled pollen grain divides to form the male gametes, and is that division mitosis or meiosis?",
        steps: [
          "The vegetative cell stores food; it does not form gametes.",
          "The generative cell divides once more to give two male gametes.",
          "The pollen grain is already haploid, so this division is mitosis.",
        ],
        answer: "The generative cell, by mitosis.",
      },
      practiceSet: [
        { prompt: "At which stage are pollen grains shed from the anther in most angiosperms?", answer: "The two-celled stage" },
        { prompt: "Which cell of a pollen grain is rich in food and has an irregular nucleus?", answer: "The vegetative cell" },
        { prompt: "Where can the second mitotic division of the generative cell take place?", answer: "Either in the pollen grain or in the pollen tube" },
        { prompt: "Are the male gametes of angiosperms motile?", answer: "No, they are non-motile" },
      ],
      traps: [
        {
          title: "No diagram, or an unlabelled one",
          body: "When the board says \"draw a neat labelled diagram\", a sketch without labels scores little. Show at least exine, intine, germ pore, vegetative and generative cells, pollen tube, tube nucleus and the two male gametes, and give the figure a title.",
        },
        {
          title: "Two mitoses, no meiosis",
          body: "Meiosis happened earlier, in the microspore mother cell. Both divisions inside the pollen grain are **mitotic**. Writing \"meiosis\" here loses the step.",
        },
        {
          title: "The generative cell makes the gametes",
          body: "The **generative** cell divides into the two male gametes. The **vegetative** cell does not divide again; its nucleus becomes the tube nucleus.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbrp-pollen-count",
      name: "Counting pollen grains, male gametes and meioses",
      intuition:
        "One meiosis in a microspore mother cell gives four pollen grains, and each pollen grain later gives two male gametes. So one meiosis is worth four pollen grains or eight male gametes. Every counting question on the male side is this chain read forwards or backwards.",
      definition:
        "- One microspore mother cell (MMC) undergoes **one meiosis** and forms a tetrad of **4 microspores** (pollen grains).\n" +
        "- Each pollen grain forms **2 male gametes** by mitosis of its generative cell.\n" +
        "- So one meiosis gives 4 pollen grains and 8 male gametes.\n" +
        "- Meioses needed = number of pollen grains divided by 4 = number of male gametes divided by 8.",
      formula: {
        label: "Male side: one meiosis",
        latex: "1\\ \\text{MMC} \\xrightarrow{\\text{meiosis}} 4\\ \\text{pollen grains} \\xrightarrow{\\text{mitosis}} 8\\ \\text{male gametes}",
      },
      authoredExample: {
        prompt:
          "An anther has 4 pollen sacs, and each pollen sac holds 12 microspore mother cells. How many pollen grains and how many male gametes can this anther finally give?",
        steps: [
          "Given: 4 pollen sacs, 12 microspore mother cells in each.",
          "Microspore mother cells: \\(4 \\times 12 = 48\\).",
          "Each undergoes one meiosis and gives 4 pollen grains: \\(48 \\times 4 = 192\\) pollen grains.",
          "Each pollen grain gives 2 male gametes: \\(192 \\times 2 = 384\\) male gametes.",
        ],
        answer: "192 pollen grains and 384 male gametes",
      },
      selfCheckExample: {
        prompt: "How many meiotic divisions are needed to form 100 pollen grains?",
        steps: ["One meiosis gives 4 pollen grains.", "Meioses needed: \\(100 \\div 4 = 25\\)."],
        answer: "25 meiotic divisions",
      },
      practiceSet: [
        { prompt: "How many microspores are formed from one microspore mother cell?", answer: "Four (a tetrad)" },
        { prompt: "How many male gametes does one pollen grain give?", answer: "Two" },
        { prompt: "How many male gametes are formed, in the end, from 6 microspore mother cells?", answer: "48", method: "\\(6 \\times 4 = 24\\) pollen grains, \\(24 \\times 2 = 48\\) male gametes" },
        { prompt: "Is the division that forms the male gametes from the generative cell meiosis or mitosis?", answer: "Mitosis" },
      ],
      pyqExampleId: "df18df58-c5d5-4042-947c-487c5109adcd",
      traps: [
        {
          title: "Divide by 8 for gametes, by 4 for pollen",
          body: "One meiosis gives 4 pollen grains but 8 male gametes. Dividing a number of male gametes by 4 doubles the answer. Write the chain (MMC, pollen, gametes) before you divide.",
        },
        {
          title: "Show the chain in a written answer",
          body: "The board gives the mark for the reasoning: one pollen grain gives two gametes, one mother cell gives four pollen grains. A bare number with no steps can lose most of the marks.",
        },
      ],
    },
  ],
};
