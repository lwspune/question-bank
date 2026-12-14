import type { SubtopicNote } from "@/app/notes/_types";

export const MPSCG_AT_RATIO_NOTE: SubtopicNote = {
  subtopicName: "Ratio, Partnership and Mixtures",
  title: "Ratio, Partnership and Mixtures",
  oneLineDefinition:
    "Split a total in a given ratio with one multiplier, share a profit by money times months, and mix two blends in equal parts.",
  whyItMatters:
    "Eleven questions in the bank: eight are plain ratio work, and three share a profit or mix two alloys.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "mpscgatra-ratio",
      name: "One multiplier for every part",
      intuition:
        "A ratio (गुणोत्तर) 3 : 5 means the two amounts are 3k and 5k for some k. Find k from the one fact the question gives and every amount follows.",
      definition:
        "1. Write each quantity as its ratio number times k.\n" +
        "2. Put the given fact into one equation in k: the sum, the difference, the product, or a new ratio after adding.\n" +
        "3. Solve for k, then multiply back.\n" +
        "- **Coins:** the ratio counts coins, not money. Multiply each count by its value before adding.\n" +
        "- **Income and spending:** saving = income − spending, so with income : spending = a : b, saving is (a − b)k.\n" +
        "- **'A is twice B and C is one-third of A':** take the smallest as 1 part and build the rest from it.",
      authoredExample: {
        prompt: "Two numbers are in the ratio 2 : 3. If 6 is added to each, the ratio becomes 3 : 4. Find the numbers.",
        steps: [
          "The numbers are 2k and 3k.",
          "(2k + 6) ÷ (3k + 6) = 3 ÷ 4, so 8k + 24 = 9k + 18.",
          "k = 6, so the numbers are 12 and 18.",
        ],
        answer: "12 and 18",
      },
      selfCheckExample: {
        prompt: "A purse has ₹ 2 and ₹ 5 coins in the ratio 3 : 2, worth ₹ 160 in all. How many ₹ 5 coins are there?",
        steps: ["Value: 3k × 2 + 2k × 5 = 16k.", "16k = 160, so k = 10.", "₹ 5 coins = 2k = 20."],
        answer: "20",
      },
      practiceSet: [
        { prompt: "A clerk's income and spending are in the ratio 7 : 5. He saves ₹ 4,000 a month. What is his income?", answer: "₹ 14,000", method: "2k = 4,000." },
        { prompt: "Two numbers in the ratio 2 : 5 have a product of 160. Find their sum.", answer: "28", method: "10k² = 160, k = 4, numbers 8 and 20." },
      ],
      pyqExampleId: "54cd82cd-04de-4710-8a08-66b3c4a4db8e",
      traps: [
        {
          title: "Counting coins as money",
          body: "In a coin ratio such as 3 : 4 : 5, the numbers count coins. Adding the ratio numbers as if they were rupees gives a wrong k.",
        },
        {
          title: "Answering with k",
          body: "k is only the multiplier. The question wants one of the amounts, or their sum or difference, so multiply back before choosing.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "mpscgatra-partner",
      name: "Sharing a profit, and mixing two blends",
      intuition:
        "A partner's share grows with both the money put in and how long it stays in. Two alloys mixed in equal amounts carry the share of each metal they hold.",
      definition:
        "1. **Partnership:** share ratio = (money × months) for each partner. A partner who joins after 4 months has his money in for 8 months of the year.\n" +
        "2. **Pay for work:** when people are paid for one job, the pay is split in the ratio of the work each does.\n" +
        "3. **Equal parts of two alloys:** write each metal as a fraction of its alloy, then add. In 2 : 3 the first metal is 2/5 of the alloy.\n" +
        "- Make the denominators equal before adding fractions from the two alloys.",
      authoredExample: {
        prompt: "Alloy P has gold and silver in the ratio 1 : 2, alloy Q in the ratio 3 : 2. Equal weights of P and Q are melted together. Find the new ratio of gold to silver.",
        steps: [
          "Gold in P is 1/3, in Q 3/5. Silver in P is 2/3, in Q 2/5.",
          "Gold: 1/3 + 3/5 = 5/15 + 9/15 = 14/15. Silver: 2/3 + 2/5 = 10/15 + 6/15 = 16/15.",
          "Ratio 14 : 16 = 7 : 8.",
        ],
        answer: "7 : 8",
      },
      selfCheckExample: {
        prompt: "Meera puts ₹ 20,000 into a shop for a whole year. Kiran joins after 3 months with ₹ 40,000. Their profit is ₹ 10,000. What is Kiran's share?",
        steps: ["Meera: 20,000 × 12 = 2,40,000. Kiran: 40,000 × 9 = 3,60,000.", "Ratio 2 : 3.", "Kiran gets 3/5 of 10,000 = ₹ 6,000."],
        answer: "₹ 6,000",
      },
      practiceSet: [
        { prompt: "A works twice as fast as B, and B twice as fast as C. They are paid ₹ 1,400 for a job done together. What does C get?", answer: "₹ 200", method: "Work ratio 4 : 2 : 1." },
      ],
      pyqExampleId: "bbae0496-76a8-441f-8cc8-fe7266ad403a",
      traps: [
        {
          title: "Ignoring the months",
          body: "A partner with more money but fewer months may still get less. Multiply each sum by its months before comparing.",
        },
        {
          title: "Adding the ratio numbers of two alloys",
          body: "2 : 1 and 3 : 4 do not mix to 5 : 5. Their totals differ (3 and 7), so turn each into fractions of its own alloy first.",
        },
      ],
    },
  ],
};
