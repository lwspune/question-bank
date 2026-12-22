import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GL_FACTORS_NOTE: SubtopicNote = {
  subtopicName: "Factors that Have Enabled Globalisation",
  title: "Factors that Have Enabled Globalisation",
  oneLineDefinition:
    "Better technology, the removal of government barriers to trade and investment, and pressure from bodies like the WTO made globalisation possible; India opened up with the reforms of 1991.",
  whyItMatters:
    "4 questions, all MCQs. The 2024 paper asked the year the LPG policy was adopted; 2025 asked what the economic reforms included and the name for removing government controls; 2026 asked how India's economy stood in the late 1980s.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxgl-road-to-reform",
      name: "Why India changed its policy in 1991",
      intuition:
        "A family that spends more than it earns for years soon runs short of cash. By the end of the 1980s India was in that spot: buying more from abroad than it sold, prices climbing, and very little foreign money left in the bank to pay for imports.",
      definition:
        "- **Before 1991:** after Independence the government put **barriers on foreign trade and foreign investment**. New industries of the 1950s and 1960s needed protection from foreign competition, so only essential goods such as machinery, fertilisers and petroleum were imported.\n" +
        "- **The crisis of the late 1980s:** **imports kept increasing**, **inflation (prices) rose fast** and **foreign exchange reserves became too small** to pay for imports.\n" +
        "- **The answer:** in **1991** the government brought in the **New Economic Policy**. P. V. Narasimha Rao was the Prime Minister and Dr Manmohan Singh the Finance Minister.\n" +
        "- The government felt Indian producers should now **compete with producers around the world**, because competition would push them to improve quality. Powerful international organisations supported this step.",
      table: {
        columns: ["Problem in the late 1980s", "What it meant"],
        rows: [
          { cells: ["Rising imports", "India was spending more abroad than it earned"] },
          { cells: ["Rapidly rising inflation", "Prices of goods went up quickly"] },
          {
            cells: ["Low foreign exchange reserves", "Too little foreign money to pay for imports"],
            noteAmber: "Board 2026 asked India's economic condition in the late 1980s: all three, so all of these.",
          },
        ],
      },
      selfCheckExample: {
        prompt: "Why had India put barriers on foreign trade after Independence?",
        steps: [
          "Indian industries were just coming up and were weak.",
          "Cheap imports would have stopped them from growing.",
          "So the government allowed only essential imports and protected home producers.",
        ],
        answer: "To protect new Indian industries from foreign competition.",
      },
      practiceSet: [
        { prompt: "Who was the Finance Minister when the New Economic Policy began?", answer: "Dr Manmohan Singh" },
        { prompt: "Name two essential items India imported in the years of protection.", answer: "Any two of machinery, fertilisers and petroleum" },
        { prompt: "Why did the government want Indian producers to face foreign competition?", answer: "Competition would make them improve the quality of their goods" },
      ],
      pyqExampleId: "59f4cc07-bfd1-47e3-afe4-6a922e1da58d",
      traps: [
        {
          title: "Picking one cause of the crisis",
          body: "Rising imports, fast inflation and low foreign exchange reserves all came together. When the last option is \"all of these\", the crisis question wants it.",
        },
        {
          title: "Thinking protection was always wrong",
          body: "The barriers after Independence had a purpose: they let young industries grow. The book adds that developed countries also protected their producers in their early years.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxgl-lpg-and-technology",
      name: "LPG and the three factors",
      intuition:
        "Globalisation needed a road, a gate and a push. Technology built the road (fast transport and the Internet), liberalisation opened the gate (fewer government barriers), and the WTO gave the push.",
      definition:
        "- **Liberalisation:** removing barriers or restrictions set by the government on trade and business. Businesses can then decide freely what to import or export.\n" +
        "- **Privatisation:** handing over the ownership or running of government-owned (public sector) units to private companies.\n" +
        "- **Globalisation:** linking the Indian economy with the world economy.\n" +
        "- These three together are called **LPG**, the three parts of India's economic reforms of 1991.\n" +
        "- **The three factors that enabled globalisation:**\n" +
        "- **Technology:** containers cut the cost of moving goods by ship, rail, air and truck; telephones, mobile phones, fax, computers and the Internet let a company give orders and share designs across the world in seconds.\n" +
        "- **Liberalisation of trade and investment policies:** governments removed barriers on imports and on foreign investment.\n" +
        "- **Pressure from international organisations** such as the WTO, which want trade between countries to be free.",
      table: {
        columns: ["Term", "Meaning", "Watch for"],
        rows: [
          {
            cells: ["Liberalisation", "Removing government controls and restrictions", "Not the same as selling government units"],
            noteAmber: "Board 2025 asked the name for removing unnecessary government controls on economic activity: liberalisation.",
          },
          { cells: ["Privatisation", "Public sector units passed to private hands", "Selling the government's shares is called disinvestment"] },
          { cells: ["Globalisation", "Linking the economy with the world", "The aim, made possible by the other two"] },
          { cells: ["LPG", "All three together", "\"All of these\" when asked what the reforms included"] },
        ],
      },
      selfCheckExample: {
        prompt: "How has technology helped globalisation? Give two points.",
        steps: [
          "Transport: containers and cheaper air travel move goods faster and at lower cost over long distances.",
          "Information technology: telephones, computers and the Internet let offices in different countries share information and work together instantly.",
        ],
        answer: "Faster, cheaper transport and instant communication through IT.",
      },
      practiceSet: [
        { prompt: "What is privatisation?", answer: "Handing over government-owned units to private companies to own or run" },
        { prompt: "Name the three factors that enabled globalisation.", answer: "Improvement in technology, liberalisation of trade and investment policies, and pressure from international organisations such as the WTO" },
        { prompt: "How did containers help foreign trade?", answer: "They cut port handling costs and made goods reach markets faster" },
      ],
      pyqExampleId: "d5d974e8-928d-4da4-810f-3f37135e97ab",
      traps: [
        {
          title: "Liberalisation mixed up with privatisation",
          body: "Removing government controls is liberalisation. Passing government units to private owners is privatisation. The MCQ puts both side by side.",
        },
        {
          title: "Disinvestment as a reform name",
          body: "Disinvestment, the sale of government shares in public sector units, is one way of privatisation. It is not the name for removing controls.",
        },
        {
          title: "Leaving technology out of the factors",
          body: "A factors answer that names only liberalisation loses marks. Technology, especially IT, is the first factor the book names.",
        },
      ],
    },
  ],
};
