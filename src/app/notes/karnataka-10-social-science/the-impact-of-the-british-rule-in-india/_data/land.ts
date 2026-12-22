import type { SubtopicNote } from "@/app/notes/_types";

export const KT_SS_IB_LAND_NOTE: SubtopicNote = {
  subtopicName: "Land Tax Policies",
  title: "Land Revenue Systems: Zamindari, Ryotwari and Mahalwari",
  oneLineDefinition:
    "The British collected land revenue through three systems: the Permanent Zamindari system, the Ryotwari system and the Mahalwari system, and all three left the farmer poorer.",
  whyItMatters:
    "2 questions: a 2026 MCQ on the Governor General who brought in the Permanent Zamindari system, and a 3-mark answer in 2025 on how British land tax exploited Indian farmers.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "ktxib-revenue-systems",
      name: "The three land revenue systems",
      intuition:
        "Land tax was the Company's biggest source of income. The three systems differ in one question: who pays the tax to the government? A zamindar, each farmer, or the whole village together.",
      definition:
        "- **Permanent Zamindari system:** brought in by **Lord Cornwallis in 1793** in Bengal, Bihar and Orissa. The zamindar became the owner of the land and paid a **fixed amount** to the Company for ever. The farmers became his tenants.\n" +
        "- **Ryotwari system:** first tried by **Alexander Reed** and extended by **Thomas Munro** in the Madras region. Each farmer (ryot) paid tax **directly** to the government.\n" +
        "- **Mahalwari system:** used in north India; **R. M. Bird** is linked with it. The whole village (mahal) was **jointly responsible** for the tax.",
      table: {
        columns: ["System", "Linked with", "Who paid the tax"],
        rows: [
          { cells: ["Permanent Zamindari", "Lord Cornwallis", "The zamindar, a fixed sum for ever"] },
          { cells: ["Ryotwari", "Alexander Reed and Thomas Munro", "Each farmer, directly to the government"] },
          { cells: ["Mahalwari", "R. M. Bird", "The village as a whole"] },
        ],
      },
      practiceSet: [
        { prompt: "In which system did each farmer pay land tax directly to the government?", answer: "The Ryotwari system" },
        { prompt: "In which system was the whole village jointly responsible for land tax?", answer: "The Mahalwari system" },
        { prompt: "In which provinces was the Permanent Zamindari system brought in?", answer: "Bengal, Bihar and Orissa" },
        { prompt: "Name the two officers linked with the Ryotwari system.", answer: "Alexander Reed and Thomas Munro" },
      ],
      pyqExampleId: "6abb372a-0516-4a30-94d7-80d7ac68ec03",
      traps: [
        {
          title: "Linking Thomas Munro with the zamindars",
          body: "Munro and Alexander Reed are names of the Ryotwari system. The Permanent Zamindari system belongs to Lord Cornwallis.",
        },
        {
          title: "Thinking the zamindar's tax could be raised",
          body: "Under the Permanent Zamindari system the amount the zamindar paid to the Company was fixed for ever. It was the farmer's rent that the zamindar kept raising.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "ktxib-farmer-exploitation",
      name: "How the land tax ruined farmers",
      intuition:
        "Whatever the system, the tax was set high and had to be paid in cash on a fixed date. A bad harvest did not lower it. So the farmer borrowed, and the debt slowly took his land.",
      definition:
        "Write one point for each system, then the result:\n" +
        "- **Zamindari:** the zamindars took very high rent from the farmers and **evicted** those who could not pay.\n" +
        "- **Ryotwari:** the tax was very high and had to be paid **in cash and on time**, even in a year of drought or crop failure.\n" +
        "- **Mahalwari:** the village was jointly responsible, so the burden still fell on the farmers.\n" +
        "- **Result:** farmers borrowed from **moneylenders** at high interest, fell into **debt**, and many lost their land and became **landless labourers**.",
      formula: {
        label: "The chain of loss",
        latex: "\\text{High tax in cash} \\rightarrow \\text{Loan from moneylender} \\rightarrow \\text{Debt} \\rightarrow \\text{Land lost}",
      },
      authoredExample: {
        prompt: "A ryot's crop fails because the rains do not come. Explain what happens to him under the British Ryotwari system.",
        steps: [
          "His tax is fixed by the government and does not fall when the crop fails.",
          "He must still pay it in cash on the due date.",
          "With no harvest to sell, he borrows from a moneylender at a high rate of interest.",
          "If the debt grows and he cannot repay, he loses his land and becomes a labourer.",
        ],
        answer: "He falls into debt to pay the tax and may lose his land",
      },
      selfCheckExample: {
        prompt: "Why did many farmers under the Permanent Zamindari system lose their fields?",
        steps: [
          "The zamindar owned the land and kept raising the rent.",
          "A farmer who could not pay the rent was evicted.",
        ],
        answer: "They were evicted by the zamindar when they could not pay the high rent",
      },
      practiceSet: [
        { prompt: "From whom did poor farmers borrow money to pay their land tax?", answer: "From moneylenders, at high interest" },
        { prompt: "What became of many farmers who lost their land to debt?", answer: "They became landless labourers" },
        { prompt: "Why was a fixed cash tax hard on farmers in a bad year?", answer: "It did not fall when the crop failed, yet it had to be paid on time" },
      ],
      pyqExampleId: "2d5df1d4-568e-4164-b6b5-5b8898ce7653",
      traps: [
        {
          title: "Describing the systems instead of the harm",
          body: "The question asks how farmers were exploited. Each point must say what the farmer suffered: high tax, eviction, debt, loss of land.",
        },
        {
          title: "Forgetting the moneylender",
          body: "The debt to moneylenders is the link between high tax and lost land. Leaving it out breaks the answer's reasoning.",
        },
      ],
    },
  ],
};
