import type { SubtopicNote } from "@/app/notes/_types";

export const SSC_S2_L1_DIVISION_NOTE: SubtopicNote = {
  subtopicName: "Cell Division — Mitosis and Meiosis",
  title: "Cell Division: Mitosis and Meiosis",
  oneLineDefinition:
    "Cell division forms new organisms, grows the body and restores it: mitosis in somatic and stem cells gives two cells like the parent, and meiosis in germ cells gives four haploid cells that differ from the parent and from each other.",
  whyItMatters:
    "13 questions, seven of them from the board papers of 2019 to 2026. The board asked where mitosis occurs and the four stages of karyokinesis (2019, 2025, 2026), an odd one out among the stages (2026), a labelled diagram of a chromosome (2019) and why cell division is an important property of cells (2022).",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ss2l1-celldivision",
      name: "Why cells divide, and chromosome numbers",
      intuition:
        "Every cut that heals, every centimetre you grow and every new baby starts with one cell becoming more cells. Before it splits, a cell first doubles its chromosomes, so each new cell gets a full share.",
      definition:
        "- **Cell division** is one of the very important properties of cells and living organisms. Because of it, a **new organism is formed** from an existing one, a **multicellular organism grows** and an **emaciated body is restored**.\n" +
        "- There are two types: **mitosis**, in **somatic cells and stem cells**, and **meiosis**, in **germ cells**.\n" +
        "- A **2n (diploid)** cell has a pair of each type of chromosome; an **n (haploid)** cell has a single chromosome of each type.\n" +
        "- **Before any cell division**, the cell doubles its chromosome number: **2n becomes 4n**.\n" +
        "- **Mitosis** gives **two 2n daughter cells**. **Meiosis** gives **four n daughter cells** from one 2n cell.",
      formula: {
        label: "Chromosome numbers in cell division",
        latex: "2n \\xrightarrow{\\text{before division}} 4n;\\quad \\text{mitosis: } 2 \\text{ cells of } 2n;\\quad \\text{meiosis: } 4 \\text{ cells of } n",
      },
      authoredExample: {
        prompt: "A diploid cell has 2n = 12 chromosomes. How many chromosomes does it have just before dividing, and how many does each daughter cell get in mitosis and in meiosis?",
        steps: [
          "Given: \\(2n = 12\\), so \\(n = 6\\).",
          "Before division the number doubles: \\(4n = 24\\).",
          "Mitosis gives two cells, each \\(2n = 12\\).",
          "Meiosis gives four cells, each \\(n = 6\\).",
        ],
        answer: "24 before division; 12 in each of two mitotic cells; 6 in each of four meiotic cells",
      },
      selfCheckExample: {
        prompt: "A gamete of a plant has 7 chromosomes. How many chromosomes are present in its somatic cells?",
        steps: [
          "Gametes are formed by meiosis, so a gamete is haploid: \\(n = 7\\).",
          "Somatic cells are diploid: \\(2n = 2 \\times 7 = 14\\).",
        ],
        answer: "14",
      },
      practiceSet: [
        { prompt: "A cell with 2n = 16 is about to divide. How many chromosomes does it have just before division?", answer: "32" },
        { prompt: "Name two needs of the body met by mitosis besides growth.", answer: "Wound healing and formation of blood cells (also restoring an emaciated body)" },
        { prompt: "Are gametes diploid or haploid?", answer: "Haploid, because they are formed by meiosis" },
      ],
      pyqExampleId: "54d1eb06-ce4b-41ff-8df0-5589333b1328",
      traps: [
        {
          title: "Forgetting the doubling",
          body: "Before any cell division the chromosome number doubles from 2n to 4n. A 2n cell does not split its 2n chromosomes straight away.",
        },
        {
          title: "Giving one reason for a three-part answer",
          body: "Cell division matters for three things: forming a new organism, growth, and restoring the body. Name all three.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l1-mitosis",
      name: "Mitosis: karyokinesis and cytokinesis",
      intuition:
        "Mitosis is a careful copy-and-share. The chromosomes thicken, line up in the middle, get pulled to the two ends, and then the cell itself pinches into two.",
      definition:
        "- **Somatic cells and stem cells** divide by mitosis. It has two main steps: **karyokinesis** (nuclear division) and **cytokinesis** (cytoplasmic division).\n" +
        "- Karyokinesis runs through four stages: **prophase, metaphase, anaphase, telophase** (table below).\n" +
        "- A chromosome is seen with its **sister chromatids**, held together at the **centromere**. A labelled diagram carries marks: draw it neatly and label every part asked.\n" +
        "- **Cytokinesis**: in animal cells a **notch** forms at the equatorial plane and deepens until two daughter cells form. In **plant cells** a **cell plate** forms along the midline instead.\n" +
        "- In the book, the **spindle fibres** are described as forming in **metaphase**, between the centromere of each chromosome and both centrioles.\n" +
        "- Mitosis is needed for **growth** of the body, **restoration of an emaciated body**, **wound healing** and **formation of blood cells**.\n" +
        "- The stages can be seen in a slide of an **onion root tip** stained with iodine, under a compound microscope.",
      table: {
        columns: ["Stage", "What happens"],
        rows: [
          { cells: ["Prophase", "Chromosomes start to condense and look short and thick with their sister chromatids; centrioles duplicate and move to opposite poles; nuclear membrane and nucleolus start to disappear"] },
          {
            cells: ["Metaphase", "Nuclear membrane disappears completely; chromosomes are fully condensed and arranged parallel to the equatorial plane; spindle fibres form"],
            noteAmber: "The book's exercise: chromosomes lie parallel to the equatorial plane in metaphase.",
            pyqExampleId: "09b1e5be-56f9-4665-a077-5acb6e9cb75f",
          },
          { cells: ["Anaphase", "Centromeres split; sister chromatids (now daughter chromosomes) are pulled to opposite poles, looking like a bunch of bananas"] },
          { cells: ["Telophase", "Chromosomes decondense and become thin; a nuclear membrane forms round each set; nucleolus reappears; spindle fibres disappear"] },
          { cells: ["Cytokinesis", "Cytoplasm divides by a notch (animal cells) or a cell plate (plant cells), giving two daughter cells"] },
        ],
      },
      practiceSet: [
        { prompt: "In which stage do the chromosomes look like a bunch of bananas?", answer: "Anaphase" },
        { prompt: "How is cytokinesis completed in plant cells?", answer: "A cell plate forms along the midline of the cell" },
        { prompt: "What are the separated sister chromatids called?", answer: "Daughter chromosomes" },
        { prompt: "In which stage does the nuclear membrane form again?", answer: "Telophase" },
      ],
      pyqExampleId: "36b33825-7553-4a45-a7c9-290a4f4f47d1",
      traps: [
        {
          title: "Counting cytokinesis as a stage of karyokinesis",
          body: "Karyokinesis has four stages: prophase, metaphase, anaphase, telophase. Cytokinesis comes after it.",
        },
        {
          title: "Mixing up metaphase and anaphase",
          body: "In metaphase the chromosomes line up at the equator; in anaphase the centromeres split and the chromatids move apart.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ss2l1-meiosis",
      name: "Meiosis, and how it differs from mitosis",
      intuition:
        "Meiosis is two divisions in a row. The first mixes and splits the pairs of chromosomes; the second is just like mitosis. The result is four cells, each with half the chromosomes and its own mix.",
      definition:
        "- Meiosis takes place in **germ cells**, and forms **gametes and spores**.\n" +
        "- It has two stages: **meiosis-I** and **meiosis-II**.\n" +
        "- In **meiosis-I**, **crossing over** (recombination) occurs between **homologous chromosomes**; then the homologous chromosomes (**not** sister chromatids) separate into two groups, giving **two haploid cells**. Its prophase (prophase-I) is long and passes through **five stages**, numbered 1 to 5 in the book's figure.\n" +
        "- **Meiosis-II is just like mitosis**: the recombined sister chromatids separate, and **four haploid (n) daughter cells** are formed from one diploid (2n) cell.\n" +
        "- Because of crossing over, all four daughter cells are **genetically different** from the parent cell and from each other.",
      table: {
        columns: ["Point", "Mitosis", "Meiosis"],
        rows: [
          { cells: ["Cells", "Somatic cells and stem cells", "Germ cells"] },
          { cells: ["Stages", "Karyokinesis (four stages) and cytokinesis", "Meiosis-I and meiosis-II"] },
          { cells: ["Daughter cells", "Two, each 2n", "Four, each n"] },
          {
            cells: ["Purpose", "Growth, wound healing, blood cells", "Gametes and spores"],
            noteAmber: "The book's exercise asks you to distinguish mitosis and meiosis: give at least four points, each with both sides.",
            pyqExampleId: "378e830b-976b-45f5-bb47-be04c36f2c5e",
          },
        ],
      },
      practiceSet: [
        { prompt: "How many daughter cells does meiosis give from one diploid cell?", answer: "Four haploid cells" },
        { prompt: "What separates in meiosis-I: homologous chromosomes or sister chromatids?", answer: "Homologous chromosomes" },
        { prompt: "Which stage of meiosis is just like mitosis?", answer: "Meiosis-II" },
      ],
      pyqExampleId: "14ce5ef8-221d-44b0-9dd4-70e5e73f058c",
      traps: [
        {
          title: "Calling meiosis a stage",
          body: "Meiosis is a type of cell division; prophase, metaphase and anaphase are its stages (board 2026 odd one out).",
        },
        {
          title: "Saying sister chromatids separate in meiosis-I",
          body: "In meiosis-I the homologous chromosomes separate. Sister chromatids separate only in meiosis-II.",
        },
      ],
    },
  ],
};
