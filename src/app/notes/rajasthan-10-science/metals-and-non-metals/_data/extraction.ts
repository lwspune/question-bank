import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SC_MN_EXTRACTION_NOTE: SubtopicNote = {
  subtopicName: "Occurrence and Extraction of Metals",
  title: "Occurrence and Extraction of Metals",
  oneLineDefinition:
    "Metals in the middle of the reactivity series occur as sulphides or carbonates; the ore is first turned into an oxide, by roasting or calcination, and the oxide is then reduced to the metal, often with carbon.",
  whyItMatters:
    "2 questions, both short written answers. The 2023 paper asked to define roasting and calcination, and the 2026 paper asked why zinc sulphide is changed into an oxide during extraction.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtsmn-roast-or-calcine",
      name: "Roasting and calcination",
      intuition:
        "Both processes heat an ore strongly to turn it into an oxide. The difference is in the ore and the air. A sulphide ore needs plenty of air, because oxygen has to replace the sulphur. A carbonate ore needs only a little air, because heat alone drives off carbon dioxide.",
      definition:
        "- **Roasting:** a sulphide ore is converted into the oxide by heating strongly in the presence of **excess air**. Sulphur dioxide is given off.\n" +
        "- **Calcination:** a carbonate ore is changed into the oxide by heating strongly in **limited air**. Carbon dioxide is given off.\n" +
        "- Book examples: \\(2\\text{ZnS} + 3\\text{O}_2 \\xrightarrow{\\text{Heat}} 2\\text{ZnO} + 2\\text{SO}_2\\) (roasting) and \\(\\text{ZnCO}_3 \\xrightarrow{\\text{Heat}} \\text{ZnO} + \\text{CO}_2\\) (calcination).\n" +
        "- A full definition names the kind of ore, the air supply and the product.",
      table: {
        columns: ["Point", "Roasting", "Calcination"],
        rows: [
          { cells: ["Kind of ore", "Sulphide ore", "Carbonate ore"] },
          { cells: ["Air supply", "Excess air", "Limited air"] },
          { cells: ["Gas given off", "Sulphur dioxide, SO₂", "Carbon dioxide, CO₂"] },
          { cells: ["Example", "2PbS + 3O₂ → 2PbO + 2SO₂", "PbCO₃ → PbO + CO₂"] },
        ],
      },
      practiceSet: [
        { prompt: "Lead carbonate is heated strongly in limited air. Name the process and the gas given off.", answer: "Calcination; carbon dioxide" },
        { prompt: "Which process needs excess air, roasting or calcination?", answer: "Roasting" },
        { prompt: "Write the balanced equation for roasting lead sulphide.", answer: "2PbS + 3O₂ → 2PbO + 2SO₂ (on heating)" },
      ],
      pyqExampleId: "ee583540-89ff-424a-b2fb-f45eea3164c5",
      traps: [
        {
          title: "Swapping the air supply",
          body: "Roasting is excess air, calcination is limited air. A definition with the air supply swapped earns nothing.",
        },
        {
          title: "Defining without the ore",
          body: "'Heating an ore' is not enough. Say sulphide ore for roasting and carbonate ore for calcination.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rtsmn-oxide-route",
      name: "Why the ore is made into an oxide, then reduced",
      intuition:
        "Carbon is good at pulling oxygen away from a metal. It is not good at pulling away sulphur or a carbonate. So the ore is first made into an oxide, and then carbon takes the oxygen and leaves the metal behind. Getting a metal from its compound is a reduction.",
      definition:
        "- Iron, zinc, lead and copper are moderately reactive: they are found mostly as sulphides or carbonates.\n" +
        "- **It is easier to obtain a metal from its oxide than from its sulphide or carbonate.** So, before reduction, the sulphide is roasted and the carbonate is calcined.\n" +
        "- The oxide is then **reduced** with a reducing agent such as carbon (coke): \\(\\text{ZnO} + \\text{C} \\rightarrow \\text{Zn} + \\text{CO}\\).\n" +
        "- Very reactive metals such as sodium, calcium and aluminium can also act as reducing agents, by displacement.",
      formula: {
        label: "The two steps for a middle metal",
        latex: "\\text{sulphide or carbonate ore} \\xrightarrow{\\text{roast or calcine}} \\text{oxide} \\xrightarrow{\\text{carbon}} \\text{metal}",
      },
      authoredExample: {
        prompt: "Lead oxide is heated with carbon. Write the equation and say which substance is reduced.",
        steps: [
          "Carbon takes the oxygen from lead oxide: \\(\\text{PbO}(s) + \\text{C}(s) \\xrightarrow{\\text{Heat}} \\text{Pb}(s) + \\text{CO}(g)\\).",
          "Count: Pb 1 = 1; O 1 = 1; C 1 = 1.",
          "Lead oxide loses oxygen, so it is reduced; carbon gains oxygen and is oxidised.",
        ],
        answer: "PbO + C → Pb + CO; lead oxide is reduced",
      },
      selfCheckExample: {
        prompt: "Name the two steps by which lead is got from lead carbonate.",
        steps: [
          "Calcination: heat the carbonate in limited air to get lead oxide.",
          "Reduction: heat the oxide with carbon to get lead.",
        ],
        answer: "Calcination to the oxide, then reduction with carbon",
      },
      practiceSet: [
        { prompt: "Name a reducing agent used to get zinc from zinc oxide.", answer: "Carbon (coke)" },
        { prompt: "In what forms are metals in the middle of the reactivity series usually found?", answer: "As sulphides or carbonates" },
        { prompt: "Why is getting a metal from its oxide called a reduction?", answer: "The oxide loses oxygen to give the metal" },
      ],
      pyqExampleId: "8824cf0f-5df3-453f-8471-06c7544706a7",
      traps: [
        {
          title: "Giving a reason with no comparison",
          body: "The reason the book gives is a comparison: a metal is obtained more easily from its OXIDE than from its sulphide. Write that sentence in full.",
        },
        {
          title: "Calling the reduction step roasting",
          body: "Roasting turns the sulphide into an oxide. Turning the oxide into the metal with carbon is reduction, a separate step.",
        },
      ],
    },
  ],
};
