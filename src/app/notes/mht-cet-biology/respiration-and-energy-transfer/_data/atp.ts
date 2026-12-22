import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RA_ATP_NOTE: SubtopicNote = {
  subtopicName: "Formation of ATP",
  title: "Formation of ATP",
  oneLineDefinition:
    "What ATP is and how much energy one ATP holds, the three ways a cell adds a phosphate to ADP and where each happens, and how many ATP substrate-level phosphorylation gives from one glucose.",
  whyItMatters:
    "5 questions, one from 2025 and four from 2026. Two of them ask how many ATP substrate-level phosphorylation forms from one glucose (9 April 2025 Shift I and 23 April 2026 Shift I, and the answer was six both times). The other three ask the energy stored in one ATP and where each kind of phosphorylation takes place. Short facts, so learn them once and collect the marks.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbraat-phosphorylation",
      name: "ATP and the three kinds of phosphorylation",
      intuition:
        "ATP is the cell's small change. When food is oxidised, the energy is not spent at once; it is used to join a third phosphate group to ADP. Later the cell breaks that bond again and uses the energy for work. Adding a phosphate to ADP is called phosphorylation, and a cell can do it in three ways, each in its own place.",
      definition:
        "The facts the CET asks:\n" +
        "- **ATP** is **adenosine triphosphate**: the base **adenine**, the sugar **ribose** and **three phosphate groups**.\n" +
        "- Making one ATP from ADP and inorganic phosphate stores about **7.3 kcal** of energy: ADP + Pi + 7.3 kcal → ATP. Breaking it back to ADP releases the same amount.\n" +
        "- **Substrate-level phosphorylation**: a high-energy substrate hands its own phosphate group straight to ADP. No membrane and no oxygen are needed.\n" +
        "- **Oxidative phosphorylation**: the energy of electrons passing down the ETS is used to make ATP, on the **inner mitochondrial membrane**.\n" +
        "- **Photophosphorylation**: light energy is used to make ATP, on the **thylakoid membranes** of the chloroplast.",
      table: {
        columns: ["Kind", "Where in the cell", "Where the energy comes from"],
        rows: [
          {
            cells: ["Substrate-level phosphorylation", "Cytoplasm (glycolysis) and mitochondrial matrix (Krebs cycle, succinyl CoA step)", "A phosphorylated substrate passes its phosphate to ADP"],
            noteAmber: "21 April 2026, Shift I: the right option named both places, the cytoplasm and the matrix. Either one alone was wrong.",
            pyqExampleId: "56a14f0f-b53c-4699-a1f2-34d0122250bb",
          },
          {
            cells: ["Oxidative phosphorylation", "Inner mitochondrial membrane, at the oxysomes", "Electron transport builds a proton gradient that drives ATP synthase"],
            noteAmber: "21 April 2026, Shift II asked where oxidative phosphorylation takes place.",
            pyqExampleId: "01c43cdf-52ce-408f-8c99-a09e2f5a51f3",
          },
          { cells: ["Photophosphorylation", "Thylakoid membranes of the chloroplast", "Light absorbed by the pigments"] },
          {
            cells: ["Energy in one ATP", "Stored in the bond of the last phosphate", "About 7.3 kcal for each ATP formed"],
            noteAmber: "26 April 2026, Shift I gave ADP + ip + ? kcal → ATP and asked for the number.",
            pyqExampleId: "52f66b4b-a829-4c9c-947d-e93257e47dc0",
          },
        ],
      },
      pyqExampleId: "01c43cdf-52ce-408f-8c99-a09e2f5a51f3",
      selfCheckExample: {
        prompt: "Which kind of phosphorylation needs neither oxygen nor a membrane, and in which two parts of an animal cell can it happen?",
        steps: [
          "Oxidative phosphorylation needs the ETS and the inner membrane; photophosphorylation needs light and thylakoids.",
          "Only substrate-level phosphorylation is a single enzyme step: a substrate gives its phosphate to ADP.",
          "It happens in glycolysis, in the cytoplasm, and at the succinyl CoA step of the Krebs cycle, in the matrix.",
        ],
        answer: "Substrate-level phosphorylation; in the cytoplasm and in the mitochondrial matrix.",
      },
      practiceSet: [
        { prompt: "What are the three parts of one ATP molecule?", answer: "Adenine, ribose and three phosphate groups" },
        { prompt: "Which kind of phosphorylation takes place on the thylakoid membranes?", answer: "Photophosphorylation" },
        { prompt: "Which kind of phosphorylation depends on a proton gradient built by the electron carriers?", answer: "Oxidative phosphorylation" },
        { prompt: "What is the name for adding a phosphate group to ADP?", answer: "Phosphorylation" },
        { prompt: "About how much energy is released when one ATP is broken back to ADP and phosphate?", answer: "About 7.3 kcal" },
      ],
      traps: [
        {
          title: "Substrate-level is not only in the cytoplasm",
          body: "A hurried student ties substrate-level phosphorylation to glycolysis alone and picks **cytoplasm only**. It also happens in the **matrix**, when succinyl CoA becomes succinic acid in the Krebs cycle.",
        },
        {
          title: "Oxidative phosphorylation is on the membrane, not in the matrix",
          body: "The Krebs cycle runs in the **matrix**, so the matrix option looks right. The ATP synthase that does oxidative phosphorylation sits in the **inner mitochondrial membrane**.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "cetbraat-slp-count",
      name: "Counting ATP made by substrate-level phosphorylation",
      intuition:
        "Only three steps in the whole of aerobic respiration hand a phosphate straight to ADP. Two are in glycolysis and one is in the Krebs cycle. Glycolysis runs its steps twice for each glucose, because glucose splits into two halves, and the Krebs cycle turns twice. So count each step and double it.",
      definition:
        "For **one glucose** in aerobic respiration:\n" +
        "- Glycolysis: ATP is made at the **1,3-bisphosphoglycerate to 3-phosphoglycerate** step and the **phosphoenolpyruvate to pyruvic acid** step. Each happens twice, so **4 ATP** are formed.\n" +
        "- Krebs cycle: **1 GTP (counted as ATP)** a turn, at **succinyl CoA to succinic acid**. Two turns give **2**.\n" +
        "- So substrate-level phosphorylation **forms 6 ATP** per glucose.\n" +
        "- Glycolysis **spends 2 ATP** at its start, so the **net** ATP from the substrate level is **4**. This net 4 is the figure used in the total of 38.",
      formula: {
        label: "Substrate-level ATP per glucose",
        latex: "\\text{formed} = 4 + 2 = 6, \\qquad \\text{net} = (4-2) + 2 = 4",
        symbols: [
          { symbol: "4", meaning: "ATP formed directly in glycolysis" },
          { symbol: "2 (inside the brackets)", meaning: "ATP spent at the start of glycolysis" },
          { symbol: "2 (added)", meaning: "GTP from two turns of the Krebs cycle" },
        ],
      },
      authoredExample: {
        prompt: "Five glucose molecules are oxidised completely. How many ATP are formed by substrate-level phosphorylation, and what is the net gain from the substrate level after the ATP spent in glycolysis?",
        steps: [
          "Each glucose forms 6 ATP at the substrate level: \\(5 \\times 6 = 30\\).",
          "Each glucose spends 2 ATP at the start of glycolysis: \\(5 \\times 2 = 10\\).",
          "Net gain from the substrate level: \\(30-10 = 20\\), which is \\(5 \\times 4\\).",
        ],
        answer: "30 ATP formed; a net gain of 20.",
      },
      pyqExampleId: "cf8f1b6c-329d-4997-9e1c-a398ece2acad",
      selfCheckExample: {
        prompt: "A yeast cell ferments one glucose, so its pyruvic acid never enters the Krebs cycle. How many ATP does it form at the substrate level, and how many does it gain?",
        steps: [
          "Only glycolysis runs, and glycolysis forms 4 ATP at the substrate level.",
          "Glycolysis spends 2 ATP, and there is no Krebs cycle GTP to add.",
          "Gain: \\(4-2 = 2\\).",
        ],
        answer: "4 formed, 2 gained.",
      },
      practiceSet: [
        { prompt: "How many GTP does one turn of the Krebs cycle form?", answer: "1" },
        { prompt: "How many ATP does glycolysis of one glucose form directly?", answer: "4" },
        { prompt: "How many ATP are formed by substrate-level phosphorylation when 8 glucose molecules are oxidised completely?", answer: "48", method: "\\(8 \\times 6\\)" },
        { prompt: "How many GTP come from the Krebs cycle when 2 glucose molecules are oxidised completely?", answer: "4", method: "2 turns for each glucose, so \\(2 \\times 2\\)" },
      ],
      traps: [
        {
          title: "Six formed, four net",
          body: "Options of **4** and **6** sit side by side. Substrate-level phosphorylation **forms 6** ATP per glucose; after the 2 spent in glycolysis the **net is 4**. A question saying *formed* or *total number formed* wants **6**.",
        },
        {
          title: "Two from the Krebs cycle, not one",
          body: "The Krebs cycle forms **one** GTP a turn, but one glucose gives **two** turns. Count **2** for a whole glucose.",
        },
      ],
    },
  ],
};
