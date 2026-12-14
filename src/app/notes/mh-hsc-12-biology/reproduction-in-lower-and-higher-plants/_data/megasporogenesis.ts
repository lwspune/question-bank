import type { SubtopicNote } from "@/app/notes/_types";

export const HSC_BI_RP_MEGASPOROGENESIS_NOTE: SubtopicNote = {
  subtopicName: "Megasporogenesis",
  title: "Megasporogenesis and the Embryo Sac",
  oneLineDefinition:
    "Meiosis of the megaspore mother cell into a linear tetrad, the one functional megaspore, its three mitoses into the seven-celled, eight-nucleate embryo sac, and counting meioses for seeds.",
  whyItMatters:
    "7 questions. Two were set in board papers: the meiotic divisions needed to form a number of seeds (March 2024) and the number of haploid nuclei in a mature female gametophyte (July 2024). The textbook adds the definition of megasporogenesis, where meiosis occurs, the haploid cells of the embryo sac, chromosome numbers and the filiform apparatus.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "hscbrp-megaspores",
      name: "Megasporogenesis: from mother cell to functional megaspore",
      intuition:
        "Inside the nucellus one large diploid cell, the megaspore mother cell, divides by meiosis into four haploid megaspores lying in a row. Three of them die and only one is kept. That single survivor will build the whole female gametophyte.",
      definition:
        "- **Megasporogenesis** is the formation of **haploid megaspores** from the **diploid megaspore mother cell (MMC)**.\n" +
        "- The MMC becomes distinct in the **nucellus**, more or less in its centre but towards the micropylar end of the ovule.\n" +
        "- The MMC undergoes **meiosis** to form a **linear tetrad** of haploid megaspores.\n" +
        "- The **upper three megaspores abort**; the **lowest one, towards the centre of the nucellus, stays functional**.\n" +
        "- The **functional megaspore** is the **first cell of the female gametophyte**.",
      table: {
        columns: ["Stage", "What happens", "Ploidy"],
        rows: [
          { cells: ["Megaspore mother cell", "Becomes distinct in the nucellus, towards the micropylar end", "Diploid (2n)"] },
          { cells: ["Meiosis", "The mother cell divides into a linear tetrad of four megaspores", "Haploid (n) products"] },
          { cells: ["Three upper megaspores", "Abort (degenerate)", "Haploid (n)"] },
          { cells: ["Functional megaspore", "The lowest one, towards the centre of the nucellus; first cell of the female gametophyte", "Haploid (n)"] },
        ],
      },
      pyqExampleId: "59ecf6c2-ddd5-4168-b119-2ad6f2aea9aa",
      selfCheckExample: {
        prompt: "In the linear tetrad of megaspores, how many megaspores abort and which one stays functional?",
        steps: [
          "The megaspore mother cell forms four megaspores in a row.",
          "The upper three abort.",
          "The lowest one, towards the centre of the nucellus, stays functional.",
        ],
        answer: "Three abort; the lowest one, towards the centre of the nucellus, is functional.",
      },
      practiceSet: [
        { prompt: "What is the ploidy of the megaspore mother cell?", answer: "Diploid (2n)" },
        { prompt: "Name the first cell of the female gametophyte.", answer: "The functional megaspore" },
        { prompt: "In which tissue of the ovule does the megaspore mother cell lie?", answer: "The nucellus" },
      ],
      traps: [
        {
          title: "Meiosis is in the mother cell, not the megaspore",
          body: "The **megaspore mother cell** divides by meiosis. The **megaspore** is already haploid and divides only by mitosis to form the embryo sac.",
        },
        {
          title: "Define with both ends of the process",
          body: "A full definition names the start (**diploid megaspore mother cell**), the division (**meiosis**) and the product (**haploid megaspores**). Leaving out \"diploid\" or \"haploid\" makes it incomplete.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "hscbrp-embryo-sac",
      name: "Development of the embryo sac",
      intuition:
        "The functional megaspore divides three times, but only its nucleus divides, so you get eight free nuclei inside one big cell: four at each end. One nucleus from each end walks to the middle. Walls then form, and the sac ends up with seven cells but eight nuclei, because the middle cell holds two.",
      definition:
        "- The functional megaspore undergoes **three successive, free nuclear mitotic divisions**, forming **eight nuclei, four at each pole**.\n" +
        "- **One nucleus from each pole** moves to the centre: these are the two **polar nuclei**.\n" +
        "- The **three nuclei at the micropylar end** form the **egg apparatus**: a large central haploid **egg cell** and two haploid **synergids**. The synergids carry hair-like projections, the **filiform apparatus**, which **guide the pollen tube towards the egg**.\n" +
        "- The **three cells at the chalazal end** are the **antipodal cells**.\n" +
        "- The two haploid polar nuclei of the large **central cell** fuse to form the diploid **secondary (definitive) nucleus**, just before fertilization.\n" +
        "- This **seven-celled, eight-nucleate** structure is the **embryo sac**. Development from a single megaspore is called **monosporic**; it is **endosporous** (within the megaspore). The female gametophyte is colourless and hidden in the ovule inside the ovary.",
      table: {
        columns: ["Cell or nucleus", "Number", "Ploidy", "Place or job"],
        rows: [
          { cells: ["Egg cell", "1", "Haploid", "Micropylar end; the female gamete"] },
          { cells: ["Synergids", "2", "Haploid", "Beside the egg; filiform apparatus guides the pollen tube"] },
          { cells: ["Antipodal cells", "3", "Haploid", "Chalazal end"] },
          { cells: ["Polar nuclei", "2", "Haploid", "In the central cell; fuse just before fertilization"] },
          {
            cells: ["Secondary (definitive) nucleus", "1, from 2 polar nuclei", "Diploid", "In the central cell; takes part in triple fusion"],
            noteAmber: "Board July 2024 asked how many haploid nuclei a mature female gametophyte has.",
          },
        ],
      },
      pyqExampleId: "a7d74487-5240-4e54-aca5-f2480007dbcb",
      selfCheckExample: {
        prompt: "How many mitotic divisions does the functional megaspore undergo to form the embryo sac, and why are they called free nuclear?",
        steps: [
          "The functional megaspore undergoes three successive mitotic divisions.",
          "Only the nuclei divide at first; no walls form between them, so the nuclei lie free in one cell.",
        ],
        answer: "Three; they are free nuclear because the nuclei divide without wall formation.",
      },
      practiceSet: [
        { prompt: "Why is the development of the angiosperm embryo sac called monosporic?", answer: "The embryo sac develops from a single megaspore" },
        { prompt: "What are the hair-like projections of the synergids called?", answer: "The filiform apparatus" },
        { prompt: "The endosperm of a plant has 27 chromosomes. How many chromosomes does its egg cell have?", answer: "9", method: "Endosperm is 3n, so \\(n = 27 \\div 3 = 9\\); the egg is haploid" },
        { prompt: "When do the two polar nuclei fuse to form the secondary nucleus?", answer: "Just before fertilization" },
      ],
      traps: [
        {
          title: "Nuclei and cells are counted differently",
          body: "The embryo sac is **seven-celled and eight-nucleate**: eight haploid nuclei are formed. Once the polar nuclei fuse, it has **six haploid cells** (egg, two synergids, three antipodals) and one central cell with a **diploid** secondary nucleus. Read whether the question asks for nuclei or cells.",
        },
        {
          title: "The filiform apparatus belongs to the synergids",
          body: "The **synergids**, not the egg, carry the filiform apparatus, and its job is to **guide the pollen tube** towards the egg.",
        },
        {
          title: "Antipodals at the chalazal end",
          body: "Egg apparatus at the **micropylar** end, antipodals at the **chalazal** end. Swapping the ends spoils the diagram and the answer.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "hscbrp-seed-count",
      name: "Counting meiotic divisions behind seeds",
      intuition:
        "Every seed is one fertilized ovule. That ovule needed one embryo sac, which cost one meiosis on the female side, and one whole pollen grain, because both its male gametes are used in that one ovule. Four pollen grains come from one meiosis on the male side. Add the two sides.",
      definition:
        "- One seed comes from **one fertilized ovule**.\n" +
        "- **Female side:** each ovule needs one functional megaspore, so **one meiosis** of a megaspore mother cell per ovule (three of its four megaspores degenerate).\n" +
        "- **Male side:** each ovule needs **one pollen grain** (its two male gametes go into syngamy and triple fusion), and one meiosis of a microspore mother cell gives **4 pollen grains**.\n" +
        "- So for \\(N\\) seeds: female meioses \\(= N\\), male meioses \\(= N \\div 4\\), total \\(= N + N \\div 4\\).",
      formula: {
        label: "Meiotic divisions for N seeds",
        latex: "\\text{Total meioses} = \\underbrace{N}_{\\text{female}} + \\underbrace{\\frac{N}{4}}_{\\text{male}}",
        symbols: [{ symbol: "\\(N\\)", meaning: "number of seeds, one fertilized ovule each" }],
      },
      authoredExample: {
        prompt:
          "In an ovary, 30 megaspore mother cells undergo meiosis. How many functional megaspores and how many degenerated megaspores are formed?",
        steps: [
          "Given: 30 megaspore mother cells.",
          "Each forms a linear tetrad of 4 megaspores: \\(30 \\times 4 = 120\\) megaspores.",
          "Only one of each tetrad is functional: 30 functional megaspores.",
          "Degenerated: \\(120 - 30 = 90\\) megaspores (three from each tetrad).",
        ],
        answer: "30 functional megaspores and 90 degenerated megaspores",
      },
      selfCheckExample: {
        prompt:
          "At the least, how many pollen grains are needed to fertilize 24 ovules, and how many microspore mother cells must undergo meiosis to make them?",
        steps: [
          "Each ovule uses both male gametes of one pollen grain, so 24 pollen grains are needed.",
          "One microspore mother cell gives 4 pollen grains: \\(24 \\div 4 = 6\\).",
        ],
        answer: "24 pollen grains, from 6 microspore mother cells",
      },
      practiceSet: [
        { prompt: "How many male gametes enter one ovule during double fertilization?", answer: "Two" },
        { prompt: "How many megaspores degenerate when 10 megaspore mother cells undergo meiosis?", answer: "30" },
        { prompt: "How many functional megaspores does one megaspore mother cell give?", answer: "One" },
      ],
      pyqExampleId: "89887152-d6cf-42a5-aa3b-22f26ef81180",
      traps: [
        {
          title: "One pollen grain per ovule, not half",
          body: "Each pollen grain carries two male gametes, but both are used in the same ovule (one for syngamy, one for triple fusion). Taking one pollen grain for two ovules halves the male side.",
        },
        {
          title: "Count both sides",
          body: "A question on meioses for seeds wants the female meioses **and** the male meioses added. Giving only the female count is half the answer.",
        },
      ],
    },
  ],
};
