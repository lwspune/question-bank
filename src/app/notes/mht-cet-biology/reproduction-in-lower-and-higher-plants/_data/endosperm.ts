import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RE_ENDOSPERM_NOTE: SubtopicNote = {
  subtopicName: "Development of Endosperm",
  title: "Development of Endosperm",
  oneLineDefinition:
    "The three ways the triploid primary endosperm nucleus builds the endosperm (nuclear, cellular, helobial), the plants that show each, and how to find the endosperm's chromosome number from any other cell.",
  whyItMatters:
    "5 questions, all from the 2026 shifts. Four ask the types of endosperm (which plant shows which type, how nuclear endosperm forms, and which chamber of the helobial type turns cellular), and one is a chromosome count from a synergid. The type questions turn on four example lists; the count is a single multiplication.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbre-endosperm-kinds",
      name: "Nuclear, cellular and helobial endosperm",
      intuition:
        "The endosperm is the seed's food store, built by repeated division of the PEN. The three types differ in one thing: when walls appear. Nuclear endosperm divides first and adds walls later (or never); cellular endosperm adds a wall at every division; helobial does one wall first, then behaves differently in its two halves.",
      definition:
        "- The triploid **PEN** divides again and again by mitosis to form the nutritive **endosperm**. The embryo and endosperm develop together; the other embryo sac cells break down.\n" +
        "- **Nuclear type**, the **most common** (161 families): many **free nuclear** divisions with no walls; a **big central vacuole** pushes the nuclei to the **periphery**; walls form later, sometimes only partly. Examples: **wheat, sunflower, coconut**.\n" +
        "- In **coconut**, the outer part is **multicellular** (the kernel) and the centre is **free nuclear and vacuolated** (the water).\n" +
        "- **Cellular type** (mostly 72 families of dicots): every division is followed by a wall, so the endosperm is cellular **from the beginning**. Examples: **Balsam, Petunia, Adoxa**.\n" +
        "- **Helobial type** (order Helobiales of monocots): the first division gives a transverse wall and two **unequal** cells, a **small chalazal** and a **large micropylar** cell. Both go through free nuclear divisions, and **walls form only in the micropylar chamber**. It is **intermediate** between the other two. Example: *Asphodelus*.\n" +
        "- **Mosaic endosperm** has two kinds of tissue, as in the **two-coloured patches** of corn.",
      table: {
        columns: ["Type", "When walls form", "Examples"],
        rows: [
          {
            cells: ["Nuclear", "After many free nuclear divisions, or only partly", "Wheat, sunflower, coconut"],
            noteAmber: "MHT-CET 2026, 25 April Shift I: free nuclear division and a central vacuole pushing nuclei outward describe nuclear endosperm.",
            pyqExampleId: "a0e42f03-07ff-4def-ac91-92a28c344598",
          },
          { cells: ["Cellular", "After every division, from the start", "Balsam, Petunia, Adoxa"] },
          {
            cells: ["Helobial", "First division walled; later walls only in the micropylar chamber", "*Asphodelus*"],
            noteAmber: "MHT-CET 2026, 22 April Shift I: Asphodelus shows helobial endosperm.",
            pyqExampleId: "37fa432e-e6f0-4f40-9fc4-50ce27da3084",
          },
          {
            cells: ["Mosaic", "Patches of two tissues", "Corn"],
          },
        ],
      },
      pyqExampleId: "5f3a1ed1-2ed2-4e7d-959b-89fd2dac4962",
      selfCheckExample: {
        prompt: "A seed's endosperm shows a wall after the very first division of the PEN, and the two cells are of very unequal size. Which type is it, and which of its two chambers later becomes cellular?",
        steps: [
          "A wall after only the first division, giving two unequal cells, is the start of the helobial type.",
          "Both chambers then divide free nuclearly.",
          "Walls finally develop between the nuclei of the larger micropylar chamber.",
        ],
        answer: "Helobial; the micropylar chamber becomes cellular.",
      },
      practiceSet: [
        { prompt: "Which is the most common type of endosperm?", answer: "Nuclear" },
        { prompt: "Name the type of endosperm in *Petunia*.", answer: "Cellular" },
        { prompt: "Which part of a coconut is free nuclear endosperm?", answer: "The liquid centre (coconut water)" },
        { prompt: "What kind of endosperm shows patches of two colours in corn?", answer: "Mosaic endosperm" },
      ],
      traps: [
        {
          title: "Helobial: the micropylar chamber gets the walls",
          body: "A 2026 statement said the micropylar cell stays free nuclear and the chalazal cell forms walls. That is **reversed**. Walls develop in the **micropylar** chamber.",
        },
        {
          title: "Coconut is nuclear, even with a solid kernel",
          body: "The white kernel is cellular, so \"cellular\" is the hurried pick. Coconut is **nuclear** endosperm whose walls formed only in the outer part.",
        },
        {
          title: "Balsam and Petunia are cellular, not nuclear",
          body: "**Wheat and sunflower** are the nuclear pair. **Balsam, Petunia and Adoxa** are cellular, and *Asphodelus* is helobial. Options mix one plant from each list.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbre-endosperm-ploidy",
      name: "Chromosome number of the endosperm",
      intuition:
        "Every count question here is solved by first finding n. A haploid cell (egg, synergid, antipodal, pollen grain, male gamete) gives n directly; a diploid cell (leaf, nucellus, integument, zygote, secondary nucleus) gives 2n, so halve it. The endosperm is then 3n.",
      definition:
        "- **Haploid (n):** egg, synergids, antipodals, megaspore, pollen grain, male gametes.\n" +
        "- **Diploid (2n):** body cells (leaf, root), nucellus, integuments, megaspore mother cell, secondary nucleus, zygote, embryo.\n" +
        "- **Triploid (3n):** primary endosperm nucleus and endosperm.\n" +
        "- **Method:** find n from the cell given, then multiply by 3 for the endosperm.",
      formula: {
        label: "Endosperm chromosome number",
        latex: "\\text{endosperm} = \\underbrace{n}_{\\text{male gamete}} + \\underbrace{2n}_{\\text{secondary nucleus}} = 3n",
        symbols: [
          { symbol: "n", meaning: "Chromosome number of a haploid cell such as the egg or a synergid" },
        ],
      },
      authoredExample: {
        prompt: "The leaf cells of a plant have 22 chromosomes. Find the chromosome numbers of its egg, its zygote and its endosperm.",
        steps: [
          "A leaf cell is diploid, so \\(2n = 22\\) and \\(n = 11\\).",
          "The egg is haploid: 11 chromosomes.",
          "The zygote is diploid: 22 chromosomes.",
          "The endosperm is triploid: \\(3 \\times 11 = 33\\) chromosomes.",
        ],
        answer: "Egg 11, zygote 22, endosperm 33.",
      },
      pyqExampleId: "dfdd9604-0882-4827-8cff-d6ce26849a80",
      selfCheckExample: {
        prompt: "An antipodal cell of an ovule has 10 chromosomes. How many chromosomes are in the nucellus and in the endosperm?",
        steps: [
          "An antipodal cell is haploid, so \\(n = 10\\).",
          "The nucellus is diploid: \\(2 \\times 10 = 20\\).",
          "The endosperm is triploid: \\(3 \\times 10 = 30\\).",
        ],
        answer: "Nucellus 20, endosperm 30.",
      },
      practiceSet: [
        { prompt: "The endosperm of a plant has 36 chromosomes. How many does its egg have?", answer: "12", method: "\\(36 \\div 3 = 12\\)" },
        { prompt: "The secondary nucleus has 14 chromosomes. How many does the endosperm have?", answer: "21", method: "\\(2n = 14\\), so \\(n = 7\\) and \\(3n = 21\\)" },
        { prompt: "A pollen grain has 9 chromosomes. How many does the endosperm of the same species have?", answer: "27", method: "\\(3 \\times 9 = 27\\)" },
        { prompt: "If the diploid number of a plant is 12, which of these has 6 chromosomes: endosperm, cotyledon or synergid?", answer: "The synergid", method: "It is haploid: \\(12 \\div 2 = 6\\)" },
      ],
      traps: [
        {
          title: "A synergid already gives n",
          body: "Halving a synergid's number before multiplying is the common slip. A synergid is **haploid**, so its number **is** n; the endosperm is simply three times it.",
        },
        {
          title: "Endosperm is 3n, embryo is 2n",
          body: "Both come out of double fertilization, so the options mix them. The **embryo** (from the zygote) is **2n**; the **endosperm** (from the PEN) is **3n**.",
        },
      ],
    },
  ],
};
