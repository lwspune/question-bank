import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_WO_AGENCIES_NOTE: SubtopicNote = {
  subtopicName: "UN Agencies",
  title: "UN Agencies: IMF, UNESCO, ILO and Others",
  oneLineDefinition:
    "The specialised agencies of the UN each work in one field: the IMF on money and trade, UNESCO on education, science and culture, the ILO on workers' rights, WHO on health.",
  whyItMatters:
    "3 questions, all written: the role of the IMF (3 marks, 2023), the functions of UNESCO (2 marks, 2025) and the formation of the ILO (2 marks, 2026). Learn each agency's year, headquarters and work.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "ktxwo-imf",
      name: "The International Monetary Fund",
      intuition:
        "Countries buy and sell from one another, and sometimes a country runs short of foreign money to pay for its imports. The IMF is the world's emergency fund for such moments, and it tries to keep the money side of world trade steady.",
      definition:
        "- The **International Monetary Fund (IMF)** was set up in **1945** and began work in **1947**. Its headquarters is in **Washington**.\n" +
        "Its role, as points:\n" +
        "- It tries to solve **international economic problems**.\n" +
        "- It promotes **world trade and economic stability**.\n" +
        "- It helps member countries keep a **sound balance of payments**.\n" +
        "- It acts as the **central bank of the central banks** of member countries.\n" +
        "- It tries to bring the economic relations of **rich and poor nations** into harmony.",
      formula: {
        label: "What the IMF does",
        latex: "\\text{Short of foreign money} \\rightarrow \\text{IMF help} \\rightarrow \\text{Sound balance of payments and stable trade}",
      },
      authoredExample: {
        prompt: "Why is the IMF called the central bank of central banks?",
        steps: [
          "A central bank, like the Reserve Bank of India, lends to the banks of its own country.",
          "The IMF lends to member countries and their central banks when they face payment problems.",
          "So it stands above the central banks in the way a central bank stands above ordinary banks.",
        ],
        answer: "Because it helps and lends to the central banks of member countries, as a central bank does for ordinary banks",
      },
      selfCheckExample: {
        prompt: "Where is the headquarters of the International Monetary Fund?",
        steps: [
          "The IMF and the World Bank were planned together after the Second World War.",
          "Both have their headquarters in the capital of the USA.",
        ],
        answer: "Washington",
      },
      practiceSet: [
        { prompt: "Which UN agency helps member countries keep a sound balance of payments?", answer: "The International Monetary Fund" },
        { prompt: "Give the full form of IMF.", answer: "International Monetary Fund" },
        { prompt: "Name one aim of the IMF.", answer: "To promote world trade and economic stability" },
      ],
      pyqExampleId: "711de051-7bf0-4b88-bba1-7afe2c5c6b6b",
      traps: [
        {
          title: "Confusing the IMF with the World Bank",
          body: "The IMF deals with balance of payments and money stability. The World Bank (IBRD) gives loans for development projects.",
        },
        {
          title: "Placing the IMF in New York",
          body: "The UN headquarters is in New York; the IMF's headquarters is in Washington.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "ktxwo-agency-table",
      name: "UNESCO, ILO and other agencies at a glance",
      intuition:
        "For each agency the paper asks the same three things: when, where and what for. Keep them in one table and learn it row by row.",
      definition:
        "- **UNESCO** (United Nations Educational, Scientific and Cultural Organization): headquarters **Paris**. It promotes **education, science and culture** and spreads literacy, encourages the free exchange of ideas, protects **world heritage sites** such as **Hampi and Pattadakal** in Karnataka, and works for peace, since \"wars begin in the minds of men\".\n" +
        "- **ILO** (International Labour Organization): set up in **1919** under the **Treaty of Versailles**, it became a specialised agency of the UN in **1946**. Headquarters **Geneva**.\n" +
        "- The ILO is **tripartite**: representatives of **governments, employers and workers** sit together and frame standards to improve working conditions and protect workers' rights.\n" +
        "- **WHO** (World Health Organisation): headquarters **Geneva**; works for world health.\n" +
        "- **UNICEF**: works for the welfare of **children**.",
      table: {
        columns: ["Agency", "Headquarters", "Main work"],
        rows: [
          { cells: ["UNESCO", "Paris", "Education, science, culture; protects world heritage"], noteAmber: "Board 2025 asked the functions of UNESCO." },
          { cells: ["ILO", "Geneva", "Working conditions and rights of workers"] },
          { cells: ["WHO", "Geneva", "World health, fighting disease"] },
          { cells: ["IMF", "Washington", "Balance of payments and world trade"] },
        ],
      },
      practiceSet: [
        { prompt: "Where is the headquarters of UNESCO?", answer: "Paris" },
        { prompt: "Name two world heritage sites in Karnataka.", answer: "Hampi and Pattadakal" },
        { prompt: "Which three groups are represented in the ILO?", answer: "Governments, employers and workers" },
        { prompt: "Under which treaty was the ILO set up?", answer: "The Treaty of Versailles" },
      ],
      pyqExampleId: "b9673105-f5f3-4645-be89-e4ef66aa21bc",
      traps: [
        {
          title: "Thinking the ILO began with the UN",
          body: "The ILO is older than the UN. It was set up after the First World War and joined the UN later as a specialised agency.",
        },
        {
          title: "Leaving out tripartite",
          body: "The formation of the ILO is not complete without its tripartite structure: governments, employers and workers together.",
        },
        {
          title: "Calling UNESCO only an education body",
          body: "UNESCO covers education, science AND culture, including the protection of heritage sites. Name all three fields.",
        },
      ],
    },
  ],
};
