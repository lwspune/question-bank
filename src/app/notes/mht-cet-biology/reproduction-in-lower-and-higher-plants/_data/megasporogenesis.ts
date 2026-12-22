import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_MEGASPOROGENESIS_NOTE: SubtopicNote = {
  subtopicName: "Megasporogenesis",
  title: "Megasporogenesis and the Embryo Sac",
  oneLineDefinition:
    "How one diploid megaspore mother cell gives a haploid functional megaspore, and how three mitoses of that megaspore build the seven-celled, eight-nucleate embryo sac.",
  whyItMatters:
    "3 questions: one from 2025 (which pair of cells is haploid) and two from 2026 (the division that forms megaspores, and the count of divisions behind an embryo sac). Each is a one-line recall, so learn the division count and the ploidy of every embryo sac cell and these marks are safe.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-embryo-sac-growth",
      name: "From megaspore mother cell to embryo sac",
      intuition:
        "One meiosis makes four megaspores, and the ovule keeps only one. That survivor then copies its nucleus three times without making walls, so it holds eight nuclei. These settle into seven cells: three at each end and one big central cell with two nuclei.",
      definition:
        "- **Megasporogenesis** is the formation of **haploid megaspores** from a **diploid megaspore mother cell (MMC)**.\n" +
        "- The MMC appears in the nucellus, near its centre but towards the **micropylar end**.\n" +
        "- The MMC divides by **meiosis** into a **linear tetrad** of four haploid megaspores.\n" +
        "- The **upper three abort**. The **lowest one**, towards the centre of the nucellus, is the **functional megaspore**, the first cell of the female gametophyte.\n" +
        "- It goes through **three successive free nuclear mitoses**, giving **eight nuclei**, four at each pole.\n" +
        "- One nucleus from each pole moves to the centre: these are the **polar nuclei**.\n" +
        "- The result is a **seven-celled, eight-nucleate** embryo sac. Growth from one megaspore is **monosporic**, and it is **endosporous** (inside the megaspore wall).\n" +
        "- **Count:** MMC to embryo sac = **one meiotic + three mitotic** divisions.",
      table: {
        columns: ["Step", "Division", "Result"],
        rows: [
          {
            cells: ["Megaspore mother cell (2n)", "Meiosis", "Linear tetrad of four haploid megaspores"],
            noteAmber: "MHT-CET 2026, 26 April Shift I: megaspores form from the mother cell by meiosis only.",
            pyqExampleId: "5c012e09-5185-4446-8b2f-8ed0cae9f700",
          },
          { cells: ["Tetrad", "No division", "Upper three abort; the lowest is functional"] },
          { cells: ["Functional megaspore", "First mitosis", "Two nuclei"] },
          { cells: ["Two nuclei", "Second mitosis", "Four nuclei"] },
          { cells: ["Four nuclei", "Third mitosis", "Eight nuclei, four at each pole"] },
          { cells: ["Eight nuclei", "Arrangement", "Seven cells: egg apparatus, three antipodals, central cell"] },
        ],
      },
      pyqExampleId: "65a2a907-5c0c-4071-832d-c9c00141289e",
      selfCheckExample: {
        prompt: "How many nuclei does a functional megaspore hold after its second mitosis, and how many more mitoses are left before the embryo sac has its full set?",
        steps: [
          "The first mitosis gives two nuclei and the second gives four.",
          "The embryo sac needs eight nuclei, which needs one more doubling.",
        ],
        answer: "Four nuclei; one mitosis is left.",
      },
      practiceSet: [
        { prompt: "How many megaspores does one megaspore mother cell form?", answer: "Four, in a linear tetrad" },
        { prompt: "Which megaspore of the tetrad usually stays functional?", answer: "The lowest one, towards the centre of the nucellus" },
        { prompt: "Development of the embryo sac from a single megaspore is called what?", answer: "Monosporic development" },
        { prompt: "How many cells and how many nuclei does a mature embryo sac have?", answer: "Seven cells and eight nuclei" },
      ],
      traps: [
        {
          title: "Female side: three mitoses. Male side: two",
          body: "The embryo sac needs **one meiotic and three mitotic** divisions from the mother cell. The male gametophyte needs **one meiotic and two mitotic**. Learn the two counts side by side, because the options mix them.",
        },
        {
          title: "Meiosis comes first, never mitosis",
          body: "\"Mitosis followed by meiosis\" sounds orderly but is wrong. The mother cell does **meiosis** to form megaspores; mitoses come only after that, in the functional megaspore.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbre-embryo-sac-cells",
      name: "Cells of the embryo sac and their ploidy",
      intuition:
        "Every cell of the embryo sac came from one haploid megaspore by mitosis, so every one of them is haploid. The single exception is the central cell, whose two polar nuclei fuse into one diploid nucleus just before fertilization.",
      definition:
        "- **Egg apparatus** (micropylar end): one large **egg cell** and two **synergids**, all haploid.\n" +
        "- Synergids carry hair-like projections, the **filiform apparatus**, which guide the pollen tube towards the egg.\n" +
        "- **Antipodal cells:** a group of **three** at the **chalazal end**, haploid.\n" +
        "- **Central cell:** its two haploid polar nuclei fuse into the **diploid secondary (definitive) nucleus** just before fertilization.\n" +
        "- The female gametophyte is colourless and hidden inside the ovule, which is itself inside the ovary.\n" +
        "- Outside the embryo sac, the **nucellus** and the **megaspore mother cell** are **diploid**.",
      table: {
        columns: ["Cell", "How many", "Where", "Ploidy"],
        rows: [
          { cells: ["Egg", "One", "Micropylar end", "n"] },
          { cells: ["Synergids", "Two", "Beside the egg", "n"] },
          { cells: ["Antipodals", "Three", "Chalazal end", "n"] },
          { cells: ["Secondary nucleus", "One, in the central cell", "Centre", "2n"] },
          { cells: ["Megaspore mother cell", "One, before meiosis", "In the nucellus", "2n"] },
        ],
      },
      pyqExampleId: "2df853f9-c448-4fb0-a3af-e5fc904caaf7",
      selfCheckExample: {
        prompt: "Of the synergid, the secondary nucleus and the nucellus, which one is haploid?",
        steps: [
          "The secondary nucleus forms by fusion of two haploid polar nuclei, so it is diploid.",
          "The nucellus is parent tissue, so it is diploid.",
          "The synergid is a cell of the embryo sac formed by mitosis of a haploid megaspore, so it is haploid.",
        ],
        answer: "The synergid.",
      },
      practiceSet: [
        { prompt: "What are the hair-like projections of the synergids called?", answer: "The filiform apparatus" },
        { prompt: "How many antipodal cells does an embryo sac have, and at which end?", answer: "Three, at the chalazal end" },
        { prompt: "What is the ploidy of the secondary (definitive) nucleus?", answer: "Diploid (2n)" },
        { prompt: "Which cells form the egg apparatus?", answer: "One egg cell and two synergids" },
      ],
      traps: [
        {
          title: "A mother cell is never haploid",
          body: "A pair with the **megaspore mother cell** or the **nucellus** in it cannot be the haploid pair: both are **2n**. Look for the pair made only of embryo sac cells, such as the egg and the antipodals.",
        },
        {
          title: "Secondary nucleus is the one diploid thing in the sac",
          body: "It sits inside the haploid embryo sac, so it is easy to call it n. It is **2n**, formed from two polar nuclei.",
        },
      ],
    },
  ],
};
