import type { SubtopicNote } from "@/app/notes/_types";

export const CET_BI_RA_FERMENTATION_NOTE: SubtopicNote = {
  subtopicName: "Anaerobic Respiration and Fermentation",
  title: "Anaerobic Respiration and Fermentation",
  oneLineDefinition:
    "What a cell does with pyruvic acid when there is no oxygen: lactic acid in tired muscle, ethyl alcohol and CO₂ in yeast, why NADH + H⁺ has to be reoxidised, and why the RQ of alcoholic fermentation is infinite.",
  whyItMatters:
    "7 questions, all from the 2026 shifts. Four are on lactic acid in muscle (what builds up in exercise, what happens at rest, where the hydrogen comes from, and which reaction gives no CO₂); three are on yeast (the organism, the compound formed when pyruvate is decarboxylated, and the RQ). Two of the seven are two-statement questions, so read each statement word by word.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "cetbrafe-lactic",
      name: "Lactic acid fermentation in muscle",
      intuition:
        "Glycolysis can only keep going if it gets NAD⁺ back, and normally oxygen at the end of the ETS takes care of that. In a muscle working hard, oxygen runs short. The cell then gives the hydrogen of NADH + H⁺ to pyruvic acid itself, which becomes lactic acid. NAD⁺ is free again and glycolysis keeps making its two ATP.",
      definition:
        "What the CET asks about muscle:\n" +
        "- During **vigorous exercise**, skeletal muscle cells do not get enough oxygen and respire **anaerobically**.\n" +
        "- Pyruvic acid is **reduced to lactic acid** by **lactate dehydrogenase**. The reducing agent is the **NADH + H⁺ formed in glycolysis**, which is **reoxidised to NAD⁺**.\n" +
        "- No carbon is lost: pyruvic acid (3C) becomes lactic acid (3C), so **no CO₂** is released.\n" +
        "- **Lactic acid accumulates** in the muscle and causes **muscle fatigue**.\n" +
        "- During **rest**, lactic acid is **reconverted to pyruvic acid**.\n" +
        "- The gain is only the **2 ATP** of glycolysis per glucose.",
      table: {
        columns: ["Point", "In muscle short of oxygen"],
        rows: [
          { cells: ["When", "Vigorous exercise, when oxygen supply cannot keep up"] },
          { cells: ["Pyruvic acid becomes", "Lactic acid"] },
          { cells: ["Enzyme", "Lactate dehydrogenase"] },
          {
            cells: ["Hydrogen comes from", "NADH + H⁺ formed in glycolysis, which becomes NAD⁺ again"],
            noteAmber: "24 April 2026, Shift II offered FADH₂ of the Krebs cycle as a distractor. The Krebs cycle is not running here.",
            pyqExampleId: "b762b160-d6a6-4d22-9e09-a1b14427b847",
          },
          {
            cells: ["CO₂ released", "None"],
            noteAmber: "22 April 2026, Shift II: pyruvic acid to lactic acid was the one reaction that does not yield CO₂.",
            pyqExampleId: "fdbde520-89ca-4a7f-ab37-b2f710c2ae34",
          },
          { cells: ["Effect", "Lactic acid builds up and the muscle tires"] },
          { cells: ["At rest", "Lactic acid is changed back to pyruvic acid"] },
        ],
      },
      pyqExampleId: "61353c89-8d7b-43ea-8d13-0b843efde349",
      selfCheckExample: {
        prompt: "Turning pyruvic acid into lactic acid makes no ATP at all. Why does a muscle cell do it?",
        steps: [
          "Glycolysis needs NAD⁺ at its oxidation step (3-PGAL to 1,3-bisphosphoglycerate).",
          "Without oxygen the ETS cannot reoxidise NADH + H⁺, so NAD⁺ would run out and glycolysis would stop.",
          "Passing the hydrogen to pyruvic acid turns NADH + H⁺ back into NAD⁺.",
        ],
        answer: "To get NAD⁺ back, so that glycolysis can keep making its ATP.",
      },
      practiceSet: [
        { prompt: "Which enzyme reduces pyruvic acid to lactic acid in muscle?", answer: "Lactate dehydrogenase" },
        { prompt: "Does lactic acid fermentation release CO₂?", answer: "No" },
        { prompt: "What is the net gain of ATP per glucose in lactic acid fermentation?", answer: "2" },
        { prompt: "Which coenzyme is set free again when pyruvic acid is reduced to lactic acid?", answer: "NAD⁺" },
      ],
      traps: [
        {
          title: "Lactic acid gives no CO₂",
          body: "Pyruvic acid to **acetyl CoA**, to **acetaldehyde** and to **ethanol** all lose CO₂. Pyruvic acid to **lactic acid** does not, because both have three carbons.",
        },
        {
          title: "The hydrogen is from glycolysis, not the Krebs cycle",
          body: "Without oxygen the Krebs cycle does not run, so **FADH₂** is not the answer. The hydrogen comes from the **NADH + H⁺ of glycolysis**.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "cetbrafe-alcoholic",
      name: "Alcoholic fermentation in yeast",
      intuition:
        "Yeast solves the same NAD⁺ problem in two steps. First pyruvic acid loses one carbon as CO₂ and becomes acetaldehyde. Then acetaldehyde takes the hydrogen of NADH + H⁺ and becomes ethyl alcohol. The CO₂ is what makes bread dough rise.",
      definition:
        "Alcoholic fermentation:\n" +
        "- It is carried out by **yeast**.\n" +
        "- Step 1: pyruvic acid is **decarboxylated** to **acetaldehyde** and **CO₂** by **pyruvic acid decarboxylase**.\n" +
        "- Step 2: acetaldehyde is **reduced** to **ethyl alcohol** by **alcohol dehydrogenase**; NADH + H⁺ becomes NAD⁺.\n" +
        "- One glucose gives **2 ethyl alcohol + 2 CO₂**, with a net gain of **2 ATP**.\n" +
        "- CO₂ is given out but no O₂ is taken in, so **RQ = CO₂ ÷ 0 = infinite**.\n" +
        "- Yeast cells die once the alcohol reaches about **13 per cent**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          {
            cells: ["Organism", "Yeast"],
            noteAmber: "10 May 2026, Shift I offered Aspergillus, mushroom, yeast and Penicillium.",
            pyqExampleId: "cdc0519b-de9d-49af-8242-68f43543c4fb",
          },
          { cells: ["First product", "Acetaldehyde and CO₂ (by pyruvic acid decarboxylase)"] },
          { cells: ["Final product", "Ethyl alcohol (by alcohol dehydrogenase)"] },
          { cells: ["From one glucose", "2 ethyl alcohol, 2 CO₂, net 2 ATP"] },
          {
            cells: ["RQ", "Infinite: CO₂ released, no O₂ used"],
            noteAmber: "23 April 2026, Shift II: glucose oxidised incompletely to ethyl alcohol without oxygen.",
            pyqExampleId: "b9bb145d-da3d-4d61-aafd-e06d613ff546",
          },
          { cells: ["Limit", "Yeast is killed at about 13 per cent alcohol"] },
        ],
      },
      pyqExampleId: "df76d6a8-6829-4fbb-bca0-c22e0abbeda8",
      selfCheckExample: {
        prompt: "Yeast ferments one glucose molecule completely to alcohol. How many molecules of ethyl alcohol and of CO₂ are formed?",
        steps: [
          "Glycolysis gives 2 pyruvic acid.",
          "Each pyruvic acid loses one CO₂ to become acetaldehyde, and each acetaldehyde becomes one ethyl alcohol.",
        ],
        answer: "2 ethyl alcohol and 2 CO₂.",
      },
      practiceSet: [
        { prompt: "Which enzyme turns acetaldehyde into ethyl alcohol?", answer: "Alcohol dehydrogenase" },
        { prompt: "Which gas, given out by yeast, makes bread dough rise?", answer: "CO₂" },
        { prompt: "At about what alcohol concentration are yeast cells killed?", answer: "About 13 per cent" },
        { prompt: "Which enzyme removes CO₂ from pyruvic acid in yeast?", answer: "Pyruvic acid decarboxylase" },
      ],
      traps: [
        {
          title: "Acetaldehyde first, alcohol second",
          body: "The question on what decarboxylation of pyruvate forms offers **ethyl alcohol** to a hurried reader. Decarboxylation gives **acetaldehyde**; alcohol comes only after the next step, a reduction.",
        },
        {
          title: "Infinite, not zero",
          body: "In RQ the O₂ consumed is the **bottom** of the fraction. With no O₂ used, CO₂ ÷ 0 is **infinite**. Zero would need no CO₂ released.",
        },
      ],
    },
  ],
};
