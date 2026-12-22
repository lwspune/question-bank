import type { SubtopicNote } from "@/app/notes/_types";

export const BT_SS_GW_POSTWAR_NOTE: SubtopicNote = {
  subtopicName: "Rebuilding a World Economy: The Post-war Era",
  title: "Rebuilding a World Economy: The Post-war Era",
  oneLineDefinition:
    "After the Second World War the world economy was rebuilt through the Bretton Woods institutions, and neighbouring countries joined hands in regional groups such as the European community and SAARC.",
  whyItMatters:
    "2 questions, both MCQs in the 2026 paper: who first suggested a European economic union, and where the headquarters of SAARC is.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "btxgw-bretton-woods-europe",
      name: "Bretton Woods and a united Europe",
      intuition:
        "After a big fire, neighbours first set up a common fund to rebuild houses, then agree to share their wells and roads so that they never fight over them again. Post-war Europe did both.",
      definition:
        "- **Aim after the war:** keep economic stability and full employment in the industrial world.\n" +
        "- **Bretton Woods conference (July 1944, New Hampshire, USA):** it set up the **International Monetary Fund (IMF)**, to deal with the external surpluses and deficits of member nations, and the **World Bank** (International Bank for Reconstruction and Development), to pay for post-war rebuilding. Both began work in **1947**. They are called the **Bretton Woods twins**.\n" +
        "- **Europe comes together:** in **1950 Robert Schuman, the Foreign Minister of France**, proposed that France and West Germany pool their coal and steel production. This plan, the Schuman Declaration, was the first step towards the **European Economic Community** and today's **European Union**.\n" +
        "- **The poorer countries:** most developing countries did not share in the fast growth of the 1950s and 1960s, so they formed the **Group of 77 (G-77)** to demand a **New International Economic Order (NIEO)**.",
      table: {
        columns: ["Body or plan", "Key fact"],
        rows: [
          { cells: ["IMF", "Deals with surpluses and deficits of member nations"] },
          { cells: ["World Bank", "Money for post-war reconstruction"] },
          {
            cells: ["European community", "First suggested by Robert Schuman, Foreign Minister of France"],
            noteAmber: "Board 2026 asked who first suggested a European economic union: the Foreign Minister of France.",
          },
          { cells: ["G-77", "Developing countries demanding the NIEO"] },
        ],
      },
      selfCheckExample: {
        prompt: "What were the Bretton Woods twins and what did each do?",
        steps: [
          "The two bodies set up at the Bretton Woods conference were the IMF and the World Bank.",
          "The IMF dealt with the external surpluses and deficits of member countries.",
          "The World Bank gave money for rebuilding after the war.",
        ],
        answer: "The IMF (balance of payments problems) and the World Bank (post-war reconstruction).",
      },
      practiceSet: [
        { prompt: "Which two institutions did the Bretton Woods conference set up?", answer: "The International Monetary Fund and the World Bank" },
        { prompt: "What did the G-77 countries demand?", answer: "A New International Economic Order (NIEO)" },
        { prompt: "Which two products did Schuman's plan pool between France and West Germany?", answer: "Coal and steel" },
      ],
      pyqExampleId: "f527f5c1-3ec3-4e5e-870a-4d4344ee372a",
      traps: [
        {
          title: "Picking Britain for the European plan",
          body: "The idea came from France, from its Foreign Minister Robert Schuman, not from a British Prime Minister. Britain joined the community much later.",
        },
        {
          title: "IMF and World Bank swapped",
          body: "The World Bank paid for rebuilding. The IMF looked after the money balances (surpluses and deficits) of its members.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "btxgw-saarc",
      name: "SAARC: South Asia's regional group",
      intuition:
        "Eight neighbouring houses on one street form a residents' group to solve shared problems together. SAARC is that group for the countries of South Asia, and its office sits in Kathmandu.",
      definition:
        "- **SAARC** stands for the **South Asian Association for Regional Cooperation**.\n" +
        "- It was formed on **8 December 1985** at **Dhaka** (Bangladesh) to promote cooperation among the countries of South Asia.\n" +
        "- **Members (eight):** India, Pakistan, Bangladesh, Nepal, Bhutan, Sri Lanka, Maldives and Afghanistan (Afghanistan joined in 2007).\n" +
        "- Its **secretariat (headquarters) is in Kathmandu, Nepal**.",
      table: {
        columns: ["Point", "Fact"],
        rows: [
          { cells: ["Full name", "South Asian Association for Regional Cooperation"] },
          { cells: ["Formed", "8 December 1985, at Dhaka"] },
          {
            cells: ["Headquarters", "Kathmandu, Nepal"],
            noteAmber: "Board 2026 asked where SAARC's headquarters is: Nepal.",
          },
          { cells: ["Members", "Eight South Asian countries"] },
        ],
      },
      practiceSet: [
        { prompt: "What is the full form of SAARC?", answer: "South Asian Association for Regional Cooperation" },
        { prompt: "In which city was SAARC formed?", answer: "Dhaka" },
        { prompt: "Which country was the last to join SAARC?", answer: "Afghanistan" },
      ],
      pyqExampleId: "318423d8-148a-4b35-90b3-8278d09b4d22",
      traps: [
        {
          title: "Founding city taken as headquarters",
          body: "SAARC was formed at Dhaka, but its secretariat is in Kathmandu, Nepal.",
        },
        {
          title: "Picking India because it is the biggest member",
          body: "India is the largest member, but the headquarters is not in India. It is in Nepal.",
        },
      ],
    },
  ],
};
