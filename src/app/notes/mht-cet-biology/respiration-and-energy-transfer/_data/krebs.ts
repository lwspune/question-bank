import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RA_KREBS_NOTE: SubtopicNote = {
  subtopicName: "Krebs Cycle",
  title: "Krebs Cycle",
  oneLineDefinition:
    "How pyruvic acid enters the mitochondrion and becomes acetyl CoA, the steps of the Krebs cycle with their carbons and products, what one turn gives, and which intermediates are used to build amino acids.",
  whyItMatters:
    "18 questions, two from 2025 and sixteen from 2026. Seven ask about single steps (the decarboxylation, the GTP step, what comes after α-ketoglutarate, the end product, the coenzyme not used, and an order of enzymes by the carbons of their substrates); five are on the link step and the site (what enters the matrix, where pyruvate dehydrogenase is, the shared intermediate acetyl CoA, where the cycle runs); three are counts for one turn; three ask which amino acids come from α-ketoglutarate and oxaloacetate. Learn the cycle as a list of acids with their carbon numbers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrakr-link",
      name: "From pyruvic acid to acetyl CoA",
      intuition:
        "Glycolysis ends in the cytoplasm with pyruvic acid. If oxygen is there, pyruvic acid moves into the mitochondrial matrix. There it loses one carbon as CO₂ and two hydrogens to NAD⁺, and the two carbons left are joined to coenzyme A. This acetyl CoA is the fuel the Krebs cycle burns.",
      definition:
        "The link step and the site:\n" +
        "- After glycolysis, **pyruvic acid** enters the **mitochondrial matrix**.\n" +
        "- **Pyruvate dehydrogenase** changes it to **acetyl CoA**. The enzyme is in the **mitochondria of eukaryotes** and in the **cytosol of prokaryotes**, which have no mitochondria.\n" +
        "- Pyruvic acid + CoA + NAD⁺ → acetyl CoA + CO₂ + NADH + H⁺. This is an **oxidative decarboxylation**.\n" +
        "- **Acetyl CoA** is the meeting point: glucose (through pyruvic acid), **fatty acids** (by β-oxidation) and many **amino acids** are all broken down to it.\n" +
        "- The Krebs cycle, also called the **citric acid cycle** or **TCA cycle**, runs in the **matrix**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Enters the matrix after glycolysis", "Pyruvic acid"],
            noteAmber: "9 April 2025, Shift I offered glucose, pyruvic acid, acetyl CoA and oxaloacetic acid.",
            pyqExampleId: "9604283b-9120-4b68-99db-53a37e8c8767",
          },
          {
            cells: ["Where pyruvic acid is oxidised (eukaryotes)", "Mitochondrial matrix"],
            pyqExampleId: "13f9cd08-4628-4335-81ae-e2f95627648e",
          },
          { cells: ["Enzyme", "Pyruvate dehydrogenase: in mitochondria of eukaryotes, cytosol of prokaryotes"] },
          { cells: ["Per glucose", "2 acetyl CoA, 2 CO₂ and 2 NADH + H⁺"] },
          {
            cells: ["Common to glucose, fatty acids and amino acids", "Acetyl CoA"],
            noteAmber: "22 April 2026, Shift I: the intermediate shared by the aerobic breakdown of glucose, amino acids and fatty acids.",
            pyqExampleId: "56e7b52b-1815-4016-9adb-eb885dbcdf31",
          },
          {
            cells: ["Site of the Krebs cycle", "Matrix of the mitochondrion"],
            noteAmber: "26 April 2026, Shift I offered matrix, outer membrane, oxysomes and cristae.",
            pyqExampleId: "d763f2b0-0e43-43e7-9e62-8c040e61ea75",
          },
        ],
      },
      pyqExampleId: "72c54663-0842-4c9b-81e3-0ec908ec499c",
      selfCheckExample: {
        prompt: "One glucose has given two pyruvic acid. When both become acetyl CoA, how many molecules of CO₂ and of NADH + H⁺ are formed?",
        steps: [
          "Each pyruvic acid loses one carbon as CO₂: 2 CO₂.",
          "Each pyruvic acid gives its hydrogen to one NAD⁺: 2 NADH + H⁺.",
        ],
        answer: "2 CO₂ and 2 NADH + H⁺ (with 2 acetyl CoA).",
      },
      practiceSet: [
        { prompt: "What kind of reaction changes pyruvic acid into acetyl CoA?", answer: "Oxidative decarboxylation" },
        { prompt: "Which enzyme changes pyruvic acid into acetyl CoA?", answer: "Pyruvate dehydrogenase" },
        { prompt: "Give two other names of the Krebs cycle.", answer: "Citric acid cycle and tricarboxylic acid (TCA) cycle" },
        { prompt: "By which process are fatty acids broken down to acetyl CoA?", answer: "β-oxidation" },
      ],
      traps: [
        {
          title: "Pyruvic acid enters, not acetyl CoA",
          body: "Acetyl CoA is made **inside** the matrix, so it cannot be what enters after glycolysis. Glucose never enters. The answer is **pyruvic acid**.",
        },
        {
          title: "Matrix, not cristae or oxysomes",
          body: "The **cristae** and **oxysomes** carry the ETS and ATP synthase. The Krebs cycle runs in the **matrix**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrakr-steps",
      name: "The steps of the cycle",
      intuition:
        "The cycle starts by joining a two-carbon acetyl group to a four-carbon acid, making a six-carbon acid. Two carbons then leave as CO₂, one step after another, which brings the molecule back to four carbons. The four-carbon acid is then reshaped, with three more hydrogen removals, until the starting acid is formed again.",
      definition:
        "How to spot a step:\n" +
        "- **Decarboxylation** (CO₂ out): **oxalosuccinic acid → α-ketoglutaric acid**, and **α-ketoglutaric acid → succinyl CoA**.\n" +
        "- **Dehydrogenation** (hydrogen out): isocitric acid → oxalosuccinic acid, α-ketoglutaric acid → succinyl CoA, succinic acid → fumaric acid (FAD), malic acid → oxaloacetic acid.\n" +
        "- **GTP** (substrate-level phosphorylation): **succinyl CoA → succinic acid**.\n" +
        "- **Water added**: cis-aconitic acid → isocitric acid, and fumaric acid → malic acid.\n" +
        "- The coenzymes used are **NAD⁺, FAD and coenzyme A**. **Coenzyme Q** (ubiquinone) belongs to the ETS.\n" +
        "- The cycle **ends with oxaloacetic acid**, ready to take the next acetyl CoA.",
      table: {
        columns: ["Step", "Carbons", "What happens"],
        rows: [
          { cells: ["Acetyl CoA + oxaloacetic acid → citric acid", "2 + 4 → 6", "Condensation; CoA is set free"] },
          {
            cells: ["Citric acid → cis-aconitic acid → isocitric acid", "6", "Aconitase removes water and adds it back"],
            noteAmber: "22 April 2026, Shift I: aconitase (6C substrate), α-ketoglutarate dehydrogenase (5C), fumarase (4C), enolase (3C), in decreasing order.",
            pyqExampleId: "cd1d85b6-ca09-4a06-90e9-4128934ded83",
          },
          { cells: ["Isocitric acid → oxalosuccinic acid", "6", "Dehydrogenation: NAD⁺ to NADH + H⁺"] },
          {
            cells: ["Oxalosuccinic acid → α-ketoglutaric acid", "6 → 5", "Decarboxylation: first CO₂"],
            noteAmber: "21 April 2026, Shift II and 10 May 2026, Shift I both asked for the decarboxylation step.",
            pyqExampleId: "e2e35982-8874-4784-8f35-ae8509ed161a",
          },
          {
            cells: ["α-ketoglutaric acid → succinyl CoA", "5 → 4", "Oxidative decarboxylation: second CO₂ and NADH + H⁺"],
            pyqExampleId: "18f8dfd4-3b64-4238-b75f-d66e78353c9e",
          },
          { cells: ["Succinyl CoA → succinic acid", "4", "GTP formed"] },
          { cells: ["Succinic acid → fumaric acid", "4", "Dehydrogenation: FAD to FADH₂"] },
          { cells: ["Fumaric acid → malic acid", "4", "Fumarase adds water"] },
          {
            cells: ["Malic acid → oxaloacetic acid", "4", "Dehydrogenation: NAD⁺ to NADH + H⁺; the cycle is back at its start"],
            pyqExampleId: "a41f8af1-37fb-4fc3-8061-6e8453e2e441",
          },
        ],
      },
      pyqExampleId: "3d11d32c-d7b3-43db-bd53-b67041496525",
      selfCheckExample: {
        prompt: "Name the two steps of the Krebs cycle at which CO₂ is released, with the carbon count before and after each.",
        steps: [
          "The six-carbon oxalosuccinic acid loses CO₂ and becomes five-carbon α-ketoglutaric acid.",
          "The five-carbon α-ketoglutaric acid loses CO₂ and becomes four-carbon succinyl CoA.",
        ],
        answer: "Oxalosuccinic acid (6C) to α-ketoglutaric acid (5C), and α-ketoglutaric acid (5C) to succinyl CoA (4C).",
      },
      practiceSet: [
        { prompt: "Which six-carbon acid forms when acetyl CoA joins oxaloacetic acid?", answer: "Citric acid" },
        { prompt: "At which step of the Krebs cycle is FADH₂ formed?", answer: "Succinic acid to fumaric acid" },
        { prompt: "Which enzyme adds water to fumaric acid?", answer: "Fumarase" },
        { prompt: "How many carbon atoms does α-ketoglutaric acid have?", answer: "5" },
      ],
      traps: [
        {
          title: "GTP comes after succinyl CoA",
          body: "α-ketoglutarate to succinyl CoA gives off CO₂ and NADH + H⁺, but **no GTP**. GTP is formed at the next step, **succinyl CoA to succinic acid**.",
        },
        {
          title: "Isocitric to oxalosuccinic is not the decarboxylation",
          body: "**Isocitric acid → oxalosuccinic acid** removes hydrogen and keeps six carbons. The CO₂ leaves at **oxalosuccinic acid → α-ketoglutaric acid**.",
        },
        {
          title: "Coenzyme Q is not a Krebs coenzyme",
          body: "NAD⁺, FAD and coenzyme A all work in the cycle. **Coenzyme Q** (ubiquinone) is an electron carrier of the **ETS**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbrakr-count",
      name: "What one turn gives",
      intuition:
        "Each turn burns one acetyl group of two carbons. Those two carbons leave as two CO₂. The hydrogen comes off at four steps: three go to NAD⁺ and one to FAD. One step makes a GTP. One glucose gives two acetyl CoA, so the cycle turns twice for each glucose.",
      definition:
        "For **one turn** (one acetyl CoA, one citric acid oxidised):\n" +
        "- **2 CO₂**.\n" +
        "- **4 dehydrogenations**: **3 NADH + H⁺** and **1 FADH₂**.\n" +
        "- **1 GTP**.\n" +
        "- For **one glucose** the cycle turns **twice**, so double every number.",
      formula: {
        label: "Products of the Krebs cycle for t turns",
        latex: "\\text{CO}_2 = 2t, \\quad \\text{NADH} = 3t, \\quad \\text{FADH}_2 = t, \\quad \\text{GTP} = t",
        symbols: [
          { symbol: "\\(t\\)", meaning: "number of turns: one for each acetyl CoA, two for each glucose" },
        ],
      },
      authoredExample: {
        prompt: "Five molecules of acetyl CoA go through the Krebs cycle. How many CO₂, NADH + H⁺, FADH₂ and GTP are formed?",
        steps: [
          "Five acetyl CoA means five turns, so \\(t = 5\\).",
          "CO₂ \\(= 2 \\times 5 = 10\\).",
          "NADH + H⁺ \\(= 3 \\times 5 = 15\\); FADH₂ \\(= 5\\); GTP \\(= 5\\).",
        ],
        answer: "10 CO₂, 15 NADH + H⁺, 5 FADH₂ and 5 GTP.",
      },
      pyqExampleId: "62ebf3d3-a611-45bd-a674-d8c0a8aa417a",
      selfCheckExample: {
        prompt: "One glucose is oxidised completely. How many turns of the Krebs cycle does it need, and how many dehydrogenations take place in those turns?",
        steps: [
          "One glucose gives two acetyl CoA, so two turns.",
          "Each turn has four dehydrogenations: \\(2 \\times 4 = 8\\).",
        ],
        answer: "2 turns and 8 dehydrogenations.",
      },
      practiceSet: [
        { prompt: "How many NADH + H⁺ does one turn of the Krebs cycle form?", answer: "3" },
        { prompt: "How many FADH₂ does the Krebs cycle form from 3 glucose molecules?", answer: "6", method: "2 turns each, 1 FADH₂ a turn: \\(3 \\times 2 \\times 1\\)" },
        { prompt: "How many GTP do 4 turns of the Krebs cycle form?", answer: "4" },
        { prompt: "How many CO₂ does the Krebs cycle release from 3 glucose molecules?", answer: "12", method: "6 turns, 2 CO₂ a turn" },
      ],
      traps: [
        {
          title: "Per citric acid is one turn",
          body: "For every molecule of citric acid oxidised the cycle turns **once** and forms **one** GTP. **Two** GTP is the figure for one **glucose**.",
        },
        {
          title: "Four dehydrogenations, not three",
          body: "Counting only the NADH gives **three**. Add the **FADH₂** step (succinic to fumaric acid) and there are **four**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrakr-building-blocks",
      name: "Krebs intermediates as building blocks",
      intuition:
        "The Krebs cycle is not only a furnace. A cell that needs an amino acid can pull an acid out of the cycle and build on it. Because the same pathway both breaks down food and supplies raw material for building, it is called amphibolic.",
      definition:
        "Building from the cycle:\n" +
        "- **α-ketoglutaric acid** is the precursor of **glutamic acid**.\n" +
        "- **Oxaloacetic acid** is the precursor of **aspartic acid**.\n" +
        "- **Acetyl CoA** is used to build **fatty acids**, and fatty acids are broken back down to acetyl CoA.\n" +
        "- A pathway that does both breakdown (catabolism) and building (anabolism) is **amphibolic**.",
      table: {
        columns: ["Intermediate", "Carbons", "Used to build"],
        rows: [
          {
            cells: ["α-ketoglutaric acid", "5", "Glutamic acid"],
            pyqExampleId: "b53434df-ddd6-422b-ac20-c68c217d39ea",
          },
          {
            cells: ["Oxaloacetic acid", "4", "Aspartic acid"],
            noteAmber: "23 April 2026, Shift I offered lysine and mevalonic acid as distractors.",
            pyqExampleId: "c85bcffd-0d53-42c8-9c29-7b659a0d01e2",
          },
          { cells: ["Acetyl CoA", "2", "Fatty acids"] },
        ],
      },
      pyqExampleId: "8721db2a-ec20-495b-b6ad-bbe7fee7a488",
      selfCheckExample: {
        prompt: "Why is the respiratory pathway called amphibolic rather than catabolic?",
        steps: [
          "Catabolic means breaking down. The pathway does break glucose and fats down.",
          "Its intermediates, such as α-ketoglutaric acid, oxaloacetic acid and acetyl CoA, are also drawn off to build other molecules.",
        ],
        answer: "It both breaks down food and supplies intermediates for building molecules.",
      },
      practiceSet: [
        { prompt: "What does amphibolic mean?", answer: "Taking part in both breakdown and building up" },
        { prompt: "Which compound do fatty acids give when they are broken down to enter the Krebs cycle?", answer: "Acetyl CoA" },
        { prompt: "How many carbon atoms does oxaloacetic acid have?", answer: "4" },
        { prompt: "Which two-carbon compound is used to build fatty acids?", answer: "Acetyl CoA" },
      ],
      traps: [
        {
          title: "Do not swap the two amino acids",
          body: "**α-ketoglutaric acid → glutamic acid** and **oxaloacetic acid → aspartic acid**. A handle: α-ketoglutaric acid and glutamic acid share the letters \"glut\", so aspartic acid is the other one.",
        },
        {
          title: "Lysine and mevalonic acid are distractors",
          body: "Options with **lysine** or **mevalonic acid** look like amino-acid answers. Mevalonic acid is made from acetyl CoA on the way to cholesterol and is not an amino acid. The answer is **glutamic acid and aspartic acid**.",
        },
      ],
    },
  ],
};
