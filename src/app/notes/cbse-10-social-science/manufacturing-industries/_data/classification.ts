import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_MI_CLASSIFICATION_NOTE: SubtopicNote = {
  subtopicName: "Classification of Industries",
  title: "Classification of Industries",
  oneLineDefinition:
    "Industries are grouped by raw material, role, capital, ownership and the weight of what they use and make.",
  whyItMatters:
    "7 questions. The 2022 paper asked groups by raw material, role and investment and how the chemical industry is varied, and 2024 asked how technology and tastes have changed industries.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxmi-raw-material-role",
      name: "By raw material and by role",
      intuition:
        "Ask where the input came from, then ask who buys the output: another factory or a family.",
      definition:
        "- **Agro based** use farm raw materials; **mineral based** use minerals and metals.\n" +
        "- **Basic or key** industries supply their products as raw material to make other goods.\n" +
        "- **Consumer** industries make goods used directly by people.",
      table: {
        columns: ["Basis", "Groups", "Examples"],
        rows: [
          { cells: ["Raw material", "Agro based", "Cotton, woollen, jute, silk, rubber, sugar, tea, coffee, edible oil"], pyqExampleId: "c55d0f20-3249-4905-a5be-c4ea7888908f" },
          { cells: ["Raw material", "Mineral based", "Iron and steel, cement, aluminium, machine tools, petrochemicals"] },
          { cells: ["Role", "Basic or key", "Iron and steel, copper smelting, aluminium smelting"], noteAmber: "Basic against consumer was asked in 2022." },
          { cells: ["Role", "Consumer", "Sugar, toothpaste, paper, sewing machines, fans"] },
        ],
      },
      pyqExampleId: "c55d0f20-3249-4905-a5be-c4ea7888908f",
      selfCheckExample: {
        prompt: "Is copper smelting a basic or a consumer industry, and why?",
        steps: ["Think of who uses the copper."],
        answer: "Basic, because its copper goes into making other goods",
      },
      practiceSet: [
        { prompt: "Are fans made by a basic or consumer industry?", answer: "Consumer" },
        { prompt: "Is the rubber industry agro based or mineral based?", answer: "Agro based" },
      ],
      traps: [
        {
          title: "Petrochemicals put under agro based",
          body: "They are listed with mineral based industries, along with cement and machine tools.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxmi-investment-ownership",
      name: "By investment, ownership and weight",
      intuition:
        "Money put in, who owns it, and how heavy the goods are: three more ways to sort the same factories.",
      definition:
        "- **Small scale:** investment up to the fixed limit, **one crore rupees** in your book; above it is large scale.\n" +
        "- **Ownership:** public, private, joint and cooperative.\n" +
        "- **Weight:** heavy (iron and steel) and light (electrical goods).",
      table: {
        columns: ["Sector", "Who runs it", "Examples"],
        rows: [
          { cells: ["Public", "Government agencies", "BHEL, SAIL"] },
          { cells: ["Private", "Individuals or groups", "TISCO, Bajaj Auto, Dabur"] },
          { cells: ["Joint", "State with individuals or groups", "Oil India Limited"] },
          { cells: ["Cooperative", "Producers, suppliers of raw material or workers who share profit and loss", "Sugar in Maharashtra, coir in Kerala"] },
        ],
        caption: "Capital investment basis was asked in 2022 as small against large scale.",
      },
      pyqExampleId: "ccbb1a47-fee9-4957-9f9e-445d9e2f16b0",
      selfCheckExample: {
        prompt: "A unit invests seventy lakh rupees. Small or large scale?",
        steps: ["Compare with the limit of one crore.", "Seventy lakh is below one crore."],
        answer: "Small scale",
      },
      practiceSet: [
        { prompt: "Who owns a cooperative industry?", answer: "Producers or suppliers of raw materials, workers or both" },
        { prompt: "Give an example of a heavy industry.", answer: "Iron and steel" },
      ],
      traps: [
        {
          title: "Joint and cooperative mixed up",
          body: "Joint means the state together with private owners. Cooperative means the producers or workers own it themselves.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxmi-chemical-change",
      name: "How industries diversify and change",
      intuition:
        "One chemical plant's output becomes another's input, and buyers keep asking for something new. So industries spread into more and more products.",
      definition:
        "- **Chemical industry:** fast growing and diversifying, with large and small units.\n" +
        "- **Inorganic:** sulphuric acid, nitric acid, alkalies, soda ash, caustic soda.\n" +
        "- **Organic:** petrochemicals for synthetic fibres, rubber, plastics, dyes, drugs; plants near refineries.\n" +
        "- **Change over time:** new technology raises output and quality and creates new industries such as electronics; changing tastes change products.",
      formula: {
        label: "Two branches of chemicals",
        latex: "\\text{chemical industry} = \\text{inorganic} + \\text{organic}",
      },
      authoredExample: {
        prompt: "How does a new machine in a cloth mill change the mill's work? Give three effects. (3 marks)",
        steps: [
          "More cloth is made in the same time.",
          "Quality becomes more even and waste falls.",
          "Workers need new skills to run it.",
        ],
        answer: "Higher output, better quality and new skills.",
      },
      selfCheckExample: {
        prompt: "Classify soda ash and plastics raw material as inorganic or organic.",
        steps: ["Plastics come from petrochemicals."],
        answer: "Soda ash is inorganic; plastics come from organic chemicals.",
      },
      practiceSet: [
        { prompt: "What is soda ash used to make?", answer: "Glass, soaps, detergents and paper" },
        { prompt: "Which industry is its own largest consumer?", answer: "The chemical industry" },
      ],
      pyqExampleId: "6e4cca07-a7bd-4cf8-a5db-d679a5bc1b5e",
      traps: [
        {
          title: "Only one branch of chemicals",
          body: "A diversification answer needs both inorganic and organic, with examples and the large and small units.",
        },
      ],
    },
  ],
};
