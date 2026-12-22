import type { SubtopicNote } from "@/app/notes/_types";

export const MT_SS_GW_POSTWAR_NOTE: SubtopicNote = {
  subtopicName: "Rebuilding a World Economy: The Post-war Era",
  title: "Rebuilding the World Economy after the Second World War",
  oneLineDefinition:
    "After the Second World War, the Bretton Woods conference of 1944 set up the IMF and the World Bank to keep the world economy stable, and the US holds an effective veto over their key decisions.",
  whyItMatters:
    "1 question: in 2026 the paper asked, as a two-mark OR choice, what is meant by veto power. The book uses the word for the control the US has over the IMF and the World Bank.",
  concepts: [
    {
      kind: "reference" as const,
      slug: "mtxgw-brettonwoods",
      name: "The Bretton Woods institutions and veto power",
      intuition:
        "A veto is a single \"no\" strong enough to stop a decision, even when most of the others say yes. Whoever holds it controls what an organisation can do.",
      definition:
        "- The **Second World War** was fought between the **Axis powers** (mainly Nazi Germany, Japan and Italy) and the **Allies** (Britain, France, the Soviet Union and the US). At least **60 million** people died.\n" +
        "- Two lessons came from the inter-war years. First, **mass production needs mass consumption**, which needs high, stable incomes and full employment, so governments must step in. Second, governments need the power to **control flows of goods, capital and labour**.\n" +
        "- In **July 1944** the United Nations Monetary and Financial Conference at **Bretton Woods** in New Hampshire, USA, agreed on the post-war system.\n" +
        "- It set up the **International Monetary Fund (IMF)**, to deal with the external surpluses and deficits of its members, and the **International Bank for Reconstruction and Development**, the **World Bank**, to finance post-war reconstruction. They are called the **Bretton Woods twins** and began work in **1947**.\n" +
        "- **Veto power** is the right of one member to reject a decision by itself. Decisions in the IMF and the World Bank are controlled by the Western industrial powers, and the **US has an effective right of veto** over their key decisions.\n" +
        "- The system used **fixed exchange rates**: currencies such as the Indian rupee were pegged to the dollar, and the dollar was tied to gold at 35 dollars an ounce.",
      table: {
        columns: ["Term", "Meaning in this chapter"],
        rows: [
          { cells: ["Veto power", "The right of one member to reject a decision by itself; the US holds it over key IMF and World Bank decisions"] },
          { cells: ["IMF", "Deals with the external surpluses and deficits of member nations"] },
          { cells: ["World Bank", "The International Bank for Reconstruction and Development, set up to finance post-war reconstruction"] },
          { cells: ["Bretton Woods twins", "Another name for the IMF and the World Bank"] },
          { cells: ["Fixed exchange rate", "Currencies pegged to the dollar, and the dollar tied to gold"] },
        ],
      },
      selfCheckExample: {
        prompt: "State the two lessons economists and politicians drew from the inter-war years.",
        steps: [
          "Lesson 1: Mass production cannot last without mass consumption. That needs high, stable incomes and steady full employment, which markets alone cannot give, so governments must step in.",
          "Lesson 2: Full employment is possible only if governments have the power to control the flows of goods, capital and labour.",
        ],
        answer: "Keep incomes and jobs stable through government action, and give governments control over flows of goods, capital and labour.",
      },
      practiceSet: [
        { prompt: "Where and when was the Bretton Woods conference held?", answer: "At Bretton Woods in New Hampshire, USA, in July 1944" },
        { prompt: "In which year did the IMF and the World Bank begin their financial operations?", answer: "1947" },
        { prompt: "To what was the US dollar tied under the Bretton Woods system?", answer: "To gold, at 35 dollars an ounce" },
      ],
      pyqExampleId: "e981272d-54fd-4f29-9a53-9f2007fee73e",
      traps: [
        {
          title: "IMF and World Bank roles swapped",
          body: "The World Bank was set up to finance post-war reconstruction. The IMF deals with the external surpluses and deficits of its members.",
        },
        {
          title: "Veto read as one vote",
          body: "A veto is not one vote among many. It is the power of one member to block a decision alone.",
        },
        {
          title: "A meaning with no example",
          body: "After the meaning, give the book's example for the second mark: the US has an effective veto over key decisions of the IMF and the World Bank.",
        },
      ],
    },
  ],
};
