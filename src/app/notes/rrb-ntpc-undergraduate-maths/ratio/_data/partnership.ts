import type { SubtopicNote } from "@/app/notes/_types";

export const RRU_RA_PARTNERSHIP_NOTE: SubtopicNote = {
  subtopicName: "Partnership",
  title: "Partnership",
  oneLineDefinition:
    "Partners share a profit in the ratio of what each put in: their capitals when the money stays in for the same time, and capital times months when the times differ.",
  whyItMatters:
    "Fourteen questions in the bank, 8 EASY and 6 MODERATE. Eight share a profit in the ratio of the capitals alone; six need capital times months, with partners who join late, stay for different spells or take money out part of the way through the year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "rrurapa-capital",
      name: "Profit in the ratio of capital",
      intuition:
        "If everyone's money works for the same length of time, the only difference between partners is how much each put in. The profit is cut in the same ratio as the capitals.",
      definition:
        "- **Same time for all:** profit is shared in the ratio of the capitals.\n" +
        "- **Reduce the capitals first:** ₹45,000, ₹75,000 and ₹30,000 become 3 : 5 : 2 after dividing by 15,000.\n" +
        "- **Then it is a sharing question:** one part = profit ÷ total parts. A known share gives one part; a gap between two shares is the gap in their terms times one part.\n" +
        "- **Fast route:** a partner's share is \\(\\frac{\\text{their term}}{\\text{sum of terms}}\\) of the profit.",
      formula: {
        label: "Share of profit, same time",
        latex: "\\text{share of A} = \\frac{C_A}{C_A + C_B + C_C} \\times \\text{profit}",
        symbols: [{ symbol: "\\(C_A\\)", meaning: "capital put in by partner A" }],
      },
      authoredExample: {
        prompt: "P, Q and R invest ₹45,000, ₹75,000 and ₹30,000 for one year, and the profit is ₹40,000. Find Q's share.",
        steps: [
          "Capitals in the ratio 3 : 5 : 2, a total of 10 parts.",
          "One part \\(= 40000 \\div 10 = 4000\\), so Q gets \\(5 \\times 4000 = 20000\\).",
          "Check: \\(12000 + 20000 + 8000 = 40000\\).",
        ],
        answer: "₹20,000",
      },
      selfCheckExample: {
        prompt: "M and N invest ₹16,000 and ₹24,000 for the same time. N's share of the profit is ₹5,400. Find M's share.",
        steps: ["The ratio is 2 : 3, so 3 parts \\(= 5400\\) and one part \\(= 1800\\).", "M gets \\(2 \\times 1800 = 3600\\)."],
        answer: "₹3,600",
      },
      practiceSet: [
        { prompt: "A and B invest in the ratio 4 : 9 for the same time, and the profit is ₹26,000. Find A's share.", answer: "₹8,000" },
        { prompt: "X, Y and Z invest ₹2,500, ₹3,500 and ₹4,000 for one year, and the profit is ₹15,000. By how much does Z's share exceed X's?", answer: "₹2,250 (ratio 5 : 7 : 8, one part ₹750)" },
        { prompt: "Two partners invest ₹9,000 and ₹6,000 for the same time, and the profit is ₹7,500. Find the larger share.", answer: "₹4,500" },
      ],
      pyqExampleId: "4237a4bc-0df2-4593-8159-3baa31094d06",
      traps: [
        {
          title: "Sharing the profit equally",
          body:
            "Partners share equally only when their capitals and times are equal. Otherwise the profit follows the ratio of what each put in.",
        },
        {
          title: "Giving the other partner's share",
          body:
            "Once one part is known, both shares are a multiplication away, and both are printed as options. Read again whose share, or which difference, is asked.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "rrurapa-months",
      name: "Capital times time",
      intuition:
        "₹10,000 working for 6 months earns as much as ₹5,000 working for 12 months. So when the times differ, compare capital multiplied by the months it stayed in.",
      definition:
        "- **Different times:** profit is shared in the ratio of capital × months for each partner.\n" +
        "- **Joining late:** a partner who joins after m months of a 12-month year has money in for \\(12 - m\\) months.\n" +
        "- **Money taken out or added part way:** add the capital-months of each stretch. ₹30,000 for 6 months and then ₹20,000 for 6 months is \\(180000 + 120000 = 300000\\).\n" +
        "- **Fast route:** cancel common factors before multiplying: ₹40,000 for 12 months against ₹60,000 for 6 months is \\(4 \\times 12 : 6 \\times 6 = 48 : 36 = 4 : 3\\).\n" +
        "- **An unknown time or capital:** the capital-months ratio equals the profit ratio; solve for the missing value.",
      formula: {
        label: "Share of profit, different times",
        latex: "\\text{A's share} : \\text{B's share} = C_A t_A : C_B t_B",
        symbols: [
          { symbol: "\\(C\\)", meaning: "capital invested" },
          { symbol: "\\(t\\)", meaning: "months the capital stayed in" },
        ],
      },
      authoredExample: {
        prompt: "A invests ₹40,000 for 12 months, B ₹60,000 for 6 months and C ₹50,000 for 8 months. The year's profit is ₹93,000. Find C's share.",
        steps: [
          "Capital-months: A 4,80,000, B 3,60,000, C 4,00,000, in the ratio 12 : 9 : 10, a total of 31 parts.",
          "One part \\(= 93000 \\div 31 = 3000\\), so C gets \\(10 \\times 3000 = 30000\\).",
          "Check: \\(36000 + 27000 + 30000 = 93000\\).",
        ],
        answer: "₹30,000",
      },
      selfCheckExample: {
        prompt: "P starts a business with ₹30,000. Q joins after 4 months with ₹45,000. Find the ratio of their profits at the end of the year.",
        steps: ["Q's money is in for 8 months.", "\\(30000 \\times 12 : 45000 \\times 8 = 360000 : 360000 = 1 : 1\\)."],
        answer: "1 : 1",
      },
      practiceSet: [
        { prompt: "A invests ₹20,000 for a year. B invests ₹30,000 but takes out ₹10,000 after 6 months. Find the ratio of A's profit to B's.", answer: "4 : 5 (2,40,000 against 3,00,000)" },
        { prompt: "X invests ₹12,000 for 10 months and Y invests ₹15,000. Their profits are in the ratio 8 : 5. For how many months was Y's money used?", answer: "5 months" },
        { prompt: "A invests ₹8,000 for a year and B invests ₹6,000, joining 3 months after A. The year's profit is ₹25,000. Find A's share.", answer: "₹16,000 (ratio 16 : 9)" },
      ],
      pyqExampleId: "b98ef877-edc7-4640-8995-f9a357e778a0",
      traps: [
        {
          title: "Ignoring the time",
          body:
            "When partners stay in for different months, the capitals alone give the wrong ratio. Multiply each capital by its months first.",
        },
        {
          title: "Counting the months before joining",
          body:
            "A partner who joins after 4 months has money in for 8 months of the year, not 4. Use 12 minus the months before joining.",
        },
      ],
    },
  ],
};
