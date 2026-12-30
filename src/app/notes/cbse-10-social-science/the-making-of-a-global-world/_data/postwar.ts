import type { SubtopicNote } from "@/app/notes/_types";

export const CT_SS_GW_POSTWAR_NOTE: SubtopicNote = {
  subtopicName: "Rebuilding a World Economy: The Post-war Era",
  title: "Rebuilding a World Economy: The Post-war Era",
  oneLineDefinition:
    "After the Second World War the Bretton Woods system gave the world fixed exchange rates, the IMF and the World Bank; later came the G-77, floating rates and factories moving to Asia.",
  whyItMatters:
    "6 questions, 3 of them from board papers, all in 2023: the base of the Bretton Woods system, fixed against floating exchange rates, and a date order item on Ford, the Second World War, Bretton Woods and the G-77. The exercises ask about the Bretton Woods Agreement, the G-77 and why multinationals moved to Asia.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ctxgw-bretton-woods",
      name: "The Bretton Woods system and the order of events",
      intuition:
        "Leaders remembered the chaos between the wars. They decided that governments, not markets alone, must keep jobs and money steady.",
      definition:
        "- The **Second World War** was fought between the **Axis** (mainly Nazi Germany, Japan, Italy) and the **Allies** (Britain, France, the Soviet Union, the US). At least **60 million** people died.\n" +
        "- Two lessons: mass production needs **stable incomes and full employment**, and governments need power to control flows of goods, capital and labour.\n" +
        "- The **Bretton Woods conference (July 1944, New Hampshire, USA)** aimed at **economic stability and full employment** in the industrial world.\n" +
        "- It created the **IMF** (external surpluses and deficits) and the **World Bank** (post-war reconstruction). The two began work in **1947**. The US has an effective veto.\n" +
        "- National currencies were pegged to the **dollar**; the dollar was tied to gold at **$35 an ounce**.",
      table: {
        columns: ["Event", "When"],
        rows: [
          {
            cells: ["Henry Ford uses the assembly line", "1910s"],
            noteAmber: "Board 2023 asked to arrange four events in order.",
            pyqExampleId: "97839a46-9b4e-4624-a0f2-7a4de93af8d4",
          },
          { cells: ["Second World War begins", "Two decades after the First ended"] },
          { cells: ["Bretton Woods conference", "July 1944"] },
          { cells: ["IMF and World Bank begin work", "1947"] },
          { cells: ["G-77 organised by developing countries", "After the fast growth of the 1950s and 1960s passed most of them by"] },
        ],
        caption: "The G-77 was formed by developing countries, not by Western economies.",
      },
      practiceSet: [
        { prompt: "Name the two institutions known as the Bretton Woods twins.", answer: "The International Monetary Fund and the International Bank for Reconstruction and Development (World Bank)" },
        { prompt: "In which country is Bretton Woods?", answer: "The United States, in New Hampshire" },
      ],
      pyqExampleId: "d57dba91-632e-41c5-b52b-05da487aa90a",
      traps: [
        {
          title: "IMF and World Bank roles swapped",
          body: "The IMF handles external surpluses and deficits. The World Bank financed reconstruction.",
        },
        {
          title: "1944 and 1947 mixed up",
          body: "The conference was in July 1944. The two institutions started financial operations in 1947.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ctxgw-exchange-rates",
      name: "Fixed and floating exchange rates",
      intuition:
        "An exchange rate is the price of one country's money in another's. A government can hold that price still, or let buyers and sellers move it.",
      definition:
        "- **Exchange rates** link national currencies for international trade.\n" +
        "- The Bretton Woods system used **fixed** rates.\n" +
        "- From the 1960s the rising costs of US overseas involvements weakened the dollar. It could not keep its value in gold, so fixed rates **collapsed** and **floating** rates came in.\n" +
        "- **For 2 marks,** give two matching points, one for each side, such as who sets the rate and whether it moves.",
      table: {
        columns: ["Point", "Fixed", "Floating (flexible)"],
        rows: [
          {
            cells: ["Value", "Held fixed", "Changes with demand and supply of the currency"],
            noteAmber: "Board 2023 asked to differentiate the two.",
            pyqExampleId: "7cc16059-a98b-4a7a-8538-542815dde7cd",
          },
          { cells: ["Government", "Intervenes to stop movement", "Does not interfere, in principle"] },
          { cells: ["Period", "Bretton Woods system", "After that system collapsed"] },
        ],
      },
      practiceSet: [
        { prompt: "At what price was the dollar fixed to gold?", answer: "$35 an ounce" },
        { prompt: "What caused the collapse of fixed exchange rates?", answer: "The US dollar lost confidence and could not keep its value against gold" },
      ],
      pyqExampleId: "7cc16059-a98b-4a7a-8538-542815dde7cd",
      traps: [
        {
          title: "One-sided difference",
          body: "A difference needs both sides. Writing only that a fixed rate does not move loses marks.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ctxgw-g77-mncs",
      name: "G-77, MNCs and the start of globalisation",
      intuition:
        "Countries that had just become free found that the rules of the world economy were still made by others. Later, companies started moving factories to where wages were low.",
      definition:
        "- Most colonies in Asia and Africa became free over two decades after 1945 but were poor. The **IMF and World Bank** had been built for industrial countries.\n" +
        "- Developing countries formed the **Group of 77** to demand a **New International Economic Order (NIEO)**: control over natural resources, more development aid, fairer raw material prices and better access to rich markets.\n" +
        "- **MNCs** are large companies working in several countries at once. The first came in the **1920s**.\n" +
        "- From the late **1970s** MNCs moved production to **low-wage Asian countries** such as China. This raised world trade and capital flows, and India, China and Brazil changed rapidly.",
      formula: {
        label: "Why production moved to Asia",
        latex: "\\text{low wages} \\rightarrow \\text{MNCs shift factories} \\rightarrow \\text{more world trade and capital flows}",
      },
      authoredExample: {
        prompt: "What did the developing countries mean by a New International Economic Order? Give two demands and the reason behind them. (3 marks)",
        steps: [
          "Reason: most developing countries gained little from the fast growth that Western economies enjoyed in the 1950s and 1960s.",
          "Demand 1: real control over their own natural resources.",
          "Demand 2: fairer prices for raw materials and better access for their manufactured goods in developed markets.",
        ],
        answer: "A fairer system giving developing countries control of their resources and a better share of trade",
      },
      practiceSet: [
        { prompt: "Why did many MNCs set up factories in several countries during the 1950s and 1960s?", answer: "High import tariffs forced them to produce inside the countries where they sold" },
        { prompt: "Why did China attract MNCs from the late 1970s?", answer: "Its wages were relatively low" },
      ],
      pyqExampleId: "394e9d87-2554-41b3-a179-15028631fa65",
      traps: [
        {
          title: "G-77 called a club of rich nations",
          body: "It was a group of developing countries asking for a new economic order.",
        },
      ],
    },
  ],
};
