import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_MI_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification of Industries",
  title: "Classification of Industries",
  oneLineDefinition:
    "Industries are grouped in several ways: by their raw material (agro-based or mineral-based), by their role (basic or consumer), by capital (small or large scale), by ownership (public, private, joint or cooperative) and by the weight of their goods (heavy or light).",
  whyItMatters:
    "2 questions, both \"differentiate between\" short answers: agro-based and mineral-based industries (2024), and public and private sector industries (2026). Each needs both sides of every point, with an example on each side.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxmi-raw-material-basis",
      name: "Agro-based and mineral-based industries",
      intuition:
        "Follow the raw material back to where it came from. If it grew in a field, like cotton or sugarcane, the industry is agro-based. If it was dug out of the ground, like iron ore or limestone, the industry is mineral-based.",
      definition:
        "- **Agro-based industries** use **agricultural products** as raw material: **cotton, woollen, jute and silk textiles, rubber, sugar, tea, coffee and edible oil**.\n" +
        "- **Mineral-based industries** use **minerals** as raw material: **iron and steel, cement, aluminium, machine tools and petrochemicals**.\n" +
        "**Other ways to classify:**\n" +
        "- **By main role:** **basic or key industries** supply raw material to other industries (iron and steel, copper and aluminium smelting); **consumer industries** make goods for direct use (sugar, toothpaste, paper, sewing machines, fans).\n" +
        "- **By capital:** **small scale** industries stay within a fixed limit of investment (one crore rupees at present); bigger ones are **large scale**.\n" +
        "- **By bulk and weight:** **heavy industries** such as iron and steel; **light industries** such as electrical goods.",
      table: {
        columns: ["Point", "Agro-based", "Mineral-based"],
        rows: [
          { cells: ["Raw material", "Products of farming", "Minerals from mines"], noteAmber: "Board 2024 asked the difference between agro-based and mineral-based industries.", pyqExampleId: "e7963cac-f9af-40b4-bb3e-90f5d9e49e14" },
          { cells: ["Examples", "Cotton textiles, jute, sugar, edible oil", "Iron and steel, cement, aluminium, petrochemicals"] },
          { cells: ["Usual location", "Near farming areas", "Near mines or ports"] },
          { cells: ["Link", "Gives farmers a market for crops", "Supplies machines and materials to other industries"] },
        ],
        caption: "Write each point as a pair, one line for each side, and end each side with an example.",
      },
      selfCheckExample: {
        prompt: "Classify these industries as agro-based or mineral-based: aluminium smelting, edible oil, machine tools, silk textiles.",
        steps: [
          "Aluminium smelting and machine tools use minerals: mineral-based.",
          "Edible oil and silk textiles use farm products: agro-based.",
        ],
        answer: "Mineral-based: aluminium smelting, machine tools. Agro-based: edible oil, silk textiles",
      },
      practiceSet: [
        { prompt: "What is a basic or key industry?", answer: "One whose products are raw materials for other industries, such as iron and steel" },
        { prompt: "Give two examples of consumer industries.", answer: "Sugar and toothpaste (or paper, sewing machines, fans)" },
        { prompt: "Is the electrical goods industry heavy or light?", answer: "Light" },
      ],
      pyqExampleId: "e7963cac-f9af-40b4-bb3e-90f5d9e49e14",
      traps: [
        {
          title: "Rubber goods as mineral-based",
          body: "Rubber comes from a plantation crop, so the rubber industry is agro-based, even though it feels like an industrial product.",
        },
        {
          title: "A difference with one side only",
          body: "\"Agro-based industries use farm products\" is half a point. Add the other side: mineral-based industries use minerals.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxmi-ownership",
      name: "Public, private, joint and cooperative sectors",
      intuition:
        "Ask who owns the factory. If it is the government, it is public sector. If it is a person or a company, it is private. If both share it, it is joint. If the farmers or workers who supply it own it together, it is cooperative.",
      definition:
        "- **Public sector:** owned and run by **government agencies**: **BHEL, SAIL**.\n" +
        "- **Private sector:** owned and run by **individuals or a group of individuals**: **TISCO, Bajaj Auto Ltd., Dabur Industries**.\n" +
        "- **Joint sector:** run jointly by the **state and individuals**: **Oil India Ltd. (OIL)**.\n" +
        "- **Cooperative sector:** owned and run by the **producers or suppliers of raw material, workers or both**, who pool resources and share profit or loss: the **sugar industry of Maharashtra**, the **coir industry of Kerala**.",
      table: {
        columns: ["Point", "Public sector", "Private sector"],
        rows: [
          { cells: ["Owned and run by", "The government", "Individuals or companies"], noteAmber: "Board 2026 asked the difference between public and private sector industries.", pyqExampleId: "cac7d73b-3b42-4639-b41e-d81ae9a4e6e6" },
          { cells: ["Main aim", "Public welfare", "Profit"] },
          { cells: ["Examples", "BHEL, SAIL", "TISCO, Bajaj Auto Ltd., Dabur Industries"] },
        ],
        caption: "Three pairs (owner, aim, example) make a full answer for this question.",
      },
      selfCheckExample: {
        prompt: "Which sector does Oil India Ltd. belong to, and why?",
        steps: [
          "Oil India Ltd. is owned jointly by the public and private sectors.",
          "An industry run jointly by the state and individuals is in the joint sector.",
        ],
        answer: "Joint sector, because the state and private owners run it together",
      },
      practiceSet: [
        { prompt: "Who owns a cooperative sector industry?", answer: "The producers or suppliers of raw material, workers or both" },
        { prompt: "Name a cooperative industry of Kerala.", answer: "The coir industry" },
        { prompt: "Is SAIL in the public or the private sector?", answer: "Public sector" },
      ],
      pyqExampleId: "cac7d73b-3b42-4639-b41e-d81ae9a4e6e6",
      traps: [
        {
          title: "TISCO as a public sector unit",
          body: "TISCO is a private sector company. SAIL and BHEL are the public sector examples.",
        },
        {
          title: "Joint and cooperative sectors mixed up",
          body: "Joint sector means the state plus private owners, like OIL. Cooperative sector means farmers or workers owning it together, like Maharashtra's sugar mills.",
        },
      ],
    },
  ],
};
