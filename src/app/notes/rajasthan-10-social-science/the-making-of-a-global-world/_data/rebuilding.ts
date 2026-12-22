import type { SubtopicNote } from "@/app/notes/_types";

export const RT_SS_GW_REBUILDING_NOTE: SubtopicNote = {
  subtopicName: "Rebuilding a World Economy: The Post-war Era",
  title: "Rebuilding a World Economy: The Post-war Era",
  oneLineDefinition:
    "After six years of the Second World War, the Allies planned a new world economy at Bretton Woods in the USA in July 1944, and set up the IMF and the World Bank.",
  whyItMatters:
    "4 questions, all one mark. 2023 asked the other name of the International Bank for Reconstruction and Development (the World Bank) and, in an MCQ, the country of Bretton Woods; 2024 asked in an MCQ how many years the Second World War lasted; 2025 asked again where the Bretton Woods Conference was held. The answer to that last one, America, has been asked twice.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "rtxgw-second-war",
      name: "The Second World War and its cost",
      intuition:
        "The first war was fought mostly by soldiers at the front. In the second, bombs fell on cities, so ordinary people died in far greater numbers. Rebuilding after it was a long, hard job.",
      definition:
        "- The Second World War was fought for **six years**, on many fronts, on land, at sea and in the air.\n" +
        "- At least **60 million** people, about **3 per cent** of the world's population of 1939, are believed to have died because of it, directly or indirectly. Millions more were injured.\n" +
        "- Unlike earlier wars, **most deaths were away from the battlefields**: more civilians than soldiers died. Large parts of Europe and Asia were ruined, and many cities were destroyed by bombing from the air or by artillery.\n" +
        "- Two things shaped rebuilding after the war: the rise of the **US** as the leading economic, political and military power of the Western world, and the power of the **Soviet Union**, which had made huge sacrifices to defeat Nazi Germany.",
      table: {
        columns: ["Fact", "Second World War"],
        rows: [
          {
            cells: ["How long it lasted", "Six years"],
            noteAmber: "Board 2024 asked this as an MCQ: six years, not four (the First World War lasted more than four years).",
          },
          { cells: ["Where it was fought", "On many fronts, over land, on sea and in the air"] },
          { cells: ["Deaths", "At least 60 million, about 3 per cent of the 1939 world population"] },
          { cells: ["Who died most", "Civilians, more than soldiers"] },
          { cells: ["Powers that shaped the rebuilding", "The US and the Soviet Union"] },
        ],
      },
      practiceSet: [
        { prompt: "Roughly what share of the world's 1939 population died because of the Second World War?", answer: "About 3 per cent (at least 60 million people)" },
        { prompt: "Did more soldiers or more civilians die in the Second World War?", answer: "More civilians died than soldiers" },
        { prompt: "Name the two powers whose positions shaped post-war rebuilding.", answer: "The US and the Soviet Union" },
      ],
      pyqExampleId: "d9f52f08-edb1-4490-a4bc-f1e5a3e81211",
      traps: [
        {
          title: "The two wars' lengths swapped",
          body: "The First World War ran for a little over four years. The Second went on for six. An MCQ offers both lengths.",
        },
        {
          title: "Most deaths placed on the battlefield",
          body: "In this war most deaths happened away from the fighting, and civilians outnumbered soldiers among the dead.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxgw-conference",
      name: "The Bretton Woods Conference, 1944",
      intuition:
        "Before the war ended, leaders sat down to agree on rules so that the slump and chaos of the inter-war years would not return. They met at a hotel in a small American place called Bretton Woods, and the place gave its name to the whole plan.",
      definition:
        "- Economists and politicians took **two lessons** from the inter-war years. First, a society that produces in bulk must also consume in bulk (**mass consumption**); for that people need good, steady incomes, and so **steady full employment**. Markets alone cannot promise this, so governments must step in. Second, full employment needs governments to have power to **control flows of goods, capital and labour**.\n" +
        "- So the main aim of the post-war system was **economic stability and full employment** in the industrial world.\n" +
        "- Its framework was agreed at the **United Nations Monetary and Financial Conference** in **July 1944**, at **Bretton Woods in New Hampshire, USA**. The meeting place was the Mount Washington Hotel there.",
      table: {
        columns: ["About the conference", "Answer"],
        rows: [
          {
            cells: ["Its full name", "The United Nations Monetary and Financial Conference"],
            noteAmber: "Board 2023 asked in an MCQ which country Bretton Woods is in, and 2025 asked it again as a one-line answer: the USA (America).",
            pyqExampleId: "d3f0b2a8-4721-4f73-a896-231d4f761e0b",
          },
          { cells: ["When", "July 1944"] },
          { cells: ["Where", "Bretton Woods, New Hampshire, in the USA"] },
          { cells: ["Its main aim", "Economic stability and full employment in the industrial world"] },
          { cells: ["What it set up", "The IMF and the World Bank"] },
        ],
      },
      practiceSet: [
        { prompt: "In which month and year was the Bretton Woods Conference held?", answer: "July 1944" },
        { prompt: "Why did post-war planners think governments must step in to the economy?", answer: "Markets alone could not guarantee full employment, so governments had to reduce swings in prices, output and jobs" },
        { prompt: "In which hotel was the Bretton Woods Conference held?", answer: "The Mount Washington Hotel" },
      ],
      pyqExampleId: "1add1370-f9f7-449f-8542-290d12124c05",
      traps: [
        {
          title: "Bretton Woods placed in England",
          body: "Bretton Woods is in New Hampshire, in the United States. England is the tempting wrong option in the MCQ; the answer is America.",
        },
        {
          title: "Conference dated after the war",
          body: "The conference met in July 1944, while the Second World War was still going on.",
        },
      ],
    },
    {
      kind: "reference" as const,
      slug: "rtxgw-twins",
      name: "The IMF and the World Bank",
      intuition:
        "Think of two doctors for the world economy. One looks after a country whose money coming in and going out does not balance. The other lends money to rebuild what the war broke. Because they were born at the same conference, they are called twins.",
      definition:
        "- The **International Monetary Fund (IMF)** was set up to deal with the **external surpluses and deficits** of member nations.\n" +
        "- The **International Bank for Reconstruction and Development (IBRD)**, popularly called the **World Bank**, was set up to finance **post-war reconstruction**.\n" +
        "- Together they are called the **Bretton Woods institutions**, or the **Bretton Woods twins**. The post-war system is called the **Bretton Woods system**.\n" +
        "- Both began financial operations in **1947**. The **Western industrial powers** control how they decide, and on key decisions the **US** can in effect block the rest (a **right of veto**).\n" +
        "- The system rested on **fixed exchange rates**. Each currency, the Indian rupee for one, was fixed against the **dollar**, and one ounce of **gold** was fixed at **$35**.",
      table: {
        columns: ["Institution", "Its job"],
        rows: [
          { cells: ["IMF", "Deal with the external surpluses and deficits of member nations"] },
          {
            cells: ["IBRD (the World Bank)", "Finance the rebuilding of countries after the war"],
            noteAmber: "Board 2023 asked the other name of the IBRD: the World Bank.",
          },
          { cells: ["Both together", "The Bretton Woods institutions, or Bretton Woods twins"] },
        ],
      },
      practiceSet: [
        { prompt: "In which year did the IMF and the World Bank start financial operations?", answer: "1947" },
        { prompt: "Which country has an effective right of veto over key IMF and World Bank decisions?", answer: "The US" },
        { prompt: "At what price was the dollar anchored to gold in the Bretton Woods system?", answer: "$35 per ounce of gold" },
      ],
      pyqExampleId: "949f09ac-af72-4106-aa15-6cea4c3e4947",
      traps: [
        {
          title: "IMF and World Bank roles swapped",
          body: "The World Bank (IBRD) was for post-war rebuilding. The IMF dealt with members' external surpluses and deficits.",
        },
        {
          title: "Exchange rates called floating",
          body: "Bretton Woods used fixed exchange rates: currencies pegged to the dollar, and the dollar tied to gold.",
        },
      ],
    },
  ],
};
