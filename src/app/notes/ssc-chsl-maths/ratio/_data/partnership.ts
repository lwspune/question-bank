import type { SubtopicNote } from "@/app/notes/_types";

export const CHSL_RA_PARTNERSHIP_NOTE: SubtopicNote = {
  subtopicName: "Partnership",
  title: "Partnership",
  oneLineDefinition:
    "Partners share a profit in the ratio of the money each puts in multiplied by the months that money stays in the business.",
  whyItMatters:
    "Twenty-three questions, the largest page in this chapter, and every one of them from the 2025 shifts; only one is MODERATE. Fourteen invest for the same time and share in the ratio of capital, seven invest for different times and need capital times months, and two change their capital during the year.",
  concepts: [
    {
      kind: "formula" as const,
      slug: "chslrapa-capital",
      name: "Equal time: the profit follows the capital",
      intuition:
        "When every partner's money works for the same length of time, twice the money earns twice the profit. So the profit is split in exactly the ratio of the capitals, and a partnership question becomes a sharing question.",
      definition:
        "- **Same time for all:** profit ratio = capital ratio.\n" +
        "- Cut the capitals first: drop the common zeros and divide by the HCF (₹16,000 : ₹24,000 is \\(2 : 3\\)).\n" +
        "- **A share:** profit times the partner's term over the sum of the terms.\n" +
        "- **One share known, total wanted:** one part = that share divided by its term; the total is the number of parts times one part.\n" +
        "- **Difference of two shares known:** one part = the difference divided by the difference of the terms.\n" +
        "- **Profit ratio known, a capital wanted:** the capitals are in the same ratio, so scale the known capital.\n" +
        "- **Percentage of the profit:** the partner's term over the sum of the terms, times 100.\n" +
        "- **Fast route:** read the ratio of round capitals at sight and work in parts, not rupees, until the last step.",
      formula: {
        label: "Share of a partner (same time)",
        latex: "\\text{share of A} = \\text{profit} \\times \\frac{C_A}{C_A + C_B + C_C}",
        symbols: [
          { symbol: "\\(C_A\\)", meaning: "the capital of partner A" },
        ],
      },
      authoredExample: {
        prompt: "X, Y and Z invest ₹15,000, ₹25,000 and ₹35,000 for a year. The profit is ₹45,000. Find Z's share.",
        steps: [
          "Capitals \\(15 : 25 : 35 = 3 : 5 : 7\\), which is 15 parts.",
          "One part \\(= 45000 \\div 15 = 3000\\).",
          "Z gets \\(7 \\times 3000 = 21000\\). (Check: \\(9000 + 15000 + 21000 = 45000\\).)",
        ],
        answer: "₹21,000",
      },
      selfCheckExample: {
        prompt: "M and N invest in the ratio 5 : 8 for the same time. N gets ₹1,800 more than M. Find the total profit.",
        steps: [
          "The gap is \\(8 - 5 = 3\\) parts, so one part is \\(1800 \\div 3 = 600\\).",
          "The total is \\(13 \\times 600 = 7800\\).",
        ],
        answer: "₹7,800",
      },
      practiceSet: [
        { prompt: "A and B invest ₹45,000 and ₹27,000 for a year. Find the ratio of their profits.", answer: "\\(5 : 3\\)" },
        {
          prompt: "Two partners share a profit in the ratio 2 : 7. The first invested ₹14,000 for the same period as the second. Find the second partner's capital.",
          answer: "₹49,000",
        },
        {
          prompt: "P, Q and R invest ₹9,000, ₹15,000 and ₹6,000 for the same time. What percentage of the profit does Q get?",
          answer: "50%",
        },
        {
          prompt: "Two partners invest in the ratio 3 : 8 for the same time, and the second partner's profit is ₹4,000. Find the total profit.",
          answer: "₹5,500",
        },
      ],
      pyqExampleId: "9bf495f2-19c9-4aaf-b538-afaee4d3145c",
      traps: [
        {
          title: "Dividing a gap between shares by the total number of parts",
          body:
            "In the ratio 4 : 9, a gap of ₹1,000 is 5 parts, so one part is ₹200. Dividing ₹1,000 by 13 parts gives the wrong size of a part.",
        },
        {
          title: "Answering a share when the total profit is asked",
          body:
            "If B's ₹1,500 is 5 parts in the ratio 2 : 5, the total is 7 parts, ₹2,100. The share you started from is often a printed wrong option.",
        },
        {
          title: "Using the capital ratio when the times differ",
          body:
            "The capitals alone decide the split only when all the money stays for the same months. If one partner joins late, multiply by the months first.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrapa-time",
      name: "Capital times months",
      intuition:
        "₹1,000 working for 6 months earns as much as ₹500 working for 12 months. What decides the share is the money multiplied by the months it works, so each partner gets one product and the products are shared.",
      definition:
        "- Each partner's weight = capital \\(\\times\\) the months it stays in the business.\n" +
        "- **Joins after m months** of a 12-month year: the money stays \\(12 - m\\) months.\n" +
        "- **Leaves after m months:** the money stays m months.\n" +
        "- Profit is shared in the ratio of these products.\n" +
        "- **Unknown months:** set the ratio of the products equal to the given profit ratio and solve.\n" +
        "- **Fast route:** cut the capitals and the months separately before you multiply. ₹25,000 for 12 months against ₹35,000 for 8 months is \\(5 \\times 12 : 7 \\times 8 = 60 : 56 = 15 : 14\\).",
      formula: {
        label: "Profit ratio with time",
        latex: "A : B = C_A \\times t_A : C_B \\times t_B",
        symbols: [
          { symbol: "\\(t_A\\)", meaning: "the months A's capital stays in the business" },
        ],
      },
      authoredExample: {
        prompt: "R starts a shop with ₹16,000. S joins after 3 months with ₹24,000. Find the ratio of their profits at the end of the year.",
        steps: [
          "R's money stays 12 months: \\(16 \\times 12 = 192\\) (in thousands).",
          "S's money stays \\(12 - 3 = 9\\) months: \\(24 \\times 9 = 216\\).",
          "\\(192 : 216\\). Divide by 24: \\(8 : 9\\).",
        ],
        answer: "\\(8 : 9\\)",
      },
      selfCheckExample: {
        prompt: "P invests ₹20,000 for the whole year. Q invests ₹30,000 for part of the year. The profit is shared 4 : 3. For how many months was Q's money in the business?",
        steps: [
          "\\(20000 \\times 12 : 30000 \\times t = 4 : 3\\).",
          "\\(3 \\times 240000 = 4 \\times 30000 t\\), so \\(720000 = 120000 t\\) and \\(t = 6\\).",
        ],
        answer: "6 months",
      },
      practiceSet: [
        { prompt: "A invests ₹5,000 for 8 months and B invests ₹4,000 for 10 months. Find the ratio of their profits.", answer: "\\(40 : 40 = 1 : 1\\)" },
        { prompt: "C joins a business 4 months after it starts. For how many months of the 12-month year is C's money in it?", answer: "8 months" },
        {
          prompt: "A, B and C invest ₹2,000 for 12 months, ₹3,000 for 8 months and ₹4,000 for 3 months. The profit is ₹6,600. Find B's share.",
          answer: "\\(24 : 24 : 12 = 2 : 2 : 1\\), so B gets ₹2,640",
        },
      ],
      pyqExampleId: "5c2ccbb6-929b-45b6-9e5f-eb34ac532a72",
      traps: [
        {
          title: "Multiplying by the months before joining",
          body:
            "A partner who joins after 5 months has money in the business for 7 months, not 5. Subtract from 12 before you multiply.",
        },
        {
          title: "Reading 'after 4 months' as 4 months of work for a late joiner",
          body:
            "'B invests after 4 months' means B's money starts in month 5 and works 8 months. 'A leaves after 4 months' means A's money works 4 months. Read which way the time runs.",
        },
      ],
    },
    {
      kind: "formula" as const,
      slug: "chslrapa-change",
      name: "Money added or taken out partway",
      intuition:
        "When a partner adds or takes out money partway through the year, split the year at that moment. Each stretch has its own capital, and the partner's weight is the sum of capital times months over all the stretches.",
      definition:
        "- For each stretch of time: the capital in that stretch \\(\\times\\) its months. Add the stretches.\n" +
        "- **Takes out \\(w\\) after m months:** \\(C \\times m + (C - w)(12 - m)\\).\n" +
        "- **Adds \\(a\\) after m months:** \\(C \\times m + (C + a)(12 - m)\\).\n" +
        "- **Takes out everything after m months:** only \\(C \\times m\\).\n" +
        "- A partner whose capital never changes still counts all 12 months.\n" +
        "- **Fast route:** write each partner's months as a list that adds to 12 before you multiply. A missing stretch is the usual slip.",
      formula: {
        label: "Weight with a change of capital",
        latex: "C_1 t_1 + C_2 t_2, \\quad t_1 + t_2 = 12",
      },
      authoredExample: {
        prompt: "M starts a business with ₹40,000 and N with ₹30,000. After 4 months M adds ₹20,000. The year's profit is ₹46,000. Find M's share.",
        steps: [
          "M (in thousands): \\(40 \\times 4 + 60 \\times 8 = 160 + 480 = 640\\).",
          "N: \\(30 \\times 12 = 360\\).",
          "\\(640 : 360 = 16 : 9\\), which is 25 parts. One part \\(= 46000 \\div 25 = 1840\\).",
          "M gets \\(16 \\times 1840 = 29440\\). (Check: N gets 16,560, and \\(29440 + 16560 = 46000\\).)",
        ],
        answer: "₹29,440",
      },
      selfCheckExample: {
        prompt: "P and Q invest ₹60,000 and ₹45,000. After 8 months P takes out all his money. Find the ratio of their profits at the end of the year.",
        steps: [
          "P (in thousands): \\(60 \\times 8 = 480\\). Q: \\(45 \\times 12 = 540\\).",
          "\\(480 : 540 = 8 : 9\\).",
        ],
        answer: "\\(8 : 9\\)",
      },
      practiceSet: [
        {
          prompt: "A invests ₹12,000 and takes out ₹4,000 after 6 months. What is A's capital times months for the year, in rupee-months?",
          answer: "\\(12000 \\times 6 + 8000 \\times 6 = 120000\\)",
        },
        {
          prompt: "B invests ₹10,000 and adds ₹5,000 after 3 months. What is B's capital times months for the year, in thousands of rupee-months?",
          answer: "\\(10 \\times 3 + 15 \\times 9 = 165\\)",
        },
      ],
      pyqExampleId: "097af98c-895e-42ab-9ecf-df5c2ee7c260",
      traps: [
        {
          title: "Applying the new capital to the whole year",
          body:
            "If ₹6,000 drops to ₹4,000 after 3 months, the weight is \\(6000 \\times 3 + 4000 \\times 9\\), not \\(4000 \\times 12\\). The first stretch still counts.",
        },
      ],
    },
  ],
};
