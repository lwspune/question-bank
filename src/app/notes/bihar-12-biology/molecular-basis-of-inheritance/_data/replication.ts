import type { SubtopicNote } from "@/app/notes/_types";

export const BH_BI_MB_REPLICATION_NOTE: SubtopicNote = {
  subtopicName: "Replication",
  title: "Replication: Semiconservative Copying at the Fork",
  oneLineDefinition:
    "Each DNA strand serves as a template for a new partner, so every daughter molecule keeps one old and one new strand; at the fork one new strand grows continuously and the other in pieces.",
  whyItMatters:
    "1 question on this page, a one-mark MCQ in 2024 that asked which statement about replication is wrong. The answer turned on the fact that replication is discontinuous on one strand, so know why DNA polymerase forces this.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "bhbmb-density",
      name: "Semiconservative replication and the Meselson and Stahl counts",
      intuition:
        "Start with one heavy molecule and copy it again and again in light material. The two old heavy strands never break up, so they always sit in just two molecules, each paired with a light strand. Every other molecule is fully light.",
      definition:
        "- Watson and Crick proposed that the two strands separate and each acts as a **template**. Each new molecule then has **one parental and one new strand**: **semiconservative** replication.\n" +
        "- **Matthew Meselson and Franklin Stahl (1958)** grew E. coli on \\(^{15}\\)NH\\(_4\\)Cl for many generations, so its DNA became heavy. \\(^{15}\\)N is a heavy isotope, **not radioactive**.\n" +
        "- They moved the cells to \\(^{14}\\)NH\\(_4\\)Cl and separated the DNA by density in a **caesium chloride (CsCl) gradient**. E. coli divides every **20 minutes**.\n" +
        "- After one generation (20 min) all DNA was **hybrid** (intermediate density). After two (40 min) it was half hybrid and half **light**.\n" +
        "- **Taylor and colleagues (1958)** used radioactive thymidine on **Vicia faba** to show that chromosomes also replicate semiconservatively.",
      formula: {
        label: "Hybrid and light DNA after n generations in the light medium",
        latex: "\\text{hybrid} = 2,\\quad \\text{light} = 2^{n} - 2,\\quad \\text{total} = 2^{n}",
        symbols: [
          { symbol: "\\(n\\)", meaning: "Number of generations after the move to the light medium (n is 1 or more)" },
          { symbol: "\\(2^{n}\\)", meaning: "Number of DNA molecules made from one heavy molecule" },
        ],
      },
      authoredExample: {
        prompt: "Heavy E. coli are moved to a light nitrogen medium and grown for 60 minutes. What fraction of the DNA molecules is hybrid?",
        steps: [
          "Given: one division every 20 minutes, so 60 minutes is 3 generations.",
          "Total molecules = \\(2^{3}\\) = 8.",
          "Hybrid = 2, light = 8 minus 2 = 6.",
          "Fraction hybrid = 2 / 8 = 1/4.",
        ],
        answer: "One quarter (25%) hybrid, three quarters light",
      },
      selfCheckExample: {
        prompt: "The same cells grow for 100 minutes in the light medium. What is the ratio of hybrid to light DNA?",
        steps: [
          "100 minutes / 20 minutes = 5 generations, so \\(2^{5}\\) = 32 molecules.",
          "Hybrid = 2, light = 30, so the ratio is 2 : 30.",
        ],
        answer: "1 : 15",
      },
      practiceSet: [
        { prompt: "What density does all the DNA have after one generation in the light medium?", answer: "Hybrid (intermediate)" },
        { prompt: "Which chemical forms the density gradient in the Meselson and Stahl experiment?", answer: "Caesium chloride (CsCl)" },
        { prompt: "Is heavy nitrogen radioactive?", answer: "No, it is separated only by its greater density" },
      ],
      traps: [
        {
          title: "Heavy is not radioactive",
          body: "Meselson and Stahl used heavy nitrogen, which is not radioactive. Radioactive labels belong to Hershey and Chase and to Taylor's Vicia faba work.",
        },
        {
          title: "Only two hybrid molecules, ever",
          body: "However many generations pass, only two molecules are hybrid, because only two heavy strands exist. The share of hybrid DNA halves each generation; the count does not.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "bhbmb-fork",
      name: "The replication fork: continuous and discontinuous strands",
      intuition:
        "DNA polymerase can only write in one direction, 5' to 3'. On one template that direction follows the opening fork, so it writes without stopping. On the other template it points away from the fork, so it must write short pieces and start again as the fork opens.",
      definition:
        "- The main enzyme is **DNA-dependent DNA polymerase**. It is fast and accurate: E. coli copies its \\(4.6 \\times 10^{6}\\) bp in about **18 minutes**, about **2000 bp per second**.\n" +
        "- **Deoxyribonucleoside triphosphates** are both the building blocks and the energy source.\n" +
        "- The whole molecule cannot open at once, so copying happens in a small opening, the **replication fork**.\n" +
        "- DNA polymerase works only **5' to 3'**. On the template with polarity **3' to 5'** the new strand is **continuous**; on the template with polarity **5' to 3'** it is **discontinuous**, and the pieces are joined by **DNA ligase**.\n" +
        "- Polymerase cannot start on its own; copying begins at a fixed **origin of replication**. A **vector** supplies this origin when DNA is cloned.\n" +
        "- In eukaryotes, replication happens in the **S phase**. Replication without cell division gives **polyploidy**.\n" +
        "- Any mistake while copying becomes a **mutation**.",
      table: {
        columns: ["Template polarity", "New strand made", "Joined by"],
        rows: [
          { cells: ["3' to 5'", "Continuously, in one long piece", "Needs no joining"] },
          { cells: ["5' to 3'", "Discontinuously, in short pieces", "DNA ligase"] },
        ],
      },
      selfCheckExample: {
        prompt: "Why must a gene be put into a vector before it can be copied inside a host cell?",
        steps: [
          "DNA polymerase starts copying only at an origin of replication.",
          "A loose piece of DNA has no origin, so the vector provides one.",
        ],
        answer: "The vector supplies the origin of replication, without which the piece is not copied",
      },
      practiceSet: [
        { prompt: "Which enzyme joins the short pieces made on one strand?", answer: "DNA ligase" },
        { prompt: "In which phase of the cell cycle does a eukaryote replicate its DNA?", answer: "The S phase" },
        { prompt: "In which direction does DNA polymerase add nucleotides?", answer: "5' to 3' only" },
      ],
      pyqExampleId: "bb134fbb-b080-4a21-9c4e-d6e2c40a4eda",
      traps: [
        {
          title: "Not continuous on both strands",
          body: "Because polymerase works only 5' to 3', one new strand is made in pieces. A statement that replication is continuous on both strands is the false one.",
        },
        {
          title: "Ligase joins, polymerase builds",
          body: "DNA polymerase adds the nucleotides; DNA ligase only seals the short pieces together. Naming polymerase as the joining enzyme is wrong.",
        },
      ],
    },
  ],
};
