import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_MI_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification of Industries",
  title: "Classification of Industries",
  oneLineDefinition:
    "Industries are grouped by their raw material, their main role, their capital, their ownership and the bulk of their raw material and goods.",
  whyItMatters:
    "3 questions. The 2024 paper asked what a consumer industry is (one sentence) and what a co-operative industry is; the 2025 paper asked what basic industries are, with an example.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxmi-bases",
      name: "Five bases of classification, and basic versus consumer industries",
      intuition:
        "A steel plant and a toothpaste factory are both industries, but the steel goes to other factories while the toothpaste goes straight to your bathroom. Sorting industries by such questions (who uses the product, who owns the factory, how heavy the goods are) is classification.",
      definition:
        "Industries are classified on five bases:\n" +
        "- **Source of raw material:** **agro based** (cotton, jute, silk, woollen textiles, rubber, sugar, tea, coffee, edible oil) and **mineral based** (iron and steel, cement, aluminium, machine tools, petrochemicals).\n" +
        "- **Main role:** **basic or key industries** supply their products as raw materials to make other goods; **consumer industries** make goods for direct use by consumers.\n" +
        "- **Capital investment:** a **small scale industry** is defined by the maximum investment allowed on the assets of a unit, at present **rupees one crore**.\n" +
        "- **Ownership:** public, private, joint and co-operative sector.\n" +
        "- **Bulk and weight of raw material and goods:** **heavy industries** such as iron and steel, and **light industries** such as electrical goods.",
      table: {
        columns: ["Point", "Basic or key industries", "Consumer industries"],
        caption: "Distinguish between basic and consumer industries",
        rows: [
          { cells: ["Meaning", "Supply their products as raw materials to make other goods", "Make goods for direct use by consumers"] },
          { cells: ["Who uses the product", "Other industries", "People at home"] },
          {
            cells: ["Examples", "Iron and steel, copper smelting, aluminium smelting", "Sugar, toothpaste, paper, sewing machines, fans"],
            noteAmber: "Board 2024 asked for the meaning of consumer industry in one sentence.",
            pyqExampleId: "f38a2752-15bc-41c8-8747-55da245c3430",
          },
        ],
      },
      practiceSet: [
        { prompt: "Is the aluminium smelting industry a basic industry or a consumer industry?", answer: "A basic (key) industry" },
        { prompt: "Classify the electrical goods industry on the basis of bulk and weight of raw material.", answer: "A light industry" },
        { prompt: "Give two examples of mineral based industries.", answer: "Cement and aluminium (also iron and steel, machine tools, petrochemicals)" },
      ],
      pyqExampleId: "4ac17854-c8a2-4dd2-9f7e-8621f89dd796",
      traps: [
        {
          title: "Sugar called a basic industry",
          body: "Sugar is eaten by people directly, so it is a consumer industry. A basic industry is one whose product goes to other factories, like iron and steel.",
        },
        {
          title: "Meaning without an example",
          body: "When the question says \"give an example\", the example carries part of the mark. Write the meaning in one line, then name one industry.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "mtxmi-ownership",
      name: "Industries by ownership: four sectors",
      intuition:
        "Ask one question about a factory: who owns it? The government, a private company, both together, or the farmers and workers who supply it. Each answer is one sector.",
      definition:
        "- **Public sector:** owned and run by **government agencies**.\n" +
        "- **Private sector:** owned and run by an **individual or a group of individuals**.\n" +
        "- **Joint sector:** run **jointly by the state and individuals** or a group of individuals.\n" +
        "- **Co-operative sector:** owned and run by the **producers or suppliers of raw materials, workers, or both**. They **pool their resources** and **share the profits or losses** in proportion.",
      table: {
        columns: ["Sector", "Owned and run by", "Example"],
        rows: [
          { cells: ["Public", "Government agencies", "BHEL, SAIL"] },
          { cells: ["Private", "An individual or a group of individuals", "TISCO, Bajaj Auto Ltd., Dabur Industries"] },
          { cells: ["Joint", "The state and private individuals together", "Oil India Ltd. (OIL)"] },
          { cells: ["Co-operative", "Producers or suppliers of raw material, workers, or both", "Sugar industry in Maharashtra, coir industry in Kerala"] },
        ],
      },
      practiceSet: [
        { prompt: "In which sector is SAIL?", answer: "The public sector" },
        { prompt: "Which industry is jointly owned by the public and private sector: Oil India Ltd. or Bajaj Auto Ltd.?", answer: "Oil India Ltd." },
        { prompt: "Name the sector to which Dabur Industries belongs.", answer: "The private sector" },
      ],
      pyqExampleId: "ab288df2-f299-42fb-97cb-69a47f712bed",
      traps: [
        {
          title: "Joint and co-operative mixed up",
          body: "A joint sector unit is shared by the government and private owners. A co-operative is owned by the producers or workers themselves, who share the profit or loss.",
        },
        {
          title: "TISCO in the public sector",
          body: "SAIL is the public sector steel company. TISCO is a private sector company.",
        },
      ],
    },
  ],
};
